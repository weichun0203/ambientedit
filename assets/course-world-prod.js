/* ==========================================================================
   常溫編集所 · 課程天地 (Course World) Shared Engine v2.0
   - Appearance Prefs: Palette (paper/work/warm), Size (s/m/l), Theme (auto/light/dark), Font (sans/serif)
   - Paid Membership & Auth: Guest / Single-Course Member / All-Access Pass (NT$ 1,980/yr) / Admin
   - Chapter 1 Free Preview + Chapter 2+ Unlock Gate on All Static & Dynamic Courses
   - Dynamic No-Code Course Engine: Loads /assets/courses-custom.json + Admin Studio CRUD + 1-Click GitHub Cloud Publish
   - Real-Time Progress Sync across /courses/ Portal, My Learning, Roadmaps, and Admin Dashboard
   ========================================================================== */
(function () {
  'use strict';

  var STATE_KEY = 'ambient-cw-prod-v1';
  var PREF_KEY = 'ambient-cw-prefs-v1';
  var GH_TOKEN_KEY = 'ambient_gh_pat';
  var GH_REPO_DEFAULT = 'weichun0203/ambientedit';
  var SUPER_ADMIN = 'weichun0203@gmail.com';

  try { localStorage.removeItem('ambient-cw-state-v1'); } catch (e) {}
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.update(); });
    }).catch(function () {});
  }

  var CW_COURSES = [
    // --- 投資理財 (24) ---
    { id: 'invest-starter', t: '投資小白入門課程', cat: '投資理財', lvl: '入門', price: 0, min: 90, chCount: 10, on: true, tool: ['/compound-interest', '複利股價計算'], d: '專為零基礎新手設計，用生活化語言建立複利、通膨、風險分散與 ETF 第一堂課。' },
    { id: 'personal-finance', t: '個人理財補充篇：投資之外必修的事', cat: '投資理財', lvl: '入門', price: 0, min: 85, chCount: 10, on: true, tool: ['/daily-budget', '薪資分配計算'], d: '涵蓋收支預算系統、緊急預備金水位、保險保障規劃、信用評分與常見財務陷阱。' },
    { id: 'invest_course_map', t: '常溫投資學院｜18 堂課程全景地圖', cat: '投資理財', lvl: '入門', price: 0, min: 30, chCount: 6, on: true, tool: ['/finance-roadmap', '常溫理財學習地圖'], d: '一覽從財務健檢、基礎工具到衍生品與資產配置的六階段學習路線與對應計算機。' },
    { id: 'financial-ethics-practice', t: '日日練習｜金融常識與職業道德題庫', cat: '投資理財', lvl: '入門', price: 0, min: 120, chCount: 6, on: true, tool: ['/finance-roadmap', '理財學習地圖'], d: '金融證照互動刷題系統，支援主題篩選、模擬考計時、詳解對照與錯題自動收錄。' },
    { id: 'invest-begin', t: '投資初級課程：把觀念變成穩定習慣', cat: '投資理財', lvl: '入門', price: 490, min: 100, chCount: 11, on: true, tool: ['/dividend-investing', '存股加薪計算'], d: '從開戶下單實務、定期定額微笑曲線到長期持有的心理建設，跨出穩健實作第一步。' },
    { id: 'stock-technical-analysis-course', t: '股票技術分析入門課程', cat: '投資理財', lvl: '入門', price: 690, min: 150, chCount: 10, on: true, tool: ['/stock-analysis', '定期定額成本'], d: '拆解 K 線紅綠影線、MA 均線排列、成交量價關係與 KD/MACD/RSI，教你讀圖不看熱鬧。' },
    { id: 'stock-technical-analysis-case-studies', t: '股票技術分析實戰案例（12 經典 K 線）', cat: '投資理財', lvl: '進階', price: 790, min: 180, chCount: 13, on: true, tool: ['/fibonacci-pivot-calc', '斐波那契目標價'], d: '12 個經典 K 線圖例逐一演練：假突破、箱型突破、均線交叉、M 頭 W 底、V 轉與缺口。' },
    { id: 'chart-patterns', t: '技術分析型態學完全指南', cat: '投資理財', lvl: '進階', price: 690, min: 135, chCount: 9, on: true, tool: ['/fibonacci-pivot-calc', '型態等幅目標價'], d: '系統化圖解頭肩頂底、三角收斂、旗形楔形與量價突破確認時機，提升進出場精準度。' },
    { id: 'price-action', t: '價格行為學指南（Price Action）', cat: '投資理財', lvl: '進階', price: 690, min: 130, chCount: 9, on: true, tool: ['/fibonacci-pivot-calc', '支撐壓力回撤位'], d: '回歸純粹價格走勢判讀市場結構、支撐壓力互換區與多空力道，評估策略可複製性。' },
    { id: 'invest-inter', t: '投資中級課程：財報、估值與總經', cat: '投資理財', lvl: '進階', price: 690, min: 160, chCount: 11, on: true, tool: ['/stock-valuation-calc', '個股基本面估值'], d: '深入三大財務報表關鍵指標、本益比與現金流折現估值，結合景氣循環判讀產業位階。' },
    { id: 'tw-stock-swing-trading', t: '台股波段操作實戰課程', cat: '投資理財', lvl: '進階', price: 790, min: 165, chCount: 11, on: true, tool: ['/stock-position-sizer', '2%部位停損風控'], d: '結合大盤多空濾網、外資投信籌碼動向、技術面買點與移動停利，建立台股波段紀律。' },
    { id: 'stock-calendar-effects', t: '股市月曆效應完全解析', cat: '投資理財', lvl: '進階', price: 490, min: 110, chCount: 9, on: true, tool: ['/trade-friction-calc', '交易稅費摩擦試算'], d: '破解「近五年勝率 85%」的樣本偏誤統計陷阱，將交易摩擦成本納入檢核清單。' },
    { id: 'invest-adv', t: '投資高級課程：資產組合管理思維', cat: '投資理財', lvl: '專精', price: 790, min: 170, chCount: 11, on: true, tool: ['/retirement', '退休規劃計算機'], d: '從單一選股升級到跨資產相關性配置、再平衡機制與極端市場尾部風險防護。' },
    { id: 'invest-pro', t: '投資專業級課程：可驗證的投資系統', cat: '投資理財', lvl: '專精', price: 890, min: 180, chCount: 11, on: true, tool: ['/kelly-expectancy-calc', '期望值與半凱利'], d: '掌握策略正期望值、凱利公式部位管理、回測過擬合防範與機構級交易日誌複盤。' },
    { id: 'tw-futures-trading', t: '台灣期貨交易實戰與風控課程', cat: '投資理財', lvl: '專精', price: 790, min: 160, chCount: 11, on: true, tool: ['/futures-margin-calc', '台指期實質槓桿'], d: '完整解析大小微台指規格、保證金維持率、實質槓桿倍數、正逆價差與避險應用。' },
    { id: 'tw-index-options', t: '台指選擇權：Greeks 與價差策略', cat: '投資理財', lvl: '專精', price: 890, min: 175, chCount: 11, on: true, tool: ['/options-payoff-calc', '選擇權價差損益'], d: '搞懂內含價值與時間價值、隱含波動率 IV、Delta/Theta 參數與垂直價差組合單。' },
    { id: 'tw-warrants', t: '台灣權證挑選與造市辨識課程', cat: '投資理財', lvl: '進階', price: 590, min: 130, chCount: 11, on: true, tool: ['/options-payoff-calc', '權證與期權損益'], d: '看懂價內外程度、行使比例、實質槓桿與每日時間耗損，避開不良造市溫水煮青蛙。' },
    { id: 'crypto-course', t: '加密貨幣與區塊鏈資安風控課程', cat: '投資理財', lvl: '進階', price: 690, min: 150, chCount: 11, on: true, tool: ['/crypto-dca-tax-calc', '加密配置與稅務'], d: '從公私鑰助記詞冷錢包保管、鏈上轉帳安全、DeFi 運作到防詐守則與台灣稅法觀念。' },
    { id: 'etf-portfolio-mastery', t: 'ETF 全球指數投資與資產配置實戰', cat: '投資理財', lvl: '入門', price: 590, min: 140, chCount: 10, on: true, tool: ['/portfolio-rebalance', 'ETF 再平衡計算'], d: '拆解 ETF 內扣費用、折溢價、台股市值 vs 高股息、美股全球 VT/VWRA、股債配置與年度再平衡紀律。' },
    { id: 'behavioral-finance-course', t: '行為財務學與投資心理實戰課', cat: '投資理財', lvl: '入門', price: 490, min: 120, chCount: 10, on: true, tool: ['/cognitive-bias', '認知偏誤檢核'], d: '識破損失趨避、處置效應、沉沒成本、心理帳戶與 FOMO 羊群效應，寫好股災崩盤行動劇本。' },
    { id: 'home-buying-mortgage-course', t: '台灣買房與房貸財務決策完全指南', cat: '投資理財', lvl: '入門', price: 690, min: 150, chCount: 10, on: true, tool: ['/mortgage-calculator', '房貸寬限期計算'], d: '完整試算買房 vs 租房 5% 法則、隱藏頭期稅費、30/40 年房貸槓桿、收支比與升息壓力測試。' },
    { id: 'taiwan-tax-wealth-course', t: '台灣上班族與投資人節稅攻略', cat: '投資理財', lvl: '進階', price: 590, min: 135, chCount: 10, on: true, tool: ['/taiwan-income-tax', '綜所稅股利試算'], d: '掌握累進稅率、股利 8.5% 抵減 vs 28% 分開計稅、二代健保拆單、勞退自提 6%、海外免稅與房地合一稅。' },
    { id: 'fire-retirement-blueprint', t: 'FIRE 財務自由與提早退休實戰藍圖', cat: '投資理財', lvl: '進階', price: 690, min: 145, chCount: 10, on: true, tool: ['/fire-number-calc', 'Coast FIRE 試算'], d: '深入五種 FIRE 流派、儲蓄率核彈效應、4% 動態護欄提領、三桶金防股災與台灣勞保勞退三支柱試算。' },
    { id: 'solo-business-cashflow-course', t: '一人公司與副業財務現金流實戰', cat: '投資理財', lvl: '進階', price: 690, min: 140, chCount: 10, on: true, tool: ['/freelance-quote', '接案報價計算機'], d: '從公私帳分流、真實保底時薪公式、損益兩平點、個人發薪日平滑法到副業轉全職 12 個月安全跑道。' },

    // --- 感情關係 (4) ---
    { id: 'attachment-theory-love-course', t: '依附理論與親密關係修復實戰', cat: '感情關係', lvl: '入門', price: 590, min: 135, chCount: 10, on: true, tool: ['/love-language', '五種愛之語指南'], d: '拆解安全型、焦慮型、逃避型與混亂型依附，打破追逃宿命循環，修煉後天獲得型安全依附。' },
    { id: 'nonviolent-communication-couples', t: '伴侶高情商溝通與衝突修復課', cat: '感情關係', lvl: '入門', price: 590, min: 140, chCount: 10, on: true, tool: ['/decision-matrix-analysis', '雙人共識矩陣'], d: '結合高特曼末日四騎士解藥、非暴力溝通（NVC）四步驟、健康暫停機制與四段式深度道歉。' },
    { id: 'dating-boundaries-green-flags', t: '成熟戀愛學：擇偶篩選、健康界線與識人術', cat: '感情關係', lvl: '入門', price: 490, min: 130, chCount: 10, on: true, tool: ['/love-style', '愛情風格測驗'], d: '辨識愛情轟炸（Love Bombing）與 7 大紅旗、溫柔設立健康界線、看懂曖昧推進訊號與單身力。' },
    { id: 'marriage-money-life-partnership', t: '長期伴侶與婚姻經營：金錢、原生家庭與親密保鮮', cat: '感情關係', lvl: '進階', price: 690, min: 145, chCount: 10, on: true, tool: ['/couple-expense-split', '雙薪生活費分攤'], d: '婚前必談 10 大議題、三帳戶比例分攤制、原生家庭防火牆、家務情緒勞動與長期親密保鮮。' },

    // --- 影音與攝影 (7) ---
    { id: 'video-editing-basics', t: '影片剪輯入門課程：從邏輯到手感', cat: '影音攝影', lvl: '入門', price: 0, min: 95, chCount: 11, on: true, tool: ['/aspect-ratio-sizer', '影音尺寸安全區'], d: '建立剪接點選擇、轉場自然度、敘事蒙太奇、基礎調色與人聲背景音樂混音基本功。' },
    { id: 'photography-begin', t: '攝影入門完全指南：從看懂相機到拍好照片', cat: '影音攝影', lvl: '入門', price: 0, min: 105, chCount: 11, on: true, tool: ['/polaroid-booth', '常溫拍立得照相館'], d: '直覺理解光圈景深、快門凝結、ISO 感光、構圖三分法與自然光人像實拍。' },
    { id: 'shorts_strategy', t: '自媒體短影片策略系統', cat: '影音攝影', lvl: '入門', price: 490, min: 85, chCount: 6, on: true, tool: ['/social-engagement-calc', '互動率與報價試算'], d: '結合行銷、創業與商業思維，規劃高轉換率的 Reels / Shorts / TikTok 內容矩陣。' },
    { id: 'video-editing-complete-guide', t: '影片剪輯完全指南：六大面向秒數公式', cat: '影音攝影', lvl: '進階', price: 590, min: 130, chCount: 11, on: true, tool: ['/character-seo-counter', '口播秒數與字數'], d: '拆解文字、聲音、字幕、顏色、節奏、敘事六大核心與上片前最終檢查表。' },
    { id: 'video-editing-sop', t: '影片剪輯 SOP 完全指南', cat: '影音攝影', lvl: '進階', price: 590, min: 120, chCount: 11, on: true, tool: ['/flow-chart', '流程圖設計工具'], d: '打造專業團隊級檔案分類、代理素材加速、粗剪精剪流程標準化與高效交付規範。' },
    { id: 'video-hook-design-course', t: '短影音開場鉤子（HOOK）108 種公式', cat: '影音攝影', lvl: '進階', price: 590, min: 125, chCount: 11, on: true, tool: ['/character-seo-counter', '開場口播秒數檢測'], d: '從注意力心理原理出發，整理反常識、痛點提問、視覺反差等 108 組即套即用開場句型。' },
    { id: 'shorts-editing-hook-guide', t: '短影音剪輯與鉤子設計全攻略', cat: '影音攝影', lvl: '進階', price: 790, min: 170, chCount: 13, on: true, tool: ['/aspect-ratio-sizer', 'Reels/Shorts 安全區'], d: '整合機位運鏡、節奏卡點、爆款腳本拆解與 AI 輔助提示詞包，一站打通短影音實戰。' },

    // --- 行銷與市調 (3) ---
    { id: 'marketing-4p-startup-course', t: '行銷 4P 實戰應用：新創與品牌必修', cat: '行銷企劃', lvl: '入門', price: 590, min: 110, chCount: 10, on: true, tool: ['/logo-design', 'LOGO 設計思考'], d: '深入拆解產品價值、定價錨點、虛實通路與推廣策略協同作戰，完成第一份 4P 提案。' },
    { id: 'marketing-plan-guide', t: '行銷企劃書完全指南（15 章完整架構）', cat: '行銷企劃', lvl: '進階', price: 690, min: 165, chCount: 15, on: true, tool: ['/mandala-chart', '曼陀羅九宮格'], d: '15 章節帶你完成 SWOT/STP 分析、受眾洞察、創意主軸、預算配置與成效預估表。' },
    { id: 'survey_course', t: '問卷調查完全指南：從小白到研究專家', cat: '行銷企劃', lvl: '進階', price: 590, min: 135, chCount: 11, on: true, tool: ['/ab-test-significance', '統計顯著性檢定'], d: '掌握問卷結構邏輯、李克特量表設計、抽樣代表性與交叉分析，挖出商業洞察。' },

    // --- 職場與管理 (3) ---
    { id: 'execution-mastery', t: '提升執行力課程：從「知道」到「做到」', cat: '職場管理', lvl: '入門', price: 590, min: 130, chCount: 12, on: true, tool: ['/daily-task', '生活任務小卡'], d: '結合認知科學與行動設計，拆解拖延迴路、建立最小可行行動與高專注時間系統。' },
    { id: 'project-management-course', t: '專案管理實戰課程：打造專案管理系統', cat: '職場管理', lvl: '進階', price: 690, min: 140, chCount: 10, on: true, tool: ['/project-manager', '專案管理系統'], d: '從專案章程、範疇界定、WBS 拆解、關鍵路徑時程到跨部門溝通與風險控管實務。' },
    { id: 'supply-chain-management', t: '供應鏈管理實務框架：從預測到韌性', cat: '職場管理', lvl: '專精', price: 690, min: 150, chCount: 11, on: true, tool: ['/shipping-fee-calculator', '運費成本報價'], d: '掌握需求預測、EOQ 與安全庫存計算、供應商評估、物流成本與斷鏈風險韌性管理。' },

    // --- 技術開發與自動化 (2) ---
    { id: 'web-layout-basics', t: '網頁排版入門課程：排版邏輯與「為什麼這樣做」', cat: '技術開發', lvl: '入門', price: 590, min: 180, chCount: 11, on: true, tool: ['/css-layout-generator', 'Flex/Grid 排版產生器'], d: '11 章互動實驗室：從視覺層級、F/Z 視線動線、12 欄網格、8pt 留白、字體色彩對比到 Flexbox/Grid 實作。' },
    { id: 'gas_line_systems', t: 'GAS × LINE@ 十大功能系統完全手冊', cat: '技術開發', lvl: '進階', price: 790, min: 160, chCount: 10, on: true, tool: ['/json-formatter', 'JSON Webhook 檢視'], d: '用免費 Google Apps Script 串接試算表與 LINE 官方帳號，實作十大自動化工作流。' }
  ];

  var BUILTIN_IDS = {};
  var DEFAULT_SITE_PRICE = 1980;
  CW_COURSES.forEach(function (c) {
    c.defaultPrice = c.price;
    c.isCustom = false;
    BUILTIN_IDS[c.id] = true;
  });

  // --- Persistent Production State ---
  var S = {
    role: 'guest', // 'guest' | 'member' | 'vip' | 'admin'
    email: '',
    owned: [],
    site: false,
    P: {},
    memberProgress: {},
    members: [
      { e: SUPER_ADMIN, role: 'admin', plan: '總管理員', own: ['全部'], last: '尚未登入' }
    ],
    offIds: [],
    prices: {},
    sitePrice: DEFAULT_SITE_PRICE,
    wl: [SUPER_ADMIN],
    pay: false,
    checkoutUrl: '',
    customCourses: [],
    deletedCustomIds: [],
    ghRepo: GH_REPO_DEFAULT
  };

  try {
    var saved = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
    if (saved) {
      ['role', 'email', 'owned', 'site', 'P', 'memberProgress', 'members', 'offIds', 'prices', 'sitePrice', 'wl', 'pay', 'checkoutUrl', 'customCourses', 'deletedCustomIds', 'ghRepo'].forEach(function (k) {
        if (saved[k] !== undefined) S[k] = saved[k];
      });
    }
  } catch (e) {}

  if (!S.prices || typeof S.prices !== 'object') S.prices = {};
  if (!S.P || typeof S.P !== 'object') S.P = {};
  if (!S.memberProgress || typeof S.memberProgress !== 'object') S.memberProgress = {};
  if (!Array.isArray(S.wl)) S.wl = [SUPER_ADMIN];
  if (S.wl.indexOf(SUPER_ADMIN) < 0) S.wl.unshift(SUPER_ADMIN);
  if (!Array.isArray(S.members)) S.members = [];
  if (!Array.isArray(S.customCourses)) S.customCourses = [];
  if (!Array.isArray(S.deletedCustomIds)) S.deletedCustomIds = [];
  if (!S.ghRepo) S.ghRepo = GH_REPO_DEFAULT;
  if (!S.members.some(function (m) { return m.e === SUPER_ADMIN; })) {
    S.members.unshift({ e: SUPER_ADMIN, role: 'admin', plan: '總管理員', own: ['全部'], last: '系統管理員' });
  }
  if (typeof S.sitePrice !== 'number' || isNaN(S.sitePrice) || S.sitePrice < 0) S.sitePrice = DEFAULT_SITE_PRICE;
  if (S.role === 'admin' && S.email !== SUPER_ADMIN) {
    S.role = 'guest';
    S.email = '';
  }

  // Normalize a custom course object
  function normalizeCustomCourse(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var cleanId = String(raw.id || '').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
    if (!cleanId || cleanId === 'index' || cleanId === 'lesson' || BUILTIN_IDS[cleanId]) return null;

    var rawChs = Array.isArray(raw.chapters) && raw.chapters.length ? raw.chapters : [
      { title: '第 1 章：課程核心觀念與試讀導覽', subtitle: '免費試讀章節', icon: '', time: '10 分鐘', body: '請於後台編輯本章節講義內容。', quiz: [] }
    ];

    var chapters = rawChs.map(function (ch, idx) {
      var quizList = Array.isArray(ch && ch.quiz) ? ch.quiz.filter(function (q) {
        return q && String(q.q || '').trim();
      }).map(function (q) {
        var opts = Array.isArray(q.opts) ? q.opts.map(function (o) { return String(o || '').trim(); }) : [];
        while (opts.length < 4) opts.push('選項 ' + (opts.length + 1));
        var ans = Math.max(0, Math.min(opts.length - 1, Number(q.ans) || 0));
        return {
          q: String(q.q || '').trim(),
          opts: opts.slice(0, 4),
          ans: ans,
          exp: String(q.exp || '').trim()
        };
      }) : [];

      return {
        id: idx,
        title: String((ch && ch.title) || ('第 ' + (idx + 1) + ' 章')).trim(),
        subtitle: String((ch && ch.subtitle) || '').trim(),
        icon: String((ch && ch.icon) || (idx === 0 ? '' : '')).trim(),
        time: String((ch && ch.time) || '10 分鐘').trim(),
        body: String((ch && ch.body) || '').trim(),
        blocks: Array.isArray(ch && ch.blocks) ? ch.blocks : [],
        quiz: quizList
      };
    });

    var priceNum = Math.max(0, Math.round(Number(raw.price) || 0));
    var defPrice = raw.defaultPrice !== undefined ? Math.max(0, Math.round(Number(raw.defaultPrice) || 0)) : priceNum;
    var toolArr = Array.isArray(raw.tool) && raw.tool[0]
      ? [String(raw.tool[0]).trim(), String(raw.tool[1] || '配對工具').trim()]
      : null;

    return {
      id: cleanId,
      t: String(raw.t || '未命名新課程').trim(),
      cat: String(raw.cat || '投資理財').trim(),
      lvl: String(raw.lvl || '入門').trim(),
      price: priceNum,
      defaultPrice: defPrice,
      min: Math.max(5, Math.round(Number(raw.min) || (chapters.length * 12))),
      chCount: chapters.length,
      on: raw.on !== false,
      tool: toolArr,
      d: String(raw.d || '常溫編集所精選線上實戰課程。').trim(),
      roadmap: String(raw.roadmap || '').trim(),
      roadmapStage: String(raw.roadmapStage || 'stage-1').trim(),
      chapters: chapters,
      isCustom: true,
      updatedAt: String(raw.updatedAt || new Date().toISOString().slice(0, 10))
    };
  }

  function applyCourseOverrides(c) {
    if (S.offIds.indexOf(c.id) > -1) c.on = false;
    if (S.prices[c.id] !== undefined) {
      c.price = Math.max(0, Math.round(Number(S.prices[c.id]) || 0));
    }
  }

  // Sync offIds and custom prices to built-in CW_COURSES
  CW_COURSES.forEach(applyCourseOverrides);

  // Mount any locally saved custom courses immediately (zero-latency preview)
  function syncCustomCoursesIntoCatalog(remoteList) {
    var mergedMap = {};
    if (Array.isArray(remoteList)) {
      remoteList.forEach(function (rc) {
        var norm = normalizeCustomCourse(rc);
        if (norm && S.deletedCustomIds.indexOf(norm.id) < 0) {
          mergedMap[norm.id] = norm;
        }
      });
    }
    // Local admin edits override remote versions until published
    S.customCourses.forEach(function (lc) {
      var norm = normalizeCustomCourse(lc);
      if (norm && S.deletedCustomIds.indexOf(norm.id) < 0) {
        mergedMap[norm.id] = norm;
      }
    });

    // Rebuild CW_COURSES in-place so external references to CW.COURSES stay valid
    for (var i = CW_COURSES.length - 1; i >= 0; i--) {
      if (CW_COURSES[i].isCustom) CW_COURSES.splice(i, 1);
    }
    Object.keys(mergedMap).forEach(function (cid) {
      var c = mergedMap[cid];
      applyCourseOverrides(c);
      CW_COURSES.push(c);
    });
  }

  var remoteCoursesCache = [];
  syncCustomCoursesIntoCatalog([]);

  function saveState() {
    S.offIds = CW_COURSES.filter(function (c) { return !c.on; }).map(function (c) { return c.id; });
    var customPrices = {};
    CW_COURSES.forEach(function (c) {
      if (c.price !== c.defaultPrice) customPrices[c.id] = c.price;
    });
    S.prices = customPrices;
    if (S.wl.indexOf(SUPER_ADMIN) < 0) S.wl.unshift(SUPER_ADMIN);
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        role: S.role, email: S.email, owned: S.owned, site: S.site,
        P: S.P, memberProgress: S.memberProgress, members: S.members,
        offIds: S.offIds, prices: S.prices, sitePrice: S.sitePrice,
        wl: S.wl, pay: S.pay, checkoutUrl: S.checkoutUrl,
        customCourses: S.customCourses, deletedCustomIds: S.deletedCustomIds,
        ghRepo: S.ghRepo
      }));
    } catch (e) {}
  }

  // --- Appearance Preferences ---
  var PR = { size: 'm', theme: 'light', font: 'sans', palette: 'warm' };
  try {
    var pr = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
    if (pr) {
      ['size', 'theme', 'font', 'palette'].forEach(function (k) {
        if (pr[k]) PR[k] = pr[k];
      });
    }
  } catch (e) {}

  var MQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: false };
  if (MQ.addEventListener) {
    MQ.addEventListener('change', function () {
      if (PR.theme === 'auto') applyPrefs();
    });
  }

  function applyPrefs() {
    var d = document.documentElement;
    d.setAttribute('data-size', PR.size);
    d.setAttribute('data-font', PR.font);
    d.setAttribute('data-palette', PR.palette);
    var resolvedTheme = PR.theme === 'auto' ? (MQ.matches ? 'dark' : 'light') : PR.theme;
    d.setAttribute('data-theme', resolvedTheme);

    document.querySelectorAll('#cw-pp .cw-seg').forEach(function (g) {
      var key = g.getAttribute('data-k');
      g.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(PR[key] === b.getAttribute('data-v')));
      });
    });

    try { localStorage.setItem(PREF_KEY, JSON.stringify(PR)); } catch (e) {}
  }

  applyPrefs();

  // --- Helpers ---
  var ICON = {
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>'
  };

  function getCourse(id) {
    return CW_COURSES.find(function (c) { return c.id === id; }) || null;
  }
  function courseHref(c) {
    if (!c) return '/courses/';
    if (typeof c === 'string') {
      var obj = getCourse(c);
      if (obj) return courseHref(obj);
      return BUILTIN_IDS[c] ? ('/courses/' + c) : ('/courses/lesson?id=' + encodeURIComponent(c));
    }
    return c.isCustom ? ('/courses/lesson?id=' + encodeURIComponent(c.id)) : ('/courses/' + c.id);
  }
  function nt(n) {
    return 'NT$ ' + Number(n || 0).toLocaleString('en-US');
  }
  function owns(c) {
    if (!c) return false;
    if (c.price === 0) return true;
    if (S.role === 'guest') return false;
    if (S.role === 'admin' || S.role === 'vip' || S.site) return true;
    return S.owned.indexOf(c.id) > -1;
  }
  function freeMaxIndex(chArr) {
    if (chArr && chArr.length > 2 && /總覽/.test((chArr[0] && chArr[0].title) || '')) return 1;
    return 0;
  }
  function canReadChapter(c, chIdx, chArr) {
    return chIdx <= freeMaxIndex(chArr) || owns(c);
  }
  function getDoneChaptersFromMap(progMap, c) {
    if (!c || !progMap) return 0;
    var arr = progMap[c.id] || [];
    var done = 0;
    for (var i = 0; i < c.chCount; i++) {
      if (arr[i]) done++;
    }
    return done;
  }
  function getDoneChapters(c) {
    return getDoneChaptersFromMap(S.P, c);
  }
  function getProg(c) {
    if (!c) return 0;
    return Math.min(100, Math.round((getDoneChapters(c) / Math.max(1, c.chCount)) * 100));
  }
  function setCoursePrice(courseId, newPrice) {
    var c = getCourse(courseId);
    if (!c) return false;
    var p = Math.max(0, Math.round(Number(newPrice) || 0));
    c.price = p;
    if (c.isCustom) {
      var lc = S.customCourses.find(function (x) { return x.id === courseId; });
      if (lc) lc.price = p;
    }
    saveState();
    notify();
    return true;
  }
  function setSitePrice(newPrice) {
    S.sitePrice = Math.max(0, Math.round(Number(newPrice) || 0));
    saveState();
    notify();
  }
  function resetAllPrices() {
    CW_COURSES.forEach(function (c) { c.price = c.defaultPrice; });
    S.prices = {};
    S.sitePrice = DEFAULT_SITE_PRICE;
    saveState();
    notify();
  }

  // --- Custom Course CRUD & Cloud Publishing API ---
  function upsertCustomCourse(rawCourse) {
    var norm = normalizeCustomCourse(rawCourse);
    if (!norm) return null;
    S.deletedCustomIds = S.deletedCustomIds.filter(function (id) { return id !== norm.id; });
    var idx = S.customCourses.findIndex(function (x) { return x.id === norm.id; });
    if (idx > -1) S.customCourses[idx] = norm;
    else S.customCourses.push(norm);
    // Keep price synced
    delete S.prices[norm.id];
    if (norm.on) S.offIds = S.offIds.filter(function (id) { return id !== norm.id; });
    else if (S.offIds.indexOf(norm.id) < 0) S.offIds.push(norm.id);
    syncCustomCoursesIntoCatalog(remoteCoursesCache);
    refreshCurrentCourseRef();
    saveState();
    notify();
    return norm;
  }

  function deleteCustomCourse(courseId) {
    if (!courseId || BUILTIN_IDS[courseId]) return false;
    S.customCourses = S.customCourses.filter(function (x) { return x.id !== courseId; });
    if (S.deletedCustomIds.indexOf(courseId) < 0) S.deletedCustomIds.push(courseId);
    delete S.prices[courseId];
    S.offIds = S.offIds.filter(function (id) { return id !== courseId; });
    syncCustomCoursesIntoCatalog(remoteCoursesCache);
    refreshCurrentCourseRef();
    saveState();
    notify();
    return true;
  }

  function getCustomCoursesList() {
    return CW_COURSES.filter(function (c) { return c.isCustom; });
  }

  function buildCustomCoursesPayload() {
    var list = getCustomCoursesList().map(function (c) {
      return {
        id: c.id,
        t: c.t,
        cat: c.cat,
        lvl: c.lvl,
        price: c.price,
        defaultPrice: c.price,
        min: c.min,
        chCount: c.chapters ? c.chapters.length : c.chCount,
        on: c.on !== false,
        tool: c.tool || null,
        d: c.d,
        roadmap: c.roadmap || '',
        roadmapStage: c.roadmapStage || 'stage-1',
        updatedAt: new Date().toISOString().slice(0, 10),
        chapters: c.chapters || []
      };
    });
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      courses: list
    };
  }

  function importCustomCoursesJSON(jsonStrOrObj) {
    var data = typeof jsonStrOrObj === 'string' ? JSON.parse(jsonStrOrObj) : jsonStrOrObj;
    var arr = Array.isArray(data) ? data : (data && Array.isArray(data.courses) ? data.courses : null);
    if (!arr) throw new Error('JSON 格式不正確，找不到 courses 陣列');
    var imported = [];
    arr.forEach(function (item) {
      var norm = normalizeCustomCourse(item);
      if (norm) imported.push(norm);
    });
    S.deletedCustomIds = [];
    S.customCourses = imported;
    syncCustomCoursesIntoCatalog(remoteCoursesCache);
    refreshCurrentCourseRef();
    saveState();
    notify();
    return imported.length;
  }

  function utf8ToBase64(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    var chunkSize = 0x8000;
    for (var i = 0; i < bytes.length; i += chunkSize) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(bin);
  }

  function getSavedGitHubToken() {
    try { return localStorage.getItem(GH_TOKEN_KEY) || ''; } catch (e) { return ''; }
  }
  function setSavedGitHubToken(tok) {
    try {
      if (tok) localStorage.setItem(GH_TOKEN_KEY, tok.trim());
      else localStorage.removeItem(GH_TOKEN_KEY);
    } catch (e) {}
  }

  function publishCustomCoursesToGitHub(patToken, customRepo) {
    var token = String(patToken || getSavedGitHubToken() || '').trim();
    if (!token) return Promise.reject(new Error('請先輸入 GitHub Personal Access Token'));
    var repo = String(customRepo || S.ghRepo || GH_REPO_DEFAULT).trim();
    var apiUrl = 'https://api.github.com/repos/' + repo + '/contents/assets/courses-custom.json';
    var payloadObj = buildCustomCoursesPayload();
    var jsonContent = JSON.stringify(payloadObj, null, 2) + '\n';
    var headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + token
    };

    return fetch(apiUrl + '?ref=main&_=' + Date.now(), { headers: headers, cache: 'no-store' })
      .then(function (res) {
        if (res.status === 404) return { sha: null };
        if (!res.ok) {
          return res.json().catch(function () { return {}; }).then(function (err) {
            throw new Error(err.message || ('GitHub 讀取失敗 (' + res.status + ')'));
          });
        }
        return res.json();
      })
      .then(function (meta) {
        var body = {
          message: 'chore(courses): update custom courses (' + payloadObj.courses.length + ' courses) via Course World Studio',
          content: utf8ToBase64(jsonContent),
          branch: 'main'
        };
        if (meta && meta.sha) body.sha = meta.sha;
        return fetch(apiUrl, {
          method: 'PUT',
          headers: {
            'Accept': 'application/vnd.github+json',
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });
      })
      .then(function (putRes) {
        if (!putRes.ok) {
          return putRes.json().catch(function () { return {}; }).then(function (err) {
            throw new Error(err.message || ('GitHub 寫入失敗 (' + putRes.status + ')'));
          });
        }
        return putRes.json();
      })
      .then(function (result) {
        // Cloud now matches local customCourses! Clear deletedCustomIds and refresh remote cache
        remoteCoursesCache = payloadObj.courses.slice();
        S.customCourses = payloadObj.courses.slice();
        S.deletedCustomIds = [];
        saveState();
        notify();
        return result;
      });
  }

  function upsertMember(rawEmail, planType, courseIds) {
    var em = String(rawEmail || '').trim().toLowerCase();
    if (!em || em === SUPER_ADMIN) return false;
    if (S.wl.indexOf(em) < 0) S.wl.push(em);

    var existing = S.members.find(function (m) { return m.e === em; });
    var isSite = planType === 'site';
    var nextOwn = isSite ? ['全部'] : (Array.isArray(courseIds) ? courseIds.filter(Boolean) : []);

    if (existing) {
      if (isSite) {
        existing.plan = '全站年費';
        existing.role = 'vip';
        existing.own = ['全部'];
      } else {
        existing.plan = '單課會員';
        existing.role = 'member';
        var merged = existing.own[0] === '全部' ? [] : existing.own.slice();
        nextOwn.forEach(function (cid) {
          if (merged.indexOf(cid) < 0) merged.push(cid);
        });
        existing.own = merged;
      }
    } else {
      S.members.push({
        e: em,
        role: isSite ? 'vip' : 'member',
        plan: isSite ? '全站年費' : '單課會員',
        own: nextOwn,
        last: '尚未登入'
      });
    }
    saveState();
    notify();
    return true;
  }
  function removeMember(rawEmail) {
    var em = String(rawEmail || '').trim().toLowerCase();
    if (!em || em === SUPER_ADMIN) return false;
    S.wl = S.wl.filter(function (x) { return x !== em; });
    S.members = S.members.filter(function (m) { return m.e !== em; });
    if (S.email === em) logout();
    else {
      saveState();
      notify();
    }
    return true;
  }
  function getAdminMembers() {
    S.wl.forEach(function (em) {
      if (!S.members.some(function (m) { return m.e === em; })) {
        S.members.push({
          e: em,
          role: em === SUPER_ADMIN ? 'admin' : 'member',
          plan: em === SUPER_ADMIN ? '總管理員' : '單課會員',
          own: em === SUPER_ADMIN ? ['全部'] : [],
          last: '尚未登入'
        });
      }
    });

    return S.members.map(function (m) {
      var isCurrent = S.email === m.e;
      var pMap = isCurrent ? S.P : (S.memberProgress[m.e] || {});
      var isAll = m.e === SUPER_ADMIN || (m.own && m.own[0] === '全部');
      var ownedSet = {};
      if (!isAll && Array.isArray(m.own)) {
        m.own.forEach(function (id) { ownedSet[id] = true; });
      }
      Object.keys(pMap).forEach(function (id) { ownedSet[id] = true; });

      var courseStats = [];
      CW_COURSES.forEach(function (c) {
        var doneCh = getDoneChaptersFromMap(pMap, c);
        var pct = Math.min(100, Math.round((doneCh / Math.max(1, c.chCount)) * 100));
        var hasRecord = doneCh > 0;
        if (!isAll && !ownedSet[c.id] && !hasRecord) return;

        courseStats.push({
          id: c.id,
          t: c.t,
          cat: c.cat,
          pct: pct,
          doneCh: doneCh,
          totalCh: c.chCount,
          started: doneCh > 0
        });
      });

      courseStats.sort(function (a, b) {
        if (a.started !== b.started) return a.started ? -1 : 1;
        return b.pct - a.pct;
      });

      var activeCourses = courseStats.filter(function (cs) { return cs.started || !isAll; });
      var avgPct = activeCourses.length
        ? Math.round(activeCourses.reduce(function (sum, cs) { return sum + cs.pct; }, 0) / activeCourses.length)
        : 0;
      var completedCount = courseStats.filter(function (cs) { return cs.pct >= 100; }).length;

      return {
        e: m.e,
        isSuperAdmin: m.e === SUPER_ADMIN,
        plan: m.e === SUPER_ADMIN ? '總管理員' : (isAll ? '全站年費' : '單課會員'),
        isAll: isAll,
        own: m.own || [],
        last: isCurrent ? '目前在線' : (m.last || '尚未登入'),
        avgPct: avgPct,
        completedCount: completedCount,
        startedCount: courseStats.filter(function (cs) { return cs.pct > 0; }).length,
        courseStats: courseStats
      };
    });
  }
  function markChapterDone(courseId, chIdx) {
    if (!S.P[courseId]) S.P[courseId] = [];
    S.P[courseId][chIdx] = 1;
    if (S.email) {
      if (!S.memberProgress[S.email]) S.memberProgress[S.email] = {};
      if (!S.memberProgress[S.email][courseId]) S.memberProgress[S.email][courseId] = [];
      S.memberProgress[S.email][courseId][chIdx] = 1;
      var rec = S.members.find(function (m) { return m.e === S.email; });
      if (rec) rec.last = new Date().toLocaleDateString('zh-TW');
    }
    saveState();
  }
  function statusPillHTML(c) {
    if (!c.on) return '<span class="cw-pill off">未上架</span>';
    if (c.price === 0) return '<span class="cw-pill free">免費課程</span>';
    if (owns(c)) return '<span class="cw-pill own">✓ 已開通</span>';
    return '<span class="cw-pill paid">' + nt(c.price) + '</span>';
  }
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'cw-toast';
    t.setAttribute('role', 'status');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  }

  // --- Auth & Session ---
  var listeners = [];
  function onChange(fn) { listeners.push(fn); }
  function notify() {
    renderGlobalChrome();
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }

  function loginWithEmail(rawEmail) {
    var v = String(rawEmail || '').trim().toLowerCase();
    if (!v) return false;

    if (v === SUPER_ADMIN) {
      S.role = 'admin';
      S.email = SUPER_ADMIN;
      S.site = true;
      S.owned = [];
      if (!S.memberProgress[SUPER_ADMIN]) S.memberProgress[SUPER_ADMIN] = {};
      Object.keys(S.P).forEach(function (cid) {
        if (!S.memberProgress[SUPER_ADMIN][cid]) S.memberProgress[SUPER_ADMIN][cid] = [];
        (S.P[cid] || []).forEach(function (done, idx) {
          if (done) S.memberProgress[SUPER_ADMIN][cid][idx] = 1;
        });
      });
      S.P = S.memberProgress[SUPER_ADMIN];
      var admRec = S.members.find(function (m) { return m.e === SUPER_ADMIN; });
      if (admRec) admRec.last = new Date().toLocaleDateString('zh-TW');
      saveState();
      notify();
      return true;
    }

    if (S.wl.indexOf(v) < 0) return false;

    var rec = S.members.find(function (m) { return m.e === v; });
    if (!rec) {
      rec = { e: v, role: 'member', plan: '單課會員', own: [], last: new Date().toLocaleDateString('zh-TW') };
      S.members.push(rec);
    } else {
      rec.last = new Date().toLocaleDateString('zh-TW');
    }

    var isSite = rec.own && rec.own[0] === '全部';
    S.email = v;
    S.site = isSite;
    S.role = isSite ? 'vip' : 'member';
    S.owned = isSite ? [] : (rec.own || []).slice();

    if (!S.memberProgress[v]) S.memberProgress[v] = {};
    Object.keys(S.P).forEach(function (cid) {
      if (!S.memberProgress[v][cid]) S.memberProgress[v][cid] = [];
      (S.P[cid] || []).forEach(function (done, idx) {
        if (done) S.memberProgress[v][cid][idx] = 1;
      });
    });
    S.P = S.memberProgress[v];

    saveState();
    notify();
    return true;
  }

  function logout() {
    S.role = 'guest';
    S.email = '';
    S.owned = [];
    S.site = false;
    S.P = {};
    saveState();
    notify();
  }

  // --- Modals (Login & Buy/Unlock) ---
  function ensureModalLayer() {
    var layer = document.getElementById('cw-modal-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'cw-modal-layer';
      document.body.appendChild(layer);
    }
    return layer;
  }
  function closeModal() {
    ensureModalLayer().innerHTML = '';
  }
  function openModal(html, bindFn) {
    var layer = ensureModalLayer();
    layer.innerHTML = '<div class="cw-ov" id="cw-ov"><div class="cw-modal" role="dialog" aria-modal="true">' + html + '</div></div>';
    document.getElementById('cw-ov').onclick = function (e) {
      if (e.target.id === 'cw-ov') closeModal();
    };
    var cancelBtn = document.getElementById('cw-m-close');
    if (cancelBtn) cancelBtn.onclick = closeModal;
    if (bindFn) bindFn();
  }

  function openLoginModal(afterCourse) {
    openModal(
      '<h3>會員登入 · 常溫課程天地</h3>' +
      '<p>請輸入已授權開通之電子信箱登入，即可解鎖您的專屬課程並自動記錄各章節學習進度。</p>' +
      '<form id="cw-login-form" style="display:grid;gap:12px">' +
      '  <label for="cw-em" style="font-size:12.5px;color:var(--mute)">註冊／授權電子信箱（Email）</label>' +
      '  <input class="cw-field" id="cw-em" type="email" placeholder="請輸入您的 Email 信箱" autocomplete="email" required>' +
      '  <div id="cw-lerr" class="cw-err"></div>' +
      '  <button type="submit" class="cw-btn pri" style="justify-content:center;min-height:42px;">登入課程天地</button>' +
      '</form>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:4px;font-size:12.5px;color:var(--mute)">' +
      '  <span>尚未開通課程權限？<a href="#" id="cw-login-to-buy" style="color:var(--accent);font-weight:600">查看開通方案 →</a></span>' +
      '  <button type="button" class="cw-btn sm" id="cw-m-close">取消</button>' +
      '</div>',
      function () {
        var emInput = document.getElementById('cw-em');
        if (emInput) emInput.focus();
        var toBuy = document.getElementById('cw-login-to-buy');
        if (toBuy) {
          toBuy.onclick = function (ev) {
            ev.preventDefault();
            openBuyModal(afterCourse || null);
          };
        }
        document.getElementById('cw-login-form').onsubmit = function (e) {
          e.preventDefault();
          var v = document.getElementById('cw-em').value.trim().toLowerCase();
          if (!loginWithEmail(v)) {
            document.getElementById('cw-lerr').innerHTML = '此信箱尚未開通課程權限。<a href="#" id="cw-to-buy">了解課程開通方案 →</a>';
            document.getElementById('cw-to-buy').onclick = function (ev) {
              ev.preventDefault();
              openBuyModal(afterCourse || null);
            };
            return;
          }
          closeModal();
          toast(v === SUPER_ADMIN ? '歡迎回來，總管理員 ' + v : '歡迎回來，' + v);
        };
      }
    );
  }

  function openBuyModal(course) {
    var singleOpt = course && course.price > 0
      ? '<label class="cw-pick"><input type="radio" name="cw-pl" value="one" checked> <span><b>單堂課程永久開通</b><br><small style="color:var(--mute)">' + course.t + '</small></span><b>' + nt(course.price) + '</b></label>'
      : '';
    var siteOpt = '<label class="cw-pick"><input type="radio" name="cw-pl" value="site"' + (singleOpt ? '' : ' checked') + '> <span><b>全站年費會員（最划算）</b><br><small style="color:var(--mute)">一次解鎖全部 ' + CW_COURSES.length + ' 堂專業課程＋未來新課免費看</small></span><b>' + nt(S.sitePrice) + ' / 年</b></label>';

    var hasOnlineCheckout = S.pay && S.checkoutUrl && /^https?:\/\//i.test(S.checkoutUrl);

    openModal(
      '<h3>開通付費課程權限</h3>' +
      singleOpt +
      siteOpt +
      (hasOnlineCheckout
        ? '<div class="cw-note">點擊下方按鈕前往線上安全結帳，完成付款後系統將為您的信箱開通全章節閱讀權限。</div>'
        : '<div class="cw-note">請選擇欲開通方案，點擊下方按鈕透過常溫官方 LINE@（@890mvlvl）聯繫客服辦理開通；授權完成後即可使用您的 Email 直接登入上課。</div>') +
      '<div style="display:grid;gap:8px">' +
      (hasOnlineCheckout
        ? '  <a class="cw-btn pri" href="' + S.checkoutUrl.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener" style="justify-content:center;min-height:42px;">前往線上安全結帳開通 ↗</a>' +
          '  <a class="cw-btn" href="https://line.me/R/ti/p/@890mvlvl" target="_blank" rel="noopener" style="justify-content:center">聯繫常溫官方 LINE@ 客服 ↗</a>'
        : '  <a class="cw-btn pri" href="https://line.me/R/ti/p/@890mvlvl" target="_blank" rel="noopener" style="justify-content:center;min-height:42px;">前往常溫官方 LINE@ 辦理開通 ↗</a>') +
      '  <button type="button" class="cw-btn" id="cw-already-paid-btn" style="justify-content:center">已完成開通？點此輸入信箱登入</button>' +
      '</div>' +
      '<button type="button" class="cw-btn sm" id="cw-m-close" style="justify-self:end">關閉</button>',
      function () {
        var loginLink = document.getElementById('cw-already-paid-btn');
        if (loginLink) {
          loginLink.onclick = function () {
            openLoginModal(course || null);
          };
        }
      }
    );
  }

  // --- Global Top Bar & Appearance Popover Injection ---
  var isPortalIndex = /\/courses\/?(?:index\.html)?$/i.test(location.pathname);

  function resolveCurrentSlug() {
    if (isPortalIndex) return '';
    try {
      var qId = new URLSearchParams(location.search).get('id');
      if (qId) return qId.trim().toLowerCase();
    } catch (e) {}
    var rawPathSlug = location.pathname.replace(/^.*\/courses\//, '').replace(/\.html$/, '').replace(/\/+$/, '');
    if (rawPathSlug === 'lesson' || rawPathSlug === 'index') return '';
    return rawPathSlug;
  }

  var currentSlug = resolveCurrentSlug();
  var currentCourse = currentSlug ? getCourse(currentSlug) : null;

  function refreshCurrentCourseRef() {
    currentSlug = resolveCurrentSlug();
    currentCourse = currentSlug ? getCourse(currentSlug) : null;
  }

  function buildAppearanceHTML() {
    return (
      '<div class="cw-pref">' +
      '  <button type="button" class="cw-btn sm" id="cw-pref-btn" aria-expanded="false" aria-controls="cw-pp">Aa 外觀</button>' +
      '  <div class="cw-pp" id="cw-pp" hidden>' +
      '    <div class="cw-g"><small>風格配色</small><span class="cw-seg pl" data-k="palette">' +
      '      <button type="button" data-v="warm"><span class="cw-dots"><i style="background:#a36d60"></i><i style="background:#5e7a6f"></i><i style="background:#f7f3ee"></i></span>柔和暖色風（常溫）</button>' +
      '      <button type="button" data-v="paper"><span class="cw-dots"><i style="background:#2f6050"></i><i style="background:#b8642f"></i><i style="background:#f3eee3"></i></span>紙本筆記風</button>' +
      '      <button type="button" data-v="work"><span class="cw-dots"><i style="background:#1f3a68"></i><i style="background:#a87a08"></i><i style="background:#f1f2f4"></i></span>沉穩職場風</button>' +
      '    </span></div>' +
      '    <div class="cw-g"><small>字體大小</small><span class="cw-seg" data-k="size">' +
      '      <button type="button" data-v="s">小</button><button type="button" data-v="m">中</button><button type="button" data-v="l">大</button>' +
      '    </span></div>' +
      '    <div class="cw-g"><small>深淺模式</small><span class="cw-seg" data-k="theme">' +
      '      <button type="button" data-v="auto">自動</button><button type="button" data-v="light">亮色</button><button type="button" data-v="dark">暗色</button>' +
      '    </span></div>' +
      '    <div class="cw-g"><small>閱讀字體</small><span class="cw-seg" data-k="font">' +
      '      <button type="button" data-v="sans">黑體</button><button type="button" data-v="serif">襯線</button>' +
      '    </span></div>' +
      '  </div>' +
      '</div>'
    );
  }

  function mountGlobalBars() {
    if (document.getElementById('cw-global-bar')) return;

    var barEl = document.createElement('div');
    barEl.className = 'cw-bar';
    barEl.id = 'cw-global-bar';
    barEl.innerHTML = '<div class="cw-bar-inner" id="cw-bar-inner"></div>';

    document.body.insertBefore(barEl, document.body.firstChild);
    renderGlobalChrome();

    document.addEventListener('click', function (e) {
      var pp = document.getElementById('cw-pp');
      var btn = document.getElementById('cw-pref-btn');
      if (pp && !pp.hidden && !pp.contains(e.target) && e.target !== btn) {
        pp.hidden = true;
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var pp = document.getElementById('cw-pp');
        if (pp) pp.hidden = true;
        closeModal();
      }
    });
  }

  function renderGlobalChrome() {
    var inner = document.getElementById('cw-bar-inner');
    if (!inner) return;
    refreshCurrentCourseRef();

    var hash = (location.hash || '#home').replace('#', '');
    var navHTML = '';
    if (isPortalIndex) {
      navHTML =
        '<a class="cw-brand" href="#home"><span class="cw-brand-dot"></span>課程天地</a>' +
        '<nav class="cw-nav" aria-label="課程天地導覽">' +
        '  <a href="#home"' + (hash === 'home' || !hash ? ' aria-current="page"' : '') + '>課程總覽</a>' +
        '  <a href="/finance-roadmap">理財地圖</a>' +
        '  <a href="/psychology-roadmap">心理地圖</a>' +
        '  <a href="/design-roadmap">設計地圖</a>' +
        '  <a href="/coding-roadmap">程式地圖</a>' +
        '  <a href="#me"' + (hash === 'me' ? ' aria-current="page"' : '') + '>我的學習</a>' +
        (S.role === 'admin' ? '  <a href="#admin"' + (hash === 'admin' ? ' aria-current="page"' : '') + '>後台管理</a>' : '') +
        '</nav>';
    } else {
      var rmHref = '/finance-roadmap', rmText = '理財地圖';
      if (currentCourse) {
        if (currentCourse.roadmap) {
          var rmNames = {
            '/finance-roadmap': '理財地圖',
            '/psychology-roadmap': '心理學地圖',
            '/design-roadmap': '設計地圖',
            '/coding-roadmap': '程式地圖'
          };
          if (rmNames[currentCourse.roadmap]) {
            rmHref = currentCourse.roadmap;
            rmText = rmNames[currentCourse.roadmap];
          }
        } else if (currentCourse.cat === '感情關係' || currentCourse.id === 'execution-mastery') {
          rmHref = '/psychology-roadmap'; rmText = '心理學地圖';
        } else if (currentCourse.cat === '影音攝影' || currentCourse.cat === '行銷企劃') {
          rmHref = '/design-roadmap'; rmText = '設計地圖';
        } else if (currentCourse.cat === '技術開發' || currentCourse.id === 'project-management-course') {
          rmHref = '/coding-roadmap'; rmText = '程式地圖';
        }
      }
      navHTML =
        '<a class="cw-btn sm" href="/courses/" title="返回課程天地列表">← 課程天地</a>' +
        '<a class="cw-nav-sub" href="' + rmHref + '" style="text-decoration:none;color:var(--mute);font-size:calc(13px*var(--fz));padding:4px 8px;">' + rmText + '</a>' +
        '<a class="cw-nav-sub" href="/courses/#me" style="text-decoration:none;color:var(--mute);font-size:calc(13px*var(--fz));padding:4px 8px;">我的學習</a>' +
        (S.role === 'admin' ? '<a href="/courses/' + (currentCourse && currentCourse.isCustom ? '?edit=' + encodeURIComponent(currentCourse.id) : '') + '#admin" style="text-decoration:none;color:var(--accent);font-weight:600;font-size:calc(13px*var(--fz));padding:4px 8px;">' + (currentCourse && currentCourse.isCustom ? '編輯本課' : '後台') + '</a>' : '');
    }

    var courseBadge = (!isPortalIndex && currentCourse) ? statusPillHTML(currentCourse) : '';
    var pairedToolHTML = (!isPortalIndex && currentCourse && currentCourse.tool && currentCourse.tool[0] && currentCourse.tool[0] !== '/finance-roadmap')
      ? '<a class="cw-btn sm" href="' + currentCourse.tool[0] + '" title="開啟本課配對試算工具">' + currentCourse.tool[1] + '</a>'
      : '';
    var authHTML = S.role === 'guest'
      ? '<button type="button" class="cw-btn pri sm" id="cw-login-btn">會員登入</button>'
      : '<div class="cw-who">' +
        (S.role === 'admin' ? '<span class="cw-pill own">總管理員</span>' : '') +
        '<b>' + S.email + '</b><button type="button" class="cw-btn sm" id="cw-logout-btn">登出</button></div>';

    var homeBtnHTML = '<a class="cw-btn sm" href="/">常溫首頁</a>';

    inner.innerHTML =
      navHTML +
      '<div class="cw-spacer"></div>' +
      courseBadge +
      pairedToolHTML +
      homeBtnHTML +
      authHTML +
      buildAppearanceHTML();

    var loginBtn = document.getElementById('cw-login-btn');
    if (loginBtn) loginBtn.onclick = function () { openLoginModal(currentCourse); };

    var logoutBtn = document.getElementById('cw-logout-btn');
    if (logoutBtn) logoutBtn.onclick = function () { logout(); toast('已登出帳號'); };

    var prefBtn = document.getElementById('cw-pref-btn');
    var pp = document.getElementById('cw-pp');
    if (prefBtn && pp) {
      prefBtn.onclick = function (e) {
        e.stopPropagation();
        pp.hidden = !pp.hidden;
        prefBtn.setAttribute('aria-expanded', String(!pp.hidden));
      };
      pp.querySelectorAll('.cw-seg button').forEach(function (b) {
        b.onclick = function (ev) {
          ev.stopPropagation();
          var k = b.parentNode.getAttribute('data-k');
          PR[k] = b.getAttribute('data-v');
          applyPrefs();
        };
      });
    }

    applyPrefs();
  }

  // --- Classroom Course Paywall & Progress Hook ---
  function resolveGlobalChapters() {
    try {
      if (typeof chapters !== 'undefined' && Array.isArray(chapters)) return chapters;
    } catch (e) {}
    return Array.isArray(window.chapters) ? window.chapters : null;
  }
  function setGlobalCurrentChapter(id) {
    try { currentChapter = id; } catch (e) {}
    window.currentChapter = id;
  }
  function addGlobalCompletedChapter(id) {
    try {
      if (typeof completedChapters !== 'undefined' && completedChapters && typeof completedChapters.add === 'function') {
        completedChapters.add(id);
      }
    } catch (e) {}
    if (window.completedChapters && typeof window.completedChapters.add === 'function') {
      window.completedChapters.add(id);
    }
  }

  var classroomBoundSlug = '';

  function initClassroomIntegration(explicitCourse) {
    if (explicitCourse) currentCourse = explicitCourse;
    else refreshCurrentCourseRef();

    if (isPortalIndex || !currentCourse) return;
    if (classroomBoundSlug === currentCourse.id && !explicitCourse) return;
    classroomBoundSlug = currentCourse.id;

    document.documentElement.classList.add('cw-classroom');
    if (document.getElementById('sidebar')) {
      document.documentElement.classList.add('cw-has-sidebar');
    }

    var legacyStrip = document.querySelector('body > div[style*="position:sticky"][style*="rgba(44,40,38"]');
    if (legacyStrip) legacyStrip.remove();

    var chArr = resolveGlobalChapters();

    // Case 1: Chapter-based interactive classroom (static & dynamic lesson.html)
    if (typeof window.goChapter === 'function' && chArr) {
      currentCourse.chCount = chArr.length;
      var origRenderSidebar = window.__cwOrigRenderSidebar || window.renderSidebar;
      window.__cwOrigRenderSidebar = origRenderSidebar;

      window.renderSidebar = function () {
        if (origRenderSidebar) origRenderSidebar();
        var items = document.querySelectorAll('#chapter-list .chapter-item');
        items.forEach(function (el, idx) {
          var numEl = el.querySelector('.ch-num');
          if (!canReadChapter(currentCourse, idx, chArr) && numEl) {
            el.classList.remove('done');
            numEl.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
            numEl.title = '需登入開通';
          }
        });
      };

      function buildTrialStripHTML() {
        if (currentCourse.price === 0 || owns(currentCourse)) return '';
        var maxFree = freeMaxIndex(chArr);
        var label = maxFree === 1 ? '免費試讀章節（總覽＋第 1 章）' : '第 1 章免費試讀';
        return (
          '<div class="cw-trial-banner">' +
          '  <div><b>' + label + '</b> <span>· 開通後即可解鎖全部 ' + chArr.length + ' 章圖解講義與隨堂測驗</span></div>' +
          '  <button type="button" class="cw-btn pri sm" id="cw-trial-buy-btn">開通本課 · ' + nt(currentCourse.price) + '</button>' +
          '</div>'
        );
      }

      function bindTrialStrip() {
        var tb = document.getElementById('cw-trial-buy-btn');
        if (tb) tb.onclick = function () { openBuyModal(currentCourse); };
      }

      var activeIdx = 0;
      window.goChapter = function (id) {
        activeIdx = id;
        var chObj = chArr[id] || { title: '第 ' + (id + 1) + ' 章', icon: '' };
        var topTitle = document.getElementById('topbar-title');
        if (topTitle) topTitle.textContent = (chObj.icon ? chObj.icon + ' ' : '') + chObj.title;

        var sb = document.getElementById('sidebar');
        if (sb) sb.classList.remove('open');

        if (!canReadChapter(currentCourse, id, chArr)) {
          setGlobalCurrentChapter(id);
          window.renderSidebar();
          document.querySelectorAll('#chapter-list .chapter-item').forEach(function (el, idx) {
            el.classList.toggle('active', idx === id);
          });
          var contentEl = document.getElementById('content');
          if (contentEl) {
            var freeIdxToReturn = freeMaxIndex(chArr);
            contentEl.innerHTML =
              '<div class="cw-lockp">' +
              ICON.lock +
              '<h3>這一章屬於付費會員教學內容</h3>' +
              '<p>您正在瀏覽<strong>《' + currentCourse.t + '》</strong>的「<strong>' + chObj.title + '</strong>」。<br>' +
              '每堂課的第 1 章開放免費試讀；登入並開通本課程（或升級全站年費會員），即可解鎖全部 ' + chArr.length + ' 章完整圖解講義與隨堂測驗，並自動保存學習進度。</p>' +
              '<div class="cw-lock-actions">' +
              (S.role === 'guest' ? '<button type="button" class="cw-btn pri" id="cw-lk-login">登入會員帳號</button>' : '') +
              '<button type="button" class="cw-btn ' + (S.role === 'guest' ? '' : 'pri') + '" id="cw-lk-buy">開通本課 · ' + nt(currentCourse.price) + '</button>' +
              '<button type="button" class="cw-btn" id="cw-lk-trial">← 返回第 1 章免費試讀</button>' +
              '</div></div>';

            var lBtn = document.getElementById('cw-lk-login');
            if (lBtn) lBtn.onclick = function () { openLoginModal(currentCourse); };
            var bBtn = document.getElementById('cw-lk-buy');
            if (bBtn) bBtn.onclick = function () { openBuyModal(currentCourse); };
            var tBtn = document.getElementById('cw-lk-trial');
            if (tBtn) tBtn.onclick = function () { window.goChapter(freeIdxToReturn); };
          }
          window.scrollTo(0, 0);
          return;
        }

        markChapterDone(currentCourse.id, id);
        addGlobalCompletedChapter(id);
        setGlobalCurrentChapter(id);
        window.renderSidebar();
        document.querySelectorAll('#chapter-list .chapter-item').forEach(function (el, idx) {
          el.classList.toggle('active', idx === id);
        });
        var contentEl2 = document.getElementById('content');
        if (contentEl2 && typeof chObj.content === 'function') {
          contentEl2.innerHTML = buildTrialStripHTML() + chObj.content();
          bindTrialStrip();
        }
        if (typeof window.initQuizzes === 'function') window.initQuizzes();
        window.scrollTo(0, 0);
      };

      onChange(function () {
        if (currentCourse) window.goChapter(activeIdx);
      });

      window.renderSidebar();
      var initContent = document.getElementById('content');
      if (initContent && !initContent.innerHTML.trim()) {
        window.goChapter(0);
      } else if (initContent && currentCourse.price > 0 && !owns(currentCourse) && !document.getElementById('cw-trial-buy-btn')) {
        initContent.insertAdjacentHTML('afterbegin', buildTrialStripHTML());
        bindTrialStrip();
      }
    } else if (typeof window.showSystem === 'function' && currentCourse.price > 0) {
      // Case 2A: GAS × LINE@ 10 Systems course
      var origShowSystem = window.showSystem;
      var origShowHome = window.showHome;
      var activeSysId = 0;

      function decorateGasCards() {
        var cards = document.querySelectorAll('#idx-grid > *');
        cards.forEach(function (card, idx) {
          var badge = card.querySelector('.cw-gas-pill');
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cw-gas-pill cw-pill';
            badge.style.marginTop = '10px';
            card.appendChild(badge);
          }
          if (owns(currentCourse)) {
            badge.className = 'cw-gas-pill cw-pill own';
            badge.textContent = '✓ 已解鎖';
          } else if (idx === 0) {
            badge.className = 'cw-gas-pill cw-pill free';
            badge.textContent = '第 1 章免費試讀';
          } else {
            badge.className = 'cw-gas-pill cw-pill paid';
            badge.textContent = '付費會員解鎖';
          }
        });
      }

      window.showHome = function () {
        activeSysId = 0;
        if (origShowHome) origShowHome();
        decorateGasCards();
      };

      window.showSystem = function (sysId) {
        activeSysId = sysId;
        if (sysId === 1 || owns(currentCourse)) {
          origShowSystem(sysId);
          markChapterDone(currentCourse.id, sysId - 1);
          if (!owns(currentCourse) && sysId === 1) {
            var sp = document.querySelector('#sys-container .sys-page');
            if (sp) {
              sp.insertAdjacentHTML(
                'afterbegin',
                '<div class="cw-trial-banner"><div><b>第 1 套系統免費試讀</b> <span>· 開通後即可解鎖全部 10 套 GAS × LINE@ 完整程式碼</span></div>' +
                '<button type="button" class="cw-btn pri sm" id="cw-gas-trial-buy">開通本課 · ' + nt(currentCourse.price) + '</button></div>'
              );
              var gtb = document.getElementById('cw-gas-trial-buy');
              if (gtb) gtb.onclick = function () { openBuyModal(currentCourse); };
            }
          }
          return;
        }

        var hp = document.getElementById('home-page');
        if (hp) hp.style.display = 'none';
        var sc = document.getElementById('sys-container');
        if (sc) {
          sc.innerHTML =
            '<div style="padding: 48px 20px 72px;">' +
            '<div class="cw-lockp">' +
            ICON.lock +
            '<h3>這一章屬於付費會員教學內容</h3>' +
            '<p>您正在開啟<strong>《' + currentCourse.t + '》</strong>的第 ' + sysId + ' 套自動化系統。<br>' +
            '第 1 套「自動預約管理系統」開放免費試讀；開通單課（' + nt(currentCourse.price) + '）或全站年費會員，即可解鎖全部 10 套系統架構與完整 GAS 程式碼。</p>' +
            '<div class="cw-lock-actions">' +
            (S.role === 'guest' ? '<button type="button" class="cw-btn pri" id="cw-gas-login">登入會員帳號</button>' : '') +
            '<button type="button" class="cw-btn ' + (S.role === 'guest' ? '' : 'pri') + '" id="cw-gas-buy">開通本課 · ' + nt(currentCourse.price) + '</button>' +
            '<button type="button" class="cw-btn" id="cw-gas-free1">試讀系統 01（免費）</button>' +
            '<button type="button" class="cw-btn" id="cw-gas-home">← 回系統總覽</button>' +
            '</div></div></div>';
          var gl = document.getElementById('cw-gas-login');
          if (gl) gl.onclick = function () { openLoginModal(currentCourse); };
          var gb = document.getElementById('cw-gas-buy');
          if (gb) gb.onclick = function () { openBuyModal(currentCourse); };
          var gf = document.getElementById('cw-gas-free1');
          if (gf) gf.onclick = function () { window.showSystem(1); };
          var gh = document.getElementById('cw-gas-home');
          if (gh) gh.onclick = function () { window.showHome(); };
        }
        window.scrollTo(0, 0);
      };

      decorateGasCards();
      onChange(function () {
        decorateGasCards();
        if (activeSysId > 0) window.showSystem(activeSysId);
      });
    } else if (currentCourse.price > 0) {
      // Case 2B: Standalone multi-section paid course (shorts_strategy)
      var gateBox = document.createElement('div');
      gateBox.id = 'cw-standalone-gate';

      function syncStandaloneGate() {
        var lockedTargets = document.querySelectorAll('section:nth-of-type(n+2)');
        if (owns(currentCourse)) {
          lockedTargets.forEach(function (el) { el.style.display = ''; });
          if (gateBox.parentNode) gateBox.parentNode.removeChild(gateBox);
          var tBanner = document.getElementById('cw-st-trial-banner');
          if (tBanner && tBanner.parentNode) tBanner.parentNode.removeChild(tBanner);
          markChapterDone(currentCourse.id, 0);
        } else {
          lockedTargets.forEach(function (el) { el.style.display = 'none'; });
          var firstSec = document.querySelector('section:nth-of-type(1)');
          if (firstSec && !document.getElementById('cw-st-trial-banner')) {
            firstSec.insertAdjacentHTML(
              'afterbegin',
              '<div class="cw-trial-banner" id="cw-st-trial-banner"><div><b>第 1 章免費試讀（IP 定位系統）</b> <span>· 開通後解鎖五大核心系列、萬用腳本公式與排播計畫</span></div>' +
              '<button type="button" class="cw-btn pri sm" id="cw-st-trial-buy">開通本課 · ' + nt(currentCourse.price) + '</button></div>'
            );
            var stb = document.getElementById('cw-st-trial-buy');
            if (stb) stb.onclick = function () { openBuyModal(currentCourse); };
          }
          gateBox.innerHTML =
            '<div style="padding: 20px 20px 72px;">' +
            '<div class="cw-lockp">' +
            ICON.lock +
            '<h3>後續章節屬於付費會員教學內容</h3>' +
            '<p>上方為<strong>《' + currentCourse.t + '》</strong>第 1 章免費試讀。開通單課（' + nt(currentCourse.price) + '）或升級全站年費會員（' + nt(S.sitePrice) + ' / 年），即可解鎖五大核心系列、萬用腳本公式與 10 支開播排播計畫。</p>' +
            '<div class="cw-lock-actions">' +
            (S.role === 'guest' ? '<button type="button" class="cw-btn pri" id="cw-st-login">登入會員帳號</button>' : '') +
            '<button type="button" class="cw-btn ' + (S.role === 'guest' ? '' : 'pri') + '" id="cw-st-buy">開通本課 · ' + nt(currentCourse.price) + '</button>' +
            '<a class="cw-btn" href="/courses/">返回課程天地</a>' +
            '</div></div></div>';
          if (!gateBox.parentNode) document.body.appendChild(gateBox);
          var sl = document.getElementById('cw-st-login');
          if (sl) sl.onclick = function () { openLoginModal(currentCourse); };
          var sb2 = document.getElementById('cw-st-buy');
          if (sb2) sb2.onclick = function () { openBuyModal(currentCourse); };
        }
      }

      document.querySelectorAll('.nav-links .nav-link').forEach(function (btn, idx) {
        if (idx >= 1) {
          btn.addEventListener('click', function () {
            if (!owns(currentCourse)) {
              var g = document.getElementById('cw-standalone-gate');
              if (g) g.scrollIntoView({ behavior: 'smooth' });
            }
          });
        }
      });

      syncStandaloneGate();
      onChange(syncStandaloneGate);
    } else {
      markChapterDone(currentCourse.id, 0);
    }
  }

  // Async loader for /assets/courses-custom.json
  var readyPromise = (typeof fetch === 'function')
    ? fetch('/assets/courses-custom.json?t=' + Math.floor(Date.now() / 15000), { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : { courses: [] }; })
        .then(function (data) {
          remoteCoursesCache = (data && Array.isArray(data.courses)) ? data.courses : [];
          syncCustomCoursesIntoCatalog(remoteCoursesCache);
          refreshCurrentCourseRef();
          notify();
          return CW_COURSES;
        })
        .catch(function () {
          return CW_COURSES;
        })
    : Promise.resolve(CW_COURSES);

  // Expose public API for /courses/index.html Portal & /courses/lesson.html Dynamic Classroom
  window.CourseWorld = {
    COURSES: CW_COURSES,
    BUILTIN_IDS: BUILTIN_IDS,
    SUPER_ADMIN: SUPER_ADMIN,
    DEFAULT_SITE_PRICE: DEFAULT_SITE_PRICE,
    S: S,
    PR: PR,
    ICON: ICON,
    ready: readyPromise,
    nt: nt,
    getCourse: getCourse,
    courseHref: courseHref,
    resolveCurrentSlug: resolveCurrentSlug,
    owns: owns,
    canReadChapter: canReadChapter,
    markChapterDone: markChapterDone,
    getDoneChapters: getDoneChapters,
    getProg: getProg,
    getAdminMembers: getAdminMembers,
    upsertMember: upsertMember,
    removeMember: removeMember,
    setCoursePrice: setCoursePrice,
    setSitePrice: setSitePrice,
    resetAllPrices: resetAllPrices,
    upsertCustomCourse: upsertCustomCourse,
    deleteCustomCourse: deleteCustomCourse,
    getCustomCoursesList: getCustomCoursesList,
    buildCustomCoursesPayload: buildCustomCoursesPayload,
    importCustomCoursesJSON: importCustomCoursesJSON,
    getSavedGitHubToken: getSavedGitHubToken,
    setSavedGitHubToken: setSavedGitHubToken,
    publishCustomCoursesToGitHub: publishCustomCoursesToGitHub,
    rebindClassroom: initClassroomIntegration,
    statusPillHTML: statusPillHTML,
    saveState: saveState,
    loginWithEmail: loginWithEmail,
    logout: logout,
    openLoginModal: openLoginModal,
    openBuyModal: openBuyModal,
    toast: toast,
    onChange: onChange,
    renderGlobalChrome: renderGlobalChrome
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      mountGlobalBars();
      initClassroomIntegration();
    });
  } else {
    mountGlobalBars();
    initClassroomIntegration();
  }
})();
