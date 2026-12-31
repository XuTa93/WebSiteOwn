/**
 * DFS — Giỏ Báo Giá RFQ Liên Trang, Bộ Máy Gửi Lead Thật & Đồng Bộ Liên Hệ
 * -------------------------------------------------------------------------
 * Dùng chung cho index.html và Products.html:
 *  - Lưu Giỏ RFQ vào localStorage (`dfs_rfq_cart_v1`)
 *  - Cung cấp Ngăn kéo Giỏ RFQ (Slide-over Drawer) chuẩn BrandSystem
 *  - Gửi Lead thật qua Endpoint (Google Apps Script / Formspree / Web3Forms)
 *    hoặc cung cấp hành động gửi trực tiếp qua Email (mailto) + Sao chép gửi Zalo
 *  - Tự động đồng bộ thông tin [data-site-bind] và cụm nút liên hệ nhanh
 */
(function (global, doc) {
  'use strict';

  var STORAGE_KEY = 'dfs_rfq_cart_v1';
  var stylesInjected = false;
  var drawerBuilt = false;
  var drawerEl = null;
  var dockEl = null;
  var toastTimer = null;

  function safeParse(str, fallback) {
    try {
      var val = JSON.parse(str);
      if (!Array.isArray(val)) return fallback;
      var cleaned = [];
      for (var i = 0; i < val.length; i++) {
        var entry = val[i];
        if (!entry || typeof entry !== 'object') continue;
        var sku = typeof entry.sku === 'string' ? entry.sku.trim() : '';
        if (!sku) continue;
        var qty = Math.min(999, Math.max(1, parseInt(entry.qty, 10) || 1));
        cleaned.push({
          sku: sku,
          name: typeof entry.name === 'string' ? entry.name : sku,
          brandName: typeof entry.brandName === 'string' ? entry.brandName : 'DFS',
          type: typeof entry.type === 'string' ? entry.type : 'hardware',
          qty: qty
        });
      }
      return cleaned;
    } catch (e) {
      return fallback;
    }
  }

  function loadCart() {
    try {
      return safeParse(global.localStorage.getItem(STORAGE_KEY), []);
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }

  function getConfig() {
    return global.DFS_SITE_CONFIG || {
      company: {
        brand: 'DFS',
        legalName: 'DFS — Digital Factory Solutions',
        hotlineDisplay: '(+84) 000 000 000',
        hotlineTel: '+84000000000',
        email: 'hello@dfs.vn',
        zaloUrl: 'https://zalo.me/'
      },
      leadCapture: { mode: 'auto', endpointUrl: '', accessKey: '', fallbackEmail: 'hello@dfs.vn' }
    };
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getItems() {
    return loadCart();
  }

  function getCount() {
    return loadCart().reduce(function (sum, it) {
      return sum + Math.max(1, parseInt(it.qty, 10) || 1);
    }, 0);
  }

  function hasItem(sku) {
    if (!sku) return false;
    var items = loadCart();
    var target = String(sku).toLowerCase();
    for (var i = 0; i < items.length; i++) {
      if (String(items[i].sku).toLowerCase() === target) return true;
    }
    return false;
  }

  function emitChange() {
    updateBadges();
    renderDrawerBody();
    try {
      global.dispatchEvent(new CustomEvent('dfs:rfqchange', { detail: { items: loadCart(), count: getCount() } }));
    } catch (e) {}
  }

  function addItem(item) {
    if (!item || !item.sku) return false;
    var items = loadCart();
    var target = String(item.sku).toLowerCase();
    var addQty = Math.max(1, parseInt(item.qty, 10) || 1);
    var found = false;
    for (var i = 0; i < items.length; i++) {
      if (String(items[i].sku).toLowerCase() === target) {
        items[i].qty = Math.max(1, (parseInt(items[i].qty, 10) || 1) + addQty);
        found = true;
        break;
      }
    }
    if (!found) {
      items.push({
        sku: item.sku,
        name: item.name || item.sku,
        brandName: item.brandName || 'DFS',
        type: item.type || 'hardware',
        qty: addQty
      });
    }
    saveCart(items);
    emitChange();
    return true;
  }

  function toggleItem(item) {
    if (!item || !item.sku) return false;
    if (hasItem(item.sku)) {
      removeItem(item.sku);
      return false;
    }
    addItem(item);
    return true;
  }

  function removeItem(sku) {
    var target = String(sku || '').toLowerCase();
    var items = loadCart().filter(function (it) {
      return String(it.sku).toLowerCase() !== target;
    });
    saveCart(items);
    emitChange();
  }

  function setQty(sku, qty) {
    var target = String(sku || '').toLowerCase();
    var nextQty = parseInt(qty, 10);
    if (!Number.isFinite(nextQty) || nextQty <= 0) {
      removeItem(sku);
      return;
    }
    var items = loadCart();
    for (var i = 0; i < items.length; i++) {
      if (String(items[i].sku).toLowerCase() === target) {
        items[i].qty = Math.min(999, nextQty);
        break;
      }
    }
    saveCart(items);
    emitChange();
  }

  function clear() {
    saveCart([]);
    emitChange();
  }

  function showToast(msg) {
    var existing = doc.getElementById('app-toast');
    if (existing) {
      existing.textContent = msg;
      existing.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { existing.classList.remove('is-visible'); }, 3000);
      return;
    }
    var t = doc.getElementById('dfs-rfq-toast');
    if (!t) {
      t = doc.createElement('div');
      t.id = 'dfs-rfq-toast';
      t.className = 'dfs-rfq-toast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      doc.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-visible'); }, 3000);
  }

  function buildSummaryText(payload) {
    var lines = [];
    lines.push('YÊU CẦU TƯ VẤN / BÁO GIÁ — DFS (dfs.vn)');
    lines.push('----------------------------------------');
    if (payload.source) lines.push('Nguồn: ' + payload.source);
    if (payload.name) lines.push('Họ và tên: ' + payload.name);
    if (payload.title) lines.push('Chức vụ: ' + payload.title);
    if (payload.company) lines.push('Công ty / Nhà máy: ' + payload.company);
    if (payload.phone) lines.push('Điện thoại: ' + payload.phone);
    if (payload.email) lines.push('Email: ' + payload.email);
    if (payload.interest) lines.push('Mối quan tâm: ' + payload.interest);
    if (payload.items && payload.items.length) {
      lines.push('');
      lines.push('DANH SÁCH THIẾT BỊ & PHẦN MỀM QUAN TÂM:');
      payload.items.forEach(function (it, idx) {
        lines.push((idx + 1) + '. [' + it.sku + '] ' + it.name + ' (' + (it.brandName || 'DFS') + ') — SL: ' + (it.qty || 1));
      });
    }
    if (payload.note) {
      lines.push('');
      lines.push('Ghi chú thêm: ' + payload.note);
    }
    return lines.join('\n');
  }

  function buildMailtoUrl(payload, summaryText) {
    var cfg = getConfig();
    var to = (cfg.leadCapture && cfg.leadCapture.fallbackEmail) || (cfg.company && cfg.company.email) || 'hello@dfs.vn';
    var subject = '[DFS.VN] ' + (payload.source || 'Yêu cầu báo giá') + ' - ' + (payload.company || payload.name || 'Khách hàng');
    return 'mailto:' + encodeURIComponent(to)
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(summaryText);
  }

  function submitLead(rawPayload) {
    var payload = Object.assign({
      source: 'Website DFS',
      name: '',
      title: '',
      company: '',
      phone: '',
      email: '',
      interest: '',
      note: '',
      items: loadCart(),
      pageUrl: global.location ? global.location.href : ''
    }, rawPayload || {});

    var summaryText = buildSummaryText(payload);
    var mailtoUrl = buildMailtoUrl(payload, summaryText);
    var cfg = getConfig();
    var lc = cfg.leadCapture || {};
    var endpoint = (lc.endpointUrl || '').trim();
    var mode = lc.mode || 'auto';
    if (mode === 'auto') {
      if (!endpoint) mode = 'mailto';
      else if (endpoint.indexOf('script.google.com') !== -1) mode = 'gas';
      else mode = 'endpoint';
    }

    if (!endpoint || mode === 'mailto') {
      return Promise.resolve({
        ok: true,
        mode: 'mailto',
        mailtoUrl: mailtoUrl,
        summaryText: summaryText,
        zaloUrl: (cfg.company && cfg.company.zaloUrl) || 'https://zalo.me/'
      });
    }

    var bodyData = Object.assign({}, payload, { formattedSummary: summaryText });
    if (lc.accessKey) bodyData.access_key = lc.accessKey;

    var fetchOpts = mode === 'gas'
      ? {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(bodyData)
        }
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(bodyData)
        };

    return fetch(endpoint, fetchOpts)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return {
          ok: true,
          mode: mode,
          mailtoUrl: mailtoUrl,
          summaryText: summaryText,
          zaloUrl: (cfg.company && cfg.company.zaloUrl) || 'https://zalo.me/'
        };
      })
      .catch(function (err) {
        return {
          ok: false,
          error: err && err.message ? err.message : 'Network error',
          mode: 'fallback',
          mailtoUrl: mailtoUrl,
          summaryText: summaryText,
          zaloUrl: (cfg.company && cfg.company.zaloUrl) || 'https://zalo.me/'
        };
      });
  }

  function renderFallbackResult(container, result, onDone) {
    if (!container || !result) return;
    var cfg = getConfig();
    var emailTo = (cfg.leadCapture && cfg.leadCapture.fallbackEmail) || (cfg.company && cfg.company.email) || 'hello@dfs.vn';
    var hotline = (cfg.company && cfg.company.hotlineDisplay) || '(+84) 000 000 000';
    var isSent = result.ok && (result.mode === 'endpoint' || result.mode === 'gas');
    var isFailed = !result.ok && result.mode === 'fallback';
    var tagText = isSent
      ? 'SENT · SUCCESS'
      : isFailed
        ? 'SEND FAILED · FALLBACK'
        : 'DIRECT SEND · EMAIL / ZALO';
    var heading = isSent
      ? 'Đã gửi yêu cầu thành công!'
      : isFailed
        ? 'Không thể gửi tự động — Vui lòng thử lại hoặc gửi trực tiếp'
        : 'Đã chuẩn bị sẵn nội dung yêu cầu báo giá';
    var sub = isSent
      ? 'Thông tin và cấu hình của bạn đã được chuyển tới bộ phận kỹ sư DFS. Chúng tôi sẽ phản hồi trong 24 giờ làm việc.'
      : isFailed
        ? 'Máy chủ tiếp nhận phản hồi lỗi (' + esc(result.error || 'Network error') + '). Nội dung báo giá đã được giữ sẵn bên dưới để bạn bấm gửi qua ' + esc(emailTo) + ' hoặc sao chép gửi Zalo kỹ thuật:'
        : 'Hệ thống đang chuyển tiếp qua kênh liên hệ trực tiếp (chưa cấu hình Webhook tự động). Bấm 1 trong 2 nút dưới đây để gửi ngay tới ' + esc(emailTo) + ' hoặc Zalo kỹ thuật:';
    var resetLabel = isFailed ? 'Thử gửi lại' : 'Gửi yêu cầu khác';

    container.innerHTML = ''
      + '<div class="dfs-lead-result">'
      +   '<div class="dfs-lead-result-tag">' + tagText + '</div>'
      +   '<h4>' + esc(heading) + '</h4>'
      +   '<p>' + sub + '</p>'
      +   '<pre class="dfs-lead-preview">' + esc(result.summaryText) + '</pre>'
      +   '<div class="dfs-lead-result-actions">'
      +     '<a class="nx-btn nx-btn--primary" href="' + esc(result.mailtoUrl) + '">Gửi qua Email (' + esc(emailTo) + ')</a>'
      +     '<button type="button" class="nx-btn nx-btn--secondary" data-dfs-copy-lead>Sao chép gửi Zalo (' + esc(hotline) + ')</button>'
      +   '</div>'
      +   '<div class="dfs-lead-result-foot">'
      +     '<a href="' + esc(result.zaloUrl) + '" target="_blank" rel="noopener noreferrer">Mở Zalo OA / Kỹ thuật →</a>'
      +     '<button type="button" class="dfs-lead-reset-btn" data-dfs-reset-form>' + resetLabel + '</button>'
      +   '</div>'
      + '</div>';

    var copyBtn = container.querySelector('[data-dfs-copy-lead]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(result.summaryText).then(function () {
            copyBtn.textContent = '✓ Đã sao chép nội dung!';
            showToast('Đã sao chép danh sách & thông tin liên hệ để dán gửi Zalo.');
          }).catch(function () {
            showToast('Vui lòng bôi đen khung nội dung bên trên để sao chép.');
          });
        } else {
          showToast('Vui lòng sao chép khung nội dung bên trên.');
        }
      });
    }
    var resetBtn = container.querySelector('[data-dfs-reset-form]');
    if (resetBtn && typeof onDone === 'function') {
      resetBtn.addEventListener('click', onDone);
    }
  }

  function injectStyles() {
    if (stylesInjected || doc.getElementById('dfs-rfq-styles')) {
      stylesInjected = true;
      return;
    }
    stylesInjected = true;
    var css = ''
      + '.dfs-rfq-nav-btn{display:inline-flex;align-items:center;gap:0.42rem;height:34px;padding:0 0.72rem;border:1px solid var(--nx-border-strong,rgba(38,38,38,0.18));border-radius:var(--nx-radius-s,3px);background:rgba(255,255,255,0.88);color:var(--nx-text,#262626);font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.75rem;font-weight:700;cursor:pointer;white-space:nowrap;transition:border-color .16s ease,color .16s ease,background .16s ease;}'
      + '.dfs-rfq-nav-btn:hover,.dfs-rfq-nav-btn:focus-visible{border-color:var(--nx-brand,#026A74);color:var(--nx-text-brand,#026A74);background:var(--nx-brand-subtle,#E6F4F6);outline:none;}'
      + '.dfs-rfq-badge{display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;padding:0 5px;border-radius:var(--nx-radius-xs,2px);background:var(--nx-brand,#026A74);color:var(--nx-on-brand,#FFFFFF);font-size:0.7rem;font-weight:700;line-height:1;}'
      + '.dfs-rfq-badge.is-zero{background:rgba(38,38,38,0.14);color:var(--nx-text,#262626);}'
      + '@media(max-width:479px){.dfs-rfq-nav-btn{height:30px;padding:0 0.45rem;font-size:0.7rem;}.dfs-rfq-nav-label{display:none;}}'
      + '.dfs-rfq-backdrop{position:fixed;inset:0;z-index:260;background:rgba(16,23,20,0.62);backdrop-filter:blur(4px);display:none;justify-content:flex-end;}'
      + '.dfs-rfq-backdrop.is-open{display:flex;}'
      + '.dfs-rfq-drawer{width:min(520px,100%);height:100%;background:var(--nx-surface,#FFFFFF);color:var(--nx-text,#262626);display:flex;flex-direction:column;box-shadow:-12px 0 36px rgba(16,23,20,0.28);border-left:2px solid var(--nx-brand,#026A74);animation:dfsRfqSlide .2s ease-out;}'
      + '@keyframes dfsRfqSlide{from{transform:translateX(28px);opacity:0;}to{transform:none;opacity:1;}}'
      + '.dfs-rfq-head{padding:1.15rem 1.35rem;border-bottom:1px solid var(--nx-border,rgba(38,38,38,0.10));display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;background:var(--nx-surface-alt,#F5F5F5);}'
      + '.dfs-rfq-kicker{font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.72rem;font-weight:700;color:var(--nx-text-brand,#026A74);letter-spacing:0.06em;text-transform:uppercase;display:block;margin-bottom:0.2rem;}'
      + '.dfs-rfq-head h3{margin:0;font-size:1.18rem;font-weight:700;color:var(--nx-text,#262626);}'
      + '.dfs-rfq-close{width:36px;height:36px;border:1px solid var(--nx-border-strong,rgba(38,38,38,0.18));background:var(--nx-surface,#FFFFFF);color:var(--nx-text,#262626);border-radius:var(--nx-radius-s,3px);cursor:pointer;font-size:1rem;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}'
      + '.dfs-rfq-close:hover{border-color:var(--nx-brand,#026A74);color:var(--nx-text-brand,#026A74);}'
      + '.dfs-rfq-body{flex:1;overflow-y:auto;padding:1.2rem 1.35rem;display:flex;flex-direction:column;gap:1.1rem;}'
      + '.dfs-rfq-empty{padding:1.75rem 1.25rem;text-align:center;background:var(--nx-surface-alt,#F5F5F5);border-radius:var(--nx-radius-m,4px);border:1px dashed var(--nx-border-strong,rgba(38,38,38,0.2));}'
      + '.dfs-rfq-empty p{margin:0 0 1rem;color:var(--nx-text-muted,#5C6661);font-size:0.92rem;}'
      + '.dfs-rfq-list{display:grid;gap:0.65rem;}'
      + '.dfs-rfq-item{display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.78rem 0.9rem;background:var(--nx-surface-alt,#F5F5F5);border-radius:var(--nx-radius-m,4px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.9),0 0 0 1px rgba(38,38,38,0.06);border-left:2px solid var(--nx-brand,#026A74);}'
      + '.dfs-rfq-item-info{min-width:0;flex:1;}'
      + '.dfs-rfq-item-sku{font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.72rem;font-weight:700;color:var(--nx-text-brand,#026A74);display:block;}'
      + '.dfs-rfq-item-name{font-size:0.9rem;font-weight:600;color:var(--nx-text,#262626);line-height:1.35;word-break:break-word;}'
      + '.dfs-rfq-item-brand{font-size:0.76rem;color:var(--nx-text-muted,#5C6661);}'
      + '.dfs-rfq-qty{display:inline-flex;align-items:center;gap:0.25rem;flex-shrink:0;}'
      + '.dfs-rfq-qty button{width:26px;height:26px;border:1px solid var(--nx-border-strong,rgba(38,38,38,0.18));background:var(--nx-surface,#FFFFFF);color:var(--nx-text,#262626);border-radius:var(--nx-radius-xs,2px);cursor:pointer;font-weight:700;font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);}'
      + '.dfs-rfq-qty button:hover{border-color:var(--nx-brand,#026A74);color:var(--nx-text-brand,#026A74);}'
      + '.dfs-rfq-qty span{min-width:24px;text-align:center;font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.82rem;font-weight:700;}'
      + '.dfs-rfq-rm{background:none;border:none;color:var(--nx-text-muted,#5C6661);cursor:pointer;font-size:0.88rem;padding:0.2rem 0.35rem;}'
      + '.dfs-rfq-rm:hover{color:var(--nx-status-down,#D92D20);}'
      + '.dfs-rfq-form{display:grid;gap:0.75rem;padding-top:0.85rem;border-top:1px solid var(--nx-border,rgba(38,38,38,0.10));}'
      + '.dfs-rfq-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;}'
      + '@media(max-width:520px){.dfs-rfq-form-grid{grid-template-columns:1fr;}}'
      + '.dfs-rfq-form label{display:grid;gap:0.28rem;font-size:0.8rem;font-weight:600;color:var(--nx-text,#262626);}'
      + '.dfs-rfq-form input,.dfs-rfq-form textarea{width:100%;padding:0.55rem 0.7rem;border:1px solid var(--nx-border-strong,rgba(38,38,38,0.22));border-radius:var(--nx-radius-s,3px);font-family:inherit;font-size:0.88rem;color:var(--nx-text,#262626);background:var(--nx-surface,#FFFFFF);}'
      + '.dfs-rfq-form input:focus,.dfs-rfq-form textarea:focus{outline:none;border-color:var(--nx-brand,#026A74);box-shadow:0 0 0 2px rgba(var(--nx-brand-rgb,2,106,116),0.14);}'
      + '.dfs-rfq-actions{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-top:0.25rem;}'
      + '.dfs-rfq-clear{background:none;border:none;color:var(--nx-text-muted,#5C6661);font-size:0.8rem;font-weight:600;cursor:pointer;text-decoration:underline;padding:0;}'
      + '.dfs-rfq-clear:hover{color:var(--nx-status-down,#D92D20);}'
      + '.dfs-lead-result{background:var(--nx-surface-alt,#F5F5F5);border-left:2px solid var(--nx-brand,#026A74);border-radius:var(--nx-radius-m,4px);padding:1rem;display:grid;gap:0.65rem;}'
      + '.dfs-lead-result-tag{font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.7rem;font-weight:700;color:var(--nx-text-brand,#026A74);letter-spacing:0.06em;}'
      + '.dfs-lead-result h4{margin:0;font-size:1.05rem;color:var(--nx-text,#262626);}'
      + '.dfs-lead-result p{margin:0;font-size:0.84rem;color:var(--nx-text-muted,#5C6661);line-height:1.45;}'
      + '.dfs-lead-preview{margin:0;padding:0.75rem;background:var(--nx-surface,#FFFFFF);border:1px solid var(--nx-border,rgba(38,38,38,0.12));border-radius:var(--nx-radius-s,3px);font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.72rem;line-height:1.45;white-space:pre-wrap;word-break:break-word;max-height:170px;overflow-y:auto;color:var(--nx-text,#262626);}'
      + '.dfs-lead-result-actions{display:flex;flex-wrap:wrap;gap:0.65rem;}'
      + '.dfs-lead-result-foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;font-size:0.82rem;padding-top:0.25rem;}'
      + '.dfs-lead-result-foot a{color:var(--nx-text-brand,#026A74);font-weight:700;text-decoration:none;}'
      + '.dfs-lead-reset-btn{background:none;border:none;color:var(--nx-text-muted,#5C6661);font-size:0.8rem;font-weight:600;cursor:pointer;text-decoration:underline;}'
      + '.dfs-quick-dock{position:fixed;right:14px;bottom:14px;z-index:180;display:flex;flex-direction:column;align-items:flex-end;gap:0.45rem;}'
      + '.dfs-dock-btn{display:inline-flex;align-items:center;gap:0.45rem;padding:0.48rem 1rem 0.48rem 0.78rem;background:var(--nx-steel-900,#262626);color:var(--nx-text-inverse,#FFFFFF);text-decoration:none;border:none;cursor:pointer;font-family:var(--nx-ff-mono,"IBM Plex Mono",monospace);font-size:0.75rem;font-weight:700;box-shadow:0 4px 14px rgba(16,23,20,0.24);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%);transition:background-color .16s ease,transform .16s ease;}'
      + '.dfs-dock-btn:hover{background:var(--nx-brand,#026A74);transform:translateX(-2px);}'
      + '.dfs-dock-btn--rfq{background:var(--nx-brand,#026A74);padding:0.44rem 0.92rem 0.44rem 0.68rem;justify-content:center;}'
      + '.dfs-dock-btn--rfq:hover{background:var(--nx-brand-hover,#0699A8);}'
      + '.dfs-dock-btn--zalo{background:var(--nx-brand-alt,#01535B);padding:0.42rem 0.92rem 0.42rem 0.62rem;justify-content:center;}'
      + '.dfs-dock-btn--zalo svg,.dfs-dock-btn--rfq svg{display:block;flex-shrink:0;}'
      + '@media(max-width:640px){.dfs-quick-dock{right:10px;bottom:10px;gap:0.35rem;}.dfs-dock-btn{padding:0.4rem 0.85rem 0.4rem 0.65rem;font-size:0.7rem;}.dfs-dock-btn--zalo,.dfs-dock-btn--rfq{padding:0.34rem 0.78rem 0.34rem 0.54rem;}}'
      + '.dfs-rfq-toast{position:fixed;bottom:1.25rem;left:50%;transform:translate(-50%,16px);background:var(--nx-steel-900,#262626);color:var(--nx-text-inverse,#FFFFFF);padding:0.75rem 1.25rem;border-radius:var(--nx-radius-m,4px);border-left:2px solid var(--nx-brand,#026A74);opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease;z-index:320;font-size:0.88rem;box-shadow:0 6px 20px rgba(0,0,0,0.22);}'
      + '.dfs-rfq-toast.is-visible{opacity:1;transform:translate(-50%,0);}'
      + '@media(prefers-reduced-motion:reduce){.dfs-rfq-drawer,.dfs-dock-btn,.dfs-rfq-toast,.dfs-rfq-nav-btn{animation:none!important;transition:none!important;}}';

    var style = doc.createElement('style');
    style.id = 'dfs-rfq-styles';
    style.textContent = css;
    doc.head.appendChild(style);
  }

  function buildDrawer() {
    if (drawerBuilt && drawerEl) return;
    drawerBuilt = true;
    var backdrop = doc.createElement('div');
    backdrop.className = 'dfs-rfq-backdrop';
    backdrop.id = 'dfs-rfq-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'dfs-rfq-title');
    backdrop.innerHTML = ''
      + '<div class="dfs-rfq-drawer">'
      +   '<div class="dfs-rfq-head">'
      +     '<div>'
      +       '<span class="dfs-rfq-kicker">DFS COMMERCIAL RFQ</span>'
      +       '<h3 id="dfs-rfq-title">Danh sách Yêu cầu Báo giá</h3>'
      +     '</div>'
      +     '<button type="button" class="dfs-rfq-close" id="dfs-rfq-close-btn" aria-label="Đóng giỏ báo giá">✕</button>'
      +   '</div>'
      +   '<div class="dfs-rfq-body" id="dfs-rfq-body"></div>'
      + '</div>';

    doc.body.appendChild(backdrop);
    drawerEl = backdrop;

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeDrawer();
    });
    doc.getElementById('dfs-rfq-close-btn').addEventListener('click', closeDrawer);
    doc.addEventListener('keydown', function (e) {
      if (!global.DFS_A11Y && e.key === 'Escape' && drawerEl && drawerEl.classList.contains('is-open')) {
        closeDrawer();
      }
    });
    renderDrawerBody();
  }

  function renderDrawerBody() {
    if (!drawerEl) return;
    var body = doc.getElementById('dfs-rfq-body');
    if (!body) return;
    var items = loadCart();

    if (!items.length) {
      body.innerHTML = ''
        + '<div class="dfs-rfq-empty">'
        +   '<p>Danh sách yêu cầu báo giá (RFQ) của bạn đang trống.</p>'
        +   '<a href="/Products.html#catalog" class="nx-btn nx-btn--primary" id="dfs-rfq-browse-btn">Chọn thiết bị &amp; phần mềm</a>'
        + '</div>'
        + '<div id="dfs-rfq-form-wrap">' + buildDrawerFormHtml() + '</div>';
      var browseBtn = doc.getElementById('dfs-rfq-browse-btn');
      if (browseBtn && global.location && /Products\.html/i.test(global.location.pathname)) {
        browseBtn.addEventListener('click', function () { closeDrawer(); });
      }
      bindDrawerForm();
      return;
    }

    var listHtml = '<div class="dfs-rfq-list">' + items.map(function (it) {
      return ''
        + '<div class="dfs-rfq-item" data-rfq-sku="' + esc(it.sku) + '">'
        +   '<div class="dfs-rfq-item-info">'
        +     '<span class="dfs-rfq-item-sku">' + esc(it.sku) + '</span>'
        +     '<div class="dfs-rfq-item-name">' + esc(it.name) + '</div>'
        +     '<div class="dfs-rfq-item-brand">' + esc(it.brandName || 'DFS') + '</div>'
        +   '</div>'
        +   '<div class="dfs-rfq-qty">'
        +     '<button type="button" data-qty-delta="-1" aria-label="Giảm số lượng">−</button>'
        +     '<span>' + (parseInt(it.qty, 10) || 1) + '</span>'
        +     '<button type="button" data-qty-delta="1" aria-label="Tăng số lượng">+</button>'
        +     '<button type="button" class="dfs-rfq-rm" data-qty-remove aria-label="Xóa khỏi danh sách">✕</button>'
        +   '</div>'
        + '</div>';
    }).join('') + '</div>';

    body.innerHTML = ''
      + '<div style="display:flex;justify-content:space-between;align-items:center;">'
      +   '<span style="font-size:0.84rem;color:#5C6661;font-weight:600;">Đã chọn ' + items.length + ' dòng (' + getCount() + ' đơn vị)</span>'
      +   '<button type="button" class="dfs-rfq-clear" id="dfs-rfq-clear-btn">Xóa tất cả</button>'
      + '</div>'
      + listHtml
      + '<div id="dfs-rfq-form-wrap">' + buildDrawerFormHtml() + '</div>';

    body.querySelectorAll('.dfs-rfq-item').forEach(function (row) {
      var sku = row.getAttribute('data-rfq-sku');
      row.querySelectorAll('[data-qty-delta]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetSkuKey = String(sku || '').toLowerCase();
          var cur = loadCart().filter(function (x) { return String(x.sku).toLowerCase() === targetSkuKey; })[0];
          var curQty = cur ? (parseInt(cur.qty, 10) || 1) : 1;
          setQty(sku, curQty + parseInt(btn.getAttribute('data-qty-delta'), 10));
        });
      });
      var rm = row.querySelector('[data-qty-remove]');
      if (rm) rm.addEventListener('click', function () { removeItem(sku); });
    });

    var clearBtn = doc.getElementById('dfs-rfq-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', clear);

    bindDrawerForm();
  }

  function buildDrawerFormHtml() {
    return ''
      + '<form class="dfs-rfq-form" id="dfs-rfq-form">'
      +   '<div class="dfs-rfq-form-grid">'
      +     '<label>Họ và tên *<input name="name" required placeholder="Nguyễn Văn A" /></label>'
      +     '<label>Điện thoại / Zalo *<input name="phone" type="tel" required placeholder="09xx xxx xxx" /></label>'
      +   '</div>'
      +   '<div class="dfs-rfq-form-grid">'
      +     '<label>Công ty / Nhà máy *<input name="company" required placeholder="Tên nhà máy" /></label>'
      +     '<label>Email nhận báo giá<input name="email" type="email" placeholder="ten@congty.vn" /></label>'
      +   '</div>'
      +   '<label>Số chuyền / Ghi chú kỹ thuật'
      +     '<textarea name="note" rows="2" placeholder="VD: Cần tư vấn tích hợp 2 chuyền đóng gói kèm phần mềm MES..."></textarea>'
      +   '</label>'
      +   '<div class="dfs-rfq-actions">'
      +     '<span style="font-size:0.78rem;color:#5C6661;">Kèm Datasheet kỹ thuật (PDF) trong báo giá</span>'
      +     '<button type="submit" class="nx-btn nx-btn--primary">Gửi yêu cầu báo giá</button>'
      +   '</div>'
      + '</form>';
  }

  function bindDrawerForm() {
    var form = doc.getElementById('dfs-rfq-form');
    var wrap = doc.getElementById('dfs-rfq-form-wrap');
    if (!form || !wrap) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang xử lý...';
      }
      var fd = new FormData(form);
      submitLead({
        source: 'Giỏ báo giá RFQ (' + getCount() + ' hạng mục)',
        name: fd.get('name') || '',
        phone: fd.get('phone') || '',
        company: fd.get('company') || '',
        email: fd.get('email') || '',
        note: fd.get('note') || '',
        items: loadCart()
      }).then(function (res) {
        renderFallbackResult(wrap, res, function () {
          wrap.innerHTML = buildDrawerFormHtml();
          bindDrawerForm();
        });
      });
    });
  }

  function openDrawer() {
    injectStyles();
    buildDrawer();
    renderDrawerBody();
    if (drawerEl) {
      drawerEl.classList.add('is-open');
      if (global.DFS_A11Y) global.DFS_A11Y.openDialog(drawerEl, closeDrawer);
    }
  }

  function closeDrawer() {
    if (drawerEl) {
      drawerEl.classList.remove('is-open');
      if (global.DFS_A11Y) global.DFS_A11Y.closeDialog(drawerEl);
    }
  }

  function updateBadges() {
    var count = getCount();
    doc.querySelectorAll('[data-rfq-badge]').forEach(function (el) {
      el.textContent = String(count);
      el.classList.toggle('is-zero', count === 0);
    });
    if (dockEl) {
      var dockRfq = dockEl.querySelector('[data-dock-rfq]');
      if (dockRfq) {
        dockRfq.style.display = count > 0 ? 'inline-flex' : 'none';
      }
    }
  }

  function syncSiteBindings() {
    var cfg = getConfig();
    var c = cfg.company || {};
    doc.querySelectorAll('[data-site-bind]').forEach(function (el) {
      var key = el.getAttribute('data-site-bind');
      if (key === 'hotlineDisplay') {
        el.textContent = c.hotlineDisplay || '';
      } else if (key === 'hotlineHref') {
        el.setAttribute('href', 'tel:' + (c.hotlineTel || ''));
        if (el.getAttribute('data-site-bind-text') === 'true') {
          el.textContent = c.hotlineDisplay || '';
        }
      } else if (key === 'email') {
        el.textContent = c.email || '';
      } else if (key === 'emailHref') {
        el.setAttribute('href', 'mailto:' + (c.email || ''));
        if (el.getAttribute('data-site-bind-text') === 'true') {
          el.textContent = c.email || '';
        }
      } else if (key === 'zaloHref') {
        el.setAttribute('href', c.zaloUrl || 'https://zalo.me/');
      } else if (key === 'address') {
        el.textContent = c.address || '';
      } else if (key === 'legalName') {
        el.textContent = c.legalName || '';
      } else if (key === 'workingHours') {
        el.textContent = c.workingHours || '';
      }
    });
  }

  function buildQuickDock() {
    if (dockEl || doc.getElementById('dfs-quick-dock')) return;
    var cfg = getConfig();
    var c = cfg.company || {};
    dockEl = doc.createElement('div');
    dockEl.id = 'dfs-quick-dock';
    dockEl.className = 'dfs-quick-dock';
    dockEl.setAttribute('aria-label', 'Liên hệ nhanh & Giỏ báo giá');
    dockEl.innerHTML = ''
      + '<button type="button" class="dfs-dock-btn dfs-dock-btn--rfq" data-dock-rfq data-rfq-open style="display:none;" aria-label="Mở giỏ yêu cầu báo giá" title="Giỏ yêu cầu báo giá (RFQ)">'
      +   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5" fill="currentColor" stroke="none"></circle><circle cx="17" cy="20" r="1.5" fill="currentColor" stroke="none"></circle><path d="M2.5 3.5h3l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.5a1.5 1.5 0 0 0 1.46-1.16L20.8 7.5H6.3"></path></svg>'
      +   '<span class="dfs-rfq-badge" style="background:#FFFFFF;color:#026A74;" data-rfq-badge>0</span>'
      + '</button>'
      + '<a class="dfs-dock-btn dfs-dock-btn--zalo" href="' + esc(c.zaloUrl || 'https://zalo.me/') + '" target="_blank" rel="noopener noreferrer" data-site-bind="zaloHref" aria-label="Zalo Kỹ thuật" title="Zalo Kỹ thuật">'
      +   '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      +     '<path d="M12 2.5C6.75 2.5 2.5 6.32 2.5 11.03c0 2.68 1.38 5.07 3.55 6.63-.15 1.15-.63 2.38-1.31 3.24-.2.25.03.61.34.53 1.56-.41 3.16-1.15 4.2-1.88.86.22 1.78.34 2.72.34 5.25 0 9.5-3.82 9.5-8.86C21.5 6.32 17.25 2.5 12 2.5Z" fill="#FFFFFF"/>'
      +     '<text x="12" y="13.9" text-anchor="middle" fill="#01535B" font-family="Inter,Arial,sans-serif" font-size="6.8" font-weight="900" letter-spacing="-0.3">Zalo</text>'
      +   '</svg>'
      + '</a>'
      + '<a class="dfs-dock-btn" href="tel:' + esc(c.hotlineTel || '+84000000000') + '" data-site-bind="hotlineHref">Hotline</a>';
    doc.body.appendChild(dockEl);
  }

  function init() {
    injectStyles();
    buildDrawer();
    buildQuickDock();
    syncSiteBindings();
    updateBadges();

    doc.addEventListener('click', function (e) {
      var openBtn = e.target.closest ? e.target.closest('[data-rfq-open]') : null;
      if (openBtn) {
        e.preventDefault();
        openDrawer();
      }
    });

    global.addEventListener('storage', function (e) {
      if (e.key === STORAGE_KEY) emitChange();
    });
  }

  global.DFS_RFQ = {
    init: init,
    getItems: getItems,
    getCount: getCount,
    hasItem: hasItem,
    addItem: addItem,
    toggleItem: toggleItem,
    removeItem: removeItem,
    setQty: setQty,
    clear: clear,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    submitLead: submitLead,
    renderFallbackResult: renderFallbackResult,
    syncSiteBindings: syncSiteBindings,
    showToast: showToast
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);
