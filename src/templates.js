/**
 * DFS — HTML, JSON-LD Schema, Sitemap & Products.html SSR Templates
 * Pure ES module, zero external dependencies.
 */

import { getBrandMeta, getCategoryMeta, getSolutionMeta } from './catalog.js';

export const SITE_ORIGIN = 'https://dfs.vn';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/images/hero-smart-factory.jpg`;
const VERSION_ASSETS = {
  coreCss: '20261227',
  detailCss: '20270101a',
  favicon: '20261127',
  siteConfig: '20261215',
  a11y: '20261227',
  rfq: '20270101a',
  i18n: '20270101b'
};

export function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonLd(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function normalizeAssetUrl(src) {
  const s = String(src || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (s.startsWith('/')) return s;
  if (/^(assets|index\.html|Products\.html|BrandSystem\.html)/i.test(s)) {
    return '/' + s;
  }
  return '';
}

export function toAbsoluteUrl(src) {
  const norm = normalizeAssetUrl(src);
  if (!norm) return '';
  if (/^https?:\/\//i.test(norm)) return norm;
  return SITE_ORIGIN + norm;
}

export function isSafeDatasheetUrl(url) {
  const s = String(url || '').trim();
  if (!s) return false;
  if (/^https?:\/\//i.test(s)) return true;
  if (/^(index\.html|Products\.html|assets\/datasheets\/)[a-zA-Z0-9._\-\/?=&#%]*$/i.test(s)) return true;
  if (/^\/(index\.html|Products\.html|assets\/datasheets\/)[a-zA-Z0-9._\-\/?=&#%]*$/i.test(s)) return true;
  return false;
}

function getLocalizedName(item, lang) {
  if (!item) return '';
  if (lang === 'en' && item.en && typeof item.en.name === 'string' && item.en.name.trim()) {
    return item.en.name.trim();
  }
  return String(item.name || (item.en && item.en.name) || item.sku || '').trim();
}

function getLocalizedSummary(item, lang) {
  if (!item) return '';
  if (lang === 'en' && item.en && typeof item.en.summary === 'string' && item.en.summary.trim()) {
    return item.en.summary.trim();
  }
  return typeof item.summary === 'string' ? item.summary.trim() : '';
}

function getHeadlineSpecs(item) {
  if (!item) return [];
  if (Array.isArray(item.specs) && item.specs.length > 0) {
    return item.specs.filter((sp) => sp && sp.value).slice(0, 4);
  }
  if (Array.isArray(item.specGroups) && item.specGroups.length > 0) {
    const flat = [];
    for (const grp of item.specGroups) {
      if (!grp || !Array.isArray(grp.items)) continue;
      for (const row of grp.items) {
        if (row && row.value) {
          flat.push(row);
          if (flat.length >= 4) return flat;
        }
      }
    }
    return flat;
  }
  return [];
}

function getAllSpecsFlat(item, max = 20) {
  const out = [];
  if (Array.isArray(item.specGroups) && item.specGroups.length > 0) {
    for (const grp of item.specGroups) {
      if (!grp || !Array.isArray(grp.items)) continue;
      for (const row of grp.items) {
        if (row && row.label && row.value) {
          out.push({ label: String(row.label).trim(), value: String(row.value).trim() });
          if (out.length >= max) return out;
        }
      }
    }
  } else if (Array.isArray(item.specs)) {
    for (const row of item.specs) {
      if (row && row.label && row.value) {
        out.push({ label: String(row.label).trim(), value: String(row.value).trim() });
        if (out.length >= max) return out;
      }
    }
  }
  return out;
}

function buildSeoProductName(item, brand, lang) {
  const baseName = getLocalizedName(item, lang);
  const brandName = brand ? brand.shortName || brand.name : 'DFS';
  const sku = String(item.sku || '').trim();
  const lowerName = baseName.toLowerCase();

  if (item.brandId === 'dfs') {
    return baseName;
  }

  const parts = [];
  if (brandName && !lowerName.includes(brandName.toLowerCase())) {
    parts.push(brandName);
  }
  if (sku && !lowerName.includes(sku.toLowerCase())) {
    parts.push(sku);
  }
  const prefix = parts.join(' ');
  return prefix ? `${prefix} — ${baseName}` : baseName;
}

function buildMetaDescription(item, brand, category, lang) {
  const summary = getLocalizedSummary(item, lang);
  const brandName = brand ? brand.name : 'DFS';
  const sku = String(item.sku || '').trim();
  const name = getLocalizedName(item, lang);
  const catName = category ? category.shortName || category.name : '';
  const specs = getHeadlineSpecs(item)
    .map((sp) => `${sp.label}: ${sp.value}`)
    .slice(0, 2)
    .join('. ');

  let desc = summary;
  if (!desc) {
    desc = lang === 'en'
      ? `${brandName} ${sku} (${name})${catName ? ' — ' + catName : ''}. ${specs}`
      : `${brandName} ${sku} (${name})${catName ? ' — ' + catName : ''}. ${specs}`;
  }
  if (lang === 'en') {
    if (desc.length < 120) desc += ' Supplied with official datasheet and project quotation from DFS.';
  } else {
    if (desc.length < 120) desc += ' Phân phối & tích hợp chính hãng tại Việt Nam bởi DFS kèm Datasheet gốc.';
  }
  return desc.replace(/\s+/g, ' ').trim().slice(0, 220);
}

export function renderTechPlaceholderSvg(categoryId, sku) {
  const icons = {
    software: '<rect x="34" y="22" width="132" height="72" rx="4" fill="#FFFFFF" stroke="#026A74" stroke-width="1.8"/><rect x="42" y="30" width="44" height="24" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="92" y="30" width="66" height="24" rx="2" fill="#262626"/><polyline points="98,46 112,38 124,43 148,34" stroke="#1CC0D1" stroke-width="2" fill="none"/><rect x="42" y="60" width="116" height="24" rx="2" fill="#F5F5F5" stroke="#CCE9ED" stroke-width="1.2"/>',
    edge: '<rect x="42" y="32" width="116" height="52" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><line x1="56" y1="42" x2="56" y2="74" stroke="#0699A8" stroke-width="2"/><line x1="68" y1="42" x2="68" y2="74" stroke="#0699A8" stroke-width="2"/><line x1="80" y1="42" x2="80" y2="74" stroke="#0699A8" stroke-width="2"/><circle cx="132" cy="48" r="5" fill="#1CC0D1"/><circle cx="132" cy="66" r="5" fill="#F5A524"/><rect x="96" y="44" width="22" height="28" rx="2" fill="#3D3D3D" stroke="#1CC0D1" stroke-width="1.2"/>',
    panel: '<rect x="36" y="20" width="128" height="76" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="44" y="28" width="112" height="54" rx="2" fill="#E6F4F6"/><rect x="52" y="36" width="42" height="38" rx="2" fill="#FFFFFF" stroke="#026A74" stroke-width="1.3"/><rect x="100" y="36" width="48" height="16" rx="2" fill="#026A74"/><rect x="100" y="58" width="48" height="16" rx="2" fill="#CCE9ED"/><line x1="78" y1="96" x2="122" y2="96" stroke="#026A74" stroke-width="3"/>',
    vision: '<rect x="52" y="30" width="76" height="56" rx="5" fill="#262626" stroke="#026A74" stroke-width="1.8"/><circle cx="138" cy="58" r="18" fill="#E6F4F6" stroke="#026A74" stroke-width="2"/><circle cx="138" cy="58" r="9" fill="#0699A8"/><circle cx="72" cy="48" r="5" fill="#1CC0D1"/><line x1="64" y1="68" x2="108" y2="68" stroke="#F5A524" stroke-width="2.2" stroke-linecap="round"/>',
    aidc: '<path d="M58 26 H86 L80 62 H64 Z" fill="#E6F4F6" stroke="#026A74" stroke-width="1.8"/><rect x="66" y="62" width="12" height="28" rx="2" fill="#262626"/><rect x="106" y="22" width="44" height="70" rx="5" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="112" y="30" width="32" height="34" rx="2" fill="#FFFFFF"/><line x1="115" y1="47" x2="141" y2="47" stroke="#026A74" stroke-width="2.2"/><rect x="116" y="70" width="24" height="12" rx="2" fill="#0699A8"/>',
    printer: '<rect x="46" y="34" width="108" height="54" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="60" y="20" width="80" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.4"/><rect x="68" y="66" width="64" height="30" rx="2" fill="#FFFFFF" stroke="#026A74" stroke-width="1.5"/><line x1="76" y1="74" x2="124" y2="74" stroke="#262626" stroke-width="2.2"/><line x1="76" y1="81" x2="114" y2="81" stroke="#026A74" stroke-width="2"/><line x1="76" y1="88" x2="120" y2="88" stroke="#0699A8" stroke-width="2"/>',
    energy: '<rect x="52" y="22" width="96" height="72" rx="4" fill="#FFFFFF" stroke="#026A74" stroke-width="1.8"/><rect x="62" y="30" width="76" height="32" rx="2" fill="#262626"/><polygon points="98,35 89,47 97,47 94,57 107,44 99,44" fill="#F5A524"/><rect x="62" y="68" width="22" height="16" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="89" y="68" width="22" height="16" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="116" y="68" width="22" height="16" rx="2" fill="#026A74"/>',
    network: '<rect x="34" y="34" width="132" height="48" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="44" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="64" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="84" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="104" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><circle cx="136" cy="51" r="4" fill="#1CC0D1"/><circle cx="150" cy="51" r="4" fill="#F5A524"/><line x1="51" y1="68" x2="149" y2="68" stroke="#0699A8" stroke-width="1.6" stroke-dasharray="4 3"/>',
    remote_io: '<rect x="48" y="20" width="104" height="76" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="58" y="30" width="84" height="16" rx="2" fill="#026A74"/><rect x="64" y="35" width="8" height="6" rx="1" fill="#1CC0D1"/><rect x="78" y="35" width="8" height="6" rx="1" fill="#1CC0D1"/><rect x="92" y="35" width="8" height="6" rx="1" fill="#F5A524"/><rect x="106" y="35" width="8" height="6" rx="1" fill="#E6F4F6"/><rect x="120" y="35" width="14" height="6" rx="1" fill="#0699A8"/><rect x="58" y="56" width="84" height="28" rx="2" fill="#3D3D3D" stroke="#0699A8" stroke-width="1.2"/><circle cx="69" cy="70" r="3.5" fill="#1CC0D1"/><circle cx="84" cy="70" r="3.5" fill="#1CC0D1"/><circle cx="99" cy="70" r="3.5" fill="#F5A524"/><circle cx="114" cy="70" r="3.5" fill="#0699A8"/><circle cx="129" cy="70" r="3.5" fill="#E6F4F6"/>'
  };
  const body = icons[categoryId] || icons.edge;
  const safeSku = escapeHtml(sku || '');
  return `<svg class="dfs-tech-svg" viewBox="0 0 200 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}${safeSku ? `<text x="10" y="109" fill="#5C6661" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="600">${safeSku}</text>` : ''}</svg>`;
}

