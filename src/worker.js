/**
 * DFS — Cloudflare Worker Entrypoint (SSR Product Pages, Dynamic Sitemap, Catalog API & Edge Cache)
 * Pure ES module, zero external dependencies.
 */

import {
  loadMergedCatalog,
  loadItemDetail,
  findItemBySlug,
  findItemBySku,
  getRelatedItems
} from './catalog.js';
import {
  renderProductPageHtml,
  renderNotFoundPageHtml,
  renderSitemapXml,
  renderProductsCatalogSsrHtml
} from './templates.js';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
};

function getCacheHeaders(bypassCache, browserMaxAge = 60, cdnMaxAge = 300) {
  if (bypassCache) {
    return {
      'Cache-Control': 'no-store',
      'CDN-Cache-Control': 'no-store'
    };
  }
  return {
    'Cache-Control': `public, max-age=${browserMaxAge}, s-maxage=${cdnMaxAge}, stale-while-revalidate=60`,
    'CDN-Cache-Control': `public, max-age=${cdnMaxAge}, stale-while-revalidate=60`
  };
}

function getLangFromUrl(url) {
  return url.searchParams.get('lang') === 'en' ? 'en' : 'vi';
}

function finalizeForMethod(res, method) {
  if (method === 'HEAD') {
    return new Response(null, { status: res.status, headers: res.headers });
  }
  return res;
}

/**
 * Cache full GET responses in Cloudflare Edge Cache (`caches.default`).
 * Always stores the GET body so HEAD requests never poison cache entries.
 */
async function withEdgeResponseCache(cacheKeyUrl, ctx, bypassCache, producerFn) {
  const edgeCache = typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
  const cacheKey = new Request(cacheKeyUrl, { method: 'GET' });

  if (edgeCache && !bypassCache) {
    try {
      const hit = await edgeCache.match(cacheKey);
      if (hit && hit.ok) {
        const headers = new Headers(hit.headers);
        headers.set('X-DFS-Edge-Cache', 'HIT');
        return new Response(hit.body, { status: hit.status, headers });
      }
    } catch (_) {}
  }

  const res = await producerFn();
  if (edgeCache && !bypassCache && res && res.status === 200) {
    const putPromise = edgeCache.put(cacheKey, res.clone()).catch(() => {});
    if (ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(putPromise);
    } else {
      await putPromise;
    }
  }
  return res;
}

