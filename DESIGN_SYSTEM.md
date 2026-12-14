# 常溫編集所 Ambient Edit Studio — 網頁風格與設計系統規範（Design System & Web Style Guide）

> **文件用途**：本規範為 **常溫編集所（`https://ambientedit.com`）** 的唯一視覺、前端互動與內容架構標準。無論交由 UI/UX 設計師、前端工程師、外包合作夥伴或 AI 開發助手（Cursor / Claude / ChatGPT / Antigravity），皆可直接依據本文件獨立產出與全站風格 100% 一致的品牌頁面、互動小工具或知識專欄。

---

## 1. 品牌核心美學與語氣定位（Brand Philosophy & Tone）

### 1.1 視覺關鍵字：常溫美學（Ambient Minimalism）
- **核心標語**：「把複雜的計算交給程式，將時間留給生活中的美好事物。」
- **視覺溫度**：拒絕刺眼純白（`#FFFFFF`）與高飽和螢光色，全站以 **溫潤紙感奶油色（Cream / Warm Paper）** 為基底，搭配 **低飽和莫蘭迪乾燥玫瑰（Dusty Rose / Clay）**、**鼠尾草灰綠（Sage Green）** 與 **暖炭墨色（Warm Charcoal）**。
- **版面節奏**：編輯雜誌感（Editorial Layout）結合現代微互動介面。重視呼吸留白、柔和圓角、極淡的擴散陰影與細膩的 1px 暖色邊框。

### 1.2 文案與溝通語氣（Tone of Voice）
- **語言標準**：台灣繁體中文（`zh-TW`），使用台灣在地慣用詞彙（如：存股、勞退自提、二代健保、頭期款、新青安、專案報價、資訊架構，避免中國大陸用語如「社保、首付、項目、信息」）。
- **溝通姿態**：平靜、理性、有溫度、不販賣焦慮。用清晰的數據拆解取代誇大口號，陪伴使用者做出安心的生活與財務決策。

---

## 2. 色彩系統規範（Color System & Design Tokens）

常溫編集所依頁面性質分為 **「主站與專欄編輯系統」** 與 **「互動工具箱系統」** 兩套完全相容的色票，並為旗下特定專區定義專屬延伸主色。

### 2.1 主站、列表頁與知識專欄色票（Editorial & Hub Palette — Vanilla CSS）
適用於：首頁（`/`）、全部工具箱（`/tools/`）、文章專區（`/articles/*`）、關於頁面（`/about`）。

```css
:root {
  /* 背景與表面（Background & Surfaces） */
  --cream: #f7f3ee;          /* 全站主背景：溫潤燕麥奶油色 */
  --cream-dark: #ede7df;     /* 次級區塊底色、分隔線、卡片外框 */
  --card-bg: rgba(255, 255, 255, 0.88); /* 半透明毛玻璃卡片底色 */

  /* 品牌主色：乾燥玫瑰與暖陶色（Primary Brand Rose / Terracotta） */
  --rose: #d4a59a;           /* 品牌識別色：裝飾線條、次要徽章、Hover 邊框 */
  --rose-light: #e8c4bc;     /* 淺玫瑰底：膠囊標籤背景（Tag / Badge Fill）、選取態底色 */
  --rose-dark: #b8877b;      /* 深玫瑰色：Focus 外框、Active 底線 */
  --rose-text: #986357;      /* 文字專用玫瑰色（通過奶油底 WCAG AA 對比度 >= 4.5:1） */
  --rose-cta: #a36d60;       /* 品牌主行動按鈕底色（搭配 #f7f3ee 淺字，WCAG AA 4.65:1） */

  /* 文字與深色階層（Typography & Ink） */
  --charcoal: #2c2826;       /* 主標題、內文主色、深色膠囊 CTA 底色（帶暖棕調的深炭黑） */
  --charcoal-soft: #4a4240;  /* 副標題、段落內文、導覽列一般連結 */
  --gray: #6b625f;           /* 輔助說明文字、日期與分類 Meta */
  --gray-muted: #8a8280;     /* 佔位符（Placeholder）、次要註解 */
  --gray-light: #cfc7c2;     /* 停用態（Disabled）、極淡格線 */

  /* 圓角與陰影（Radius & Elevation） */
  --radius: 16px;
  --radius-sm: 12px;
  --shadow-sm: 0 2px 12px rgba(44, 40, 38, 0.05);
  --shadow-md: 0 6px 28px rgba(44, 40, 38, 0.10);
  --shadow-lg: 0 16px 48px rgba(44, 40, 38, 0.14);
  --nav-h: 60px;
}
```

