/**
 * DFS — Cloudflare Worker Catalog Loader & R2 Merger
 * Pure ES module, zero external dependencies, no module-level mutable request state.
 */

export const R2_INDEX_URL = 'https://media.dfs.vn/catalog/index.json';
const DETAIL_URL_RE = /^https:\/\/media\.dfs\.vn\/catalog\/items\/[a-z0-9-]+\.json(\?v=[a-zA-Z0-9._-]+)?$/i;
const CACHE_TTL_SECONDS = 300;
const FETCH_TIMEOUT_MS = 3500;

/**
 * Safely extract a JSON payload embedded between comment markers.
 */
export function extractJsonBetween(text, startMarker, endMarker) {
  if (typeof text !== 'string') return null;
  const s = text.indexOf(startMarker);
  const e = text.indexOf(endMarker);
  if (s === -1 || e === -1 || e <= s) return null;
  const raw = text.slice(s + startMarker.length, e).trim();
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', event: 'json_marker_parse_failed', startMarker, message: err.message }));
    return null;
  }
}

export function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getNormalizedSlug(item) {
  if (!item) return '';
  if (typeof item.slug === 'string' && item.slug.trim()) {
    return slugify(item.slug.trim());
  }
  const brandPart = item.brandId ? String(item.brandId).trim() : 'dfs';
  const skuPart = item.sku ? String(item.sku).trim() : '';
  return slugify(brandPart + '-' + skuPart);
}

/**
 * Fetch JSON from R2 with Cloudflare Edge Cache (5 min TTL) and timeout fallback.
 */
