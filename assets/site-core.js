/* ==========================================================================
   常溫編集所 · Unified Site Core Runtime (/assets/site-core.js)
   - Centralized Mobile Drawer, Submenu Keyboard/Escape Handling & SW Registration
   - Live Site Stats Sync (Tools / Articles / Custom Courses) without per-file edits
   - Dynamic Custom Course Injection into Staged Learning Roadmaps
   ========================================================================== */
(function () {
  'use strict';

  // 1. Unified Mobile Drawer & Navigation Accessibility Controller
  function initNavigation() {
    var toggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer || toggle.hasAttribute('data-ae-nav-bound')) return;
    // Guard: never double-bind if a page still has its own custom inline #nav-toggle handler
    var hasInlineNav = Array.prototype.some.call(
      document.querySelectorAll('script:not([src])'),
      function (s) {
        return s.textContent.indexOf("getElementById('nav-toggle')") > -1 ||
               s.textContent.indexOf('getElementById("nav-toggle")') > -1;
      }
    );
    if (hasInlineNav) return;

    toggle.setAttribute('data-ae-nav-bound', '1');
    var icon = toggle.querySelector('i');
    function setOpen(open) {
      drawer.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
      if (icon) icon.className = open ? 'ph ph-x' : 'ph ph-list';
    }
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!drawer.classList.contains('open'));
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // 2. Live Custom Courses & Global Stats Sync
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mergeCustomCourses(cloudCourses) {
    var map = {};
    (Array.isArray(cloudCourses) ? cloudCourses : []).forEach(function (c) {
      if (c && c.id) map[c.id] = c;
    });
    // Also merge local admin draft/published custom courses on this browser for instant preview
    try {
      var cwRaw = JSON.parse(localStorage.getItem('ambient-cw-prod-v1') || 'null');
      if (cwRaw) {
        if (Array.isArray(cwRaw.customCourses)) {
          cwRaw.customCourses.forEach(function (c) {
            if (c && c.id) map[c.id] = c;
          });
        }
        if (Array.isArray(cwRaw.deletedCustomIds)) {
          cwRaw.deletedCustomIds.forEach(function (delId) { delete map[delId]; });
        }
        if (Array.isArray(cwRaw.offIds)) {
          cwRaw.offIds.forEach(function (offId) { if (map[offId]) map[offId].on = false; });
        }
      }
    } catch (e) {}
    return Object.keys(map).map(function (k) { return map[k]; }).filter(function (c) { return c.on !== false; });
  }

  function syncDynamicRoadmapCourses(customCourses) {
    var pathName = (location.pathname || '').replace(/^\/|\.html$/g, '');
    if (['finance-roadmap', 'psychology-roadmap', 'design-roadmap', 'coding-roadmap'].indexOf(pathName) === -1) return;

    var matched = customCourses.filter(function (c) {
      var rmSlug = String(c.roadmap || '').replace(/^\/|\.html$/g, '');
      return rmSlug === pathName && c.roadmapStage;
    });
    if (!matched.length) return;

    matched.forEach(function (c) {
      var stageEl = document.getElementById(c.roadmapStage) || document.getElementById('body-' + c.roadmapStage);
      if (!stageEl) return;
      var listEl = stageEl.querySelector('.rm-course-list');
      if (!listEl || listEl.querySelector('[data-course-id="' + c.id + '"]')) return;

      var chLen = Array.isArray(c.chapters) ? c.chapters.length : (c.chCount || 1);
      var href = '/courses/lesson?id=' + encodeURIComponent(c.id);
      var pairedHtml = (c.tool && c.tool[0])
        ? '<a href="' + escHtml(c.tool[0]) + '" class="rm-paired-tool"><i class="ph ph-wrench" aria-hidden="true"></i> 搭配實作：' + escHtml(c.tool[1]) + ' →</a>'
        : '';

      var card = document.createElement('div');
      card.className = 'rm-item';
      card.setAttribute('data-type', 'course');
      card.setAttribute('data-uid', 'c:' + c.id);
      card.setAttribute('data-course-id', c.id);
      card.setAttribute('data-ch-total', String(chLen));
      card.setAttribute('data-label', '課程：' + c.t);
      card.setAttribute('data-href', href);
      card.innerHTML =
        '<label class="rm-chk" title="標記已完成"><input type="checkbox" data-check="c:' + escHtml(c.id) + '"><span></span></label>' +
        '<div class="rm-item-body">' +
        '  <div class="rm-item-top">' +
        '    <span class="rm-pill course">🎓 課程 · ' + escHtml(c.lvl || '入門') + ' · ' + chLen + '章</span>' +
             (Number(c.price) === 0 ? '<span class="rm-pill free">免費公開課</span>' : '<span class="rm-pill trial">第 1 章免費試讀</span>') +
        '  </div>' +
        '  <a href="' + escHtml(href) + '" class="rm-item-title">' + escHtml(c.t) + '</a>' +
        '  <p class="rm-item-desc">' + escHtml(c.d || '') + '</p>' +
           pairedHtml +
        '</div>' +
        '<a href="' + escHtml(href) + '" class="rm-go">進入教室 →</a>';
      listEl.appendChild(card);
    });
  }

  function applyLiveStats(cfg, customCourses) {
    var toolsN = (cfg && cfg.stats && cfg.stats.tools) || 94;
    var artsN = (cfg && cfg.stats && cfg.stats.articles) || 144;
    var coursesN = ((cfg && cfg.stats && cfg.stats.baseCourses) || 43) + customCourses.length;

    // Update any course count labels dynamically when new courses are added via Admin Studio!
    if (coursesN !== 43) {
      document.querySelectorAll('a[href="/courses/"], .ae-roadmaps-suite-banner, .site-footer').forEach(function (el) {
        if (el.children.length === 0 && /\b43\s*堂課/.test(el.textContent)) {
          el.textContent = el.textContent.replace(/\b43\s*堂課/g, coursesN + ' 堂課');
        }
      });
    }

    // Ensure mobile drawer & footer tool/article counts never drift
    document.querySelectorAll('.drawer-link span, .nav-sub-text small').forEach(function (el) {
      if (/全部工具\s*\(\d+\)/.test(el.textContent)) {
        el.textContent = el.textContent.replace(/全部工具\s*\(\d+\)/, '全部工具 (' + toolsN + ')');
      } else if (/文章專區\s*\(\d+\)/.test(el.textContent)) {
        el.textContent = el.textContent.replace(/文章專區\s*\(\d+\)/, '文章專區 (' + artsN + ')');
      } else if (/\d+\s*款免費線上計算與決策工具/.test(el.textContent)) {
        el.textContent = toolsN + ' 款免費線上計算與決策工具';
      }
    });

    syncDynamicRoadmapCourses(customCourses);
  }

  function loadConfigAndSync() {
    var cachedCfg = null;
    var cachedCustom = null;
    try {
      cachedCfg = JSON.parse(sessionStorage.getItem('ae_site_cfg_v1') || 'null');
      cachedCustom = JSON.parse(sessionStorage.getItem('ae_custom_courses_v1') || 'null');
    } catch (e) {}

    if (cachedCfg && cachedCustom) {
      applyLiveStats(cachedCfg, mergeCustomCourses(cachedCustom));
    }

    Promise.all([
      fetch('/assets/site-config.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
      fetch('/assets/courses-custom.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (res) {
      var cfg = res[0] || cachedCfg;
      var customList = (res[1] && Array.isArray(res[1].courses)) ? res[1].courses : (cachedCustom || []);
      try {
        if (res[0]) sessionStorage.setItem('ae_site_cfg_v1', JSON.stringify(res[0]));
        if (res[1]) sessionStorage.setItem('ae_custom_courses_v1', JSON.stringify(customList));
      } catch (e) {}
      window.AE_SITE_CONFIG = cfg;
      applyLiveStats(cfg, mergeCustomCourses(customList));
    });
  }

  // 3. Service Worker Registration
  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initNavigation();
      loadConfigAndSync();
      registerSW();
    });
  } else {
    initNavigation();
    loadConfigAndSync();
    registerSW();
  }
})();