### 2.2 互動工具箱色票（Interactive Tool Palette — Tailwind CSS `brand.*`）
適用於：全站獨立互動計算機、思考框架與產生器工具頁（`/<tool-slug>`）。工具頁以 **鼠尾草綠（Sage）** 作為主要操作與正向數據色，**暖陶粉（Clay）** 作為對照組、提醒或次要指標色，視覺更耐看且適合長時間操作試算。

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          paper: '#fdfbf7', // 工具頁宣紙暖白底色（搭配 3.5% SVG 紙感噪點）
          sand:  '#e6e2dd', // 輸入框邊框、卡片細邊框、滑桿軌道色
          sage:  '#8da399', // 工具主互動色：Focus 光暈、滑桿圓鈕、主要圖表線、正向指標
          clay:  '#d4a59a', // 對照組圖表線、強調徽章、次要溫暖點綴色
          ink:   '#4a4a4a'  // 工具介面主文字與深色選取按鈕（標題亦可用 #2c2826）
        }
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', 'Georgia', 'serif'],
        sans:  ['"Noto Sans TC"', '"PingFang TC"', '"Microsoft JhengHei"', 'sans-serif'],
        mono:  ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      boxShadow: {
        soft:      '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        float:     '0 10px 30px -5px rgba(141, 163, 153, 0.14)',
        innerSoft: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.02)'
      }
    }
  }
}
```

### 2.3 子品牌與專屬情境延伸色票（Sub-Brand Palettes）
1. **KNOTED 電商選物 × 福音專區（`/knoted` — 大地霧藍 Earth Blue）**
   - 主色 `--eb-main: #556b7a`｜深色 `--eb-deep: #3d515e`｜標題墨藍 `--eb-dark: #2f404b`｜淺霧底 `--eb-cream: #f5f4f0`。
   - 導覽列按鈕區隔：在 KNOTED 頁內，「常溫首頁」按鈕使用常溫暖玫瑰陶色（`#a36d60`），「常溫學苑」使用暖炭黑（`#2c2826`），清楚區分主站與子品牌。
2. **主理人履歷與左側滑出名片抽屜（`/resume` & `profile-drawer.js` — 深林墨綠 × 香檳金）**
   - 英雄卡片深色背景：`linear-gradient(145deg, #18221e 0%, #23201e 60%, #1a1817 100%)`
   - 強調色：深林墨綠 `--forest: #1b2420`、香檳暖金 `--champagne: #e2c29d`、狀態綠點 `#34d399`（代表「開放專案合作 / 接案」）。
3. **語意狀態色（Semantic Status Colors — 保持低飽和不刺眼）**
   - 安全／達標綠：文字 `#2f6f55`、淺底 `#edf5f1`、邊框 `#b7d4c6`
   - 警示／注意琥珀色：文字 `#9a6728`、淺底 `#fdf6ec`、邊框 `#ebd3b0`
   - 風險／赤字磚紅：文字 `#a94438`、淺底 `#fdf2f0`、邊框 `#e8c0ba`

---

## 3. 字體排印與數值規範（Typography & Numeric Formatting）