export async function fetchR2Json(url, ctx, bypassCache = false) {
  const edgeCache = typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
  const cacheKey = new Request(url, { method: 'GET' });

  if (edgeCache && !bypassCache) {
    try {
      const hit = await edgeCache.match(cacheKey);
      if (hit && hit.ok) {
        return await hit.json();
      }
    } catch (_) {}
  }

  const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS) : null;

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: ctrl ? ctrl.signal : undefined
    });
    if (!res.ok) {
      console.warn(JSON.stringify({ level: 'warn', event: 'r2_fetch_non_ok', url, status: res.status }));
      return null;
    }

    const bodyText = await res.text();
    const parsed = JSON.parse(bodyText);

    if (edgeCache) {
      const cachedResp = new Response(bodyText, {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': `public, max-age=${CACHE_TTL_SECONDS}, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=60`
        }
      });
      const putPromise = edgeCache.put(cacheKey, cachedResp).catch(() => {});
      if (ctx && typeof ctx.waitUntil === 'function') {
        ctx.waitUntil(putPromise);
      } else {
        await putPromise;
      }
    }

    return parsed;
  } catch (err) {
    console.warn(JSON.stringify({ level: 'warn', event: 'r2_fetch_failed', url, message: err && err.message ? err.message : String(err) }));
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Load static partners, categories, solutions, and baseline items from bundled assets.
 */
export async function loadStaticCatalog(env, origin) {
  const [partnersRes, productsRes] = await Promise.all([
    env.ASSETS.fetch(new Request(`${origin}/assets/data/partners.js`)),
    env.ASSETS.fetch(new Request(`${origin}/assets/data/products.js`))
  ]);

  const partnersText = partnersRes.ok ? await partnersRes.text() : '';
  const productsText = productsRes.ok ? await productsRes.text() : '';

  const partners = extractJsonBetween(partnersText, '/* DFS_PARTNERS_START */', '/* DFS_PARTNERS_END */') || [];
  const categories = extractJsonBetween(productsText, '/* DFS_CATEGORIES_START */', '/* DFS_CATEGORIES_END */') || [];
  const solutions = extractJsonBetween(productsText, '/* DFS_SOLUTIONS_START */', '/* DFS_SOLUTIONS_END */') || [];
  const items = extractJsonBetween(productsText, '/* DFS_ITEMS_START */', '/* DFS_ITEMS_END */') || [];

  return { partners, categories, solutions, items };
}

/**
 * Load static catalog merged with live R2 index.json using the exact same rules as Products.html.
 */
export async function loadMergedCatalog(env, origin, ctx, bypassCache = false) {
  const [staticCatalog, r2Feed] = await Promise.all([
    loadStaticCatalog(env, origin),
    fetchR2Json(R2_INDEX_URL, ctx, bypassCache)
  ]);

  const { partners, categories, solutions } = staticCatalog;
  const mergedItems = staticCatalog.items.map((it) => ({
    ...it,
    slug: getNormalizedSlug(it)
  }));

  if (r2Feed && Array.isArray(r2Feed.items)) {
    for (const ni of r2Feed.items) {
      if (!ni || typeof ni.sku !== 'string') continue;
      const skuKey = ni.sku.trim().toLowerCase();
      if (!skuKey || String(ni.brandId || '').toLowerCase() === 'dfs') continue;

      const normalizedOverlay = {
        ...ni,
        slug: getNormalizedSlug(ni),
        specGroups: Array.isArray(ni.specGroups) ? ni.specGroups : []
      };

      const existingIdx = mergedItems.findIndex(
        (cur) => String(cur.sku || '').trim().toLowerCase() === skuKey
      );

      if (existingIdx >= 0) {
        if (String(mergedItems[existingIdx].brandId || '').toLowerCase() === 'dfs') continue;
        mergedItems[existingIdx] = {
          ...mergedItems[existingIdx],
          ...normalizedOverlay
        };
      } else {
        mergedItems.push(normalizedOverlay);
      }
    }
  }

  const partnerMap = new Map();
  for (const p of partners) {
    if (p && p.id) partnerMap.set(String(p.id).toLowerCase(), p);
  }

  const categoryMap = new Map();
  for (const c of categories) {
    if (c && c.id) categoryMap.set(String(c.id).toLowerCase(), c);
  }

  const solutionMap = new Map();
  for (const s of solutions) {
    if (s && s.id) solutionMap.set(String(s.id).toLowerCase(), s);
  }

  const activeItems = mergedItems.filter((it) => {
    if (!it || it.enabled === false || !it.slug) return false;
    const brandKey = String(it.brandId || '').toLowerCase();
    if (brandKey === 'dfs') return true;
    const partner = partnerMap.get(brandKey);
    return Boolean(partner && partner.enabled !== false);
  });

  return {
    partners,
    categories,
    solutions,
    items: activeItems,
    partnerMap,
    categoryMap,
    solutionMap,
    r2UpdatedAt: r2Feed && typeof r2Feed.updatedAt === 'string' ? r2Feed.updatedAt : null
  };
}

/**
 * Fetch full detail JSON from R2 for a hardware item when detailUrl is present.
 */
export async function loadItemDetail(item, ctx, bypassCache = false) {
  if (!item || typeof item.detailUrl !== 'string') return item;
  const targetUrl = item.detailUrl.trim();
  if (!DETAIL_URL_RE.test(targetUrl)) return item;

  const detail = await fetchR2Json(targetUrl, ctx, bypassCache);
  if (!detail || typeof detail !== 'object') return item;

  const merged = { ...item };
  if (Array.isArray(detail.specGroups) && detail.specGroups.length > 0) merged.specGroups = detail.specGroups;
  if (Array.isArray(detail.specs) && detail.specs.length > 0) merged.specs = detail.specs;
  if (Array.isArray(detail.applications)) merged.applications = detail.applications;
  if (typeof detail.dfsIntegration === 'string') merged.dfsIntegration = detail.dfsIntegration;
  if (typeof detail.summary === 'string' && detail.summary.trim()) merged.summary = detail.summary;
  if (typeof detail.image === 'string' && detail.image.trim()) merged.image = detail.image;
  if (typeof detail.datasheetUrl === 'string' && detail.datasheetUrl.trim()) merged.datasheetUrl = detail.datasheetUrl;
  if (typeof detail.price === 'number' && Number.isFinite(detail.price) && detail.price > 0) merged.price = detail.price;
  if (detail.en && typeof detail.en === 'object') {
    merged.en = { ...(item.en || {}), ...detail.en };
  }
  return merged;
}

export function getBrandMeta(catalog, brandId) {
  const key = String(brandId || '').toLowerCase();
  if (key === 'dfs') {
    return {
      id: 'dfs',
      name: 'DFS Software',
      shortName: 'DFS',
      tier: 'Core Platform',
      logo: ''
    };
  }
  return catalog.partnerMap.get(key) || null;
}

export function getCategoryMeta(catalog, categoryId) {
  return catalog.categoryMap.get(String(categoryId || '').toLowerCase()) || null;
}

export function getSolutionMeta(catalog, solutionId) {
  return catalog.solutionMap.get(String(solutionId || '').toLowerCase()) || null;
}

export function findItemBySlug(items, slug) {
  const needle = String(slug || '').trim().toLowerCase();
  if (!needle) return null;
  return items.find((it) => String(it.slug || '').trim().toLowerCase() === needle) || null;
}

export function findItemBySku(items, sku) {
  const needle = String(sku || '').trim().toLowerCase();
  if (!needle) return null;
  return (
    items.find(
      (it) =>
        String(it.sku || '').trim().toLowerCase() === needle ||
        String(it.slug || '').trim().toLowerCase() === needle
    ) || null
  );
}

/**
 * Pick up to `limit` related products: same category (same brand first), then same brand, then any active.
 */
export function getRelatedItems(items, currentItem, limit = 4) {
  if (!currentItem) return [];
  const currentSlug = String(currentItem.slug || '').toLowerCase();
  const candidates = items.filter((it) => String(it.slug || '').toLowerCase() !== currentSlug);

  const sameCatSameBrand = [];
  const sameCatOtherBrand = [];
  const otherCatSameBrand = [];
  const fallback = [];

  for (const it of candidates) {
    const sameCat = it.categoryId && it.categoryId === currentItem.categoryId;
    const sameBrand = it.brandId && it.brandId === currentItem.brandId;
    if (sameCat && sameBrand) sameCatSameBrand.push(it);
    else if (sameCat) sameCatOtherBrand.push(it);
    else if (sameBrand) otherCatSameBrand.push(it);
    else fallback.push(it);
  }

  return [...sameCatSameBrand, ...sameCatOtherBrand, ...otherCatSameBrand, ...fallback].slice(0, limit);
}