export function renderProductJsonLd({ item, brand, category, lang, canonicalUrl }) {
  const brandName = brand ? brand.name : 'DFS';
  const catName = category ? category.name : undefined;
  const fullName = buildSeoProductName(item, brand, lang);
  const description = buildMetaDescription(item, brand, category, lang);
  const imageUrl = toAbsoluteUrl(item.image) || DEFAULT_OG_IMAGE;

  const offer = {
    '@type': 'Offer',
    url: canonicalUrl,
    priceCurrency: 'VND',
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    seller: {
      '@type': 'Organization',
      name: 'DFS — Digital Factory Solutions',
      url: `${SITE_ORIGIN}/`
    }
  };
  if (typeof item.price === 'number' && Number.isFinite(item.price) && item.price > 0) {
    offer.price = String(item.price);
  }

  const additionalProperty = getAllSpecsFlat(item, 20).map((sp) => ({
    '@type': 'PropertyValue',
    name: sp.label,
    value: sp.value
  }));

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: fullName,
    sku: String(item.sku || ''),
    mpn: String(item.sku || ''),
    brand: {
      '@type': 'Brand',
      name: brandName
    },
    ...(catName ? { category: catName } : {}),
    description,
    image: imageUrl,
    url: canonicalUrl,
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
    offers: offer
  };

  const brandUrl = item.brandId === 'dfs'
    ? `${SITE_ORIGIN}/Products.html?cat=software#catalog`
    : `${SITE_ORIGIN}/Products.html?brand=${encodeURIComponent(item.brandId)}#catalog`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'en' ? 'Home' : 'Trang chủ',
        item: `${SITE_ORIGIN}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: lang === 'en' ? 'Products' : 'Sản phẩm',
        item: `${SITE_ORIGIN}/Products.html`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: brandName,
        item: brandUrl
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: String(item.sku || fullName),
        item: canonicalUrl
      }
    ]
  };

  return [productSchema, breadcrumbSchema];
}

function renderHeaderHtml(lang) {
  const isEn = lang === 'en';
  return `<a class="nx-skip-link" href="#main-content">${isEn ? 'Skip to main content' : 'Chuyển đến nội dung chính'}</a>
  <header class="nx-header">
    <div class="nx-header-inner">
      <a href="/index.html" class="nx-logo" aria-label="DFS - Digital Factory Solutions" title="DFS — Digital Factory Solutions">
        <span class="nx-logo-lockup">
          <svg class="nx-logo-svg" viewBox="0 0 734 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DFS">
            <defs>
              <linearGradient id="dfs-hdr-grad" x1="0%" y1="60%" x2="100%" y2="40%">
                <stop offset="0%" style="stop-color: var(--nx-brand-alt);" />
                <stop offset="45%" style="stop-color: var(--nx-brand);" />
                <stop offset="100%" style="stop-color: var(--nx-brand-on-dark);" />
              </linearGradient>
            </defs>
            <g fill="url(#dfs-hdr-grad)">
              <path fill-rule="evenodd" d="M55 0.5 H224 L266 54.5 L235 201.5 L169.5 255.5 H1 Z M105 63.5 H182 L197 82.5 L177 174 L155 192.5 H78 Z" />
              <path d="M306 0.5 H494.5 L481 63.5 H355.5 L348 99.5 H445 L432.5 158.5 H335.5 L315 255.5 H252 Z" />
              <path d="M569 0.5 H732.5 L719 63.5 H582 L571 73.5 L568 87.5 L575 96.5 H672.5 L707.5 142 L693 210 L638.5 255.5 H469.5 L483 192.5 H626 L636 183.5 L639 168 L632 159.5 H534.5 L499.5 114 L514 46 Z" />
              <path d="M6 278 H733 L728 300 H1 Z" />
            </g>
          </svg>
        </span>
      </a>

      <nav class="nx-nav" aria-label="${isEn ? 'Primary navigation' : 'Điều hướng chính'}">
        <button type="button" class="nx-nav-btn" id="nav-solutions-btn" aria-expanded="false" aria-controls="mega-solutions-panel">
          <span data-i18n="nav.solutions">${isEn ? 'Solutions' : 'Giải pháp'}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <button type="button" class="nx-nav-btn is-current-page" id="nav-products-btn" aria-expanded="false" aria-controls="mega-products-panel">
          <span data-i18n="nav.products">${isEn ? 'Products' : 'Sản phẩm'}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <a href="/Products.html#partner-strip-section" class="nx-nav-btn" data-i18n="nav.partners">${isEn ? 'Partners' : 'Đối tác'}</a>
        <a href="/index.html#cases" class="nx-nav-btn" data-i18n="nav.cases">${isEn ? 'Case Studies' : 'Dự án'}</a>
        <a href="/index.html#about" class="nx-nav-btn" data-i18n="nav.about">${isEn ? 'About Us' : 'Về chúng tôi'}</a>
      </nav>

      <div class="nx-header-utils">
        <div class="nx-lang-switch" role="group" aria-label="Language switcher">
          <svg class="nx-lang-globe" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          <button type="button" class="nx-lang-btn${isEn ? '' : ' is-active'}" data-lang-btn="vi" aria-pressed="${isEn ? 'false' : 'true'}">VI</button>
          <span class="nx-lang-sep" aria-hidden="true">/</span>
          <button type="button" class="nx-lang-btn${isEn ? ' is-active' : ''}" data-lang-btn="en" aria-pressed="${isEn ? 'true' : 'false'}">EN</button>
        </div>
        <button type="button" class="dfs-rfq-nav-btn" data-rfq-open aria-label="${isEn ? 'Open RFQ cart' : 'Mở giỏ yêu cầu báo giá'}" title="RFQ">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5" fill="currentColor" stroke="none"></circle><circle cx="17" cy="20" r="1.5" fill="currentColor" stroke="none"></circle><path d="M2.5 3.5h3l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.5a1.5 1.5 0 0 0 1.46-1.16L20.8 7.5H6.3"></path></svg>
          <span class="dfs-rfq-badge is-zero" data-rfq-badge>0</span>
        </button>
        <a href="/index.html?modal=survey#contact" class="nx-btn nx-btn--primary nx-btn--sm">
          <span class="nx-cta-full" data-i18n="nav.quote_full">${isEn ? 'Request Quote' : 'Liên hệ báo giá'}</span><span class="nx-cta-short" data-i18n="nav.quote_short">${isEn ? 'Quote' : 'Báo giá'}</span>
        </a>
        <button type="button" class="nx-menu-toggle" id="nav-mobile-toggle" aria-expanded="false" aria-controls="mobile-nav-panel" aria-label="${isEn ? 'Open navigation menu' : 'Mở menu điều hướng'}">
          <svg class="nx-ico-menu" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true">
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="18" x2="20" y2="18"></line>
          </svg>
          <svg class="nx-ico-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18"></line>
            <line x1="18" y1="6" x2="6" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>

    <div class="nx-mega nx-mega--split" id="mega-products-panel">
      <div class="nx-container">
        <div class="nx-axis-mega">
          <div class="nx-axis-sidebar" role="tablist" aria-label="${isEn ? 'Product categories' : 'Phân nhóm sản phẩm'}">
            <button type="button" class="nx-axis-tab is-active" data-axis-tab="prod-cat" role="tab" aria-selected="true" data-i18n="mega.prod.tab_cat">${isEn ? 'Product Categories' : 'Danh mục sản phẩm'}</button>
            <button type="button" class="nx-axis-tab" data-axis-tab="prod-col" role="tab" aria-selected="false" data-i18n="mega.prod.tab_col">${isEn ? 'Turnkey Bundles' : 'Combo Giải pháp ghép sẵn'}</button>
          </div>
          <div class="nx-axis-main">
            <div class="nx-axis-pane is-active" data-axis-pane="prod-cat">
              <div class="nx-axis-pane-header">
                <h3 data-i18n="mega.prod.cat_title">Danh mục giải pháp &amp; thiết bị</h3>
                <p data-i18n="mega.prod.cat_desc">Phần mềm DFS kết hợp thiết bị chính hãng của 8 đối tác công nghiệp</p>
              </div>
              <ul class="nx-axis-cats">
                <li><a href="/Products.html?cat=software#catalog" data-i18n="mega.prod.c1">Phần mềm DFS Smart Factory</a></li>
                <li><a href="/Products.html?cat=edge#catalog" data-i18n="mega.prod.c2">Edge Computing &amp; IIoT Gateway</a></li>
                <li><a href="/Products.html?cat=panel#catalog" data-i18n="mega.prod.c3">Màn hình công nghiệp &amp; Panel PC</a></li>
                <li><a href="/Products.html?cat=vision#catalog" data-i18n="mega.prod.c4">Thị giác máy AI Vision &amp; Đọc mã DPM</a></li>
                <li><a href="/Products.html?cat=aidc#catalog" data-i18n="mega.prod.c5">Máy quét mã vạch, PDA &amp; UHF RFID</a></li>
                <li><a href="/Products.html?cat=printer#catalog" data-i18n="mega.prod.c6">Máy in nhãn công nghiệp chuẩn GS1</a></li>
                <li><a href="/Products.html?cat=energy#catalog" data-i18n="mega.prod.c7">Đồng hồ năng lượng EMS &amp; Cảm biến</a></li>
                <li><a href="/Products.html?cat=network#catalog" data-i18n="mega.prod.c8">Thiết bị Mạng công nghiệp (Network)</a></li>
                <li><a href="/Products.html?cat=remote_io#catalog" data-i18n="mega.prod.c9">Remote I/O &amp; DAQ</a></li>
              </ul>
            </div>
            <div class="nx-axis-pane" data-axis-pane="prod-col">
              <div class="nx-axis-pane-header">
                <h3 data-i18n="mega.prod.col_title">Combo Giải pháp ghép sẵn</h3>
                <p data-i18n="mega.prod.col_desc">Các bộ giải pháp ghép sẵn Phần mềm DFS + Thiết bị đối tác theo bài toán thực tế</p>
              </div>
              <ul class="nx-axis-cats">
                <li><a href="/Products.html#bundles" data-i18n="mega.prod.b1">Trạm Truy xuất Nguồn gốc GS1 Đầu Chuyền</a></li>
                <li><a href="/Products.html#bundles" data-i18n="mega.prod.b2">Gói Giám sát Hiệu suất OEE &amp; Năng lượng EMS</a></li>
                <li><a href="/Products.html#bundles" data-i18n="mega.prod.b3">Trạm Kiểm tra Ngoại quan Edge AI (AOI)</a></li>
                <li><a href="/Products.html#bundles" data-i18n="mega.prod.b4">Trạm Thao tác Phòng sạch &amp; Hồ sơ lô eBR</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="nx-mega nx-mega--split" id="mega-solutions-panel">
      <div class="nx-container">
        <div class="nx-axis-mega">
          <div class="nx-axis-sidebar" role="tablist" aria-label="${isEn ? 'Solutions' : 'Phân nhóm giải pháp'}">
            <button type="button" class="nx-axis-tab is-active" data-axis-tab="sol-mod" role="tab" aria-selected="true" data-i18n="mega.sol.tab_mod">Giải pháp theo phân hệ</button>
            <button type="button" class="nx-axis-tab" data-axis-tab="sol-ind" role="tab" aria-selected="false" data-i18n="mega.sol.tab_ind">Giải pháp theo ngành</button>
          </div>
          <div class="nx-axis-main">
            <div class="nx-axis-pane is-active" data-axis-pane="sol-mod">
              <div class="nx-axis-pane-header">
                <h3 data-i18n="mega.sol.mod_title">Giải pháp theo phân hệ</h3>
                <p data-i18n="mega.sol.mod_desc">Triển khai theo từng phân hệ, ưu tiên xử lý điểm nghẽn trước</p>
              </div>
              <ul class="nx-axis-cats">
                <li><a href="/index.html?sol=mes_core#solutions" data-i18n="mega.sol.m1">Quản lý Lệnh &amp; Điều độ (MES Core / WIP)</a></li>
                <li><a href="/index.html?sol=oee#solutions" data-i18n="mega.sol.m2">Giám sát Hiệu suất Thiết bị (OEE)</a></li>
                <li><a href="/index.html?sol=pdm#solutions" data-i18n="mega.sol.m3">Bảo trì tiên đoán (Predictive Maintenance)</a></li>
                <li><a href="/index.html?sol=traceability#solutions" data-i18n="mega.sol.m4">Truy xuất Nguồn gốc (Traceability)</a></li>
                <li><a href="/index.html?sol=scada_iiot#solutions" data-i18n="mega.sol.m5">Giám sát &amp; Kết nối (SCADA / IIoT)</a></li>
                <li><a href="/index.html?sol=edge_ai#solutions" data-i18n="mega.sol.m6">Giải pháp Edge AI (Vision · HSE)</a></li>
                <li><a href="/index.html?sol=wms_asrs#solutions" data-i18n="mega.sol.m7">Kho thông minh (WMS &amp; ASRS)</a></li>
                <li><a href="/index.html?sol=ems#solutions" data-i18n="mega.sol.m8">Quản lý Năng lượng (EMS / ESG)</a></li>
              </ul>
            </div>
            <div class="nx-axis-pane" data-axis-pane="sol-ind">
              <div class="nx-axis-pane-header">
                <h3 data-i18n="mega.sol.ind_title">Giải pháp theo ngành công nghiệp</h3>
                <p data-i18n="mega.sol.ind_desc">Áp dụng quy trình vận hành, truy xuất và hồ sơ audit theo đặc thù từng ngành</p>
              </div>
              <ul class="nx-axis-cats">
                <li><a href="/index.html?filter=electronics#cases" data-i18n="mega.sol.i1">Điện tử &amp; Lắp ráp SMT</a></li>
                <li><a href="/index.html?filter=electronics#cases" data-i18n="mega.sol.i2">Cơ khí chính xác &amp; Ô tô</a></li>
                <li><a href="/index.html?filter=fnb#cases" data-i18n="mega.sol.i3">Thực phẩm &amp; Đồ uống (F&amp;B)</a></li>
                <li><a href="/index.html?filter=fnb#cases" data-i18n="mega.sol.i4">Nông thủy sản xuất khẩu</a></li>
                <li><a href="/index.html?filter=pharma#cases" data-i18n="mega.sol.i5">Dược phẩm &amp; Y tế GMP</a></li>
                <li><a href="/index.html?filter=pharma#cases" data-i18n="mega.sol.i6">Mỹ phẩm &amp; Hóa mỹ phẩm</a></li>
                <li><a href="/index.html#cases" data-i18n="mega.sol.i7">Bao bì, Nhựa &amp; Ép phun</a></li>
                <li><a href="/index.html#cases" data-i18n="mega.sol.i8">Dệt may &amp; Da giày</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <nav class="nx-mobile-nav" id="mobile-nav-panel" aria-label="${isEn ? 'Mobile navigation menu' : 'Menu điều hướng di động'}">
      <div class="nx-mob-inner">
        <div class="nx-mob-group">
          <button type="button" class="nx-mob-trigger" aria-expanded="false" aria-controls="mob-solutions-sub">
            <span data-i18n="nav.solutions">${isEn ? 'Solutions' : 'Giải pháp'}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="nx-mob-sub" id="mob-solutions-sub">
            <div class="nx-mob-sub-title" data-i18n="mega.sol.tab_mod">Giải pháp theo phân hệ</div>
            <ul>
              <li><a href="/index.html?sol=mes_core#solutions" data-i18n="mega.sol.m1">Quản lý Lệnh &amp; Điều độ (MES Core / WIP)</a></li>
              <li><a href="/index.html?sol=oee#solutions" data-i18n="mega.sol.m2">Giám sát Hiệu suất Thiết bị (OEE)</a></li>
              <li><a href="/index.html?sol=pdm#solutions" data-i18n="mega.sol.m3">Bảo trì tiên đoán (Predictive Maintenance)</a></li>
              <li><a href="/index.html?sol=traceability#solutions" data-i18n="mega.sol.m4">Truy xuất Nguồn gốc (Traceability)</a></li>
              <li><a href="/index.html?sol=scada_iiot#solutions" data-i18n="mega.sol.m5">Giám sát &amp; Kết nối (SCADA / IIoT)</a></li>
              <li><a href="/index.html?sol=edge_ai#solutions" data-i18n="mega.sol.m6">Giải pháp Edge AI (Vision · HSE)</a></li>
              <li><a href="/index.html?sol=wms_asrs#solutions" data-i18n="mega.sol.m7">Kho thông minh (WMS &amp; ASRS)</a></li>
              <li><a href="/index.html?sol=ems#solutions" data-i18n="mega.sol.m8">Quản lý Năng lượng (EMS / ESG)</a></li>
            </ul>
          </div>
        </div>
        <div class="nx-mob-group">
          <button type="button" class="nx-mob-trigger is-current-page" aria-expanded="false" aria-controls="mob-products-sub">
            <span data-i18n="nav.products">${isEn ? 'Products' : 'Sản phẩm'}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="nx-mob-sub" id="mob-products-sub">
            <div class="nx-mob-sub-title" data-i18n="mega.prod.tab_cat">Danh mục sản phẩm</div>
            <ul>
              <li><a href="/Products.html?cat=software#catalog" data-i18n="mega.prod.c1">Phần mềm DFS Smart Factory</a></li>
              <li><a href="/Products.html?cat=edge#catalog" data-i18n="mega.prod.c2">Edge Computing &amp; IIoT Gateway</a></li>
              <li><a href="/Products.html?cat=panel#catalog" data-i18n="mega.prod.c3">Màn hình công nghiệp &amp; Panel PC</a></li>
              <li><a href="/Products.html?cat=vision#catalog" data-i18n="mega.prod.c4">Thị giác máy AI Vision &amp; Đọc mã DPM</a></li>
              <li><a href="/Products.html?cat=aidc#catalog" data-i18n="mega.prod.c5">Máy quét mã vạch, PDA &amp; UHF RFID</a></li>
              <li><a href="/Products.html?cat=printer#catalog" data-i18n="mega.prod.c6">Máy in nhãn công nghiệp chuẩn GS1</a></li>
              <li><a href="/Products.html?cat=energy#catalog" data-i18n="mega.prod.c7">Đồng hồ năng lượng EMS &amp; Cảm biến</a></li>
              <li><a href="/Products.html?cat=network#catalog" data-i18n="mega.prod.c8">Thiết bị Mạng công nghiệp (Network)</a></li>
              <li><a href="/Products.html?cat=remote_io#catalog" data-i18n="mega.prod.c9">Remote I/O &amp; DAQ</a></li>
            </ul>
            <a href="/Products.html#bundles" class="nx-mob-all">${isEn ? 'View Turnkey Bundles →' : 'Xem Combo Giải pháp ghép sẵn →'}</a>
          </div>
        </div>
        <a href="/Products.html#partner-strip-section" class="nx-mob-link" data-i18n="nav.partners">${isEn ? 'Partners' : 'Đối tác'}</a>
        <a href="/index.html#cases" class="nx-mob-link" data-i18n="nav.cases">${isEn ? 'Case Studies' : 'Dự án'}</a>
        <a href="/index.html#about" class="nx-mob-link" data-i18n="nav.about">${isEn ? 'About Us' : 'Về chúng tôi'}</a>
      </div>
    </nav>
  </header>`;
}

function renderFooterHtml(lang) {
  const isEn = lang === 'en';
  return `<footer class="nx-footer" id="site-footer">
    <div class="nx-container">
      <div class="nx-footer-grid">
        <div>
          <h3 class="nx-footer-heading" data-i18n="footer.col1">Phần mềm &amp; Thiết bị</h3>
          <ul>
            <li><a href="/Products.html?cat=software#catalog" data-i18n="footer.c1.l1">Phần mềm DFS MES / Trace / EMS</a></li>
            <li><a href="/Products.html?cat=edge#catalog" data-i18n="footer.c1.l2">Edge Computing &amp; IIoT Gateway</a></li>
            <li><a href="/Products.html?cat=panel#catalog" data-i18n="footer.c1.l3">Màn hình công nghiệp &amp; Panel PC</a></li>
            <li><a href="/Products.html?cat=vision#catalog" data-i18n="footer.c1.l4">AI Vision, Máy quét PDA &amp; In GS1</a></li>
            <li><a href="/Products.html?cat=energy#catalog" data-i18n="footer.c1.l5">Đồng hồ năng lượng EMS &amp; Cảm biến</a></li>
            <li><a href="/Products.html?cat=network#catalog" data-i18n="footer.c1.l6">Thiết bị Mạng công nghiệp (Network)</a></li>
            <li><a href="/Products.html?cat=remote_io#catalog" data-i18n="footer.c1.l7">Remote I/O &amp; DAQ</a></li>
          </ul>
        </div>
        <div>
          <h3 class="nx-footer-heading" data-i18n="footer.col2">Giải pháp &amp; Ngành</h3>
          <ul>
            <li><a href="/index.html?sol=mes_core#solutions" data-i18n="footer.c2.l1">Nhà máy không giấy tờ</a></li>
            <li><a href="/index.html?filter=electronics#cases" data-i18n="footer.c2.l2">Điện tử &amp; Cơ khí</a></li>
            <li><a href="/index.html?filter=fnb#cases" data-i18n="footer.c2.l3">Thực phẩm &amp; Đồ uống</a></li>
            <li><a href="/index.html?filter=pharma#cases" data-i18n="footer.c2.l4">Dược phẩm GMP</a></li>
            <li><a href="/index.html?sol=ems#solutions" data-i18n="footer.c2.l5">Quản lý năng lượng (EMS)</a></li>
            <li><a href="/Products.html#bundles" data-i18n="footer.c2.l6">Combo Phần mềm + Thiết bị</a></li>
          </ul>
        </div>
        <div>
          <h3 class="nx-footer-heading" data-i18n="footer.col3">Khám phá</h3>
          <ul>
            <li><a href="/index.html#cases" data-i18n="footer.c3.l1">Case study thực tế</a></li>
            <li><a href="/index.html?modal=demo#contact" data-i18n="footer.c3.l3">Đặt lịch Demo 1-1</a></li>
          </ul>
        </div>
        <div>
          <h3 class="nx-footer-heading" data-i18n="footer.col4">Công ty &amp; Đối tác</h3>
          <ul>
            <li><a href="/index.html#about" data-i18n="footer.c4.l1">Về DFS</a></li>
            <li><a href="/BrandSystem.html" data-i18n="footer.c4.l2">Hệ thống nhận diện (Brand Guide)</a></li>
            <li><a href="/Products.html#partner-strip-section" data-i18n="footer.c4.l3">Hệ sinh thái 8 Đối tác</a></li>
            <li><a href="#main-content" data-rfq-open data-i18n="footer.c4.l4">Mở Giỏ báo giá RFQ</a></li>
          </ul>
        </div>
        <div>
          <h3 class="nx-footer-heading" data-i18n="footer.col5">Liên hệ</h3>
          <ul>
            <li><a href="tel:+84000000000" data-site-bind="hotlineHref" data-site-bind-text="true">(+84) 000 000 000</a></li>
            <li><a href="mailto:hello@dfs.vn" data-site-bind="emailHref" data-site-bind-text="true">hello@dfs.vn</a></li>
            <li><a href="https://zalo.me/" target="_blank" rel="noopener noreferrer" data-site-bind="zaloHref">Zalo Kỹ thuật</a></li>
            <li><a href="/index.html?modal=survey#contact" data-i18n="footer.c5.survey">Đăng ký khảo sát</a></li>
          </ul>
        </div>
      </div>
      <div class="nx-footer-bottom">
        <div data-i18n="footer.copyright"><strong>DFS (Digital Factory Solutions)</strong> | Phần mềm MES &amp; Tự động hóa dữ liệu nhà máy. © 2026</div>
        <a href="#main-content" style="font-weight:600;" data-i18n="footer.back_top">${isEn ? 'Back to top ↑' : 'Lên đầu trang ↑'}</a>
      </div>
    </div>
  </footer>`;
}

function renderSharedHeadLinks() {
  return `<link rel="icon" href="/assets/favicon.svg?v=${VERSION_ASSETS.favicon}" type="image/svg+xml" sizes="any" />
  <link rel="icon" href="/assets/favicon-32x32.png?v=${VERSION_ASSETS.favicon}" type="image/png" sizes="32x32" />
  <link rel="icon" href="/favicon.ico?v=${VERSION_ASSETS.favicon}" sizes="32x32" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png?v=${VERSION_ASSETS.favicon}" />
  <meta name="theme-color" content="#262626" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/dfs-core.css?v=${VERSION_ASSETS.coreCss}" />
  <link rel="stylesheet" href="/assets/css/product-detail.css?v=${VERSION_ASSETS.detailCss}" />`;
}

function renderCommonClientScript(productPayload, lang) {
  const safePayload = productPayload ? safeJsonLd(productPayload) : 'null';
  return `<script src="/assets/data/site-config.js?v=${VERSION_ASSETS.siteConfig}"></script>
  <script src="/assets/js/dfs-a11y.js?v=${VERSION_ASSETS.a11y}"></script>
  <script src="/assets/js/dfs-rfq.js?v=${VERSION_ASSETS.rfq}"></script>
  <script src="/assets/js/i18n.js?v=${VERSION_ASSETS.i18n}"></script>
  <script>
    (function () {
      'use strict';
      var currentLang = ${safeJsonLd(lang)};
      var productItem = ${safePayload};
      var rfq = window.DFS_RFQ;

      /* Language toggle navigates between SSR VI & SSR EN URLs */
      document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          var targetLang = btn.getAttribute('data-lang-btn');
          if (targetLang !== 'vi' && targetLang !== 'en') return;
          if (targetLang === currentLang) return;
          e.stopImmediatePropagation();
          try { localStorage.setItem('dfs_lang_manual', targetLang); } catch (_) {}
          var url = new URL(window.location.href);
          if (targetLang === 'en') url.searchParams.set('lang', 'en');
          else url.searchParams.delete('lang');
          url.searchParams.delete('refresh');
          window.location.href = url.pathname + url.search + url.hash;
        }, true);
      });

      /* RFQ actions */
      function syncRfqButtons() {
        if (!rfq || typeof rfq.hasItem !== 'function') return;
        var toggleBtn = document.getElementById('btn-toggle-rfq');
        if (toggleBtn && productItem) {
          var inCart = rfq.hasItem(productItem.sku);
          toggleBtn.classList.toggle('is-in-cart', inCart);
          toggleBtn.textContent = inCart
            ? (currentLang === 'en' ? '✓ In RFQ Cart' : '✓ Đã trong Giỏ RFQ')
            : (currentLang === 'en' ? '+ Add to RFQ Cart' : '+ Thêm vào Giỏ RFQ');
        }
        document.querySelectorAll('[data-rfq-sku]').forEach(function (btn) {
          var sku = btn.getAttribute('data-rfq-sku');
          var inCart = rfq.hasItem(sku);
          btn.classList.toggle('is-in-cart', inCart);
          btn.textContent = inCart
            ? (currentLang === 'en' ? '✓ In RFQ' : '✓ Đã thêm RFQ')
            : (currentLang === 'en' ? '+ Add RFQ' : '+ Báo giá RFQ');
        });
      }

      var quoteNowBtn = document.getElementById('btn-quote-now');
      if (quoteNowBtn && productItem) {
        quoteNowBtn.addEventListener('click', function () {
          if (!rfq) return;
          if (!rfq.hasItem(productItem.sku)) {
            rfq.addItem(productItem);
          }
          rfq.openDrawer();
        });
      }

      var toggleRfqBtn = document.getElementById('btn-toggle-rfq');
      if (toggleRfqBtn && productItem) {
        toggleRfqBtn.addEventListener('click', function () {
          if (!rfq) return;
          var added = rfq.toggleItem(productItem);
          if (typeof rfq.showToast === 'function') {
            rfq.showToast(added
              ? (currentLang === 'en' ? 'Added ' + productItem.sku + ' to RFQ cart.' : 'Đã thêm ' + productItem.sku + ' vào Giỏ báo giá RFQ.')
              : (currentLang === 'en' ? 'Removed ' + productItem.sku + ' from RFQ cart.' : 'Đã bỏ ' + productItem.sku + ' khỏi Giỏ RFQ.'));
          }
        });
      }

      document.addEventListener('click', function (e) {
        var rBtn = e.target && e.target.closest ? e.target.closest('[data-rfq-sku]') : null;
        if (!rBtn || !rfq) return;
        e.preventDefault();
        var itemData = {
          sku: rBtn.getAttribute('data-rfq-sku'),
          name: rBtn.getAttribute('data-rfq-name') || rBtn.getAttribute('data-rfq-sku'),
          brandName: rBtn.getAttribute('data-rfq-brand') || 'DFS',
          type: rBtn.getAttribute('data-rfq-type') || 'hardware'
        };
        var added = rfq.toggleItem(itemData);
        if (typeof rfq.showToast === 'function') {
          rfq.showToast(added
            ? (currentLang === 'en' ? 'Added ' + itemData.sku + ' to RFQ cart.' : 'Đã thêm ' + itemData.sku + ' vào Giỏ báo giá RFQ.')
            : (currentLang === 'en' ? 'Removed ' + itemData.sku + ' from RFQ cart.' : 'Đã bỏ ' + itemData.sku + ' khỏi Giỏ RFQ.'));
        }
      });

      var copyBtn = document.getElementById('btn-copy-url');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var shareUrl = window.location.origin + window.location.pathname + (currentLang === 'en' ? '?lang=en' : '');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).then(function () {
              if (rfq && typeof rfq.showToast === 'function') {
                rfq.showToast(currentLang === 'en' ? 'Product link copied.' : 'Đã sao chép đường dẫn sản phẩm.');
              }
            }).catch(function () {});
          }
        });
      }

      window.addEventListener('dfs:rfqchange', syncRfqButtons);
      syncRfqButtons();

      /* Mega Menu & Mobile Navigation */
      var megaToggles = [
        { btn: document.getElementById('nav-products-btn'), panel: document.getElementById('mega-products-panel') },
        { btn: document.getElementById('nav-solutions-btn'), panel: document.getElementById('mega-solutions-panel') }
      ];
      function syncNotch(sidebar, activeTab) {
        if (!sidebar || !activeTab) return;
        sidebar.style.setProperty('--notch-top', (activeTab.offsetTop + activeTab.offsetHeight / 2 - 8) + 'px');
      }
      function closeMega() {
        megaToggles.forEach(function (m) {
          if (m.panel && m.btn) {
            m.panel.classList.remove('is-open');
            m.btn.classList.remove('is-active');
            m.btn.setAttribute('aria-expanded', 'false');
          }
        });
      }
      megaToggles.forEach(function (m) {
        if (!m.btn || !m.panel) return;
        m.btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var isOpen = m.panel.classList.contains('is-open');
          closeMega();
          if (!isOpen) {
            m.panel.classList.add('is-open');
            m.btn.classList.add('is-active');
            m.btn.setAttribute('aria-expanded', 'true');
            setTimeout(function () {
              syncNotch(m.panel.querySelector('.nx-axis-sidebar'), m.panel.querySelector('.nx-axis-tab.is-active'));
            }, 10);
          }
        });
      });

      var mobBtn = document.getElementById('nav-mobile-toggle');
      var mobNav = document.getElementById('mobile-nav-panel');
      var headerEl = document.querySelector('.nx-header');
      function closeMobileNav() {
        if (!mobBtn || !mobNav) return;
        mobNav.classList.remove('is-open');
        mobBtn.classList.remove('is-open');
        mobBtn.setAttribute('aria-expanded', 'false');
      }
      if (mobBtn && mobNav) {
        mobBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var willOpen = !mobNav.classList.contains('is-open');
          closeMega();
          if (willOpen) {
            if (headerEl) {
              var b = Math.max(64, Math.ceil(headerEl.getBoundingClientRect().bottom));
              mobNav.style.maxHeight = 'calc(100dvh - ' + b + 'px)';
            }
            mobNav.classList.add('is-open');
            mobBtn.classList.add('is-open');
            mobBtn.setAttribute('aria-expanded', 'true');
          } else {
            closeMobileNav();
          }
        });
        mobNav.querySelectorAll('.nx-mob-trigger').forEach(function (trig) {
          trig.addEventListener('click', function (e) {
            e.stopPropagation();
            var sub = document.getElementById(trig.getAttribute('aria-controls'));
            var willExpand = trig.getAttribute('aria-expanded') !== 'true';
            mobNav.querySelectorAll('.nx-mob-trigger').forEach(function (other) {
              var otherSub = document.getElementById(other.getAttribute('aria-controls'));
              other.setAttribute('aria-expanded', 'false');
              if (otherSub) otherSub.classList.remove('is-open');
            });
            if (willExpand && sub) {
              trig.setAttribute('aria-expanded', 'true');
              sub.classList.add('is-open');
            }
          });
        });
        window.addEventListener('resize', function () { if (window.innerWidth >= 1000) closeMobileNav(); });
      }

      document.addEventListener('click', function (e) {
        var inside = megaToggles.some(function (m) {
          return (m.panel && m.panel.contains(e.target)) || (m.btn && m.btn.contains(e.target));
        });
        if (!inside) closeMega();
        if (mobNav && mobBtn && !mobNav.contains(e.target) && !mobBtn.contains(e.target)) closeMobileNav();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeMega(); closeMobileNav(); }
      });

      document.querySelectorAll('.nx-axis-mega').forEach(function (megaBox) {
        var sidebar = megaBox.querySelector('.nx-axis-sidebar');
        var tabs = megaBox.querySelectorAll('[data-axis-tab]');
        var panes = megaBox.querySelectorAll('[data-axis-pane]');
        tabs.forEach(function (tab) {
          tab.addEventListener('click', function (e) {
            e.stopPropagation();
            var target = tab.getAttribute('data-axis-tab');
            tabs.forEach(function (t) {
              var act = t === tab;
              t.classList.toggle('is-active', act);
              t.setAttribute('aria-selected', String(act));
            });
            panes.forEach(function (p) {
              p.classList.toggle('is-active', p.getAttribute('data-axis-pane') === target);
            });
            syncNotch(sidebar, tab);
          });
        });
      });
    })();
  </script>`;
}

export function renderProductPageHtml({ item, catalog, relatedItems, lang = 'vi' }) {
  const isEn = lang === 'en';
  const brand = getBrandMeta(catalog, item.brandId);
  const category = getCategoryMeta(catalog, item.categoryId);
  const brandName = brand ? brand.name : 'DFS';
  const brandShort = brand ? brand.shortName || brand.name : 'DFS';
  const displayName = getLocalizedName(item, lang);
  const seoName = buildSeoProductName(item, brand, lang);
  const summary = getLocalizedSummary(item, lang);
  const metaDesc = buildMetaDescription(item, brand, category, lang);

  const slugEnc = encodeURIComponent(item.slug);
  const viUrl = `${SITE_ORIGIN}/products/${slugEnc}`;
  const enUrl = `${SITE_ORIGIN}/products/${slugEnc}?lang=en`;
  const canonicalUrl = isEn ? enUrl : viUrl;
  const ogImage = toAbsoluteUrl(item.image) || DEFAULT_OG_IMAGE;

  const pageTitle = isEn
    ? `${seoName} | DFS Industrial Equipment`
    : `${seoName} | Thiết bị & Giải pháp DFS`;

  const jsonLdBlocks = renderProductJsonLd({ item, brand, category, lang, canonicalUrl })
    .map((schema) => `<script type="application/ld+json">${safeJsonLd(schema)}</script>`)
    .join('\n  ');

  const safeImg = normalizeAssetUrl(item.image);
  const mediaHtml = safeImg
    ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(seoName)}" loading="eager" decoding="async" />`
    : renderTechPlaceholderSvg(item.categoryId, item.sku);

  const safeBrandLogo = brand && brand.logo ? normalizeAssetUrl(brand.logo) : '';
  const brandLogoHtml = safeBrandLogo
    ? `<img src="${escapeHtml(safeBrandLogo)}" alt="${escapeHtml(brandName)}" />`
    : '';

  const headlineSpecs = getHeadlineSpecs(item);
  const highlightsHtml = headlineSpecs.length > 0
    ? `<div class="dfs-pd-highlights">${headlineSpecs.map((sp) => `<div class="dfs-pd-highlight"><span class="dfs-pd-highlight-label">${escapeHtml(sp.label)}</span><span class="dfs-pd-highlight-val">${escapeHtml(sp.value)}</span></div>`).join('')}</div>`
    : '';

  const hasValidPrice = typeof item.price === 'number' && Number.isFinite(item.price) && item.price > 0;
  const priceDisplay = hasValidPrice
    ? `${new Intl.NumberFormat(isEn ? 'en-US' : 'vi-VN').format(item.price)} VND`
    : (isEn ? 'Contact for Project Quote' : 'Liên hệ báo giá dự án');

  const safeDsUrl = isSafeDatasheetUrl(item.datasheetUrl) ? normalizeAssetUrl(item.datasheetUrl) : '';
  const dsLabel = item.brandId === 'dfs'
    ? (isEn ? 'View Solution Architecture ↗' : 'Xem kiến trúc giải pháp trên DFS ↗')
    : (isEn ? 'Download Official Datasheet PDF ↗' : 'Xem / Tải Datasheet gốc (PDF) ↗');

  /* Spec groups or fallback flat specs */
  let specsHtml = '';
  const validGroups = Array.isArray(item.specGroups)
    ? item.specGroups.filter((grp) => grp && Array.isArray(grp.items) && grp.items.some((r) => r && (r.label || r.value)))
    : [];
  if (validGroups.length > 0) {
    specsHtml = `<div class="dfs-spec-groups">${validGroups.map((grp) => {
      const rows = grp.items
        .filter((r) => r && (r.label || r.value))
        .map((sp) => `<tr><th scope="row">${escapeHtml(sp.label)}</th><td>${escapeHtml(sp.value)}</td></tr>`)
        .join('');
      return `<div class="dfs-spec-group">${grp.group ? `<div class="dfs-spec-group-title">${escapeHtml(grp.group)}</div>` : ''}<div class="dfs-spec-table-wrap"><table class="dfs-spec-table"><tbody>${rows}</tbody></table></div></div>`;
    }).join('')}</div>`;
  } else if (Array.isArray(item.specs) && item.specs.length > 0) {
    const rows = item.specs
      .filter((r) => r && (r.label || r.value))
      .map((sp) => `<tr><th scope="row">${escapeHtml(sp.label)}</th><td>${escapeHtml(sp.value)}</td></tr>`)
      .join('');
    specsHtml = `<div class="dfs-spec-groups"><div class="dfs-spec-group"><div class="dfs-spec-group-title">${isEn ? 'Key Specifications' : 'Thông số chính'}</div><div class="dfs-spec-table-wrap"><table class="dfs-spec-table"><tbody>${rows}</tbody></table></div></div></div>`;
  }

  const integrationText = typeof item.dfsIntegration === 'string' ? item.dfsIntegration.trim() : '';
  const apps = Array.isArray(item.applications)
    ? item.applications.map((a) => String(a || '').trim()).filter(Boolean)
    : [];
  const sols = Array.isArray(item.solutions) ? item.solutions : [];
  const hasAside = Boolean(integrationText || apps.length > 0 || sols.length > 0);

  const asideHtml = hasAside
    ? `<aside class="dfs-pd-aside">
        ${integrationText ? `<div class="dfs-detail-integration"><strong>${isEn ? 'DFS Software Integration' : 'Tích hợp với Phần mềm DFS'}</strong>${escapeHtml(integrationText)}</div>` : ''}
        ${apps.length > 0 ? `<div class="dfs-pd-side-card"><h3>${isEn ? 'Typical Factory Applications' : 'Ứng dụng thực tế tại nhà máy'}</h3><ul class="dfs-pd-apps-list">${apps.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul></div>` : ''}
        ${sols.length > 0 ? `<div class="dfs-pd-side-card"><h3>${isEn ? 'Compatible DFS Solution Modules' : 'Phân hệ giải pháp tương thích'}</h3><div class="dfs-bundle-skus">${sols.map((sid) => {
          const sm = getSolutionMeta(catalog, sid);
          const sHref = `/Products.html?sol=${encodeURIComponent(sid)}${isEn ? '&lang=en' : ''}#catalog`;
          return `<a class="dfs-bundle-sku-btn" href="${sHref}">${escapeHtml(sm ? sm.name : sid)} →</a>`;
        }).join('')}</div></div>` : ''}
      </aside>`
    : '';

  const relatedHtml = Array.isArray(relatedItems) && relatedItems.length > 0
    ? `<section class="dfs-pd-section">
        <div class="nx-container">
          <div class="dfs-pd-section-head">
            <span class="nx-kicker">${isEn ? 'Related Equipment' : 'Sản phẩm liên quan'}</span>
            <h2>${isEn ? 'Compare Similar Devices & Software' : 'Thiết bị & Phần mềm tương tự'}</h2>
            <p>${isEn ? 'Explore compatible industrial models from our partner ecosystem.' : 'Tham khảo thêm các mã cùng nhóm thiết bị hoặc cùng hãng đối tác chính hãng.'}</p>
          </div>
          <div class="dfs-pd-related-grid">
            ${relatedItems.map((rel) => {
              const rBrand = getBrandMeta(catalog, rel.brandId);
              const rCat = getCategoryMeta(catalog, rel.categoryId);
              const rName = getLocalizedName(rel, lang);
              const rUrl = `/products/${encodeURIComponent(rel.slug)}${isEn ? '?lang=en' : ''}`;
              const rImg = normalizeAssetUrl(rel.image);
              const rMedia = rImg
                ? `<img src="${escapeHtml(rImg)}" alt="${escapeHtml(rName)}" loading="lazy" />`
                : renderTechPlaceholderSvg(rel.categoryId, rel.sku);
              const rLogo = rBrand && rBrand.logo ? normalizeAssetUrl(rBrand.logo) : '';
              return `<article class="dfs-item-card">
                <div class="dfs-item-top">
                  <div class="dfs-item-brand">${rLogo ? `<img src="${escapeHtml(rLogo)}" alt="${escapeHtml(rBrand.name)}" loading="lazy" />` : `<span>${escapeHtml(rBrand ? rBrand.shortName : 'DFS')}</span>`}</div>
                  <span class="dfs-tier-badge">${escapeHtml(rel.brandId === 'dfs' ? 'DFS SOFTWARE' : ((rBrand && rBrand.tier) || 'Partner'))}</span>
                </div>
                <a class="dfs-item-media" href="${rUrl}" aria-label="${escapeHtml(rName)}">${rMedia}</a>
                <div class="dfs-item-sku-row">
                  <span class="dfs-item-sku">${escapeHtml(rel.sku)}</span>
                  <span class="dfs-item-cat-tag">${escapeHtml(rCat ? rCat.shortName : '')}</span>
                </div>
                <h3><a href="${rUrl}">${escapeHtml(rName)}</a></h3>
                <div class="dfs-item-footer">
                  <a href="${rUrl}" class="nx-btn nx-btn--secondary nx-btn--compact">${isEn ? 'Specs' : 'Chi tiết'}</a>
                  <button type="button" class="dfs-rfq-toggle-btn" data-rfq-sku="${escapeHtml(rel.sku)}" data-rfq-name="${escapeHtml(rName)}" data-rfq-brand="${escapeHtml(rBrand ? rBrand.name : 'DFS')}" data-rfq-type="${rel.brandId === 'dfs' ? 'software' : 'hardware'}">${isEn ? '+ Add RFQ' : '+ Báo giá RFQ'}</button>
                </div>
              </article>`;
            }).join('')}
          </div>
        </div>
      </section>`
    : '';

  const brandFilterHref = item.brandId === 'dfs'
    ? `/Products.html?cat=software${isEn ? '&lang=en' : ''}#catalog`
    : `/Products.html?brand=${encodeURIComponent(item.brandId)}${isEn ? '&lang=en' : ''}#catalog`;
  const catFilterHref = category
    ? `/Products.html?cat=${encodeURIComponent(category.id)}${isEn ? '&lang=en' : ''}#catalog`
    : `/Products.html${isEn ? '?lang=en' : ''}#catalog`;

  const productRfqPayload = {
    sku: item.sku,
    name: displayName,
    brandName,
    type: item.brandId === 'dfs' ? 'software' : 'hardware'
  };

  return `<!DOCTYPE html>
<html lang="${lang}" data-ssr-lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDesc)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="alternate" hreflang="vi" href="${escapeHtml(viUrl)}" />
  <link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${escapeHtml(viUrl)}" />
  <meta property="og:type" content="product" />
  <meta property="og:locale" content="${isEn ? 'en_US' : 'vi_VN'}" />
  <meta property="og:site_name" content="DFS — Digital Factory Solutions" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:title" content="${escapeHtml(pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(metaDesc)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(metaDesc)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
  ${jsonLdBlocks}
  ${renderSharedHeadLinks()}
</head>
<body>
  ${renderHeaderHtml(lang)}

  <main id="main-content">
    <nav class="dfs-breadcrumb-bar" aria-label="Breadcrumb">
      <div class="nx-container">
        <ol class="dfs-breadcrumb">
          <li><a href="/index.html${isEn ? '?lang=en' : ''}">${isEn ? 'Home' : 'Trang chủ'}</a></li>
          <li><a href="/Products.html${isEn ? '?lang=en' : ''}">${isEn ? 'Products' : 'Sản phẩm'}</a></li>
          <li><a href="${brandFilterHref}">${escapeHtml(brandShort)}</a></li>
          <li aria-current="page">${escapeHtml(item.sku)}</li>
        </ol>
      </div>
    </nav>

    <section class="dfs-pd-hero">
      <div class="nx-container">
        <div class="dfs-pd-grid">
          <div class="dfs-pd-media-col">
            <div class="dfs-pd-media-box">
              ${mediaHtml}
            </div>
            <div class="dfs-pd-media-meta">
              <span class="dfs-pd-brand-chip">
                ${brandLogoHtml}
                <span>${escapeHtml(brandName)}</span>
              </span>
              <span class="dfs-tier-badge">${escapeHtml(item.brandId === 'dfs' ? 'DFS SOFTWARE' : ((brand && brand.tier) || 'Partner'))}</span>
            </div>
          </div>

          <div class="dfs-pd-info">
            <div class="dfs-pd-badges">
              <span class="dfs-pd-sku-badge">SKU: ${escapeHtml(item.sku)}</span>
              ${item.badge && String(item.badge).trim() ? `<span class="dfs-item-badge">${escapeHtml(String(item.badge).trim())}</span>` : ''}
              ${category ? `<a class="dfs-pd-cat-label" href="${catFilterHref}">${escapeHtml(category.name)}</a>` : ''}
            </div>

            <h1 class="dfs-pd-title">${escapeHtml(seoName)}</h1>
            ${summary ? `<p class="dfs-pd-summary">${escapeHtml(summary)}</p>` : ''}

            ${highlightsHtml}

            <div class="dfs-pd-quote-box">
              <div class="dfs-pd-price-row">
                <span class="dfs-pd-price-label">${isEn ? 'Project Pricing' : 'Giá dự án'}</span>
                <span class="dfs-pd-price-value">${escapeHtml(priceDisplay)}</span>
              </div>
              <p class="dfs-pd-price-sub">${isEn ? 'Genuine warranty, technical sizing support, and turnkey OT/IT integration with DFS software.' : 'Hàng chính hãng đầy đủ CO/CQ, hỗ trợ chọn cấu hình kỹ thuật và tích hợp đồng bộ phần mềm DFS.'}</p>
              <div class="dfs-pd-actions">
                <button type="button" class="nx-btn nx-btn--primary" id="btn-quote-now">${isEn ? 'Request Quote for SKU' : 'Yêu cầu báo giá mã này'}</button>
                <button type="button" class="nx-btn nx-btn--secondary" id="btn-toggle-rfq">${isEn ? '+ Add to RFQ Cart' : '+ Thêm vào Giỏ RFQ'}</button>
              </div>
            </div>

            <div class="dfs-pd-extra-links">
              ${safeDsUrl ? `<a class="dfs-pd-datasheet-link" href="${escapeHtml(safeDsUrl)}" target="_blank" rel="noopener noreferrer">${dsLabel}</a>` : ''}
              <button type="button" class="dfs-pd-copy-link" id="btn-copy-url">${isEn ? 'Copy product URL' : 'Sao chép đường dẫn'}</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="dfs-pd-section dfs-pd-section--alt" id="specs">
      <div class="nx-container">
        <div class="dfs-pd-section-head">
          <span class="nx-kicker">${isEn ? 'Technical Specifications' : 'Thông số kỹ thuật'}</span>
          <h2>${isEn ? `Detailed Datasheet — ${escapeHtml(item.sku)}` : `Bảng thông số chi tiết — ${escapeHtml(item.sku)}`}</h2>
          <p>${isEn ? 'Structured directly from manufacturer specifications for engineering evaluation.' : 'Dữ liệu kỹ thuật phục vụ tra cứu, thẩm định HSMT và thiết kế kiến trúc nhà máy.'}</p>
        </div>

        <div class="dfs-pd-details-grid${hasAside ? ' has-aside' : ''}">
          <div>
            ${specsHtml || `<p style="color:var(--nx-text-muted);margin:0;">${isEn ? 'Full specification sheet available via datasheet PDF or direct engineering request.' : 'Vui lòng tải Datasheet PDF hoặc liên hệ đội ngũ kỹ sư DFS để nhận thông số chi tiết.'}</p>`}
          </div>
          ${asideHtml}
        </div>
      </div>
    </section>

    ${relatedHtml}

    <section class="dfs-pd-section">
      <div class="nx-container">
        <div class="nx-cta">
          <div>
            <h2>${isEn ? 'Need BOM sizing for your production line?' : 'Cần tư vấn chọn cấu hình cho dây chuyền của bạn?'}</h2>
            <p>${isEn ? 'Send your RFQ cart or book a 1-day on-site survey with DFS OT/IT engineers.' : 'Gửi danh sách mã cần báo giá hoặc đặt lịch kỹ sư DFS khảo sát 1 ngày miễn phí tại xưởng.'}</p>
          </div>
          <div class="nx-cta-actions">
            <button type="button" class="nx-btn nx-btn--primary" data-rfq-open>${isEn ? 'Open RFQ Cart' : 'Mở Giỏ báo giá RFQ'}</button>
            <a href="/index.html?modal=survey#contact" class="nx-btn nx-btn--ghost-light">${isEn ? 'Book Factory Survey' : 'Đặt lịch khảo sát xưởng'}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${renderFooterHtml(lang)}
  ${renderCommonClientScript(productRfqPayload, lang)}
</body>
</html>`;
}