### 3.1 標準字體引入（Google Fonts）
每個頁面 `<head>` 均應包含 `preconnect` 與以下字體組合：

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;500;600;700&family=Noto+Sans+TC:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
```

### 3.2 字體分工原則
| 用途 | 指定字體 | 字重與細節規範 |
| :--- | :--- | :--- |
| **大標題 / 區塊主標 / 品牌名** | `Noto Serif TC`（思源宋體） | `font-weight: 600–700`，`letter-spacing: 0.04em–0.08em`，營造人文雜誌質感 |
| **英文裝飾副標 / 引言 / 編號** | `Cormorant Garamond` 或 `Georgia` | 可搭配 `italic` 或大寫英文 Eyebrow（`font-size: 11px–12px; letter-spacing: 0.2em`） |
| **工具操作介面 / 表單 / 導覽列 / 按鈕** | `Noto Sans TC`（思源黑體） | `font-weight: 400–600`，確保小字級與按鈕極致清晰易讀 |
| **專欄長文閱讀** | 主標與正文 `Noto Serif TC`（`line-height: 1.9`），資訊框與表格用 `Noto Sans TC` | 段落最大寬度控制在 `680px–760px`，每段不超過 4–5 行 |
| **金額 / 百分比 / 倒數計時器** | `font-mono` 或 `Noto Sans TC` + **`tabular-nums`** | **強制加上 `font-variant-numeric: tabular-nums;`**，確保拖動滑桿或即時計算時數字等寬不抖動 |

### 3.3 響應式字級階層（Fluid Typography Scale）
- **首頁／專區 Hero H1**：`clamp(28px, 5vw, 48px)`，`line-height: 1.25`
- **工具頁主標題 H1**：桌機 `28px–32px`（`text-2xl sm:text-3xl`），手機 `22px–24px`
- **區塊標題 H2**：`clamp(20px, 3vw, 28px)`，`line-height: 1.35`
- **卡片標題 H3**：桌機 `17px–19px`，手機緊湊版 `15px–16px`
- **一般內文 Body**：`15px–16px`（工具輔助說明 `13px–14px`）
- **極小標籤 Eyebrow / Badge**：`11px–12px`（嚴禁小於 `10.5px`，避免手機難以辨識）

---

## 4. 版面網格、紙感紋理與響應式鐵則（Layout, Texture & Mobile UX）

### 4.1 容器寬度與留白（Containers & Spacing）
- **首頁與總覽頁容器**：`max-width: 1200px`，桌機左右內距 `32px–40px`，手機左右內距 `16px–20px`。
- **互動工具頁雙欄工作區**：`max-width: 1152px`（Tailwind `max-w-6xl mx-auto px-4 sm:px-6`），經典配置為 **左側參數輸入欄（5 欄 / `lg:col-span-5`）＋ 右側即時圖表與結果診斷欄（7 欄 / `lg:col-span-7`）**。
- **文章閱讀頁容器**：`max-width: 760px`，聚焦單欄沉浸閱讀。

### 4.2 招牌宣紙微噪點背景（Signature Paper Noise Texture）
互動工具頁建議在 `body` 套用 `#fdfbf7` 底色與 `opacity: 0.035` 的 SVG 分形噪點貼圖，賦予紙張觸感且零外部圖片請求負擔：

```css
body {
  background-color: #fdfbf7;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E");
  color: #4a4a4a;
  -webkit-font-smoothing: antialiased;
}
```

### 4.3 手機版體驗鐵則（Mobile-First Ergonomics — 極重要）
1. **禁止大卡片滿版佔據手機首屏**：手機版（`<= 768px`）卡片內距應收斂至 `14px–18px`；工具或課程列表在手機上優先採用緊湊卡片或雙欄／精簡橫排，讓使用者一屏可瀏覽 2.5～4 張卡片，減少無止盡滑動。
2. **分類篩選列（Category Filter Bar）防溢出規範**：
   - 橫向膠囊篩選列必須支援觸控滑動：`overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch; scrollbar-width: none;`，每個按鈕加上 `flex-shrink: 0; white-space: nowrap;`。
   - **切勿**在篩選列容器設定 `overflow: hidden`，否則會導致右側分類無法點擊或滑動。
3. **標題防斷字破版**：區塊頭部（Header Flex Row）若有右側計數徽章或按鈕，小螢幕必須允許 `flex-wrap: wrap`，且標題加上 `word-break: keep-all`，禁止中文字被擠壓成「一行一字」的垂直細柱。
4. **最小觸控熱區**：所有按鈕、導覽連結、漢堡選單與篩選膠囊高度至少 `38px–44px`。

---

## 5. 核心 UI 元件設計規範（Standard UI Components）

