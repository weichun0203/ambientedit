/* ==========================================================================
   常溫編集所 Ambient Edit Studio — Left Slide-Out Profile & Resume Drawer
   Author: 廖瑋群 Daniel Liao
   Single-source configuration: edit PROFILE_DATA below to update all pages.
   ========================================================================== */
(function () {
  'use strict';

  if (window.__AMBIENT_PROFILE_DRAWER_LOADED__) return;
  window.__AMBIENT_PROFILE_DRAWER_LOADED__ = true;

  // Skip on individual course player lesson pages (/courses/<slug>) or internal custom calculators
  var path = window.location.pathname || '/';
  if (
    (path.indexOf('/courses/') === 0 && path !== '/courses/' && path !== '/courses/index.html') ||
    path.indexOf('/amber-shipping-calculator') === 0
  ) {
    return;
  }

  // ========================================================================
  // Editable Profile & Resume Data (修改此處即可全站同步更新)
  // ========================================================================
  var PROFILE_DATA = {
    nameZh: '廖瑋群',
    nameEn: 'Daniel Liao',
    initials: 'DL',
    avatarUrl: '', // 若未來想換成真人照片，填入例如 '/assets/daniel-avatar.jpg' 即可自動切換
    headline: '能獨立交付線索流程與網站的行銷營運者',
    statusText: '開放專案合作 / 接案 · TAIWAN',
    resumeUrl: '/resume',
    email: 'weichun0203@gmail.com',
    linkedin: 'https://www.linkedin.com/in/%E5%BB%96%E7%91%8B%E7%BE%A4-daniel-liao-9ba297299/',
    instagram: 'https://www.instagram.com/ambientedit_/?hl=zh-tw',
    line: 'https://line.me/R/ti/p/@890mvlvl',
    metrics: [
      { num: '93+', label: '獨立開發工具' },
      { num: '144+', label: 'SEO 專欄文章' },
      { num: 'E2E', label: '線索＆網站交付' }
    ],
    skills: [
      '線索獲取流程 (Lead Flow)',
      '網站企劃與獨立建置',
      '技術＆內容 SEO 營運',
      '轉換漏斗優化',
      '互動行銷工具開發',
      '品牌數位營運'
    ],
    experiences: [
      {
        role: '負責人 Founder',
        org: '常溫編集所 Ambient Edit',
        highlight: '獨立完成全站架構、93+ 款互動引流工具、144 篇 SEO 專欄與 KNOTED 電商選物線索漏斗。',
        current: true
      },
      {
        role: '行銷專員',
        org: '輔康企業',
        highlight: '負責品牌數位行銷企劃、潛在客戶線索流程梳理與跨管道曝光推廣。',
        current: false
      },
      {
        role: '網站營運',
        org: 'BYUMS',
        highlight: '主導網站內容維運、頁面資訊架構與使用者瀏覽轉換動線優化。',
        current: false
      },
      {
        role: '行銷專員',
        org: '富喆興業',
        highlight: '執行品牌市場行銷推廣、內容素材企劃與受眾溝通專案。',
        current: false
      }
    ]
  };

  window.AMBIENT_PROFILE_DATA = PROFILE_DATA;

  function injectStyles() {
    if (document.getElementById('apd-styles')) return;
    var style = document.createElement('style');
    style.id = 'apd-styles';
    style.textContent = [
      '/* Left Edge Collapsed Trigger Tab */',
      '.apd-trigger {',
      '  position: fixed;',
      '  left: 0;',
      '  top: 50%;',
      '  transform: translateY(-50%);',
      '  z-index: 1240;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  gap: 8px;',
      '  padding: 12px 7px 12px 6px;',
      '  background: linear-gradient(170deg, #1b2420 0%, #262220 100%);',
      '  color: #f7f3ee;',
      '  border: 1px solid rgba(212, 165, 154, 0.42);',
      '  border-left: none;',
      '  border-radius: 0 14px 14px 0;',
      '  box-shadow: 4px 8px 24px rgba(24, 22, 20, 0.22);',
      '  cursor: pointer;',
      '  font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;',
      '  transition: padding-left 0.22s ease, background 0.22s ease, border-color 0.22s ease, opacity 0.2s ease, transform 0.22s ease;',
      '}',
      '.apd-trigger:hover {',
      '  padding-left: 11px;',
      '  border-color: #e2c29d;',
      '  background: linear-gradient(170deg, #212d28 0%, #2f2927 100%);',
      '}',
      '.apd-trigger:focus-visible {',
      '  outline: 2px solid #d4a59a;',
      '  outline-offset: 2px;',
      '}',
      '.apd-trigger.is-hidden {',
      '  opacity: 0;',
      '  pointer-events: none;',
      '  transform: translate(-100%, -50%);',
      '}',
      '.apd-trigger-dot {',
      '  width: 8px;',
      '  height: 8px;',
      '  border-radius: 50%;',
      '  background: #4ade80;',
      '  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.22);',
      '  animation: apdPulse 2.4s infinite ease-in-out;',
      '}',
      '@keyframes apdPulse {',
      '  0%, 100% { box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.18); }',
      '  50% { box-shadow: 0 0 0 5px rgba(74, 222, 128, 0.34); }',
      '}',
      '.apd-trigger-label {',
      '  writing-mode: vertical-rl;',
      '  text-orientation: mixed;',
      '  font-size: 11.5px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.16em;',
      '  color: #f7f3ee;',
      '  line-height: 1;',
      '}',
      '.apd-trigger-chevron {',
      '  font-size: 13px;',
      '  color: #e2c29d;',
      '  line-height: 1;',
      '  font-weight: 700;',
      '}',

      '/* Backdrop */',
      '.apd-backdrop {',
      '  position: fixed;',
      '  inset: 0;',
      '  z-index: 1280;',
      '  background: rgba(20, 18, 17, 0.38);',
      '  backdrop-filter: blur(3px);',
      '  -webkit-backdrop-filter: blur(3px);',
      '  opacity: 0;',
      '  visibility: hidden;',
      '  transition: opacity 0.25s ease, visibility 0.25s ease;',
      '}',
      '.apd-backdrop.is-open {',
      '  opacity: 1;',
      '  visibility: visible;',
      '}',

      '/* Slide-Out Left Sidebar Panel */',
      '.apd-drawer {',
      '  position: fixed;',
      '  top: 0;',
      '  left: 0;',
      '  bottom: 0;',
      '  width: 332px;',
      '  max-width: calc(100vw - 28px);',
      '  z-index: 1290;',
      '  background: linear-gradient(180deg, #18221e 0%, #211f1d 52%, #191716 100%);',
      '  color: #f7f3ee;',
      '  border-right: 1px solid rgba(226, 194, 157, 0.22);',
      '  box-shadow: 14px 0 44px rgba(15, 14, 13, 0.42);',
      '  display: flex;',
      '  flex-direction: column;',
      '  transform: translateX(-104%);',
      '  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);',
      '  font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;',
      '  overflow: hidden;',
      '}',
      '.apd-drawer.is-open {',
      '  transform: translateX(0);',
      '}',

      '.apd-scroll {',
      '  flex: 1;',
      '  overflow-y: auto;',
      '  padding: 20px 22px 24px;',
      '  scrollbar-width: thin;',
      '  scrollbar-color: rgba(226, 194, 157, 0.28) transparent;',
      '}',
      '.apd-scroll::-webkit-scrollbar { width: 5px; }',
      '.apd-scroll::-webkit-scrollbar-thumb { background: rgba(226, 194, 157, 0.28); border-radius: 99px; }',

      '/* Top Bar */',
      '.apd-topbar {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  margin-bottom: 16px;',
      '}',
      '.apd-eyebrow {',
      '  font-size: 10px;',
      '  font-weight: 700;',
      '  letter-spacing: 0.2em;',
      '  text-transform: uppercase;',
      '  color: #e2c29d;',
      '  opacity: 0.88;',
      '}',
      '.apd-close-btn {',
      '  width: 34px;',
      '  height: 34px;',
      '  border-radius: 50%;',
      '  border: 1px solid rgba(226, 194, 157, 0.28);',
      '  background: rgba(255, 255, 255, 0.05);',
      '  color: #f7f3ee;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  cursor: pointer;',
      '  font-size: 16px;',
      '  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;',
      '}',
      '.apd-close-btn:hover {',
      '  background: rgba(212, 165, 154, 0.22);',
      '  border-color: #e2c29d;',
      '  transform: scale(1.04);',
      '}',

      '/* Profile Identity Block */',
      '.apd-profile {',
      '  text-align: center;',
      '  padding-bottom: 16px;',
      '  border-bottom: 1px solid rgba(255, 255, 255, 0.09);',
      '}',
      '.apd-avatar-ring {',
      '  width: 72px;',
      '  height: 72px;',
      '  margin: 0 auto 12px;',
      '  border-radius: 50%;',
      '  padding: 3px;',
      '  background: linear-gradient(135deg, #e2c29d 0%, #d4a59a 55%, #8da399 100%);',
      '  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);',
      '}',
      '.apd-avatar-inner {',
      '  width: 100%;',
      '  height: 100%;',
      '  border-radius: 50%;',
      '  background: #1f2824;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  overflow: hidden;',
      '  font-family: "Noto Serif TC", Georgia, serif;',
      '  font-size: 22px;',
      '  font-weight: 700;',
      '  letter-spacing: 0.06em;',
      '  color: #e2c29d;',
      '}',
      '.apd-avatar-inner img {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  display: block;',
      '}',
      '.apd-name {',
      '  font-family: "Noto Serif TC", Georgia, serif;',
      '  font-size: 20px;',
      '  font-weight: 700;',
      '  color: #fdfbf7;',
      '  letter-spacing: 0.06em;',
      '  line-height: 1.35;',
      '}',
      '.apd-name span {',
      '  font-size: 14px;',
      '  font-weight: 400;',
      '  color: #d6ceca;',
      '  letter-spacing: 0.08em;',
      '  margin-left: 6px;',
      '}',
      '.apd-headline {',
      '  margin-top: 6px;',
      '  font-size: 12.5px;',
      '  font-weight: 600;',
      '  color: #e2c29d;',
      '  line-height: 1.55;',
      '  letter-spacing: 0.03em;',
      '}',
      '.apd-status {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 7px;',
      '  margin-top: 10px;',
      '  padding: 4px 12px;',
      '  border-radius: 999px;',
      '  background: rgba(74, 222, 128, 0.11);',
      '  border: 1px solid rgba(74, 222, 128, 0.30);',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.06em;',
      '  color: #bbf7d0;',
      '}',
      '.apd-status-dot {',
      '  width: 7px;',
      '  height: 7px;',
      '  border-radius: 50%;',
      '  background: #4ade80;',
      '  flex-shrink: 0;',
      '}',

      '/* Metrics Strip */',
      '.apd-metrics {',
      '  display: grid;',
      '  grid-template-columns: repeat(3, 1fr);',
      '  gap: 8px;',
      '  margin: 15px 0;',
      '}',
      '.apd-metric-box {',
      '  background: rgba(255, 255, 255, 0.04);',
      '  border: 1px solid rgba(255, 255, 255, 0.08);',
      '  border-radius: 11px;',
      '  padding: 8px 6px;',
      '  text-align: center;',
      '}',
      '.apd-metric-num {',
      '  font-family: "Noto Serif TC", Georgia, serif;',
      '  font-size: 15px;',
      '  font-weight: 700;',
      '  color: #e2c29d;',
      '  line-height: 1.2;',
      '}',
      '.apd-metric-lbl {',
      '  font-size: 10px;',
      '  color: #bdb4b0;',
      '  margin-top: 3px;',
      '  letter-spacing: 0.02em;',
      '}',

      '/* Section Headers */',
      '.apd-sec-title {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '  font-size: 10.5px;',
      '  font-weight: 700;',
      '  letter-spacing: 0.18em;',
      '  text-transform: uppercase;',
      '  color: #e2c29d;',
      '  margin: 16px 0 10px;',
      '}',
      '.apd-sec-title::after {',
      '  content: "";',
      '  flex: 1;',
      '  height: 1px;',
      '  background: rgba(226, 194, 157, 0.2);',
      '}',

      '/* Experience Timeline */',
      '.apd-timeline {',
      '  position: relative;',
      '  padding-left: 14px;',
      '  border-left: 1px solid rgba(226, 194, 157, 0.25);',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 11px;',
      '}',
      '.apd-exp-item {',
      '  position: relative;',
      '}',
      '.apd-exp-item::before {',
      '  content: "";',
      '  position: absolute;',
      '  left: -18px;',
      '  top: 6px;',
      '  width: 7px;',
      '  height: 7px;',
      '  border-radius: 50%;',
      '  background: #8da399;',
      '  border: 1.5px solid #1d2320;',
      '}',
      '.apd-exp-item.is-current::before {',
      '  background: #e2c29d;',
      '  box-shadow: 0 0 0 3px rgba(226, 194, 157, 0.22);',
      '}',
      '.apd-exp-head {',
      '  display: flex;',
      '  align-items: baseline;',
      '  justify-content: space-between;',
      '  gap: 6px;',
      '}',
      '.apd-exp-org {',
      '  font-size: 13px;',
      '  font-weight: 700;',
      '  color: #fdfbf7;',
      '}',
      '.apd-exp-role {',
      '  font-size: 11px;',
      '  font-weight: 600;',
      '  color: #d4a59a;',
      '  white-space: nowrap;',
      '}',
      '.apd-exp-desc {',
      '  font-size: 11.5px;',
      '  color: #c2b9b5;',
      '  line-height: 1.55;',
      '  margin-top: 2px;',
      '}',

      '/* Skills Tags */',
      '.apd-skills {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  gap: 6px;',
      '}',
      '.apd-skill-tag {',
      '  font-size: 11px;',
      '  padding: 4px 9px;',
      '  border-radius: 999px;',
      '  background: rgba(141, 163, 153, 0.14);',
      '  border: 1px solid rgba(141, 163, 153, 0.3);',
      '  color: #dce6e2;',
      '  letter-spacing: 0.02em;',
      '}',

      '/* CTA Buttons */',
      '.apd-ctas {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '  margin-top: 18px;',
      '}',
      '.apd-btn-primary {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 6px;',
      '  width: 100%;',
      '  padding: 10px 14px;',
      '  border-radius: 12px;',
      '  background: linear-gradient(135deg, #d4a59a 0%, #b88376 100%);',
      '  color: #1c1918 !important;',
      '  font-size: 12.5px;',
      '  font-weight: 700;',
      '  letter-spacing: 0.06em;',
      '  text-decoration: none !important;',
      '  transition: transform 0.18s ease, filter 0.18s ease;',
      '  box-shadow: 0 6px 18px rgba(212, 165, 154, 0.25);',
      '}',
      '.apd-btn-primary:hover {',
      '  transform: translateY(-1px);',
      '  filter: brightness(1.06);',
      '}',
      '.apd-btn-secondary {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 6px;',
      '  width: 100%;',
      '  padding: 9px 14px;',
      '  border-radius: 12px;',
      '  background: rgba(255, 255, 255, 0.05);',
      '  border: 1px solid rgba(226, 194, 157, 0.32);',
      '  color: #f7f3ee !important;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  letter-spacing: 0.05em;',
      '  text-decoration: none !important;',
      '  transition: background 0.18s ease, border-color 0.18s ease;',
      '}',
      '.apd-btn-secondary:hover {',
      '  background: rgba(226, 194, 157, 0.14);',
      '  border-color: #e2c29d;',
      '}',

      '/* Footer Social Icons */',
      '.apd-footer {',
      '  padding: 12px 22px 16px;',
      '  border-top: 1px solid rgba(255, 255, 255, 0.08);',
      '  background: rgba(18, 16, 15, 0.65);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '}',
      '.apd-socials {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '}',
      '.apd-social-btn {',
      '  width: 34px;',
      '  height: 34px;',
      '  border-radius: 50%;',
      '  border: 1px solid rgba(255, 255, 255, 0.16);',
      '  background: rgba(255, 255, 255, 0.04);',
      '  color: #e7e0dc !important;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  text-decoration: none !important;',
      '  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;',
      '}',
      '.apd-social-btn:hover {',
      '  background: #e2c29d;',
      '  border-color: #e2c29d;',
      '  color: #1c1918 !important;',
      '  transform: translateY(-2px);',
      '}',
      '.apd-social-btn svg {',
      '  width: 15px;',
      '  height: 15px;',
      '  fill: currentColor;',
      '}',
      '.apd-copy-email {',
      '  font-size: 11px;',
      '  color: #bdb4b0;',
      '  background: none;',
      '  border: none;',
      '  cursor: pointer;',
      '  padding: 4px 6px;',
      '  border-radius: 6px;',
      '  transition: color 0.2s ease, background 0.2s ease;',
      '}',
      '.apd-copy-email:hover {',
      '  color: #e2c29d;',
      '  background: rgba(255, 255, 255, 0.06);',
      '}',

      '@media (max-width: 640px) {',
      '  .apd-trigger {',
      '    top: auto;',
      '    bottom: 92px;',
      '    transform: none;',
      '    padding: 10px 6px 10px 5px;',
      '  }',
      '  .apd-trigger.is-hidden {',
      '    transform: translateX(-100%);',
      '  }',
      '  .apd-trigger-label { font-size: 11px; }',
      '}',
      '@media print {',
      '  .apd-trigger, .apd-backdrop, .apd-drawer { display: none !important; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildDrawer() {
    if (document.getElementById('apd-drawer')) return;

    var d = PROFILE_DATA;

    // 1. Collapsed Left-Edge Trigger
    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'apd-trigger';
    trigger.className = 'apd-trigger';
    trigger.setAttribute('aria-label', '展開廖瑋群 Daniel Liao 個人履歷與經歷側欄');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'apd-drawer');
    trigger.innerHTML = [
      '<span class="apd-trigger-dot" aria-hidden="true"></span>',
      '<span class="apd-trigger-label">履歷 · 合作</span>',
      '<span class="apd-trigger-chevron" aria-hidden="true">›</span>'
    ].join('');

    // 2. Backdrop
    var backdrop = document.createElement('div');
    backdrop.id = 'apd-backdrop';
    backdrop.className = 'apd-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    // 3. Drawer Panel
    var drawer = document.createElement('aside');
    drawer.id = 'apd-drawer';
    drawer.className = 'apd-drawer';
    drawer.setAttribute('aria-label', '廖瑋群 Daniel Liao 個人履歷與合作資訊');
    drawer.setAttribute('aria-hidden', 'true');

    var avatarContent = d.avatarUrl
      ? '<img src="' + d.avatarUrl + '" alt="' + d.nameZh + ' ' + d.nameEn + '">'
      : '<span>' + d.initials + '</span>';

    var metricsHtml = d.metrics.map(function (m) {
      return (
        '<div class="apd-metric-box">' +
          '<div class="apd-metric-num">' + m.num + '</div>' +
          '<div class="apd-metric-lbl">' + m.label + '</div>' +
        '</div>'
      );
    }).join('');

    var expHtml = d.experiences.map(function (e) {
      return (
        '<div class="apd-exp-item' + (e.current ? ' is-current' : '') + '">' +
          '<div class="apd-exp-head">' +
            '<span class="apd-exp-org">' + e.org + '</span>' +
            '<span class="apd-exp-role">' + e.role + '</span>' +
          '</div>' +
          '<p class="apd-exp-desc">' + e.highlight + '</p>' +
        '</div>'
      );
    }).join('');

    var skillsHtml = d.skills.map(function (s) {
      return '<span class="apd-skill-tag">' + s + '</span>';
    }).join('');

    drawer.innerHTML = [
      '<div class="apd-scroll">',
        '<div class="apd-topbar">',
          '<span class="apd-eyebrow">ABOUT THE BUILDER</span>',
          '<button type="button" class="apd-close-btn" id="apd-close-btn" aria-label="收合履歷側欄" title="收合側欄">‹</button>',
        '</div>',

        '<div class="apd-profile">',
          '<div class="apd-avatar-ring"><div class="apd-avatar-inner">' + avatarContent + '</div></div>',
          '<div class="apd-name">' + d.nameZh + '<span>' + d.nameEn + '</span></div>',
          '<p class="apd-headline">' + d.headline + '</p>',
          '<div class="apd-status"><span class="apd-status-dot"></span><span>' + d.statusText + '</span></div>',
        '</div>',

        '<div class="apd-metrics">' + metricsHtml + '</div>',

        '<div class="apd-sec-title">EXPERIENCE · 精選經歷</div>',
        '<div class="apd-timeline">' + expHtml + '</div>',

        '<div class="apd-sec-title">CAPABILITIES · 核心交付</div>',
        '<div class="apd-skills">' + skillsHtml + '</div>',

        '<div class="apd-ctas">',
          '<a href="' + d.resumeUrl + '" class="apd-btn-primary">',
            '<span>查看完整履歷 ＆ 實戰作品集</span>',
            '<span aria-hidden="true">→</span>',
          '</a>',
          '<a href="' + d.linkedin + '" target="_blank" rel="noopener noreferrer" class="apd-btn-secondary">',
            '<span>前往 LinkedIn 認識我 ↗</span>',
          '</a>',
        '</div>',
      '</div>',

      '<div class="apd-footer">',
        '<div class="apd-socials">',
          '<a href="' + d.linkedin + '" target="_blank" rel="noopener noreferrer" class="apd-social-btn" aria-label="LinkedIn" title="LinkedIn">',
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg>',
          '</a>',
          '<a href="' + d.instagram + '" target="_blank" rel="noopener noreferrer" class="apd-social-btn" aria-label="Instagram" title="Instagram">',
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/></svg>',
          '</a>',
          '<a href="mailto:' + d.email + '" class="apd-social-btn" aria-label="寄信聯絡" title="Email: ' + d.email + '">',
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
          '</a>',
        '</div>',
        '<button type="button" class="apd-copy-email" id="apd-copy-email" title="點擊複製信箱">' + d.email + '</button>',
      '</div>'
    ].join('');

    document.body.appendChild(trigger);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    var closeBtn = document.getElementById('apd-close-btn');
    var copyEmailBtn = document.getElementById('apd-copy-email');

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      trigger.classList.toggle('is-hidden', open);
      trigger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) {
        closeBtn.focus();
      } else {
        trigger.focus();
      }
    }

    trigger.addEventListener('click', function () { setOpen(true); });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    backdrop.addEventListener('click', function () { setOpen(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });

    copyEmailBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(d.email).catch(function () {});
      }
      var orig = copyEmailBtn.textContent;
      copyEmailBtn.textContent = '已複製 Email ✓';
      copyEmailBtn.style.color = '#4ade80';
      setTimeout(function () {
        copyEmailBtn.textContent = orig;
        copyEmailBtn.style.color = '';
      }, 1800);
    });

    // Expose global opener so buttons/links anywhere (e.g. "關於主理人") can open the drawer
    window.openAmbientProfileDrawer = function () { setOpen(true); };
  }

  function init() {
    injectStyles();
    buildDrawer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