export function renderNotFoundPageHtml(slug, lang = 'vi') {
  const isEn = lang === 'en';
  const safeSlug = escapeHtml(slug || '');
  return `<!DOCTYPE html>
<html lang="${lang}" data-ssr-lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${isEn ? 'Product Not Found | DFS' : 'Không tìm thấy sản phẩm | DFS'}</title>
  <meta name="robots" content="noindex, follow" />
  ${renderSharedHeadLinks()}
</head>
<body>
  ${renderHeaderHtml(lang)}
  <main id="main-content">
    <div class="nx-container">
      <div class="dfs-pd-404">
        <div class="dfs-pd-404-code">HTTP 404 · ${isEn ? 'CATALOG' : 'DANH MỤC'}</div>
        <h1>${isEn ? 'Product not found or discontinued' : 'Không tìm thấy mã sản phẩm'}</h1>
        <p>${isEn ? `The product "${safeSlug}" does not exist or is no longer active in the DFS catalog.` : `Đường dẫn sản phẩm "${safeSlug}" không tồn tại hoặc đã tạm ngưng hiển thị trên hệ thống DFS.`}</p>
        <div class="dfs-pd-404-actions">
          <a href="/Products.html${isEn ? '?lang=en' : ''}#catalog" class="nx-btn nx-btn--primary">${isEn ? 'Browse All Products' : 'Xem toàn bộ danh mục'}</a>
          <a href="/index.html${isEn ? '?lang=en' : ''}" class="nx-btn nx-btn--secondary">${isEn ? 'Back to Home' : 'Về trang chủ'}</a>
        </div>
      </div>
    </div>
  </main>
  ${renderFooterHtml(lang)}
  ${renderCommonClientScript(null, lang)}
</body>
</html>`;
}