### 5.1 頂部導覽列（Header Navigation）
- **主站／內容頁導覽列**：`height: 60px`、`position: sticky; top: 0; z-index: 120;`、背景 `rgba(247, 243, 238, 0.92)` + `backdrop-filter: blur(12px)`、底線 `1px solid #ede7df`。
  - 左側：`32×32px` 圓角品牌圖示（`/assets/icons/icon-192.png`）＋ `Noto Serif TC`「常溫編集所」。
  - 右側：文字連結（全部工具、文章專區、關於常溫）＋ 膠囊雙按鈕（`KNOTED` 霧藍 `#556b7a`、`常溫學苑` 炭黑 `#2c2826`；若於 KNOTED 頁內，「常溫首頁」改用常溫玫瑰陶色 `#a36d60`）。
- **獨立工具頁頂部頁首（Tool Page Header）**：
  - 左上或標題上方顯示大寫英文分類 Eyebrow（如 `PERSONAL FINANCE · 常溫理財決策`），主標題使用 `Noto Serif TC`，右側固定配置一枚 **「返回常溫首頁」膠囊按鈕**：

```html
<a href="/" aria-label="返回常溫首頁"
   class="group inline-flex items-center px-3.5 py-1.5 rounded-full border border-brand-sand bg-white/70 hover:bg-white hover:border-brand-sage transition-all duration-200 shadow-sm">
  <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-brand-sage group-hover:text-brand-ink transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
    <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
  <span class="ml-1.5 text-xs font-bold tracking-widest text-brand-sage group-hover:text-brand-ink transition-colors">常溫首頁</span>
</a>
```

### 5.2 卡片（Cards）
- **標準卡片**：白底或 `bg-white/90`、邊框 `1px solid #e6e2dd`（或 `#ede7df`）、圓角 `16px–24px`（`rounded-2xl` 或 `rounded-3xl`）、陰影 `shadow-soft`。
- **重點結論深色卡（Executive Summary Card）**：用於呈現計算機最終核心數字或履歷 Hero，背景使用 `#2c2826` 或 `#1b2420` 深色漸層，文字為 `#fdfbf7`，關鍵金額以 `#e2c29d`（香檳金）或 `#e8c4bc`（淺玫瑰）高亮。

### 5.3 表單輸入框、滑桿與分段按鈕（Inputs, Sliders & Segmented Controls）
- **數值輸入框（Input）**：
  - 隱藏原生上下微調箭頭（Spinner），右側內嵌清晰單位標籤（如 `萬元`、`%`、`年`、`元/月`）。
  - 預設背景 `#fdfbf7` 或 `#ffffff`，邊框 `1px solid #e6e2dd`，圓角 `12px`（`rounded-xl`）。
  - Focus 狀態：`border-color: #8da399; box-shadow: 0 0 0 3px rgba(141, 163, 153, 0.18);`。
- **滑桿（Range Slider）**：
  - 軌道高度 `6px`、底色 `#e6e2dd`、圓角 `999px`；圓鈕（Thumb）`18×18px`、底色 `#8da399`（或 `#d4a59a`）、白邊 `2px solid #fff` 搭配微陰影，Hover 時微放大 `scale(1.1)`。
- **分段切換器（Segmented Tabs）**：
  - 外框 `bg-[#f2efe9] p-1 rounded-xl`，選取項 `bg-white text-brand-ink font-bold shadow-sm rounded-lg`。

### 5.4 圖示規範（Iconography）
- **全站統一圖示庫**：**Phosphor Icons Regular**（`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css">`，用法如 `<i class="ph ph-calculator" aria-hidden="true"></i>`）或線條粗細 `stroke-width="1.5" ~ "2"` 的極簡單色 SVG。
- **禁止事項**：避免在正式標題與按鈕濫用刺眼彩色系統 Emoji（狀態綠點或極少量溫和引導符號除外），維持品牌視覺純淨度。

### 5.5 列印與圖卡匯出友善（Print & Export Rules）
- 支援匯出報價單／復盤卡／海報之工具，應提供 **「列印 / 另存 PDF」** 或 **`html2canvas` 匯出高解析 PNG（`scale: 2` 以上）**。
- `@media print` 必須隱藏導覽列、操作按鈕、浮動視窗與底部 SEO 指南區（`#ae-seo-guide, .no-print { display: none !important; }`），確保列印成品乾淨專業。

---

## 6. 技術架構與全站必備共用元件（Tech Stack & Global Integrations）

