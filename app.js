(function () {
  'use strict';

  const APPS = Array.isArray(window.RAMI_SOFT_APPS) ? window.RAMI_SOFT_APPS : [];
  const PLATFORMS = ['all', 'Windows', 'Android', 'macOS', 'Linux'];
  const CATEGORIES = [
    'الكل',
    'تواصل واجتماعي',
    'متصفحات وإنترنت',
    'وسائط',
    'تصميم ومونتاج',
    'برمجة وتطوير',
    'إنتاجية',
    'أدوات النظام',
    'حماية وشبكات',
    'ألعاب'
  ];
  const INITIAL_LIMIT = 18;

  const KEYS = {
    theme: 'ramisoft_theme',
    favorites: 'ramisoft_favorites_v1',
    downloads: 'ramisoft_downloads_v1',
    reviews: 'ramisoft_reviews_v1',
    requests: 'ramisoft_requests_v1'
  };

  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const state = {
    theme: localStorage.getItem(KEYS.theme) || 'light',
    search: '', platform: 'all', category: 'الكل', license: 'all', sort: 'downloads', view: 'grid',
    showAll: false,
    favorites: load(KEYS.favorites, ['whatsapp', 'chrome', 'vscode']),
    downloads: load(KEYS.downloads, []),
    userReviews: load(KEYS.reviews, {}),
    requests: load(KEYS.requests, []),
    activeModalAppId: null, activeDetailTab: 'overview', selectedDownloadOS: 'Windows'
  };

  const timers = new Map();
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const fmtDL = n => n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'K' : String(n);
  const getApp = id => APPS.find(a => a.id === id);
  const isFav = id => state.favorites.includes(id);
  const allReviews = app => [...(state.userReviews[app.id] || []), ...app.reviews];
  const star = on => `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="${on ? 'star' : 'star-dim'}"><path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z"/></svg>`;

  function applyTheme(t) {
    state.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(KEYS.theme, t); } catch {}
    $('theme-icon').innerHTML = t === 'dark'
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
      : '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
  }

  function toast(msg, type = 'info') {
    const el = document.createElement('div');
    el.className = 'toast';
    const color = type === 'success' ? 'var(--success)' : 'var(--primary)';
    el.innerHTML = `<span style="width:8px;height:8px;border-radius:99px;background:${color};flex-shrink:0;"></span><span>${esc(msg)}</span>`;
    $('toast-container').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 200ms'; setTimeout(() => el.remove(), 220); }, 3000);
  }

  function syncCounts() {
    $('favorites-count').textContent = state.favorites.length;
    $('downloads-count').textContent = state.downloads.length;
    $('stat-total-apps').textContent = APPS.length;
  }

  function createInfoFile(app, os) {
    const text = [
      'Rami Soft — ملف معلومات التحميل',
      '================================',
      `التطبيق: ${app.name}`,
      `المطور: ${app.developer}`,
      `الإصدار: ${app.version}`,
      `النظام: ${os}`,
      `الحجم التقديري: ${app.sizeLabel}`,
      `الترخيص: ${app.license}`,
      `المصدر الرسمي: ${app.officialUrl || ''}`,
      `SHA-256 (مرجعي): ${app.sha256}`
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${app.id}-${app.version}-${os.toLowerCase()}-ramisoft.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function toggleFavorite(id) {
    const app = getApp(id);
    if (!app) return;
    const i = state.favorites.indexOf(id);
    if (i >= 0) { state.favorites.splice(i, 1); toast(`تمت إزالة ${app.name} من المفضلة`); }
    else { state.favorites.push(id); toast(`تمت إضافة ${app.name} إلى المفضلة`, 'success'); }
    save(KEYS.favorites, state.favorites);
    syncCounts(); renderAll(); renderFavorites();
    if (state.activeModalAppId === id) renderDetail(id);
  }

  function startDownload(id, osOverride) {
    const app = getApp(id);
    if (!app) return;
    const os = osOverride && app.platforms.includes(osOverride) ? osOverride : app.platforms[0];
    const dlId = `${id}_${Date.now()}`;
    state.downloads.unshift({
      id: dlId, appId: id, name: app.name, version: app.version,
      os, sizeLabel: app.sizeLabel, officialUrl: app.officialUrl,
      progress: 10, status: 'downloading'
    });
    if (state.downloads.length > 25) state.downloads.pop();
    save(KEYS.downloads, state.downloads);
    syncCounts(); renderDownloads();
    toast(`أُضيف ${app.name} (${os}) إلى مدير التحميلات`);
    runTimer(dlId, app);
  }

  function runTimer(dlId, app) {
    if (timers.has(dlId)) clearInterval(timers.get(dlId));
    const t = setInterval(() => {
      const item = state.downloads.find(d => d.id === dlId);
      if (!item || item.status !== 'downloading') { clearInterval(t); timers.delete(dlId); return; }
      item.progress = Math.min(100, item.progress + 18 + Math.floor(Math.random() * 14));
      if (item.progress >= 100) {
        item.status = 'completed';
        clearInterval(t); timers.delete(dlId);
        toast(`اكتمل تجهيز ${item.name} — يمكنك فتح المصدر الرسمي الآن`, 'success');
        if (app) createInfoFile(app, item.os);
      }
      save(KEYS.downloads, state.downloads);
      renderDownloads();
    }, 340);
    timers.set(dlId, t);
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return APPS.filter(a => {
      const okOS = state.platform === 'all' || a.platforms.includes(state.platform);
      const okCat = state.category === 'الكل' || a.category === state.category;
      const okLic = state.license === 'all' || a.license === state.license;
      const okQ = !q ||
        a.name.toLowerCase().includes(q) ||
        a.developer.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.shortDesc.toLowerCase().includes(q) ||
        a.platforms.some(p => p.toLowerCase().includes(q));
      return okOS && okCat && okLic && okQ;
    }).sort((a, b) => {
      if (state.sort === 'rating') return b.rating - a.rating;
      if (state.sort === 'newest') return new Date(b.updatedAt) - new Date(a.updatedAt);
      if (state.sort === 'size') return a.sizeMB - b.sizeMB;
      return b.downloads - a.downloads;
    });
  }

  function renderSpotlight() {
    const app = APPS.find(a => a.featured) || APPS[0];
    if (!app) return;
    $('spotlight-card').innerHTML = `
      <div class="spotlight-top">
        <div class="app-icon">${app.icon}</div>
        <div style="min-width:0;flex:1;">
          <div style="font-size:12px;font-weight:600;color:var(--primary);">اختيار المحرر</div>
          <div style="font-size:16px;font-weight:700;">${esc(app.name)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);">${esc(app.developer)} · الإصدار ${esc(app.version)} · ${esc(app.sizeLabel)}</div>
        </div>
        <button type="button" class="btn btn-primary" data-open="${app.id}">تحميل</button>
      </div>
    `;
  }

  function renderPlatforms() {
    $('platform-pills').innerHTML = PLATFORMS.map(p =>
      `<button type="button" class="chip ${state.platform === p ? 'is-active' : ''}" data-os="${p}">${p === 'all' ? 'الكل' : p}</button>`
    ).join('');
  }

  function renderCategories() {
    $('category-tabs').innerHTML = CATEGORIES.map(c => {
      const count = c === 'الكل' ? APPS.length : APPS.filter(a => a.category === c).length;
      return `<button type="button" role="tab" aria-selected="${state.category === c}" class="chip ${state.category === c ? 'is-active' : ''}" data-cat="${esc(c)}">${esc(c)} <span class="tabular" style="opacity:0.7;font-size:11.5px;margin-right:4px;">(${count})</span></button>`;
    }).join('');
  }

  function renderTrending() {
    const top = APPS.filter(a => a.trending);
    const items = (top.length >= 4 ? top : APPS).slice(0, 4);
    $('trending-grid').innerHTML = items.map(a => `
      <article class="trend-card" data-open="${a.id}">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="app-icon app-icon-sm">${a.icon}</div>
          <div style="min-width:0;">
            <div style="font-size:14.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(a.name)}</div>
            <div style="font-size:12px;color:var(--text-muted);">${esc(a.category)} · ${esc(a.sizeLabel)}</div>
          </div>
        </div>
        <div class="trend-footer">
          <span class="rating tabular">${star(true)}${a.rating.toFixed(1)} <span style="color:var(--text-muted);font-weight:400;">(${fmtDL(a.downloads)})</span></span>
          <a href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="height:30px;padding:0 12px;font-size:12.5px;" data-stop="1">تحميل ↗</a>
        </div>
      </article>
    `).join('');
  }

  function renderCatalog() {
    const list = getFiltered();
    const hasActiveFilter = state.platform !== 'all' || state.category !== 'الكل' || state.license !== 'all' || state.search.trim().length > 0;
    const limitApplied = !hasActiveFilter && !state.showAll && list.length > INITIAL_LIMIT;
    const visible = limitApplied ? list.slice(0, INITIAL_LIMIT) : list;

    $('catalog-count-label').textContent = limitApplied
      ? `عرض ${visible.length} من أصل ${list.length} تطبيقاً مشهوراً`
      : `عرض ${list.length} من أصل ${APPS.length} تطبيقاً مشهوراً`;
    $('view-grid-btn').classList.toggle('is-active', state.view === 'grid');
    $('view-list-btn').classList.toggle('is-active', state.view === 'list');

    const active = [];
    if (state.platform !== 'all') active.push(`النظام: ${state.platform}`);
    if (state.category !== 'الكل') active.push(`الفئة: ${state.category}`);
    if (state.license !== 'all') active.push(`الترخيص: ${state.license}`);
    if (state.search.trim()) active.push(`بحث: "${state.search.trim()}"`);
    $('active-filters-bar').classList.toggle('is-visible', active.length > 0);
    $('active-filters-text').textContent = `التصفية النشطة: ${active.join(' · ')}`;

    const container = $('apps-container');
    const loadMoreWrap = $('load-more-wrap');
    if (list.length === 0) {
      container.innerHTML = '';
      loadMoreWrap.style.display = 'none';
      $('empty-state').classList.add('is-visible');
      return;
    }
    $('empty-state').classList.remove('is-visible');

    if (limitApplied) {
      loadMoreWrap.style.display = 'flex';
      $('load-more-btn').textContent = `عرض جميع التطبيقات (${list.length - visible.length} تطبيق إضافي)`;
    } else if (!hasActiveFilter && state.showAll && list.length > INITIAL_LIMIT) {
      loadMoreWrap.style.display = 'flex';
      $('load-more-btn').textContent = 'عرض عدد أقل';
    } else {
      loadMoreWrap.style.display = 'none';
    }

    if (state.view === 'grid') {
      container.className = 'apps-grid';
      container.innerHTML = visible.map(a => `
        <article class="app-card" data-open="${a.id}">
          <div class="app-card-head">
            <div class="app-card-meta">
              <div class="app-icon">${a.icon}</div>
              <div style="min-width:0;">
                <h3 class="app-title">${esc(a.name)}</h3>
                <div class="app-dev">${esc(a.developer)} · v${esc(a.version)}</div>
                <div class="tag-row">
                  <span class="tag">${esc(a.category)}</span>
                  <span style="font-size:12px;color:var(--text-muted);">${esc(a.license)}</span>
                </div>
              </div>
            </div>
            <button type="button" class="fav-btn ${isFav(a.id) ? 'is-fav' : ''}" data-fav="${a.id}" aria-label="حفظ في المفضلة">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav(a.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
          </div>
          <p class="app-desc">${esc(a.shortDesc)}</p>
          <div class="tag-row">${a.platforms.map(os => `<span class="tag tag-outline">${esc(os)}</span>`).join('')}</div>
          <div class="app-card-foot">
            <div class="app-stats tabular">
              <span class="rating">${star(true)}${a.rating.toFixed(1)}</span>
              <span>${esc(a.sizeLabel)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="btn btn-secondary" style="height:34px;padding:0 10px;font-size:12.5px;" data-dl="${a.id}" title="حفظ في مدير التحميلات">قائمة</button>
              <a href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="height:34px;padding:0 13px;font-size:13px;" data-stop="1">تحميل ↗</a>
            </div>
          </div>
        </article>
      `).join('');
    } else {
      container.className = 'apps-list';
      container.innerHTML = visible.map(a => `
        <article class="app-row" data-open="${a.id}">
          <div style="display:flex;align-items:center;gap:14px;min-width:0;">
            <div class="app-icon app-icon-sm">${a.icon}</div>
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h3 class="app-title">${esc(a.name)}</h3>
                <span class="tag">${esc(a.category)}</span>
              </div>
              <div style="font-size:13px;color:var(--text-muted);">${esc(a.shortDesc)}</div>
            </div>
          </div>
          <div class="app-row-right">
            <div class="app-stats tabular">
              <span class="rating">${star(true)}${a.rating.toFixed(1)}</span>
              <span>v${esc(a.version)}</span>
              <span>${esc(a.sizeLabel)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="fav-btn ${isFav(a.id) ? 'is-fav' : ''}" data-fav="${a.id}" aria-label="المفضلة">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav(a.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              </button>
              <a href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="height:34px;font-size:13px;" data-stop="1">تحميل ↗</a>
            </div>
          </div>
        </article>
      `).join('');
    }
  }

  function renderDetail(id) {
    const app = getApp(id);
    if (!app) return;
    state.activeModalAppId = id;
    if (!app.platforms.includes(state.selectedDownloadOS)) state.selectedDownloadOS = app.platforms[0];

    $('detail-header-content').innerHTML = `
      <div class="app-icon app-icon-lg">${app.icon}</div>
      <div style="min-width:0;">
        <h2 id="detail-title" style="margin:0;font-size:21px;">${esc(app.name)}</h2>
        <div style="font-size:13.5px;color:var(--text-muted);margin:3px 0;">${esc(app.developer)} · ${esc(app.category)} · ${esc(app.license)}</div>
        <div class="app-stats tabular">
          <span class="rating">${star(true)}${app.rating.toFixed(1)}</span>
          <span>${fmtDL(app.downloads)} تحميل</span>
          <span>v${esc(app.version)}</span>
        </div>
      </div>
    `;

    const tabs = [
      { id: 'overview', label: 'نظرة عامة' },
      { id: 'changelog', label: 'التحديثات' },
      { id: 'security', label: 'الأمان والبصمة' },
      { id: 'reviews', label: `المراجعات (${allReviews(app).length})` }
    ];

    let body = '';
    if (state.activeDetailTab === 'overview') {
      body = `
        <p style="margin:0;font-size:14.5px;line-height:1.75;">${esc(app.fullDesc)}</p>
        <div>
          <h3 style="margin:0 0 10px;font-size:15px;">أبرز المزايا</h3>
          <ul style="margin:0;padding-right:18px;color:var(--text-muted);font-size:14px;display:flex;flex-direction:column;gap:6px;">
            ${app.features.map(f => `<li>${esc(f)}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h3 style="margin:0 0 10px;font-size:15px;">متطلبات التشغيل</h3>
          <div class="req-table">
            ${Object.entries(app.requirements).map(([k, v]) => `<div class="req-row"><span style="color:var(--text-muted);">${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('')}
          </div>
        </div>
      `;
    } else if (state.activeDetailTab === 'changelog') {
      body = `
        <div style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--text-muted);">
          <strong style="color:var(--text);">الإصدار ${esc(app.version)}</strong>
          <span>${esc(app.updatedAt)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${app.changelog.map(c => `<div class="info-box" style="padding:12px 14px;font-size:14px;">${esc(c)}</div>`).join('')}
        </div>
      `;
    } else if (state.activeDetailTab === 'security') {
      body = `
        <div class="info-box" style="display:flex;gap:12px;align-items:flex-start;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" style="flex-shrink:0;margin-top:2px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          <div>
            <div style="font-weight:700;font-size:14.5px;">رابط تنزيل من المصدر الرسمي للمطور</div>
            <div style="font-size:13px;color:var(--text-muted);">نوجّهك مباشرة إلى صفحة التحميل الرسمية لدى ${esc(app.developer)} لضمان حصولك على أحدث نسخة أصلية وآمنة.</div>
          </div>
        </div>
        <div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">بصمة مرجعية (SHA-256)</div>
          <div class="hash-box">
            <code>${esc(app.sha256)}</code>
            <button type="button" class="btn btn-secondary" style="height:32px;font-size:12.5px;" data-copy="${esc(app.sha256)}">نسخ</button>
          </div>
        </div>
      `;
    } else {
      body = `
        <form id="review-form" class="info-box" style="display:flex;flex-direction:column;gap:10px;">
          <strong style="font-size:14px;">أضف تقييمك</strong>
          <div class="form-grid">
            <input id="rev-author" class="form-input" type="text" required placeholder="اسمك" />
            <select id="rev-rating" class="form-input">
              <option value="5">5 نجوم — ممتاز</option>
              <option value="4">4 نجوم — جيد جداً</option>
              <option value="3">3 نجوم — جيد</option>
              <option value="2">نجمتان — مقبول</option>
              <option value="1">نجمة — ضعيف</option>
            </select>
          </div>
          <textarea id="rev-text" class="form-textarea" rows="2" required placeholder="شارك تجربتك مع التطبيق..."></textarea>
          <div><button type="submit" class="btn btn-primary" style="height:34px;font-size:13px;">نشر التقييم</button></div>
        </form>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${allReviews(app).map(r => `
            <div class="info-box" style="padding:14px;">
              <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:4px;">
                <strong>${esc(r.author)}</strong>
                <span style="color:var(--text-muted);font-size:12px;">${esc(r.date)}</span>
              </div>
              <div style="display:flex;gap:2px;margin-bottom:6px;">${[1,2,3,4,5].map(n => star(n <= r.rating)).join('')}</div>
              <div style="font-size:13.5px;color:var(--text-muted);">${esc(r.text)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    $('detail-body').innerHTML = `
      <div class="info-box" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--text-muted);">النسخة:</span>
          ${app.platforms.map(os => `<button type="button" class="chip ${state.selectedDownloadOS === os ? 'is-active' : ''}" data-sel-os="${os}" style="height:32px;">${os}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-icon ${isFav(app.id) ? 'is-fav' : ''}" data-fav="${app.id}" aria-label="المفضلة">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav(app.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
          <button type="button" class="btn btn-secondary" data-dl-modal="${app.id}">حفظ بالمدير</button>
          <a href="${esc(app.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">تحميل من المصدر الرسمي ↗</a>
        </div>
      </div>
      <div class="tabs">${tabs.map(t => `<button type="button" class="tab-btn ${state.activeDetailTab === t.id ? 'is-active' : ''}" data-dtab="${t.id}">${esc(t.label)}</button>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:14px;">${body}</div>
    `;

    const rf = $('review-form');
    if (rf) rf.addEventListener('submit', e => {
      e.preventDefault();
      const author = $('rev-author').value.trim();
      const text = $('rev-text').value.trim();
      const rating = parseInt($('rev-rating').value, 10) || 5;
      if (!author || !text) return;
      state.userReviews[app.id] = state.userReviews[app.id] || [];
      state.userReviews[app.id].unshift({ author, rating, text, date: new Date().toISOString().slice(0, 10) });
      save(KEYS.reviews, state.userReviews);
      toast('شكراً لك! تم حفظ تقييمك.', 'success');
      renderDetail(app.id);
    });
  }

  function renderDownloads() {
    if (!state.downloads.length) {
      $('downloads-list').innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);font-size:14px;">لا توجد عناصر في مدير التحميلات حالياً.</div>`;
      return;
    }
    $('downloads-list').innerHTML = state.downloads.map(d => {
      const app = getApp(d.appId);
      const label = d.status === 'completed' ? 'جاهز للتحميل' : d.status === 'paused' ? 'متوقف مؤقتاً' : `جاري التجهيز... ${d.progress}%`;
      const officialUrl = d.officialUrl || (app ? app.officialUrl : '#');
      return `
        <div class="info-box" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="app-icon app-icon-sm">${app ? app.icon : ''}</div>
            <div style="min-width:0;flex:1;">
              <div style="font-size:14px;font-weight:700;">${esc(d.name)}</div>
              <div style="font-size:12px;color:var(--text-muted);">${esc(d.os)} · v${esc(d.version)} · ${esc(d.sizeLabel)}</div>
            </div>
            <button type="button" class="fav-btn" data-rm-dl="${d.id}" aria-label="حذف">✕</button>
          </div>
          <div class="progress-track"><div class="progress-fill ${d.status === 'completed' ? 'is-done' : ''}" style="width:${d.progress}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;gap:8px;flex-wrap:wrap;">
            <span style="color:${d.status === 'completed' ? 'var(--success)' : 'var(--text-muted)'};">${label}</span>
            <div style="display:flex;gap:10px;">
              ${d.status === 'downloading' ? `<button type="button" class="text-link" data-tog-dl="${d.id}">إيقاف</button>` : ''}
              ${d.status === 'paused' ? `<button type="button" class="text-link" data-tog-dl="${d.id}">استئناف</button>` : ''}
              ${d.status === 'completed' ? `<a href="${esc(officialUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">المصدر الرسمي ↗</a>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderFavorites() {
    const items = state.favorites.map(getApp).filter(Boolean);
    if (!items.length) {
      $('favorites-list').innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--text-muted);font-size:14px;">قائمة المفضلة فارغة حالياً.</div>`;
      return;
    }
    $('favorites-list').innerHTML = items.map(a => `
      <div class="info-box" style="padding:12px;display:flex;align-items:center;gap:10px;">
        <div class="app-icon app-icon-sm" style="cursor:pointer;" data-open="${a.id}">${a.icon}</div>
        <div style="min-width:0;flex:1;cursor:pointer;" data-open="${a.id}">
          <div style="font-size:14px;font-weight:700;">${esc(a.name)}</div>
          <div style="font-size:12px;color:var(--text-muted);">${esc(a.category)} · ${esc(a.sizeLabel)}</div>
        </div>
        <a href="${esc(a.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="height:32px;font-size:12.5px;">تحميل ↗</a>
        <button type="button" class="fav-btn" data-fav="${a.id}" aria-label="إزالة">✕</button>
      </div>
    `).join('');
  }

  function renderRequests() {
    $('saved-requests-box').style.display = state.requests.length ? 'block' : 'none';
    $('saved-requests-list').innerHTML = state.requests.slice(0, 5).map(r =>
      `<li class="info-box" style="padding:8px 12px;display:flex;justify-content:space-between;"><strong>${esc(r.name)} (${esc(r.os)})</strong><span style="color:var(--text-muted);">${esc(r.date)}</span></li>`
    ).join('');
  }

  function open(id) { $(id).classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function close(id) {
    $(id).classList.remove('is-open');
    if (id === 'detail-modal') state.activeModalAppId = null;
    if (!['detail-modal', 'downloads-drawer', 'favorites-drawer', 'request-modal'].some(x => $(x).classList.contains('is-open'))) {
      document.body.style.overflow = '';
    }
  }

  function renderAll() { renderSpotlight(); renderPlatforms(); renderCategories(); renderTrending(); renderCatalog(); syncCounts(); }

  function resetFilters() {
    state.search = ''; state.platform = 'all'; state.category = 'الكل'; state.license = 'all'; state.sort = 'downloads'; state.showAll = false;
    $('header-search').value = ''; $('hero-search').value = ''; $('sort-select').value = 'downloads'; $('license-select').value = 'all';
    renderAll();
  }

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-stop]')) { e.stopPropagation(); return; }
    let el;
    if ((el = t.closest('[data-close-modal]'))) return close(el.dataset.closeModal);
    if ((el = t.closest('[data-fav]'))) { e.stopPropagation(); return toggleFavorite(el.dataset.fav); }
    if ((el = t.closest('[data-dl-modal]'))) { e.stopPropagation(); startDownload(el.dataset.dlModal, state.selectedDownloadOS); return open('downloads-drawer'); }
    if ((el = t.closest('[data-dl]'))) { e.stopPropagation(); return startDownload(el.dataset.dl, state.platform !== 'all' ? state.platform : undefined); }
    if ((el = t.closest('[data-sel-os]'))) { state.selectedDownloadOS = el.dataset.selOs; return renderDetail(state.activeModalAppId); }
    if ((el = t.closest('[data-dtab]'))) { state.activeDetailTab = el.dataset.dtab; return renderDetail(state.activeModalAppId); }
    if ((el = t.closest('[data-copy]'))) {
      navigator.clipboard?.writeText(el.dataset.copy).then(() => toast('تم نسخ بصمة SHA-256', 'success')).catch(() => toast('يمكنك النسخ يدوياً'));
      return;
    }
    if ((el = t.closest('[data-os]'))) { state.platform = el.dataset.os; return renderAll(); }
    if ((el = t.closest('[data-cat]'))) { state.category = el.dataset.cat; return renderAll(); }
    if ((el = t.closest('[data-quick-cat]'))) { state.category = el.dataset.quickCat; renderAll(); return $('catalog').scrollIntoView({ behavior: 'smooth' }); }
    if ((el = t.closest('[data-footer-os]'))) { state.platform = el.dataset.footerOs; state.category = 'الكل'; renderAll(); return $('catalog').scrollIntoView({ behavior: 'smooth' }); }
    if ((el = t.closest('[data-rm-dl]'))) {
      const id = el.dataset.rmDl;
      if (timers.has(id)) { clearInterval(timers.get(id)); timers.delete(id); }
      state.downloads = state.downloads.filter(d => d.id !== id);
      save(KEYS.downloads, state.downloads); syncCounts(); return renderDownloads();
    }
    if ((el = t.closest('[data-tog-dl]'))) {
      const d = state.downloads.find(x => x.id === el.dataset.togDl);
      if (!d) return;
      if (d.status === 'downloading') { d.status = 'paused'; clearInterval(timers.get(d.id)); timers.delete(d.id); }
      else { d.status = 'downloading'; runTimer(d.id, getApp(d.appId)); }
      save(KEYS.downloads, state.downloads); return renderDownloads();
    }
    if ((el = t.closest('[data-open]'))) { state.activeDetailTab = 'overview'; renderDetail(el.dataset.open); return open('detail-modal'); }
  });

  const syncSearch = v => { state.search = v; $('header-search').value = v; $('hero-search').value = v; renderCatalog(); };
  $('header-search').addEventListener('input', e => syncSearch(e.target.value));
  $('hero-search').addEventListener('input', e => syncSearch(e.target.value));
  $('hero-search-btn').addEventListener('click', () => $('catalog').scrollIntoView({ behavior: 'smooth' }));
  $('sort-select').addEventListener('change', e => { state.sort = e.target.value; renderCatalog(); });
  $('license-select').addEventListener('change', e => { state.license = e.target.value; renderCatalog(); });
  $('view-grid-btn').addEventListener('click', () => { state.view = 'grid'; renderCatalog(); });
  $('view-list-btn').addEventListener('click', () => { state.view = 'list'; renderCatalog(); });
  $('load-more-btn').addEventListener('click', () => {
    state.showAll = !state.showAll;
    renderCatalog();
    if (!state.showAll) $('catalog').scrollIntoView({ behavior: 'smooth' });
  });
  $('view-top-rated-btn').addEventListener('click', () => { state.sort = 'rating'; $('sort-select').value = 'rating'; state.showAll = true; renderCatalog(); $('catalog').scrollIntoView({ behavior: 'smooth' }); });
  $('reset-filters-btn').addEventListener('click', resetFilters);
  $('empty-reset-btn').addEventListener('click', resetFilters);
  $('theme-toggle').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
  $('open-downloads-btn').addEventListener('click', () => { renderDownloads(); open('downloads-drawer'); });
  $('footer-downloads-link').addEventListener('click', () => { renderDownloads(); open('downloads-drawer'); });
  $('open-favorites-btn').addEventListener('click', () => { renderFavorites(); open('favorites-drawer'); });
  $('footer-favorites-link').addEventListener('click', () => { renderFavorites(); open('favorites-drawer'); });
  $('clear-downloads-btn').addEventListener('click', () => {
    state.downloads = state.downloads.filter(d => d.status !== 'completed');
    save(KEYS.downloads, state.downloads); syncCounts(); renderDownloads(); toast('تم مسح العناصر المكتملة');
  });
  ['nav-request-btn', 'banner-request-btn', 'empty-request-btn', 'footer-request-link'].forEach(id => {
    $(id).addEventListener('click', () => { renderRequests(); open('request-modal'); });
  });
  $('request-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('req-name').value.trim();
    if (!name) return;
    state.requests.unshift({ name, os: $('req-os').value, cat: $('req-cat').value, notes: $('req-notes').value.trim(), date: new Date().toISOString().slice(0, 10) });
    save(KEYS.requests, state.requests); $('request-form').reset(); renderRequests();
    toast(`تم تسجيل طلبك لإضافة ${name} بنجاح`, 'success'); close('request-modal');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') ['detail-modal', 'downloads-drawer', 'favorites-drawer', 'request-modal'].forEach(close);
    else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault(); (window.innerWidth >= 900 ? $('header-search') : $('hero-search')).focus();
    }
  });

  applyTheme(state.theme);
  renderAll();
  renderDownloads();
  renderFavorites();
})();