function buildCompactIndexItem(it) {
  return {
    sku: it.sku,
    slug: it.slug,
    name: it.name,
    brandId: it.brandId,
    categoryId: it.categoryId,
    solutions: Array.isArray(it.solutions) ? it.solutions : [],
    enabled: true,
    featuredOnHome: Boolean(it.featuredOnHome),
    badge: it.badge || '',
    summary: it.summary || '',
    specs: Array.isArray(it.specs) ? it.specs.slice(0, 6) : [],
    image: it.image || '',
    datasheetUrl: it.datasheetUrl || '',
    ...(it.detailUrl ? { detailUrl: it.detailUrl } : {}),
    ...(it.updatedAt ? { updatedAt: it.updatedAt } : {}),
    ...(it.en && typeof it.en === 'object' ? { en: it.en } : {})
  };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    if (method !== 'GET' && method !== 'HEAD') {
      return env.ASSETS.fetch(request);
    }

    const bypassCache = url.searchParams.get('refresh') === '1';

    /* 1. Dynamic Sitemap XML (Edge + CDN cached) */
    if (pathname === '/sitemap.xml') {
      try {
        const res = await withEdgeResponseCache(`${url.origin}/sitemap.xml`, ctx, bypassCache, async () => {
          const catalog = await loadMergedCatalog(env, url.origin, ctx, bypassCache);
          const xml = renderSitemapXml(catalog.items);
          return new Response(xml, {
            status: 200,
            headers: {
              'Content-Type': 'application/xml; charset=utf-8',
              ...getCacheHeaders(bypassCache, 300, 300),
              ...SECURITY_HEADERS
            }
          });
        });
        return finalizeForMethod(res, method);
      } catch (err) {
        console.error(JSON.stringify({ level: 'error', event: 'sitemap_render_failed', message: err && err.message }));
        return env.ASSETS.fetch(request);
      }
    }

    /* 2. Same-Origin Compact Catalog Index API for 1,000–2,000+ SKUs */
    if (pathname === '/api/catalog-index.json') {
      try {
        const res = await withEdgeResponseCache(`${url.origin}/api/catalog-index.json`, ctx, bypassCache, async () => {
          const catalog = await loadMergedCatalog(env, url.origin, ctx, bypassCache);
          const hardwareItems = catalog.items
            .filter((it) => it && String(it.brandId || '').toLowerCase() !== 'dfs')
            .map(buildCompactIndexItem);

          const payload = JSON.stringify({
            version: 1,
            updatedAt: catalog.r2UpdatedAt || new Date().toISOString(),
            items: hardwareItems
          });

          return new Response(payload, {
            status: 200,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              ...getCacheHeaders(bypassCache, 60, 300),
              ...SECURITY_HEADERS
            }
          });
        });
        return finalizeForMethod(res, method);
      } catch (err) {
        console.error(JSON.stringify({ level: 'error', event: 'catalog_api_failed', message: err && err.message }));
        return new Response(JSON.stringify({ version: 1, items: [] }), {
          status: 502,
          headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }
    }

    /* 3. Redirect /products and /products/ -> /Products.html */
    if (pathname === '/products' || pathname === '/products/') {
      const target = new URL('/Products.html' + url.search, url.origin);
      return Response.redirect(target.toString(), 301);
    }

    /* 4. /Products.html — Legacy ?sku= 301 redirect + Slim SSR initial cards (no inline JSON bloat) */
    if (pathname === '/Products.html') {
      if (url.searchParams.get('localAdmin') === '1') {
        return env.ASSETS.fetch(request);
      }

      const legacySku = (url.searchParams.get('sku') || '').trim();
      const lang = getLangFromUrl(url);
      const hasFilterParams = Boolean(
        url.searchParams.get('brand') ||
        url.searchParams.get('cat') ||
        url.searchParams.get('sol') ||
        url.searchParams.get('q') ||
        legacySku
      );

      try {
        if (legacySku) {
          const catalog = await loadMergedCatalog(env, url.origin, ctx, bypassCache);
          const matched = findItemBySku(catalog.items, legacySku);
          if (matched && matched.slug) {
            const target = new URL(`/products/${encodeURIComponent(matched.slug)}`, url.origin);
            if (lang === 'en') target.searchParams.set('lang', 'en');
            return Response.redirect(target.toString(), 301);
          }
        }

        const produceProductsHtml = async () => {
          const catalog = await loadMergedCatalog(env, url.origin, ctx, bypassCache);
          const assetReq = new Request(`${url.origin}/Products.html`, { method: 'GET' });
          const assetRes = await env.ASSETS.fetch(assetReq);
          if (!assetRes.ok) return assetRes;

          const html = await assetRes.text();
          const { cardsHtml, restBlock, total } = renderProductsCatalogSsrHtml(catalog.items, catalog, lang);
          const countText = lang === 'en'
            ? `Showing ${total} / ${total} products`
            : `Hiển thị ${total} / ${total} sản phẩm`;

          let injected = html.replace(
            /<div class="dfs-catalog-grid" id="catalog-grid" aria-live="polite"><\/div>/,
            `<div class="dfs-catalog-grid" id="catalog-grid" aria-live="polite" data-ssr-rendered="1">${cardsHtml}</div>${restBlock}`
          );
          injected = injected.replace(
            /<span id="catalog-count-label">[\s\S]*?<\/span>/,
            `<span id="catalog-count-label">${countText}</span>`
          );

          return new Response(injected, {
            status: 200,
            headers: {
              'Content-Type': 'text/html; charset=utf-8',
              ...getCacheHeaders(bypassCache, 60, 300),
              Vary: 'Accept-Encoding',
              ...SECURITY_HEADERS
            }
          });
        };

        const res = (!hasFilterParams && !bypassCache)
          ? await withEdgeResponseCache(
              `${url.origin}/Products.html${lang === 'en' ? '?lang=en' : ''}`,
              ctx,
              false,
              produceProductsHtml
            )
          : await produceProductsHtml();

        return finalizeForMethod(res, method);
      } catch (err) {
        console.error(JSON.stringify({ level: 'error', event: 'products_ssr_failed', message: err && err.message }));
        return env.ASSETS.fetch(request);
      }
    }

    /* 5. SSR Product Detail Pages: /products/<slug> (Edge + CDN cached) */
    if (pathname.startsWith('/products/')) {
      const rawSub = pathname.slice('/products/'.length);

      if (rawSub.endsWith('/')) {
        const cleanSlug = rawSub.replace(/\/+$/, '');
        if (!cleanSlug) {
          return Response.redirect(new URL('/Products.html' + url.search, url.origin).toString(), 301);
        }
        return Response.redirect(new URL(`/products/${cleanSlug}${url.search}`, url.origin).toString(), 301);
      }

      const decodedSlug = (() => {
        try { return decodeURIComponent(rawSub).trim(); } catch (_) { return rawSub.trim(); }
      })();
      const lang = getLangFromUrl(url);

      if (!decodedSlug || decodedSlug.includes('/')) {
        const html404 = renderNotFoundPageHtml(decodedSlug, lang);
        return finalizeForMethod(new Response(html404, {
          status: 404,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-cache',
            ...SECURITY_HEADERS
          }
        }), method);
      }

      try {
        const canonicalCacheKey = `${url.origin}/products/${encodeURIComponent(decodedSlug)}${lang === 'en' ? '?lang=en' : ''}`;
        const edgeCache = typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;

        if (edgeCache && !bypassCache) {
          try {
            const hit = await edgeCache.match(new Request(canonicalCacheKey, { method: 'GET' }));
            if (hit && hit.ok) {
              const headers = new Headers(hit.headers);
              headers.set('X-DFS-Edge-Cache', 'HIT');
              return finalizeForMethod(new Response(hit.body, { status: hit.status, headers }), method);
            }
          } catch (_) {}
        }

        const catalog = await loadMergedCatalog(env, url.origin, ctx, bypassCache);
        let item = findItemBySlug(catalog.items, decodedSlug);

        if (!item) {
          const bySku = findItemBySku(catalog.items, decodedSlug);
          if (bySku && bySku.slug) {
            const target = new URL(`/products/${encodeURIComponent(bySku.slug)}`, url.origin);
            if (lang === 'en') target.searchParams.set('lang', 'en');
            return Response.redirect(target.toString(), 301);
          }
        }

        if (!item) {
          const html404 = renderNotFoundPageHtml(decodedSlug, lang);
          return finalizeForMethod(new Response(html404, {
            status: 404,
            headers: {
              'Content-Type': 'text/html; charset=utf-8',
              'Cache-Control': 'no-cache',
              ...SECURITY_HEADERS
            }
          }), method);
        }

        if (decodedSlug !== item.slug) {
          const target = new URL(`/products/${encodeURIComponent(item.slug)}`, url.origin);
          if (lang === 'en') target.searchParams.set('lang', 'en');
          return Response.redirect(target.toString(), 301);
        }

        const fullItem = await loadItemDetail(item, ctx, bypassCache);
        const relatedItems = getRelatedItems(catalog.items, fullItem, 4);
        const html = renderProductPageHtml({
          item: fullItem,
          catalog,
          relatedItems,
          lang
        });

        const res = new Response(html, {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            ...getCacheHeaders(bypassCache, 300, 300),
            Vary: 'Accept-Encoding',
            ...SECURITY_HEADERS
          }
        });

        if (edgeCache && !bypassCache) {
          const putPromise = edgeCache.put(new Request(canonicalCacheKey, { method: 'GET' }), res.clone()).catch(() => {});
          if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(putPromise);
          else await putPromise;
        }

        return finalizeForMethod(res, method);
      } catch (err) {
        console.error(JSON.stringify({ level: 'error', event: 'product_ssr_failed', slug: decodedSlug, message: err && err.message }));
        const html404 = renderNotFoundPageHtml(decodedSlug, lang);
        return finalizeForMethod(new Response(html404, {
          status: 500,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
            ...SECURITY_HEADERS
          }
        }), method);
      }
    }

    /* 6. All other requests -> Static Assets */
    return env.ASSETS.fetch(request);
  }
};