1. **零建置純靜態架構（Zero-Build Static HTML）**
   - 部署於 **Cloudflare Pages**（連結 GitHub `main` 分支自動發布）。
   - 每個工具或頁面為獨立完整的 `.html` 檔案，不依賴複雜打包流程，確保長期零維護成本與秒開速度。
   - **Clean URLs 規範**：全站所有內部連結 `<a href="...">`、`canonical` 與 `sitemap.xml` **一律不加 `.html` 副檔名**（例如寫 `/buy-vs-rent`、`/resume`、`/articles/compound-interest-guide`，目錄頁結尾保留斜線 `/tools/`、`/articles/`、`/courses/`）。
2. **本機優先隱私保護（Local-First Privacy）**
   - 使用者在工具內輸入的薪資、資產、待辦或名單資料，一律優先儲存於瀏覽器 `localStorage`（Key 命名建議前綴 `ae_<tool_slug>_v1`），不回傳任何後端伺服器，並提供「重置範例／清空資料」按鈕。
3. **全站必載共用腳本（放在 `</body>` 前）**
   - `/assets/i18n.js`：繁／英雙語切換支援。
   - `/assets/profile-drawer.js`：全站左側可收合「主理人履歷與合作抽屜」（自動掛載於左側邊緣，不影響版面，單一資料源維護於該檔 `PROFILE_DATA`）。
   - Google Analytics 4（`G-2F079YMSFW`）：置於 `<head>` 最上方。
4. **發布與快取更新（Sitemap & Service Worker）**
   - 新增或大幅修改公開頁面時，同步更新根目錄 `sitemap.xml`（加入無 `.html` 的標準網址與當日 `<lastmod>`），並將 `sw.js` 頂部的 `CACHE_NAME` 版號遞增（如 `v35` → `v36`）。

---

## 7. SEO 與結構化資料強制標準（SEO & Schema.org Standard）

所有新上架的公開工具頁，必須完整具備以下 4 項 SEO 要素：

1. **搜尋意圖導向 Meta 標籤**：
   - `<title>` 格式：`{核心搜尋主詞}｜{解決痛點或長尾特色}｜常溫編集所`
   - `<meta name="description">`：80～130 字繁體中文，自然涵蓋工具輸入項目、計算公式亮點與「免費線上免登入」。
   - `<meta name="keywords">`：**8～10 組**台灣使用者真實搜尋的高意圖關鍵字（半形逗號分隔）。
   - `<link rel="canonical" href="https://ambientedit.com/{slug}">` 與 `<meta name="robots" content="index, follow, max-image-preview:large">`。
2. **複合式 JSON-LD `@graph` 結構化資料**：
   - 同時包含 `WebApplication`（標明 `offers.price: "0"`、`priceCurrency: "TWD"`）、`BreadcrumbList`（首頁 → 全部工具箱 → 該工具）與 `FAQPage`（3 題具體實務常見問答）。
3. **底部靜態語意指南與內鏈區塊（`#ae-seo-guide`）**：
   - 在互動區下方提供真實靜態 HTML 說明文字、3 題 `<details>` 展開式常見問答、1 篇延伸閱讀專欄文章（`/articles/*`）與 4 款相關工具內鏈，消除單頁應用程式薄內容（Thin Content）問題。
   - *例外處理*：若工具為 `100vh / overflow-hidden` 鎖定視窗畫布型工具（如流程圖、海報排版），改用左下角「`? 工具指南・FAQ`」輕量浮動按鈕＋彈出面板呈現靜態語意 DOM，不破壞滿版工作區。

---

## 8. 新建互動工具頁標準啟動模板（Copy-Paste Starter Template）

需要製作新工具時，可直接複製以下完整骨架開始開發：