function formatIsoDate(dateStr, fallbackDate) {
  if (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateStr.trim())) {
    return dateStr.trim().slice(0, 10);
  }
  return fallbackDate;
}

export function renderSitemapXml(items) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    {
      loc: `${SITE_ORIGIN}/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '1.0',
      vi: `${SITE_ORIGIN}/?lang=vi`,
      en: `${SITE_ORIGIN}/?lang=en`,
      xDefault: `${SITE_ORIGIN}/`
    },
    {
      loc: `${SITE_ORIGIN}/Products.html`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
      vi: `${SITE_ORIGIN}/Products.html?lang=vi`,
      en: `${SITE_ORIGIN}/Products.html?lang=en`,
      xDefault: `${SITE_ORIGIN}/Products.html`
    }
  ];

  for (const item of items) {
    if (!item || !item.slug) continue;
    const loc = `${SITE_ORIGIN}/products/${encodeURIComponent(item.slug)}`;
    urls.push({
      loc,
      lastmod: formatIsoDate(item.updatedAt, today),
      changefreq: 'weekly',
      priority: '0.8',
      vi: loc,
      en: `${loc}?lang=en`,
      xDefault: loc
    });
  }

  const body = urls.map((u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${escapeHtml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    <xhtml:link rel="alternate" hreflang="vi" href="${escapeHtml(u.vi)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(u.en)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(u.xDefault)}" />
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
}

/**
 * Render crawlable SSR product cards for injection into Products.html #catalog-grid.
 */
export function renderProductsCatalogSsrHtml(items, catalog, lang = 'vi') {
  const isEn = lang === 'en';
  const visible = items.slice(0, 24);
  const cardsHtml = visible.map((it) => {
    const brand = getBrandMeta(catalog, it.brandId);
    const cat = getCategoryMeta(catalog, it.categoryId);
    const name = getLocalizedName(it, lang);
    const summary = getLocalizedSummary(it, lang);
    const href = `/products/${encodeURIComponent(it.slug)}${isEn ? '?lang=en' : ''}`;
    const safeImg = normalizeAssetUrl(it.image);
    const mediaHtml = safeImg
      ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(name)}" loading="lazy" />`
      : renderTechPlaceholderSvg(it.categoryId, it.sku);
    const specsHtml = getHeadlineSpecs(it)
      .map((sp) => `<span class="dfs-item-spec">${escapeHtml(sp.value)}</span>`)
      .join('');
    const solsHtml = (it.solutions || [])
      .map((sid) => {
        const sm = getSolutionMeta(catalog, sid);
        return `<span class="dfs-item-sol">${escapeHtml(sm ? sm.shortName : sid)}</span>`;
      })
      .join('');
    const tierBadge = it.brandId === 'dfs'
      ? '<span class="dfs-tier-badge">DFS SOFTWARE</span>'
      : `<span class="dfs-tier-badge">${escapeHtml((brand && brand.tier) || 'Partner')}</span>`;
    const customBadge = it.badge && String(it.badge).trim()
      ? `<span class="dfs-item-badge">${escapeHtml(String(it.badge).trim())}</span>`
      : '';
    const brandLogo = brand && brand.logo ? normalizeAssetUrl(brand.logo) : '';
    const brandLogoHtml = brandLogo
      ? `<img src="${escapeHtml(brandLogo)}" alt="${escapeHtml(brand.name)}" />`
      : `<span>${escapeHtml((brand && (brand.shortName || brand.name)) || 'DFS')}</span>`;

    return `<article class="dfs-item-card" data-card-sku="${escapeHtml(it.sku)}">
      <div class="dfs-item-top">
        <div class="dfs-item-brand">${brandLogoHtml}</div>
        <div class="dfs-item-badges">${customBadge}${tierBadge}</div>
      </div>
      <a class="dfs-item-media" href="${href}" aria-label="${escapeHtml((isEn ? 'View specs for ' : 'Xem thông số kỹ thuật ') + name)}">${mediaHtml}</a>
      <div class="dfs-item-sku-row">
        <span class="dfs-item-sku">${escapeHtml(it.sku)}</span>
        <span class="dfs-item-cat-tag">${escapeHtml(cat ? cat.shortName : '')}</span>
      </div>
      <h3><a href="${href}">${escapeHtml(name)}</a></h3>
      ${summary ? `<p class="dfs-item-summary">${escapeHtml(summary)}</p>` : ''}
      ${specsHtml ? `<div class="dfs-item-specs">${specsHtml}</div>` : ''}
      <div class="dfs-item-sols">${solsHtml}</div>
      <div class="dfs-item-footer">
        <div class="dfs-item-price-note"><span>${isEn ? 'Project pricing:' : 'Giá dự án:'}</span><strong>${isEn ? 'Contact for Quote' : 'Liên hệ báo giá'}</strong></div>
        <div class="dfs-item-actions">
          <a href="${href}" class="nx-btn nx-btn--secondary nx-btn--compact">${isEn ? 'Specs &amp; Datasheet' : 'Thông số &amp; Datasheet'}</a>
          <button type="button" class="dfs-rfq-toggle-btn" data-rfq-sku="${escapeHtml(it.sku)}">${isEn ? '+ Add RFQ' : '+ Báo giá RFQ'}</button>
        </div>
      </div>
    </article>`;
  }).join('');

  /* Ensure Googlebot still discovers links to products beyond the first 24 */
  const restLinks = items.slice(24).map((it) => {
    const href = `/products/${encodeURIComponent(it.slug)}${isEn ? '?lang=en' : ''}`;
    return `<li><a href="${href}">${escapeHtml(getLocalizedName(it, lang))} (${escapeHtml(it.sku)})</a></li>`;
  }).join('');

  const restBlock = restLinks
    ? `<noscript><nav aria-label="${isEn ? 'All products' : 'Tất cả sản phẩm'}"><ul>${restLinks}</ul></nav></noscript>`
    : '';

  return { cardsHtml, restBlock, total: items.length };
}
