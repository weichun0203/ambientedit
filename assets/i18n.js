/* ==========================================================================
   常溫編集所 Ambient Edit Studio — Bilingual ZH / EN Engine (assets/i18n.js)
   - Persists preference in localStorage ('ambient-lang') & supports ?lang=en|zh
   - Auto-injects sleek 中 / EN toggle in desktop nav, mobile drawer & Course World topbar
   - Lossless original-ZH caching (WeakMap) + MutationObserver for dynamic UI
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'ambient-lang';
  var origTextMap = new WeakMap();
  var textEntries = [];
  var attrEntries = [];
  var seenTextNodes = new WeakSet();
  var seenAttrEls = new WeakSet();
  var origDocTitle = document.title;
  var enDocTitle = null;
  var currentLang = 'zh';
  var observer = null;
  var pendingRoots = new Set();
  var moTimer = null;

  // Detect initial language (?lang=en|zh overrides localStorage)
  try {
    var qs = new URLSearchParams(window.location.search).get('lang');
    if (qs === 'en' || qs === 'zh') {
      currentLang = qs;
      localStorage.setItem(STORAGE_KEY, qs);
    } else {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') currentLang = saved;
    }
  } catch (e) {}

  // ========================================================================
  // Exact-Match ZH -> EN Dictionary (Natural, Warm Editorial English)
  // ========================================================================
  var DICT = {
    // --- Profile & Resume Drawer (Daniel Liao) ---
    '展開全部 58 款工具 ▾': 'Show All 58 Tools ▾',
    '收合部分工具清單 ▴': 'Show Fewer Tools ▴',
    '履歷 · 合作': 'CV · Hire',
    '主理人履歷': 'Resume',
    '能獨立交付線索流程與網站的行銷營運者': 'Marketing Operator Delivering End-to-End Lead Flows & Websites',
    '開放專案合作 / 接案 · TAIWAN': 'OPEN FOR PROJECTS & FREELANCE · TAIWAN',
    '獨立開發工具': 'Built Tools',
    'SEO 專欄文章': 'SEO Articles',
    '線索＆網站交付': 'Lead & Web Ops',
    'EXPERIENCE · 精選經歷': 'EXPERIENCE · HIGHLIGHTS',
    'CAPABILITIES · 核心交付': 'CAPABILITIES · WHAT I DELIVER',
    '常溫編集所 Ambient Edit': 'Ambient Edit Studio',
    '負責人 Founder': 'Founder',
    '獨立完成全站架構、58+ 款互動引流工具、110 篇 SEO 專欄與 KNOTED 電商選物線索漏斗。': 'Built 58+ interactive lead-magnet tools, 110+ SEO articles, and KNOTED e-commerce funnel end-to-end.',
    '輔康企業': 'Forkare Enterprise',
    '行銷專員': 'Marketing Specialist',
    '負責品牌數位行銷企劃、潛在客戶線索流程梳理與跨管道曝光推廣。': 'Led digital marketing campaigns, lead acquisition workflows, and multi-channel brand exposure.',
    '網站營運': 'Web Operations',
    '主導網站內容維運、頁面資訊架構與使用者瀏覽轉換動線優化。': 'Managed web operations, information architecture, and user conversion journeys.',
    '富喆興業': 'Fu-Zhe Enterprise',
    '執行品牌市場行銷推廣、內容素材企劃與受眾溝通專案。': 'Executed brand marketing promotions, content planning, and audience communication.',
    '線索獲取流程 (Lead Flow)': 'Lead Flow & Funnels',
    '網站企劃與獨立建置': 'End-to-End Web Build',
    '技術＆內容 SEO 營運': 'Technical & Content SEO',
    '轉換漏斗優化': 'CRO & Funnel Ops',
    '互動行銷工具開發': 'Interactive Lead Magnets',
    '品牌數位營運': 'Digital Brand Ops',
    '查看完整履歷 ＆ 實戰作品集': 'Full Resume & Live Portfolio',
    '前往 LinkedIn 認識我 ↗': 'Connect on LinkedIn ↗',
    // --- 4 Relationship Courses & 10 Relationship Articles (43 Courses / 110 Articles) ---
    '43 堂': '43 Courses',
    '110 篇': '110 Articles',
    '文章專區 (110)': 'Articles (110)',
    '全部文章 (110)': 'All Articles (110)',
    '感情、職涯與關係 (29)': 'Love, Career & Relationships (29)',
    '感情關係': 'Love & Relationships',
    '感情與關係': 'Love & Relationships',
    '💞 感情與親密關係必修': '💞 Love & Intimate Relationship Essentials',
    '依附理論與親密關係修復實戰': 'Attachment Theory & Relationship Repair',
    '伴侶高情商溝通與衝突修復課': 'Couples EQ Communication & Conflict Repair',
    '成熟戀愛學：擇偶篩選、健康界線與識人術': 'Mature Dating: Green Flags & Healthy Boundaries',
    '長期伴侶與婚姻經營：金錢、原生家庭與親密保鮮': 'Long-Term Partnership & Marriage Mastery',
    // --- 6 New Financial Literacy Courses (33 -> 39) ---
    '39 堂': '39 Courses',
    '💰 財商升級與人生財務決策': '💰 Financial Literacy & Life-Stage Decisions',
    'ETF 全球指數投資與資產配置實戰': 'Global ETF Index Investing & Asset Allocation',
    '行為財務學與投資心理實戰課': 'Behavioral Finance & Investing Psychology',
    '台灣買房與房貸財務決策完全指南': 'Taiwan Home Buying & Mortgage Finance Guide',
    '台灣上班族與投資人節稅攻略': 'Taiwan Tax Optimization for Employees & Investors',
    'FIRE 財務自由與提早退休實戰藍圖': 'FIRE Financial Independence & Early Retirement Blueprint',
    '一人公司與副業財務現金流實戰': 'Solo Business & Side-Hustle Cashflow Mastery',
    // --- Global Brand, Nav & Drawer ---
    '跳至主要內容': 'Skip to main content',
    '常溫編集所': 'Ambient Edit',
    '常溫': 'Ambient',
    '編集所': ' Edit',
    '首頁': 'Home',
    '常溫首頁': 'Home',
    '🏠 常溫首頁': '🏠 Home',
    '全部工具': 'Tools',
    '全部工具箱': 'All Tools',
    '全部工具 (37)': 'All Tools (37)',
    // --- 4 New Finance Tools & Updated Counts (41) ---
    '全部工具 (41)': 'All Tools (41)',
    // --- Batch 2 Finance Tools & Updated Counts (44 tools / 49 articles) ---
    '全部工具 (44)': 'All Tools (44)',
    // --- Cross-Category Tools & Updated Counts (47 tools / 61 articles) ---
    '全部工具 (47)': 'All Tools (47)',
    // --- Milestone 50 Tools & 73 Articles ---
    '全部工具 (50)': 'All Tools (50)',
    // --- Batch 5 Tools & Counts (54 tools / 85 articles) ---
    '全部工具 (54)': 'All Tools (54)',
    // --- Milestone 58 Tools & 100 Articles ---
    '全部工具 (58)': 'All Tools (58)',
    '58 款免費工具箱': '58 Free Tools',
    '文章專區 (100)': 'Journal (100)',
    '查看全部 58 款 →': 'View All 58 Tools →',
    '閱讀全部 100 篇專欄 →': 'Read All 100 Articles →',
    '58 款實用工具 · 8 大類別': '58 Free Tools · 9 Categories',
    'Coast FIRE 滑行自由計算': 'Coast FIRE Calculator',
    'Coast FIRE 滑行財務自由計算機': 'Coast FIRE Early Retirement Calculator',
    '算出幾歲存到多少本金，就能讓複利自動滑行退休。': 'Find the exact number today so compounding carries you to retirement.',
    '超市量販單價比價機': 'Unit Price Comparator',
    '超市量販單價比價計算機': 'Grocery Unit Price Comparator',
    '一秒比較大包裝與特價品每 100 克／毫升單價。': 'Compare per-100g/ml unit prices across packs to spot true deals.',
    '自媒體互動率與業配報價': 'Creator Engagement & Rates',
    '自媒體互動率與業配報價估算機': 'Creator Engagement Rate & Pricing Estimator',
    '算出 IG 綜合互動率等級與台灣市場合作報價區間。': 'Calculate engagement rate and estimate sponsored post pricing.',
    '年度進度與目標倒數': 'Year Progress & Countdown',
    '年度進度條與目標倒數儀表板': 'Year Progress & Goal Countdown Board',
    '即時追蹤今年剩餘天數與 3 個個人關鍵截止日。': 'Track year progress and live countdowns for your top 3 goals.',
    '54 款免費工具箱': '54 Free Tools',
    '文章專區 (85)': 'Journal (85)',
    '查看全部 54 款 →': 'View All 54 Tools →',
    '閱讀全部 85 篇專欄 →': 'Read All 85 Articles →',
    '54 款實用工具 · 8 大類別': '54 Free Tools · 9 Categories',
    '個人資產負債與淨值表': 'Personal Net Worth Tracker',
    '個人資產負債表與淨值體檢計算機': 'Personal Balance Sheet & Net Worth Calculator',
    '10 分鐘盤點真實淨值、可投資比例與負債比。': 'Track your real net worth, investable assets, and debt ratio privately.',
    '會議隱形成本試算機': 'Meeting Cost Calculator',
    '會議隱形成本與效率試算機': 'Team Meeting Cost & Efficiency Calculator',
    '算出一場常態例會一年燒掉團隊多少薪資成本。': 'Calculate how much recurring meetings cost your team per year.',
    '年度閱讀頁數計算機': 'Annual Reading Goal Planner',
    '年度閱讀計畫與每日頁數計算機': 'Annual Reading Plan & Daily Pages Calculator',
    '把一年 24 本書拆成每天 17 頁的無痛閱讀計畫。': 'Turn 24 books a year into an effortless daily page goal.',
    '租屋預算與押金試算機': 'Rent Budget & Deposit Calculator',
    '租屋預算上限與搬家押金試算機': 'Rent-to-Income 30% & Move-In Cash Calculator',
    '檢核房租 30% 安全線與搬家簽約初期現金。': 'Check the 30% rent rule and upfront deposit & agency cash needed.',
    '50 款免費工具箱': '50 Free Tools',
    '文章專區 (73)': 'Journal (73)',
    '查看全部 50 款 →': 'View All 50 Tools →',
    '閱讀全部 73 篇專欄 →': 'Read All 73 Articles →',
    '50 款實用工具 · 8 大類別': '50 Free Tools · 9 Categories',
    '飲水與睡眠週期計算機': 'Hydration & Sleep Cycle',
    '飲水量與 90 分鐘睡眠週期計算機': 'Hydration & 90-Min Sleep Cycle Calculator',
    '90 分鐘睡眠週期反推上床時間與每日補水量。': 'Find your ideal bedtime via 90-min sleep cycles and daily hydration target.',
    '廣告 ROAS 與保本 CPA': 'Ad ROAS & Break-Even CPA',
    '電商廣告 ROAS 與保本 CPA 計算機': 'E-Commerce ROAS & Break-Even CPA Calculator',
    '輸入商品毛利率，立即算出保本 ROAS 生死線。': 'Calculate break-even ROAS, max CPA, and net profit after ad spend.',
    '21 天微習慣打卡板': '21-Day Habit Tracker',
    '21 天微習慣連續打卡板': '21-Day Micro-Habit Streak Board',
    '自訂 3 項微習慣點亮連續天數，絕不連斷兩天。': 'Track 3 daily micro-habits visually and never miss twice.',
    '47 款免費工具箱': '47 Free Tools',
    '文章專區 (61)': 'Journal (61)',
    '查看全部 47 款 →': 'View All 47 Tools →',
    '閱讀全部 61 篇專欄 →': 'Read All 61 Articles →',
    '47 款實用工具 · 8 大類別': '47 Free Tools · 9 Categories',
    '番茄鐘與深度工作計時': 'Pomodoro & Deep Work Timer',
    '番茄鐘與深度工作計時器': 'Pomodoro & Deep Work Timer',
    '25/5、50/10、90 分鐘超晝夜專注節律與每日紀錄。': '25/5, 50/10 & 90-min ultradian focus presets with daily tracking.',
    '創業損益兩平計算機': 'Break-Even & Margin Calculator',
    '創業損益兩平與毛利率計算機': 'Startup Break-Even & Gross Margin Calculator',
    '算出開店與電商毛利率、打平銷量與目標淨利。': 'Calculate gross margin, break-even volume, and profit goals.',
    '轉職談薪與 TC 比較': 'Job Offer & TC Comparator',
    '轉職談薪與總年薪（TC）比較計算機': 'Salary Negotiation & Total Comp Calculator',
    '把月薪、獎金與通勤時間一起換算真實加薪幅度。': 'Compare total annual comp and commute-adjusted true hourly wage.',
    '生產力與決策 · 圖解': 'Productivity · Visual Guide',
    '商業與設計 · 圖解': 'Business & Design · Visual Guide',
    '職涯與關係 · 圖解': 'Career & Life · Visual Guide',
    '44 款免費工具箱': '44 Free Tools',
    '文章專區 (49)': 'Journal (49)',
    '查看全部 44 款 →': 'View All 44 Tools →',
    '閱讀全部 49 篇專欄 →': 'Read All 49 Articles →',
    '44 款實用工具 · 8 大類別': '44 Free Tools · 9 Categories',
    '台灣所得稅級距試算': 'Taiwan Income Tax Calculator',
    '台灣所得稅級距與節稅試算機': 'Taiwan Income Tax & Credit Calculator',
    '算出實質有效稅率、股利 8.5% 抵稅與勞退節稅。': 'Calculate effective tax rate, 8.5% dividend credit, and pension tax savings.',
    '勞退自提 6% 試算機': 'Labor Pension 6% Planner',
    '勞退新制與自提 6% 試算機': 'Taiwan Labor Pension 6% Calculator',
    '預估 60 歲勞退專戶累積、月領與省稅總額。': 'Project age-60 pension balance, monthly payout, and annual tax savings.',
    '股票部位停損風控計算': 'Position Size & Stop-Loss',
    '股票部位管理與停損風控計算機': 'Stock Position Sizer & Risk Calculator',
    '2% 法則精算安全買進股數與 2R/3R 停利價。': 'Compute max shares via the 2% rule and 2R/3R profit targets.',
    '41 款免費工具箱': '41 Free Tools',
    '文章專區 (41)': 'Journal (41)',
    '查看全部 41 款 →': 'View All 41 Tools →',
    '閱讀全部 41 篇專欄 →': 'Read All 41 Articles →',
    '41 款實用工具 · 8 大類別': '41 Free Tools · 9 Categories',
    '緊急預備金計算機': 'Emergency Fund Planner',
    '算出 3～12 個月安心水位與三層現金配置。': 'Calculate your 3–12 month safety net and 3-tier cash allocation.',
    '通膨購買力試算機': 'Inflation Power Calculator',
    '圖解 20 年現金縮水幅度與穩健投資對照。': 'Visualize 20-year cash erosion vs. long-term investing.',
    '房貸本息與寬限期試算': 'Mortgage & Grace Period',
    '比較本息／本金均攤、寬限期跳升與升息壓力。': 'Compare amortization methods, grace period shocks, and rate stress tests.',
    '房貸本息攤還與寬限期試算機': 'Mortgage & Grace Period Calculator',
    'ETF 內扣費用侵蝕試算': 'ETF Fee Erosion Calculator',
    '揭開 0.15% vs 1.5% 內扣 30 年百萬差距。': 'See how a 1% expense ratio gap compounds into millions over 30 years.',
    'ETF 內扣費用與複利侵蝕計算機': 'ETF Expense Ratio Erosion Calculator',
    '理財投資 · 圖解': 'Finance · Visual Guide',
    '37 款免費工具箱': '37 Free Tools',
    '文章專區': 'Journal',
    '文章專區 (29)': 'Journal (29)',
    '常溫專欄文章': 'Ambient Journal',
    '關於我': 'About',
    '關於常溫': 'About Us',
    '常溫學苑': 'Academy',
    '常溫學苑課程': 'Academy Courses',
    '課程天地': 'Course World',
    '課程天地 (33堂課)': 'Course World (33)',
    '常溫學苑 (33堂課)': 'Academy (33 Courses)',
    'KNOTED（電商 × 福音）': 'KNOTED (Shop × Gospel)',
    '隱私權政策': 'Privacy Policy',
    '追蹤 IG': 'Instagram',
    '追蹤 Instagram': 'Follow Instagram',
    '賣貨便': 'MyShip',
    'LINE@': 'LINE@',
    '加入 Line@': 'Join LINE@',
    '加入官方 Line@': 'Join Official LINE@',
    '聯絡我': 'Contact',
    '寄信聯絡我們': 'Email Us',
    '工具': 'Tools',
    '文章': 'Journal',
    '課程': 'Courses',

    // --- Footer ---
    '理財工具': 'Finance Tools',
    '思考與設計': 'Thinking & Design',
    '關於與專欄': 'About & Journal',
    '品牌故事': 'Our Story',
    '把複雜的計算交給程式，': 'Let code handle the complex math,',
    '將時間留給生活中的美好事物。': 'so you have time for what matters most.',

    // --- Homepage Hero & Philosophy ---
    '30+ 個實用工具 · 8 大類別': '37+ Free Tools · 9 Categories',
    '理財規劃 · 思考工具 · 品牌設計 · 日常生活': 'Finance · Thinking Frameworks · Branding · Daily Life',
    '探索全部工具': 'Explore All Tools',
    '閱讀專欄': 'Read Journal',
    '實用工具': 'Free Tools',
    '工具類別': 'Categories',
    '免費使用': 'Free Forever',
    '常溫，一種剛剛好的生活溫度': 'Ambient — Just the Right Temperature for Life',
    '不過熱、不過冷——常溫是我們面對生活複雜性時的態度。用設計過的工具處理繁瑣的計算，讓你的心思得以停留在真正重要的事情上。': 'Neither too hot nor too cold — "Ambient" is our calm approach to everyday complexity. Thoughtful tools handle the heavy calculations so your mind stays free for what truly matters.',
    '化繁為簡': 'Simplicity First',
    '複雜的財務與決策計算，一個工具直覺搞定。': 'Turn complex financial and life decisions into clear, intuitive calculations.',
    '有溫度的設計': 'Warm Craftsmanship',
    '工具不只是冷冰冰的數字，而是生活決策的夥伴。': 'More than cold spreadsheets — warm, human companions for everyday choices.',
    '持續探索': 'Always Evolving',
    '每一個工具，都是一次對生活的觀察與溫柔思考。': 'Every tool is born from real-life questions and quiet, thoughtful observation.',

    // --- Homepage Featured & Sections ---
    '精選工具': 'Featured Tools',
    '查看全部 37 款 →': 'View All 37 Tools →',
    'INVEST · 熱門': 'INVEST · POPULAR',
    '預見未來的被動收入，規劃屬於你的財富藍圖。輸入每月存股金額與目標股息率，立即看見財務自由的時間線。': 'Visualize your future passive income. Enter your monthly investment and target yield to map your timeline to financial freedom.',
    '立即試算 →': 'Calculate Now →',
    '透過理性權重梳理，輔助感性的選擇，在人生十字路口找出最佳決策。': 'Bring structured clarity to tough choices and weigh what truly matters at life’s crossroads.',
    '開始分析 →': 'Start Analysis →',
    '結合通膨與 4% 法則推演，為理想退休生活勾勒清晰的財務藍圖。': 'Model inflation and the 4% rule to sketch a clear, realistic blueprint for retirement.',
    '立即規劃 →': 'Start Planning →',

    // --- Tools Directory & Filter Tabs ---
    '常溫全部工具箱': 'Ambient Complete Toolbox',
    '把複雜的計算與整理交給程式，免註冊、免下載，所有運算皆在你的瀏覽器本地完成。輸入關鍵字或點選類別，立刻找到適合現在的實用工具。': 'Zero sign-up, zero downloads — every calculation runs privately in your browser. Search by keyword or browse by category to find the right tool.',
    '分類瀏覽與即時搜尋': 'Browse & Instant Search',
    '全部': 'All',
    'Invest 理財': 'Invest',
    'Planning 規劃': 'Planning',
    'Product 應用': 'Apps',
    'Growth 成長': 'Growth',
    'Daily 日常': 'Daily',
    'Tool 工具': 'Utilities',
    'Business 商務': 'Business',
    'Design 設計': 'Design',
    'Game 互動': 'Games',
    '沒有找到符合條件的工具': 'No matching tools found.',
    '顯示全部工具': 'Show All Tools',
    '想學會工具背後的理財與思考邏輯？': 'Want to master the thinking behind the tools?',
    '搭配 29 篇常溫專欄深度指南與 33 堂課程天地互動課程，讓每次試算更有把握': 'Pair our tools with 29 in-depth articles and 33 interactive courses for deeper clarity.',
    '閱讀常溫專欄': 'Read Journal',
    '進入課程天地': 'Enter Course World',

    // --- All 37 Tool Names & Descriptions ---
    '運費成本報價': 'Shipping Cost Calculator',
    '精算跨境物流開銷，掌握每一分成本與利潤。': 'Calculate cross-border freight costs, volumetric weight, and true profit margins.',
    '存股加薪計算': 'Dividend Income Planner',
    '預見未來的被動收入，規劃溫柔的財富藍圖。': 'Project future dividend income and map a steady passive cashflow blueprint.',
    '薪資分配計算': 'Salary Allocation Planner',
    '或是儲蓄或是享受，找到收支的完美平衡。': 'Balance saving and living well with an intuitive monthly budget split.',
    '複利股價計算': 'Compound Interest Calculator',
    '時間是投資最好的朋友，見證複利的力量。': 'See how time and consistent compounding grow your wealth over decades.',
    '時間價值換算': 'True Hourly Wage Converter',
    '每筆支出，都是一段生命的交換。': 'Translate every purchase into the real hours of life energy it costs.',
    '決策矩陣分析': 'Decision Matrix Analyzer',
    '透過理性權重梳理，輔助感性的選擇。': 'Score and weigh complex options objectively to make confident decisions.',
    '曼陀羅九宮格': 'Mandala Chart Planner',
    '分析問題核心、完整思考，讓理想落地。': 'Break one big vision into 64 concrete actions using the 9×9 Mandala method.',
    'LOGO 設計思考': 'Logo Design Thinking',
    '建立基礎 LOGO 設計認知，開始打造品牌。': 'Build foundational logo design clarity and shape your visual identity.',
    '職涯探索羅盤': 'Career Exploration Compass',
    '透過喜好與耐心，記錄你的天賦熱情。': 'Map your strengths, curiosity, and patience to navigate career choices.',
    '食間・菜單': 'What to Eat Picker',
    '解決選擇障礙，今天要吃什麼？': 'End daily meal indecision with a fun Taiwanese food picker.',
    '愛的基礎原型': 'Six Love Archetypes',
    '愛的六色輪，探索情感基礎理論。': 'Explore the six-color wheel of love styles and relationship patterns.',
    '理財金字塔': 'Financial Pyramid',
    '建立完整基礎的財務知識結構。': 'Build a rock-solid personal finance foundation layer by layer.',
    '生活任務小卡': 'Daily Micro-Task Cards',
    '讓簡單的任務重整生活的平靜。': 'Restore calm and momentum with bite-sized daily task cards.',
    '病人照護 APP': 'Patient Care Log App',
    '醫院照顧紀錄使用，照護不遺漏。': 'Keep hospital caregiving notes, meds, and vitals organized effortlessly.',
    '時間記帳 APP': 'Time Expense Tracker',
    '覺察與分析日常的時間流。': 'Log and analyze where your hours actually go every day.',
    '貼心票卷產生': 'Sweet Coupon Maker',
    '讓生活儀式感充滿活力。': 'Create customizable sweet coupons to add joy to everyday relationships.',
    '任務懸賞產生': 'Task Bounty Generator',
    '活潑的方式解決日常任務。': 'Gamify chores and daily goals with playful reward bounties.',
    '愛的六種方式': 'Love Languages Guide',
    '愛的實際行動與表達形式。': 'Discover how you and your partner give and receive love.',
    '定期定額成本': 'DCA Cost Averaging',
    '為資產穩定增值，訂下策略資產增值。': 'Simulate dollar-cost averaging and smiling-curve returns over time.',
    'QR-code 產生': 'QR Code Generator',
    '即時生成 QR Code，一鍵下載無需等待。': 'Generate crisp QR codes instantly with one-click download.',
    '朋友圈 APP': 'Friend Circle App',
    '管理你的交友圈，時時維繫重要的人。': 'Stay thoughtfully connected with the people who matter most.',
    '訂購單 APP': 'Order Form Builder',
    '建立訂購單，快速產生專業印象。': 'Build clean, professional order forms for small businesses in seconds.',
    '現金流四象限': 'Cashflow Quadrant',
    '數字中看見隱藏的時間成本與自由路徑。': 'Reveal hidden time costs and chart your path toward financial freedom.',
    '時光記帳 APP': 'Time Tracker App',
    '透過時間分配認識自己的生活。': 'Understand your lifestyle rhythms through visual time tracking.',
    'DJI NEO2 購買決策': 'DJI NEO2 Buy Advisor',
    '精算金額找到最適合自己的方案。': 'Compare bundles and costs to pick the best drone setup for you.',
    'A4 圖片產生器': 'A4 Text Poster Maker',
    '簡化文字排版，匯出高畫質好讀圖卡。': 'Turn text into crisp, readable A4 posters and social graphics effortlessly.',
    '退休規劃計算機': 'Retirement Calculator',
    '為理想退休生活勾勒清晰的財務藍圖。': 'Plan your retirement corpus with inflation and safe withdrawal modeling.',
    '流程圖設計工具': 'Flowchart Designer',
    '勾勒行動流程，讓想法具象化並匯出圖片。': 'Sketch clean SOPs and workflows visually and export as images.',
    '誰是臥底': 'Who Is the Spy',
    '聚會破冰與互動討論的最佳派對遊戲。': 'A lively party game for icebreakers and group gatherings.',
    '通勤抉擇計算機': 'Car vs. Commute Calculator',
    '買車養車與大眾運輸租屋的機會成本試算。': 'Compare the true cost of owning a car vs. transit and renting closer.',
    '專案管理系統': 'Project Manager Board',
    '階段拆解與進度可視化的專案管理儀表板。': 'Break down milestones and track progress on a clean Kanban dashboard.',
    '股票質押計算機': 'Stock Pledge Calculator',
    '試算維持率、斷頭價與壓力測試承受度。': 'Simulate maintenance margin, call prices, and market drawdown stress tests.',
    '買房租房決策': 'Buy vs. Rent Analyzer',
    '寬限期升息壓力測試與差額存股長期淨值對決。': 'Compare mortgage stress tests against renting and investing the difference.',
    '訂閱斷捨離盤點': 'Subscription Audit',
    '盤點自動扣款與隱形開銷，換算生命工時與複利。': 'Audit recurring charges and see their true long-term opportunity cost.',
    '人生平衡輪健檢': 'Wheel of Life Checkup',
    '八大生活維度雷達圖覺察，匯出月度限動復盤卡。': 'Assess 8 life dimensions on a radar chart and export monthly reflection cards.',
    '接案報價產生器': 'Freelance Quote Builder',
    '精算真實時薪與二代健保反推，匯出質感報價單。': 'Calculate real hourly rates, taxes, and export polished client quotes.',
    '品牌色票字體卡': 'Brand Moodboard Card',
    '預覽中文字體混排與配色比例，匯出視覺規範卡。': 'Preview typography pairings and color ratios, then export brand cards.',

    // --- Homepage Journal & Courses Preview ---
    '閱讀全部 29 篇專欄 →': 'Read All 29 Articles →',
    '理財投資 · 精選': 'FINANCE · FEATURED',
    '理財投資': 'Finance',
    '生產力與決策': 'Productivity',
    '商業與設計': 'Business & Design',
    '職涯與關係': 'Career & Life',
    '閱讀文章 →': 'Read Article →',
    '退休金要存多少才夠？用「4% 法則」與通膨試算你的財務自由數字': 'How Much Do You Need to Retire? Model Your Number with the 4% Rule & Inflation',
    '完整拆解 25 倍年支出公式與通膨折損，附每月 3 萬、5 萬、8 萬退休門檻對照表與緩衝策略。': 'Break down the 25× annual expense formula and inflation impact with practical retirement benchmarks.',
    '存股怎麼開始？每月定期定額打造「股息加薪」被動收入藍圖': 'Dividend Investing 101: Build Monthly Passive Income Step by Step',
    '從月領 1,000 元到月領 3 萬需要多少本金？比較股息再投入與領息花掉 20 年後的真實差距。': 'See the exact capital needed for monthly dividends and the 20-year gap of reinvesting vs. spending.',
    '股票質押是什麼？看懂「維持率 130%」、追繳斷頭價與安全水位': 'Stock Pledging Explained: 130% Margin, Liquidation Prices & Safe Buffers',
    '不賣股也能活化資金？實測借 6 成與借 3 成的抗跌承受度，掌握安心睡覺的 4 條風控原則。': 'Unlock liquidity without selling shares — compare 60% vs. 30% LTV stress tests and 4 risk rules.',
    '薪水總是留不住？用「50/30/20 與帳戶分配法」建立不痛苦的儲蓄系統': 'Can’t Save Your Paycheck? Build a Painless System with 50/30/20 Buckets',
    '免記繁瑣流水帳！用發薪日三帳戶分流法，在當下生活質感與未來財富累積之間找到平衡。': 'Skip tedious expense logs with a 3-account payday split that balances today and tomorrow.',
    '選擇困難怎麼辦？用「決策矩陣分析法」在人生十字路口做出好決定': 'Stuck at a Crossroads? Use a Weighted Decision Matrix to Choose Clearly',
    '面對轉職 Offer、買車或租房猶豫不決？透過權重與客觀評分 4 步驟，讓混亂思緒瞬間降溫。': 'Evaluate job offers, cars, or housing objectively in 4 calm, structured steps.',
    '曼陀羅九宮格思考法：3 步驟把一個大目標拆成 64 個行動': 'The Mandala Chart Method: Turn 1 Big Goal into 64 Concrete Actions',
    '大谷翔平高中時用來規劃夢想的那張 9×9 表格，教你如何拆解年度目標並馬上動手實作。': 'Learn the famous 9×9 grid Shohei Ohtani used to map his dreams into daily action.',

    '線上互動課程入口（免費入門課＆第 1 章試讀）': 'Interactive Online Courses (Free Starters & Chapter 1 Previews)',
    '進入課程天地探索全部 33 堂課 →': 'Explore All 33 Courses →',
    '投資理財學院 · 10 章節互動圖解': 'FINANCE ACADEMY · 10 INTERACTIVE CHAPTERS',
    '股票技術分析入門課程': 'Stock Technical Analysis Fundamentals',
    '從零開始學看盤，拆解 K 線、均線、成交量與常見技術指標，教你「讀圖」而非「看熱鬧」，並附真實走勢圖演練與隨堂測驗。': 'Learn candlesticks, moving averages, volume, and core indicators from scratch with live chart drills and quizzes.',
    '立即進入課程 →': 'Start Course →',
    '行銷與市調學院 · 15 章節': 'MARKETING ACADEMY · 15 CHAPTERS',
    '行銷企劃書完全指南': 'Complete Marketing Plan Guide',
    '從市場競品洞察、受眾定位到預算 KPI，手把手撰寫具商業說服力的完整企劃案。': 'Craft persuasive marketing proposals from market research and STP to budgets and KPIs.',
    '開始上課 →': 'Start Learning →',
    '影音與攝影學院 · 13 章節': 'VIDEO ACADEMY · 13 CHAPTERS',
    '短影音剪輯與黃金鉤子全攻略': 'Short-Form Video Editing & Hooks Mastery',
    '整合鏡頭機位、節奏卡點、前 3 秒爆款鉤子公式與 AI 腳本提示詞實戰資源。': 'Master pacing, camera framing, 3-second viral hooks, and AI script prompts.',

    // --- Homepage CTA & About Preview ---
    '與常溫一起，慢慢找到生活的節奏': 'Find Your Calm Rhythm with Ambient Edit',
    '追蹤 Instagram 或加入官方帳號，第一時間收到新工具與專欄文章通知': 'Follow on Instagram or join our official LINE@ to get notified about new tools and articles.',
    'About · 關於我': 'About · Our Story',
    '在這裡找到更多': 'Discover More About',
    '關於我的故事與分享': 'Our Story & Creations',
    '常溫編集所（Ambient Edit Studio）是一個以「溫度剛好」為核心的創作品牌。我們相信好的工具應該是隱形的——它在背後默默運算，讓你的思緒得以專注在真正重要的選擇上。': 'Ambient Edit Studio is an independent brand built around "just the right temperature." Good tools stay quiet in the background so you can focus on the choices that truly matter.',
    '這裡的每個工具，都源自生活中真實遇到的問題：怎麼分配薪水？退休需要多少錢？今天要吃什麼？把這些問題交給工具，把時間還給你自己。': 'Every tool here comes from real everyday questions: How should I split my salary? How much is enough for retirement? What’s for dinner? Hand the math to the tools, and keep your time.',

    // --- KNOTED Page (E-Commerce & LDS Gospel Teachings) ---
    '電商選物 × LDS 福音教導': 'Curated Shop × LDS Gospel Teachings',
    '如同一條溫柔而堅定的繩結，把美好的日常選物與永恆的福音真理繫在一起。在這裡，你可以探索精選的質感電商商品，也能靜下心來研讀耶穌基督後期聖徒教會（LDS）的經文教導與信仰見證。': 'Like a gentle yet steadfast knot tying everyday beauty to eternal truth — explore our curated temple & faith goods alongside scripture reflections from The Church of Jesus Christ of Latter-day Saints.',
    'KNOTED 電商選物': 'KNOTED Shop',
    'LDS 福音教導': 'LDS Gospel Teachings',
    'KNOTED Commerce · 商品一覽': 'KNOTED Commerce · Product Gallery',
    '精選聖殿與福音質感選物': 'Curated Temple & Gospel Goods',
    '同步上架 7-11 賣貨便官方賣場實拍商品，支援超商取貨付款與官方 LINE@ 一對一專人服務。': 'Authentic items synced with our official 7-11 MyShip storefront, with convenient pickup and personal LINE@ support.',
    '代購選物': 'Curated Import',
    '雙入組合優惠': '2-Pack Special',
    '9 色可選': '9 Colors',
    '【代購】台北聖殿電繡': 'Taipei Temple Embroidery',
    '細緻電繡工藝呈現台北聖殿莊嚴輪廓，尺寸 33cm(L) × 25cm(W)（購買時不附木框，可依居家風格自由裱框佈置）。': 'Finely stitched Taipei Taiwan Temple embroidery. Size: 33cm(L) × 25cm(W) (unframed, ready for your favorite frame).',
    '【代購】幸福之路卷軸': 'Plan of Salvation Scroll',
    '完整圖解天父的幸福救恩計畫，適合家庭晚會、傳道教學與個人經文研讀。重量 280g｜尺寸 101.5cm(L) × 52cm(W)。': 'Visual chart of Heavenly Father’s Plan of Happiness — ideal for Family Home Evening, missionary teaching, and study. 280g · 101.5 × 52cm.',
    '悠遊卡套（台北聖殿／高雄聖殿）': 'Temple Transit Card Holder (Taipei / Kaohsiung)',
    '台北聖殿與高雄聖殿兩款設計，可收納至少兩張卡片並附質感編織吊繩（下單請備註吊繩顏色）。單入 NT$ 150，雙入合購享優惠價。': 'Taipei & Kaohsiung Temple editions holding 2+ cards with a woven lanyard (note lanyard color at checkout). Single NT$ 150; 2-pack special NT$ 250.',
    '單入 $150': 'Single $150',
    '【代購】6cm 家庭是永恆的領帶': '6cm "Families Are Forever" Tie',
    '俐落 6cm 窄版剪裁（重量 44g），適合安息日聚會、聖殿與傳道場合。提供紅、紫、粉、黃、淺藍、深藍、灰、白、黑共 9 色可選。': 'Clean 6cm slim-fit tie (44g) for Sunday worship, temple visits, and missionary service. Available in 9 colors: Red, Purple, Pink, Yellow, Light Blue, Navy, Grey, White, Black.',
    '前往賣貨便下單 →': 'Order on MyShip →',

    'LDS Gospel Teachings · 福音教導': 'LDS Gospel Teachings · Study & Faith',
    '耶穌基督後期聖徒教會福音分享': 'Gospel Reflections & Study',
    '以淺白溫暖的文字整理經文研讀、先知教導與日常門徒實踐，願每一份分享都能成為你生活裡的一道平安與光亮。': 'Warm, approachable scripture study notes, prophetic teachings, and everyday discipleship — may each reflection bring peace and light to your day.',
    '每日靈修經文默想': 'Daily Scripture Reflection',
    '換一則經文默想': 'Next Scripture',
    '前往福音圖書館 ↗': 'Gospel Library ↗',

    // 5 Official LDS Scriptures & Reflections
    '「亞當墜落，才能有世人；成了世人，才能有快樂。」': '“Adam fell that men might be; and men are, that they might have joy.”',
    '——《摩爾門經》尼腓二書 2:25': '— 2 Nephi 2:25, Book of Mormon',
    '生活中的選擇與考驗，都是天父幸福計畫的一部分。即使面對不確定，我們依然可以選擇懷著盼望向前走，在服務與愛中經歷真正的喜樂。': 'Life’s choices and trials are part of Heavenly Father’s Plan of Happiness. Even amid uncertainty, we can walk forward in hope and discover true joy through love and service.',
    '「你們為同胞服務時，只是在為你們的神服務而已。」': '“When ye are in the service of your fellow beings ye are only in the service of your God.”',
    '——《摩爾門經》摩賽亞書 2:17': '— Mosiah 2:17, Book of Mormon',
    '每一次耐心的傾聽、每一份用心對待客人的誠信，以及對身邊人的溫柔舉動，都是向神獻上的真實敬拜。': 'Every patient listening ear, every act of honest care, and every gentle kindness to those around us is true worship offered to God.',
    '「如果他們到我這裡來，我必使他們看出自己的軟弱……因為我的恩典對所有在我面前謙抑自己的人是足夠的；如果他們在我面前謙抑自己，並對我有信心，我必為他們使軟弱的東西變成堅強。」': '“If men come unto me I will show unto them their weakness... for my grace is sufficient for all men that humble themselves before me; for if they humble themselves before me, and have faith in me, then will I make weak things become strong unto them.”',
    '——《摩爾門經》以帖書 12:27': '— Ether 12:27, Book of Mormon',
    '我們不需要等到完美才配得神的愛。承認自己的不足並倚靠救主，正是生命開始成長與得力的起點。': 'We don’t have to be perfect to receive God’s love. Recognizing our limitations and relying on the Savior is where real spiritual strength begins.',
    '「在每個思想上都要仰望我；不要懷疑，不要懼怕。」': '“Look unto me in every thought; doubt not, fear not.”',
    '——《教義和聖約》6:36': '— Doctrine and Covenants 6:36',
    '面對未知的決定或焦慮的時刻，把視線轉向救主，心裡就能重新獲得清晰的平安與前行的勇氣。': 'In moments of doubt or heavy decisions, turning our gaze toward the Savior restores quiet peace and steady courage.',
    '「藉著聖靈的力量，你們可以知道一切事情的真實性。」': '“And by the power of the Holy Ghost ye may know the truth of all things.”',
    '——《摩爾門經》摩羅乃書 10:5': '— Moroni 10:5, Book of Mormon',
    '福音不是單靠別人告訴我們，而是邀請每一個人親自閱讀、沉思、祈禱，在靜默中體會聖靈帶來的平安與確信。': 'The gospel invites each of us to read, ponder, and pray personally — discovering the quiet assurance of the Holy Ghost for ourselves.',

    '《來跟從我》每週經文研讀': 'Come, Follow Me Weekly Study',
    '跟著教會年度進度，用 15 分鐘建立穩定、不趕進度的個人與家庭經文習慣，把經文原則落實在工作與家庭對話中。': 'Build a calm, sustainable 15-minute personal and family scripture rhythm following the Church’s annual study schedule.',
    '以「核心原則 → 生活提問 → 行動邀請」三步驟消化經文': 'Reflect in 3 simple steps: Core Principle → Life Question → Action Invitation',
    '適合個人靈修、夫妻共讀與家庭晚會討論': 'Ideal for personal study, couple reading, and Family Home Evening',
    '《摩爾門經》信仰與見證': 'Book of Mormon Faith & Testimony',
    '《摩爾門經》是耶穌基督的另一部約書。透過祈禱與細讀，我們能親自向神求問並獲得聖靈溫柔而確定的印證。': 'Another Testament of Jesus Christ. Through prayerful reading, we can ask God directly and receive a gentle, unmistakable witness of the Spirit.',
    '認識救主耶穌基督的贖罪、恩典與醫治力量': 'Deepen understanding of the Savior’s Atonement, grace, and healing power',
    '在軟弱時學習謙卑，見證神如何將軟弱變為堅強（以帖書 12:27）': 'Practice humility in weakness and witness His strength (Ether 12:27)',
    '總會大會信息與先知教導': 'General Conference & Prophetic Teachings',
    '每半年一次的總會大會是給現代生活的靈性指南。我們將重要演講重點濃縮成溫暖筆記，方便反覆複習與實踐。': 'Twice-yearly guidance for modern discipleship — distilled into warm, actionable notes you can revisit anytime.',
    '整理使徒與先知的核心邀請與應許的祝福': 'Summarize key invitations and promised blessings from prophets and apostles',
    '搭配個人目標與生活檢核，把感動化為持久改變': 'Pair spiritual impressions with practical habits for lasting change',
    '基督般的服務與門徒生活': 'Christlike Service & Discipleship',
    '「你們為同胞服務時，只是在為你們的神服務而已。」（摩賽亞書 2:17）把福音精神活在誠信經營、傾聽與溫柔待人之中。': '“When ye are in the service of your fellow beings ye are only in the service of your God.” (Mosiah 2:17) Living the gospel through integrity, empathy, and quiet service.',
    '在職場、電商經營與人際關係中守住正直與愛心': 'Uphold honesty and charity in business, work, and everyday relationships',
    '歡迎對耶穌基督後期聖徒教會好奇的朋友隨時來信交流': 'Curious about the Church of Jesus Christ? Reach out anytime — we’d love to connect',

    '電商訂購、合作洽詢或福音交流': 'Shop Orders, Collaborations & Gospel Conversations',
    '無論是想挑選 KNOTED 好物、團購客製，或想了解更多耶穌基督的福音與經文分享，都很歡迎與我們聊聊。': 'Whether you’re shopping KNOTED goods, planning a group order, or curious to learn more about the gospel of Jesus Christ, we’d love to hear from you.',
    '前往賣貨便賣場': 'Visit MyShip Store',

    // --- About Page ---
    '剛剛好的溫度，': 'Just the Right Temperature',
    '陪你梳理生活與財務': 'for Life & Personal Finance',
    '常溫編集所（Ambient Edit Studio）是一個專注於「生活決策工具、深度閱讀與互動學習」的獨立創作品牌。把繁瑣的計算交給程式，把時間與餘裕留給真正重要的人與事。': 'Ambient Edit Studio is an independent brand focused on everyday decision tools, thoughtful articles, and interactive learning — handing the busywork to software so you can savor what matters.',
    '為什麼叫「常溫編集所」？': 'Why “Ambient Edit Studio”?',
    '資訊焦慮的時代，理財與自我成長常常被講得太亢奮、太緊繃；但真正能走得長遠的習慣，其實都是「常溫」的——不過熱、不過冷，每天都能輕鬆打開使用。': 'In an era of information overload, finance and self-growth often feel exhausting. Yet lasting habits are "ambient" — calm, steady, and effortless to return to every single day.',
    '這裡的每一款工具、每一篇專欄與每一堂互動課程，都源自生活中真實遇到的問題：薪水怎麼分配才不委屈自己？買房跟租房差多少？接案報價怎麼算才不會白做工？我們把這些複雜問題拆解成直覺介面，讓你打開網頁就能得到清晰答案。': 'Every tool, article, and interactive course here solves a real-life question: how to budget without guilt, buy vs. rent, or price freelance work fairly — simplified into calm, instant clarity.',
    '常溫工具箱': 'Ambient Toolbox',
    '涵蓋存股、退休、買房租房、股票質押、決策矩陣、報價單與生活小工具，全部免費且於瀏覽器本地運算，兼顧速度與隱私。': '37+ free calculators and apps for investing, retirement, housing, decisions, and daily life — running privately in your browser.',
    '前往全部工具箱 →': 'Explore All Tools →',
    '常溫專欄文章': 'Ambient Journal',
    '將每個工具背後的財務公式、思考模型與心理學框架寫成好讀長文，讀完觀念就能直接連結對應工具動手試算。': '29 clear, approachable long-form guides explaining the finance formulas and mental models behind every tool.',
    '前往文章專區 →': 'Browse Articles →',
    '課程天地 Course World': 'Course World',
    '系統化互動式線上課程，橫跨投資理財、技術分析、短影音剪輯、行銷企劃、職場管理與網頁排版，全站提供免費入門課與第 1 章試讀。': '33 structured interactive courses across investing, technical analysis, video editing, marketing, productivity, and web layout.',
    '前往課程天地 →': 'Enter Course World →',
    '常見問題與合作聯繫': 'FAQ & Contact',
    '站上的工具需要註冊或付費嗎？資料會上傳伺服器嗎？': 'Are the tools free? Is my data uploaded to a server?',
    '工具箱內的 37 款工具皆免費且免登入使用。絕大多數試算與紀錄皆在您的瀏覽器本機端運算（部分工具透過 localStorage 儲存在您的裝置上），不會將個人財務數字上傳至遠端伺服器。': 'All 37 tools are completely free with no login required. Calculations run locally in your browser (using localStorage on your device when saving), so your personal numbers stay private.',
    '如何開通課程天地的付費課程或全站年費會員？': 'How do I unlock paid courses or All-Access membership?',
    '所有課程皆提供免費試讀（免費課全章開放、付費課開放第 1 章試讀）。若欲開通單堂課程或全站年費會員，歡迎透過官方 LINE@（@890mvlvl）聯繫，授權完成後即可使用 Email 直接登入上課並同步學習進度。': 'Every course offers free previews (free courses are 100% open; paid courses unlock Chapter 1 free). Contact us via LINE@ (@890mvlvl) to activate single courses or the annual All-Access Pass.',
    '有工具許願、勘誤回報或品牌合作邀約怎麼聯絡？': 'Have a tool idea, bug report, or collaboration inquiry?',

    // --- Articles Index & Article Chrome ---
    '把工具背後的財務邏輯與思考框架寫清楚。每篇文章都搭配一款免費線上工具，讀完觀念就能立刻動手試算。': 'Clear, practical guides behind our tools. Every article pairs with a free calculator so you can put concepts into action immediately.',
    '編輯精選 · 理財深度指南': 'EDITOR’S PICK · FINANCE GUIDE',
    '新聞總說退休至少要準備三千萬，但真正決定退休門檻的是你的「個人年支出」與「通膨緩衝」。用三一大學經典 4% 法則，一步步算出屬於你的常溫退休藍圖。': 'Headlines love scary retirement numbers, but your true target depends on annual spending and inflation. Walk through the classic 4% rule step by step.',
    '搭配工具：退休規劃計算機 Pro': 'Paired Tool: Retirement Calculator Pro',
    '立即閱讀 →': 'Read Now →',
    '本篇重點速覽': 'Key Takeaways',
    '月花 3 萬／5 萬／8 萬所需退休金對照表': 'Retirement target table for NT$30k / 50k / 80k monthly spend',
    '2.5%～3% 通膨率如何影響 20 年後購買力': 'How 2.5%–3% inflation reshapes purchasing power in 20 years',
    '避開退休初期大跌的「報酬順序風險」緩衝策略': 'Buffer strategies against early-retirement sequence risk',
    '想更系統化學習投資技術分析、行銷企劃與影音創作？': 'Ready for structured courses in investing, marketing & video?',
    '前往站內「課程天地 Course World」，探索 33 堂結構化互動課程、免費入門課與全站第 1 章免費試讀。': 'Visit Course World for 33 interactive courses, free starter classes, and Chapter 1 previews.',
    '前往課程天地 →': 'Go to Course World →',
    '找不到符合關鍵字的文章，試試切換分類或清除搜尋文字。': 'No matching articles found. Try switching categories or clearing your search.',

    // --- Course World Topbar & Common UI ---
    '我的學習': 'My Learning',
    '管理後台': 'Admin',
    '會員登入': 'Sign In',
    '外觀': 'Display',
    '← 課程天地': '← Course World',
    '慢慢學，把一件事學會。': 'Learn steadily, master one craft at a time.',
    '了解開通方案': 'View Plans',
    '立即登入帳號': 'Sign In Now',
    '進入教室 →': 'Enter Class →',

    // --- Privacy Page ---
    '最後更新：2026 年 11 月 30 日': 'Last updated: November 30, 2026',
    '一、我們蒐集的資訊': '1. Information We Collect',
    '二、Cookie 與分析工具': '2. Cookies & Analytics',
    '三、廣告': '3. Advertising',
    '四、外部連結': '4. External Links',
    '五、政策修訂': '5. Policy Updates',
    '六、聯絡我們': '6. Contact Us'
  };

  // Attribute exact matches
  var ATTR_DICT = {
    '搜尋工具名稱或關鍵字（如：買房、存股、退休、九宮格）…': 'Search tools (e.g. retirement, dividend, budget, flowchart)…',
    '搜尋工具名稱或關鍵字（如：買房、存股、退休、九宮格、報價單）…': 'Search tools (e.g. retirement, dividend, budget, quote)…',
    '搜尋 29 篇專欄文章（例：K線、ETF再平衡、報價單、QR Code、圖卡、微習慣、決策疲勞、朋友圈、陪病）…': 'Search 29 articles (e.g. ETF, K-line, retirement, quotation, habits)…',
    '開啟導覽選單': 'Open menu',
    '關閉導覽選單': 'Close menu',
    '回到頁面頂端': 'Back to top',
    '清除搜尋文字': 'Clear search',
    '前往 7-11 賣貨便賣場': 'Visit 7-11 MyShip Store',
    '7-11 賣貨便賣場': '7-11 MyShip Store',
    '加入官方 LINE@': 'Join Official LINE@',
    '追蹤常溫編集所 Instagram': 'Follow Ambient Edit on Instagram'
  };

  // Dynamic regex replacements for counts / reading time
  var PATTERNS = [
    [/^共\s*(\d+)\s*款免費工具$/, '$1 Free Tools'],
    [/^找到\s*(\d+)\s*款工具$/, '$1 tools found'],
    [/^全部文章\s*\((\d+)\)$/, 'All Articles ($1)'],
    [/^理財投資\s*\((\d+)\)$/, 'Finance ($1)'],
    [/^生產力與決策\s*\((\d+)\)$/, 'Productivity ($1)'],
    [/^商業與設計\s*\((\d+)\)$/, 'Business & Design ($1)'],
    [/^職涯與關係\s*\((\d+)\)$/, 'Career & Life ($1)'],
    [/^約\s*(\d+)\s*分鐘閱讀$/, '$1 min read'],
    [/^免費入門\s*·\s*(\d+)\s*堂$/, 'Free · $1'],
    [/^全部\s*\((\d+)\)$/, 'All ($1)']
  ];

  function translateString(raw) {
    var trimmed = raw.trim();
    if (!trimmed) return raw;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];

    if (DICT[trimmed]) return lead + DICT[trimmed] + trail;
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(trimmed)) {
        return lead + trimmed.replace(PATTERNS[i][0], PATTERNS[i][1]) + trail;
      }
    }
    return raw;
  }

  function translateAttr(val) {
    if (!val) return val;
    var t = val.trim();
    return ATTR_DICT[t] || DICT[t] || val;
  }

  // Inject language toggle button styles
  function injectStyles() {
    if (document.getElementById('ambient-i18n-style')) return;
    var style = document.createElement('style');
    style.id = 'ambient-i18n-style';
    style.textContent =
      '.lang-switch-btn{' +
      '  display:inline-flex;align-items:center;gap:4px;height:34px;padding:0 11px;' +
      '  border-radius:999px;border:1px solid rgba(184,135,123,0.45);' +
      '  background:rgba(255,255,255,0.72);color:var(--charcoal,#2c2826);' +
      '  font-family:"Noto Sans TC","Helvetica Neue",sans-serif;font-size:12px;font-weight:600;' +
      '  letter-spacing:0.04em;cursor:pointer;transition:all 0.2s ease;white-space:nowrap;' +
      '}' +
      '.lang-switch-btn:hover{background:var(--charcoal,#2c2826);color:var(--cream,#f7f3ee);border-color:var(--charcoal,#2c2826);}' +
      'body.knoted-page .lang-switch-btn{border-color:rgba(85,107,122,0.4);color:#2f404b;}' +
      'body.knoted-page .lang-switch-btn:hover{background:#3d515e;color:#ffffff;border-color:#3d515e;}' +
      '.lang-switch-mobile-row{display:flex;justify-content:flex-end;margin-bottom:10px;}' +
      '.lang-switch-btn .ls-sep{opacity:0.45;font-weight:400;}' +
      '.lang-switch-btn .ls-on{text-decoration:underline;text-underline-offset:2px;}' +
      '@media(max-width:900px){' +
      '  .primary-nav .lang-switch-nav-inline{margin-left:auto;margin-right:8px;}' +
      '}';
    document.head.appendChild(style);
  }

  function makeLangBtn(extraClass) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-switch-btn' + (extraClass ? ' ' + extraClass : '');
    btn.setAttribute('data-ambient-lang-btn', '1');
    btn.addEventListener('click', function () {
      setLang(currentLang === 'zh' ? 'en' : 'zh');
    });
    return btn;
  }

  function updateToggleButtons() {
    var isEn = currentLang === 'en';
    var html = isEn
      ? '<span>中</span><span class="ls-sep">/</span><span class="ls-on">EN</span>'
      : '<span class="ls-on">中</span><span class="ls-sep">/</span><span>EN</span>';
    document.querySelectorAll('[data-ambient-lang-btn="1"]').forEach(function (btn) {
      btn.innerHTML = html;
      btn.setAttribute('aria-label', isEn ? 'Switch to Traditional Chinese (切換為繁體中文)' : 'Switch to English (切換為英文)');
      btn.setAttribute('title', isEn ? '切換為繁體中文' : 'Switch to English');
    });
  }

  function mountToggleButtons() {
    // 1. Standard site header (.primary-nav)
    var primaryNav = document.querySelector('nav.primary-nav');
    if (primaryNav && !primaryNav.querySelector('[data-ambient-lang-btn="1"]')) {
      var navLinks = primaryNav.querySelector('.nav-links');
      if (navLinks) {
        var li = document.createElement('li');
        li.appendChild(makeLangBtn(''));
        navLinks.appendChild(li);
      }
      // Also place compact switcher before mobile hamburger toggle so mobile users can tap in 1 click!
      var navToggle = primaryNav.querySelector('.nav-toggle');
      if (navToggle) {
        var mobBtn = makeLangBtn('lang-switch-nav-inline');
        mobBtn.style.display = '';
        // Hide inline copy on desktop where .nav-links is visible
        var mqStyle = document.getElementById('ambient-i18n-mq');
        if (!mqStyle) {
          mqStyle = document.createElement('style');
          mqStyle.id = 'ambient-i18n-mq';
          mqStyle.textContent = '@media(min-width:901px){.lang-switch-nav-inline{display:none !important;}}';
          document.head.appendChild(mqStyle);
        }
        primaryNav.insertBefore(mobBtn, navToggle);
      }
    }

    // 2. Course World topbar (.cw-top-right)
    var cwRight = document.querySelector('.cw-top-right');
    if (cwRight && !cwRight.querySelector('[data-ambient-lang-btn="1"]')) {
      var cwBtn = makeLangBtn('cw-btn sm');
      cwRight.insertBefore(cwBtn, cwRight.firstChild);
    }

    updateToggleButtons();
  }

  function pauseObserver() {
    if (observer) {
      observer.takeRecords();
      observer.disconnect();
    }
  }

  function resumeObserver() {
    if (observer && document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  // Scan a subtree ONCE and cache only nodes/attributes that actually have translations
  function scanRoot(root) {
    if (!root) return;

    if (root.nodeType === 3) {
      registerTextNode(root);
      return;
    }
    if (root.nodeType !== 1) return;
    if (root.closest && (root.closest('[data-ambient-lang-btn="1"]') || root.closest('[data-no-i18n]'))) return;

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE') {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest('[data-ambient-lang-btn="1"]') || p.closest('[data-no-i18n]')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_SKIP;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var node;
    while ((node = walker.nextNode())) {
      registerTextNode(node);
    }

    var attrs = ['placeholder', 'title', 'aria-label'];
    var els = root.matches && root.matches('[placeholder],[title],[aria-label]')
      ? [root].concat(Array.prototype.slice.call(root.querySelectorAll('[placeholder],[title],[aria-label]')))
      : Array.prototype.slice.call(root.querySelectorAll('[placeholder],[title],[aria-label]'));

    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (seenAttrEls.has(el)) continue;
      if (el.closest('[data-ambient-lang-btn="1"]')) continue;
      seenAttrEls.add(el);
      for (var j = 0; j < attrs.length; j++) {
        var a = attrs[j];
        if (!el.hasAttribute(a)) continue;
        var zhVal = el.getAttribute(a);
        var enVal = translateAttr(zhVal);
        if (enVal !== zhVal) {
          attrEntries.push({ el: el, attr: a, zh: zhVal, en: enVal });
        }
      }
    }
  }

  function registerTextNode(node) {
    if (seenTextNodes.has(node)) return;
    var zh = node.nodeValue;
    var en = translateString(zh);
    seenTextNodes.add(node);
    if (en !== zh) {
      origTextMap.set(node, zh);
      textEntries.push({ node: node, zh: zh, en: en });
    }
  }

  function applyCached() {
    pauseObserver();

    var isEn = currentLang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'zh-TW';
    document.documentElement.dataset.lang = currentLang;

    if (enDocTitle === null) {
      enDocTitle = origDocTitle.split('｜').map(function (p) { return translateString(p); }).join(' | ');
    }
    var targetTitle = isEn ? enDocTitle : origDocTitle;
    if (document.title !== targetTitle) document.title = targetTitle;

    // Fast O(k) toggle over only connected translatable entries (sub-millisecond)
    var liveText = [];
    for (var i = 0; i < textEntries.length; i++) {
      var t = textEntries[i];
      if (!t.node.isConnected) continue;
      liveText.push(t);
      var nextTxt = isEn ? t.en : t.zh;
      if (t.node.nodeValue !== nextTxt) t.node.nodeValue = nextTxt;
    }
    textEntries = liveText;

    var liveAttr = [];
    for (var j = 0; j < attrEntries.length; j++) {
      var a = attrEntries[j];
      if (!a.el.isConnected) continue;
      liveAttr.push(a);
      var nextVal = isEn ? a.en : a.zh;
      if (a.el.getAttribute(a.attr) !== nextVal) a.el.setAttribute(a.attr, nextVal);
    }
    attrEntries = liveAttr;

    updateToggleButtons();
    resumeObserver();
  }

  function setLang(lang) {
    var next = lang === 'en' ? 'en' : 'zh';
    if (next === currentLang) return;
    currentLang = next;
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}
    applyCached();
    try {
      window.dispatchEvent(new CustomEvent('ambient:langchange', { detail: { lang: currentLang } }));
    } catch (e) {}
  }

  function startObserver() {
    if (observer || !document.body || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver(function (mutations) {
      var needsMount = !document.querySelector('[data-ambient-lang-btn="1"]');
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 || n.nodeType === 3) pendingRoots.add(n);
        }
      }
      if (!needsMount && pendingRoots.size === 0) return;

      clearTimeout(moTimer);
      moTimer = setTimeout(function () {
        pauseObserver();
        if (needsMount) mountToggleButtons();
        pendingRoots.forEach(function (r) {
          if (r.isConnected) scanRoot(r);
        });
        pendingRoots.clear();
        if (currentLang === 'en') {
          applyCached();
        } else {
          resumeObserver();
        }
      }, 40);
    });
    resumeObserver();
  }

  function ensureProfileDrawer() {
    if (window.__AMBIENT_PROFILE_DRAWER_LOADED__) return;
    if (document.querySelector('script[src*="/assets/profile-drawer.js"]')) return;
    var s = document.createElement('script');
    s.src = '/assets/profile-drawer.js?v=20261214';
    s.defer = true;
    document.head.appendChild(s);
  }

  function init() {
    ensureProfileDrawer();
    injectStyles();
    mountToggleButtons();
    scanRoot(document.body);
    if (currentLang === 'en') {
      applyCached();
    } else {
      document.documentElement.dataset.lang = 'zh';
      updateToggleButtons();
    }
    startObserver();
  }

  window.AmbientI18n = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    toggle: function () { setLang(currentLang === 'zh' ? 'en' : 'zh'); },
    apply: function () { scanRoot(document.body); applyCached(); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