```html
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <!-- Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-2F079YMSFW"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-2F079YMSFW');</script>

  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>【工具主名稱】｜【一句話痛點與長尾搜尋詞】｜常溫編集所</title>
  <meta name="description" content="免費線上【工具名稱】：輸入【核心參數】，一秒試算【核心結果與圖表亮點】，資料僅存於瀏覽器本機，免註冊登入即開即用。">
  <meta name="keywords" content="關鍵字1, 關鍵字2, 關鍵字3, 關鍵字4, 關鍵字5, 關鍵字6, 關鍵字7, 關鍵字8">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="https://ambientedit.com/your-tool-slug">
  <meta name="theme-color" content="#fdfbf7">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">
  <link rel="apple-touch-icon" sizes="192x192" href="/assets/icons/icon-192.png">

  <!-- Open Graph / Twitter -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="【工具主名稱】｜【一句話痛點與長尾搜尋詞】｜常溫編集所">
  <meta property="og:description" content="免費線上【工具名稱】：輸入【核心參數】，一秒試算【核心結果與圖表亮點】。">
  <meta property="og:url" content="https://ambientedit.com/your-tool-slug">
  <meta property="og:site_name" content="常溫編集所 Ambient Edit Studio">
  <meta property="og:locale" content="zh_TW">
  <meta property="og:image" content="https://ambientedit.com/assets/og-cover.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="【工具主名稱】｜【一句話痛點與長尾搜尋詞】｜常溫編集所">
  <meta name="twitter:description" content="免費線上【工具名稱】：免登入即開即用。">
  <meta name="twitter:image" content="https://ambientedit.com/assets/og-cover.png">

  <!-- Schema.org Composite JSON-LD (@graph) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://ambientedit.com/your-tool-slug#app",
        "name": "【工具主名稱】",
        "url": "https://ambientedit.com/your-tool-slug",
        "description": "免費線上【工具名稱】描述。",
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "All",
        "inLanguage": "zh-TW",
        "isAccessibleForFree": true,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "TWD" },
        "author": { "@type": "Organization", "name": "常溫編集所 Ambient Edit Studio", "url": "https://ambientedit.com/" }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "首頁", "item": "https://ambientedit.com/" },
          { "@type": "ListItem", "position": 2, "name": "全部工具箱", "item": "https://ambientedit.com/tools/" },
          { "@type": "ListItem", "position": 3, "name": "【工具主名稱】", "item": "https://ambientedit.com/your-tool-slug" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "常見問題一？", "acceptedAnswer": { "@type": "Answer", "text": "清楚實用的解答內容一。" } },
          { "@type": "Question", "name": "常見問題二？", "acceptedAnswer": { "@type": "Answer", "text": "清楚實用的解答內容二。" } },
          { "@type": "Question", "name": "常見問題三？", "acceptedAnswer": { "@type": "Answer", "text": "清楚實用的解答內容三。" } }
        ]
      }
    ]
  }
  </script>

  <!-- Fonts & Icons -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&family=Noto+Serif+TC:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css">

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: {
              paper: '#fdfbf7',
              ink: '#4a4a4a',
              sage: '#8da399',
              clay: '#d4a59a',
              sand: '#e6e2dd'
            }
          },
          fontFamily: {
            serif: ['"Noto Serif TC"', 'serif'],
            sans: ['"Noto Sans TC"', 'sans-serif']
          },
          boxShadow: {
            soft: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
            float: '0 10px 30px -5px rgba(141, 163, 153, 0.14)'
          }
        }
      }
    }
  </script>

  <style>
    body {
      background-color: #fdfbf7;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E");
      color: #4a4a4a;
      -webkit-font-smoothing: antialiased;
    }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    .brand-input:focus {
      border-color: #8da399;
      box-shadow: 0 0 0 3px rgba(141, 163, 153, 0.18);
      outline: none;
      background-color: #ffffff;
    }
    @media print {
      .no-print, #ae-seo-guide { display: none !important; }
      body { background: #ffffff; }
    }
  </style>
</head>
<body class="font-sans min-h-screen flex flex-col">

  <!-- Tool Header -->
  <header class="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8 pb-4">
    <div class="flex flex-wrap items-end justify-between gap-4 border-b border-brand-sand pb-5">
      <div>
        <p class="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-sage mb-1.5">AMBIENT TOOLBOX · 工具分類</p>
        <h1 class="font-serif text-2xl sm:text-3xl font-bold text-[#2c2826] tracking-wide">【工具主名稱】</h1>
        <p class="text-sm text-[#6b625f] mt-1.5">一句話溫和說明這款工具如何幫使用者釐清問題。</p>
      </div>
      <a href="/" aria-label="返回常溫首頁"
         class="no-print group inline-flex items-center px-3.5 py-1.5 rounded-full border border-brand-sand bg-white/75 hover:bg-white hover:border-brand-sage transition-all duration-200 shadow-sm">
        <i class="ph ph-arrow-left text-brand-sage group-hover:text-brand-ink transition-colors"></i>
        <span class="ml-1.5 text-xs font-bold tracking-widest text-brand-sage group-hover:text-brand-ink transition-colors">常溫首頁</span>
      </a>
    </div>
  </header>

  <!-- Main Interactive Workspace (5:7 Grid) -->
  <main class="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Left: Inputs -->
      <section class="lg:col-span-5 bg-white/90 border border-brand-sand rounded-2xl p-5 sm:p-6 shadow-soft">
        <h2 class="font-serif text-lg font-semibold text-[#2c2826] mb-4">參數設定</h2>
        <!-- 表單欄位放這裡 -->
      </section>

      <!-- Right: Results & Chart -->
      <section class="lg:col-span-7 space-y-6">
        <div class="bg-[#2c2826] text-[#fdfbf7] rounded-2xl p-6 shadow-soft">
          <p class="text-xs tracking-widest uppercase text-[#e8c4bc] mb-1">試算核心結論</p>
          <div class="text-3xl sm:text-4xl font-bold tabular-nums text-[#e2c29d]">NT$ 0</div>
        </div>
        <div class="bg-white/90 border border-brand-sand rounded-2xl p-5 sm:p-6 shadow-soft">
          <!-- 圖表或明細表放這裡 -->
        </div>
      </section>
    </div>
  </main>

  <!-- Static Crawlable SEO Guide & FAQ Section -->
  <section id="ae-seo-guide" class="max-w-5xl w-full mx-auto px-4 sm:px-6 py-10">
    <div class="bg-white/85 border border-brand-sand rounded-2xl p-6 sm:p-8 shadow-soft space-y-6">
      <div>
        <p class="text-[11px] font-bold tracking-[0.18em] uppercase text-[#986357] mb-1">TOOL GUIDE &amp; FAQ</p>
        <h2 class="font-serif text-xl font-bold text-[#2c2826]">【工具主名稱】使用說明與常見問題</h2>
        <p class="text-sm text-[#4a4240] leading-relaxed mt-2">撰寫 120～200 字的核心原理、適用情境與判讀建議。</p>
      </div>
      <div class="space-y-2.5">
        <details class="border border-brand-sand rounded-xl px-4 py-3 bg-[#fdfbf7]" open>
          <summary class="font-semibold text-sm text-[#2c2826] cursor-pointer">常見問題一？</summary>
          <p class="text-xs sm:text-sm text-[#4a4240] leading-relaxed mt-2">解答內容一。</p>
        </details>
      </div>
    </div>
  </section>

  <footer class="text-center text-xs text-[#8a8280] py-8 border-t border-brand-sand/70">
    © 2026 常溫編集所 Ambient Edit Studio · 資料僅於瀏覽器本機運算
  </footer>

  <!-- Global Shared Scripts -->
  <script src="/assets/i18n.js" defer></script>
  <script src="/assets/profile-drawer.js" defer></script>
</body>
</html>
```

---

## 9. 交付前快速自我檢核表（Pre-Delivery QA Checklist）

- [ ] **色調一致**：底色是否為 `#f7f3ee` 或 `#fdfbf7`（而非刺眼純白 `#ffffff` 滿版底）？文字是否使用暖炭色而非死黑 `#000000`？
- [ ] **字體正確**：大標題是否套用 `Noto Serif TC`？數字與金額是否加上 `tabular-nums`？
- [ ] **手機版檢視（375px 寬度）**：橫向篩選列可否順暢滑動不裁切？卡片是否緊湊好讀、沒有單字斷行成細長直柱？
- [ ] **網址規範**：所有站內 `<a href>` 與 `canonical` 是否皆為無 `.html` 的乾淨路徑？
- [ ] **SEO 與共用元件**：是否具備 8–10 組關鍵字、`@graph` JSON-LD、底部語意 FAQ 區塊，以及 `/assets/profile-drawer.js` 與 `/assets/i18n.js`？
- [ ] **上架同步**：若為新公開工具，是否已加入首頁 `index.html`、`/tools/index.html`、`sitemap.xml` 並遞增 `sw.js` 快取版號？
