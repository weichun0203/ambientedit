/* ==========================================================================
   常溫編集所 Ambient Edit Studio · Full-Screen Visual Preloader Animation
   - Zero text flash (executes synchronously in <head> before <body> paints)
   - Pure inline SVG brand halo animation (0ms network latency, no raw loading text)
   - Auto-adapts to Light / Course World Dark Mode & prefers-reduced-motion
   - Smooth cubic-bezier exit + BFCache safe + 1600ms hard failsafe timeout
   ========================================================================== */
(function () {
  'use strict';
  if (window.__aePreloaderInit) return;
  window.__aePreloaderInit = true;

  var startTime = Date.now();
  var isInternalNav = false;
  try {
    isInternalNav = !!(document.referrer && new URL(document.referrer).origin === location.origin);
  } catch (e) {}

  var MIN_DURATION = isInternalNav ? 240 : 420;
  var MAX_FAILSAFE = 1600;
  var holdCount = 0;
  var domReady = false;
  var dismissed = false;

  // 1. Inject critical preloader CSS immediately in <head>
  var style = document.createElement('style');
  style.id = 'ae-preloader-css';
  style.textContent =
    '#ae-preloader{' +
      'position:fixed;inset:0;z-index:999999;' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;' +
      'background:radial-gradient(circle at 50% 42%,#fdfbf7 0%,#f7f3ee 60%,#efe7dd 100%);' +
      'opacity:1;visibility:visible;' +
      'transition:opacity .44s cubic-bezier(.22,1,.36,1),transform .44s cubic-bezier(.22,1,.36,1),visibility .44s;' +
      'pointer-events:all;user-select:none;-webkit-user-select:none;' +
    '}' +
    'html[data-theme="dark"] #ae-preloader{' +
      'background:radial-gradient(circle at 50% 42%,#281e1a 0%,#1e1714 62%,#14100e 100%);' +
    '}' +
    '#ae-preloader.ae-pl-hide{' +
      'opacity:0;visibility:hidden;transform:scale(1.03);pointer-events:none;' +
    '}' +
    '.ae-pl-emblem{' +
      'position:relative;width:104px;height:104px;display:flex;align-items:center;justify-content:center;' +
    '}' +
    '.ae-pl-emblem svg{width:104px;height:104px;overflow:visible}' +
    '.ae-pl-aura{transform-origin:52px 52px;animation:aePlPulse 2.1s ease-in-out infinite}' +
    '.ae-pl-orbit{transform-origin:52px 52px;animation:aePlSpin 9s linear infinite}' +
    '.ae-pl-arc{transform-origin:52px 52px;stroke-dasharray:188;stroke-dashoffset:130;animation:aePlArc 1.5s cubic-bezier(.65,0,.35,1) infinite}' +
    '.ae-pl-core{transform-origin:52px 52px;animation:aePlCore 2.1s ease-in-out infinite}' +
    '.ae-pl-bar{' +
      'width:116px;height:3px;border-radius:99px;overflow:hidden;' +
      'background:rgba(163,109,96,.18);position:relative;' +
    '}' +
    'html[data-theme="dark"] .ae-pl-bar{background:rgba(224,130,108,.2)}' +
    '.ae-pl-bar i{' +
      'position:absolute;top:0;left:0;height:100%;width:46%;border-radius:99px;' +
      'background:linear-gradient(90deg,#d4a59a,#a36d60,#5e7a6f);' +
      'animation:aePlSlide 1.15s cubic-bezier(.45,.05,.55,.95) infinite;' +
    '}' +
    '@keyframes aePlSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}' +
    '@keyframes aePlPulse{0%,100%{transform:scale(.92);opacity:.45}50%{transform:scale(1.08);opacity:.9}}' +
    '@keyframes aePlCore{0%,100%{transform:scale(.96)}50%{transform:scale(1.05)}}' +
    '@keyframes aePlArc{' +
      '0%{stroke-dashoffset:175;transform:rotate(0deg)}' +
      '50%{stroke-dashoffset:52;transform:rotate(160deg)}' +
      '100%{stroke-dashoffset:175;transform:rotate(360deg)}' +
    '}' +
    '@keyframes aePlSlide{' +
      '0%{transform:translateX(-110%)}' +
      '100%{transform:translateX(260%)}' +
    '}' +
    '@media(prefers-reduced-motion:reduce){' +
      '.ae-pl-aura,.ae-pl-orbit,.ae-pl-arc,.ae-pl-core,.ae-pl-bar i{animation:none !important}' +
      '#ae-preloader{transition:opacity .2s ease !important;transform:none !important}' +
    '}';
  (document.head || document.documentElement).appendChild(style);

  // 2. Mount full-screen visual curtain immediately on <html> (before <body> paints!)
  var overlay = document.createElement('div');
  overlay.id = 'ae-preloader';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML =
    '<div class="ae-pl-emblem">' +
      '<svg viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<circle class="ae-pl-aura" cx="52" cy="52" r="42" fill="rgba(212,165,154,0.13)"/>' +
        '<g class="ae-pl-orbit">' +
          '<circle cx="52" cy="52" r="46" stroke="rgba(163,109,96,0.28)" stroke-width="1.2" stroke-dasharray="4 6"/>' +
          '<circle cx="52" cy="6" r="3.5" fill="#5e7a6f"/>' +
        '</g>' +
        '<circle cx="52" cy="52" r="30" stroke="rgba(163,109,96,0.16)" stroke-width="2.2"/>' +
        '<circle class="ae-pl-arc" cx="52" cy="52" r="30" stroke="#a36d60" stroke-width="2.6" stroke-linecap="round"/>' +
        '<g class="ae-pl-core">' +
          '<path d="M38 60C42 48 48 42 52 42C56 42 62 48 66 60" stroke="#a36d60" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M35 61.5C43 58 61 58 69 61.5" stroke="#5e7a6f" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="52" cy="36" r="3.2" fill="#d4a59a"/>' +
        '</g>' +
      '</svg>' +
    '</div>' +
    '<div class="ae-pl-bar"><i></i></div>';
  document.documentElement.appendChild(overlay);

  function hideNow() {
    if (dismissed) return;
    dismissed = true;
    overlay.classList.add('ae-pl-hide');
    setTimeout(function () {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 480);
  }

  function tryDismiss() {
    if (dismissed || !domReady || holdCount > 0) return;
    var elapsed = Date.now() - startTime;
    var wait = Math.max(0, MIN_DURATION - elapsed);
    setTimeout(hideNow, wait);
  }

  function onReady() {
    domReady = true;
    if (document.fonts && document.fonts.ready) {
      var fontRace = new Promise(function (resolve) {
        var settled = false;
        var finish = function () { if (!settled) { settled = true; resolve(); } };
        document.fonts.ready.then(finish, finish);
        setTimeout(finish, 450);
      });
      fontRace.then(tryDismiss);
    } else {
      tryDismiss();
    }
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    onReady();
  } else {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
    window.addEventListener('load', function () {
      domReady = true;
      tryDismiss();
    }, { once: true });
  }

  // BFCache restore protection (never stuck when clicking browser Back/Forward)
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) hideNow();
  });

  // Hard failsafe so slow external scripts never block the user
  setTimeout(hideNow, MAX_FAILSAFE);

  // Public coordination API for async pages (e.g., courses/lesson.html)
  window.AEPreloader = {
    hold: function () {
      holdCount++;
    },
    done: function () {
      if (holdCount > 0) holdCount--;
      tryDismiss();
    },
    hide: hideNow
  };
})();
