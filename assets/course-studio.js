/* ==========================================================================
   常溫編集所 · 免寫程式「視覺化課程工作坊」(Course World No-Code Studio)
   Allows Super Admin (weichun0203@gmail.com) to visually create, edit, preview,
   price, add quizzes, and 1-click publish new courses to ambientedit.com
   without needing AI or manually editing HTML/JS code.
   ========================================================================== */
(function () {
  'use strict';

  var toolsCatalogCache = null;

  function loadToolsCatalog() {
    if (toolsCatalogCache) return Promise.resolve(toolsCatalogCache);
    return fetch('/assets/site-config.json?v=20261224')
      .then(function (r) { return r.ok ? r.json() : { toolsCatalog: [] }; })
      .then(function (d) {
        var rawList = Array.isArray(d && d.toolsCatalog) ? d.toolsCatalog : (Array.isArray(d && d.tools) ? d.tools : []);
        toolsCatalogCache = rawList.map(function (tl) {
          return {
            url: tl.url || ('/' + String(tl.slug || '').replace(/^\//, '')),
            name: tl.name || tl.slug || '常溫工具',
            category: tl.category || tl.tag || 'Tool'
          };
        });
        return toolsCatalogCache;
      })
      .catch(function () {
        toolsCatalogCache = [];
        return toolsCatalogCache;
      });
  }

  function injectStudioCSS() {
    if (document.getElementById('cw-studio-styles')) return;
    var st = document.createElement('style');
    st.id = 'cw-studio-styles';
    st.textContent =
      '.cws-wrap{display:grid;gap:20px;margin-top:6px}' +
      '.cws-panel{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px 22px;display:grid;gap:14px}' +
      '.cws-panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}' +
      '.cws-panel-head h3{font-family:var(--f-head);font-size:calc(18px*var(--fz));margin:0;display:flex;align-items:center;gap:8px}' +
      '.cws-cloud-bar{background:linear-gradient(135deg,var(--surface) 0%,var(--surface2) 100%);border:1.5px solid var(--accent);border-radius:14px;padding:18px 20px;display:grid;gap:12px}' +
      '.cws-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
      '.cws-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}' +
      '.cws-grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}' +
      '.cws-field-lbl{display:grid;gap:6px;font-size:calc(12.5px*var(--fz));color:var(--mute);font-weight:600}' +
      '.cws-field-lbl small{font-weight:400;font-size:11.5px;color:var(--mute)}' +
      '.cws-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:18px;align-items:start}' +
      '.cws-ch-nav{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px;display:grid;gap:6px}' +
      '.cws-ch-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-radius:9px;border:1px solid transparent;background:transparent;text-align:left;cursor:pointer;transition:all .15s}' +
      '.cws-ch-btn:hover{background:var(--surface)}' +
      '.cws-ch-btn.active{background:var(--surface);border-color:var(--accent);box-shadow:0 3px 10px rgba(0,0,0,.05)}' +
      '.cws-ch-btn-t{font-size:calc(13px*var(--fz));font-weight:600;color:var(--fg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.cws-ch-tag{font-size:10.5px;padding:1px 6px;border-radius:99px;white-space:nowrap;font-weight:700}' +
      '.cws-ch-tag.free{background:rgba(45,122,79,.12);color:var(--good)}' +
      '.cws-ch-tag.lock{background:rgba(158,101,20,.14);color:var(--warn)}' +
      '.cws-editor-box{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:16px;display:grid;gap:14px}' +
      '.cws-fmt-bar{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;background:var(--surface);border:1px solid var(--line);border-radius:9px}' +
      '.cws-fmt-btn{padding:4px 9px;font-size:12px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:var(--fg);cursor:pointer;transition:all .14s}' +
      '.cws-fmt-btn:hover{border-color:var(--accent);background:var(--surface2)}' +
      '.cws-textarea{width:100%;min-height:260px;resize:vertical;font-family:var(--f-body);font-size:calc(14px*var(--fz));line-height:1.75;padding:12px 14px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg)}' +
      '.cws-preview{background:var(--surface);border:1px dashed var(--accent);border-radius:12px;padding:20px;display:grid;gap:14px;max-height:460px;overflow-y:auto}' +
      '.cws-preview h2{font-family:var(--f-head);font-size:18px;color:var(--fg);border-left:4px solid var(--accent);padding-left:10px}' +
      '.cws-preview h3{font-size:15.5px;color:var(--fg)}' +
      '.cws-preview p{font-size:14px;line-height:1.8}' +
      '.cws-preview ul,.cws-preview ol{padding-left:20px;font-size:14px;display:grid;gap:5px}' +
      '.cws-preview .p-box{padding:12px 15px;border-radius:9px;background:var(--surface2);border-left:4px solid var(--accent);font-size:13.5px}' +
      '.cws-preview .p-code{padding:12px 15px;border-radius:9px;background:var(--surface2);font-family:monospace;color:var(--accent);white-space:pre-wrap;font-size:13px}' +
      '.cws-quiz-item{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px;display:grid;gap:10px}' +
      '.cws-opt-row{display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:center}' +
      '.cws-sticky-save{position:sticky;bottom:14px;z-index:40;background:var(--surface);border:1.5px solid var(--accent);border-radius:14px;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;box-shadow:0 12px 30px rgba(0,0,0,.14)}' +
      '.cws-course-list{display:grid;gap:8px}' +
      '.cws-course-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:11px 14px;border-radius:10px;background:var(--bg);border:1px solid var(--line)}' +
      '.cws-course-row.editing{border-color:var(--accent);background:var(--surface2)}' +
      '@media(max-width:860px){.cws-grid-2,.cws-grid-3,.cws-grid-4,.cws-layout{grid-template-columns:1fr}}';
    document.head.appendChild(st);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function makeBlankDraft() {
    var stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    var rand = Math.floor(100 + Math.random() * 900);
    return {
      id: 'course-' + stamp + '-' + rand,
      t: '',
      cat: '投資理財',
      lvl: '入門',
      price: 590,
      min: 60,
      on: true,
      toolUrl: '',
      toolName: '',
      roadmap: '',
      roadmapStage: 'stage-1',
      d: '',
      chapters: [
        {
          icon: '🗺️',
          title: '第 1 章：核心觀念與免費試讀導覽',
          subtitle: '建立正確框架與實戰第一步',
          time: '10 分鐘',
          body: '## 為什麼這堂課值得你花時間學？\n\n在這裡寫下本章的核心觀念，支援直覺分段，完全不需要寫任何程式碼！\n\n> [!重點] 一句話記住本章核心：先建立可重複驗證的系統，再追求放大成果。\n\n### 本章三大重點\n- **重點一**：用白話拆解底層邏輯\n- **重點二**：避開新手最常見的直覺陷阱\n- **重點三**：搭配常溫小工具立即動手試算',
          quiz: [
            {
              q: '學習新技能或建立投資系統時，第一步最該優先做什麼？',
              opts: ['先搞懂底層邏輯與風險邊界', '直接聽信網路熱門明牌', '借錢開最大槓桿求快', '完全不做紀錄憑感覺操作'],
              ans: 0,
              exp: '先釐清底層邏輯與風險承受邊界，才能建立長期穩健、可複製的決策系統。'
            }
          ]
        },
        {
          icon: '📘',
          title: '第 2 章：標準化實戰流程（SOP）拆解',
          subtitle: '會員專屬進階章節',
          time: '15 分鐘',
          body: '## 實戰執行三步驟\n\n1. 盤點現況數據：先把目前的收支、時間或專案資源量化寫下來\n2. 設定安全護欄：決定最壞情況的停損線與緩衝預備金\n3. 小步驗證迭代：每週花 15 分鐘檢視數據並微調\n\n```text\n核心公式：長期成果 ＝ 正確方向 × 穩定執行率 × 時間複利\n```\n\n- [x] 已完成現況盤點\n- [x] 已設定風險上限\n- [x] 已排入每週固定複盤時間',
          quiz: []
        }
      ]
    };
  }

  function makeSampleTemplateDraft() {
    var stamp = Math.floor(100 + Math.random() * 900);
    return {
      id: 'dividend-etf-cashflow-' + stamp,
      t: '台股現金流與股息再投入實戰課（範例）',
      cat: '投資理財',
      lvl: '入門',
      price: 490,
      min: 45,
      on: true,
      toolUrl: '/dividend-investing',
      toolName: '存股加薪計算機',
      roadmap: '/finance-roadmap',
      roadmapStage: 'stage-4',
      d: '從高股息與市值型 ETF 差異出發，教你打造抗通膨的被動現金流與股息再投入飛輪。',
      chapters: [
        {
          icon: '🌱',
          title: '第 1 章：高股息 vs 市值型 ETF 的真實總報酬',
          subtitle: '免費試讀章節 · 破解配息迷思',
          time: '12 分鐘',
          body: '## 領到股息不等於多賺錢？先搞懂「除息」本質\n\n許多新手存股時最容易陷入「殖利率越高越好」的迷思，卻忽略了左手換右手的除息機制與長期的**含息總報酬**。\n\n| 比較面向 | 市值型 ETF (如 0050) | 高股息 ETF (如 0056/00878) |\n| :--- | :--- | :--- |\n| 核心選股邏輯 | 依市值大小納入了台灣最強龍頭企業 | 挑選預估或歷史殖利率較高的企業 |\n| 長期成長動能 | 較強，完整參與企業獲利再投資複利 | 中等，重穩定配息但成長股權重較低 |\n| 適合族群 | 累積期上班族、追求資產最大化 | 退休提領期、需要穩定現金流補貼者 |\n\n> [!提示] 年輕資產累積期建議以「市值型為主、高股息為輔」，並務必把領到的股息手動再投入！',
          quiz: [
            {
              q: '評估一檔 ETF 長期真實獲利能力時，應該優先觀察哪一項指標？',
              opts: ['單次配息金額高低', '含息年化總報酬率與內扣費用率', '股價是不是低於 20 元', '配息頻率是月配還是季配'],
              ans: 1,
              exp: '含息總報酬（資本利得＋股息再投入）扣除內扣費用，才是資產真正長大的速度！'
            }
          ]
        },
        {
          icon: '⚙️',
          title: '第 2 章：打造每月自動加薪的股息再投入飛輪',
          subtitle: '付費會員解鎖章節 · 試算你的目標張數',
          time: '15 分鐘',
          body: '## 三步驟算出你的「財務自由存股目標」\n\n1. 設定每月想加薪金額：例如每月多 NT$ 10,000 被動現金流（年領 12 萬）\n2. 換算目標本金規模：以保守年化殖利率 5% 反推，目標部位約為 240 萬元\n3. 啟動定期定額＋股息再投入：每月固定扣款，領息當週立即買回零股\n\n```text\n目標存股資產 ＝ 期望年領股息 ÷ 預估合理殖利率（例如 120,000 ÷ 5% ＝ 2,400,000）\n```\n\n> [!警告] 千萬不要為了衝高殖利率而重押單一景氣循環股，以免賺了股息、賠了價差！',
          quiz: [
            {
              q: '若希望每年穩定領取 12 萬元股息，在預估平均殖利率 5% 的前提下，大約需要累積多少存股本金？',
              opts: ['60 萬元', '120 萬元', '240 萬元', '500 萬元'],
              ans: 2,
              exp: '120,000 ÷ 0.05 ＝ 2,400,000（240 萬元）。可搭配右上角「存股加薪計算機」直接試算！'
            }
          ]
        },
        {
          icon: '🛡️',
          title: '第 3 章：二代健保補充保費與股利節稅實務',
          subtitle: '付費會員解鎖章節 · 守住每一分股息',
          time: '15 分鐘',
          body: '## 領息族必懂的兩道稅費門檻\n\n- **單筆股利達 20,000 元**：會直接扣繳 `2.11%` 二代健保補充保費（可透過不同配息月份或季配／半年配 ETF 自然分散）。\n- **綜合所得稅股利計稅二選一**：綜所稅率 5%~20% 的小資與中產族，選擇「**合併計稅享 8.5% 可抵減稅額（上限 8 萬元）**」通常還能退稅！\n\n- [x] 檢查單一標的單次配息是否超過 2 萬元\n- [x] 每年 5 月報稅比較 8.5% 合併抵減 vs 28% 分開計稅',
          quiz: []
        }
      ]
    };
  }

  function courseToDraft(c) {
    return {
      id: c.id,
      t: c.t || '',
      cat: c.cat || '投資理財',
      lvl: c.lvl || '入門',
      price: Number(c.price || 0),
      min: Number(c.min || 60),
      on: c.on !== false,
      toolUrl: (c.tool && c.tool[0]) || '',
      toolName: (c.tool && c.tool[1]) || '',
      roadmap: c.roadmap || '',
      roadmapStage: c.roadmapStage || 'stage-1',
      d: c.d || '',
      chapters: (Array.isArray(c.chapters) && c.chapters.length ? c.chapters : [
        { icon: '📖', title: '第 1 章', subtitle: '', time: '10 分鐘', body: '', quiz: [] }
      ]).map(function (ch) {
        return {
          icon: ch.icon || '📘',
          title: ch.title || '',
          subtitle: ch.subtitle || '',
          time: ch.time || '10 分鐘',
          body: ch.body || '',
          quiz: Array.isArray(ch.quiz) ? ch.quiz.map(function (q) {
            return {
              q: q.q || '',
              opts: Array.isArray(q.opts) ? q.opts.slice(0, 4) : ['', '', '', ''],
              ans: Number(q.ans || 0),
              exp: q.exp || ''
            };
          }) : []
        };
      })
    };
  }

  function renderQuickPreviewHTML(md) {
    var src = String(md || '').replace(/\r\n/g, '\n').trim();
    if (!src) return '<p class="muted">（輸入講義文字後，這裡會即時顯示排版預覽）</p>';
    return src.split(/\n{2,}/).map(function (blk) {
      var t = blk.trim();
      if (/^```/.test(t)) {
        return '<div class="p-code">' + esc(t.replace(/^```[^\n]*\n?|\n?```$/g, '')) + '</div>';
      }
      if (/^>\s*/.test(t)) {
        return '<div class="p-box">' + esc(t.replace(/^>\s?/gm, '')).replace(/\n/g, '<br>') + '</div>';
      }
      if (/^###\s+/.test(t)) return '<h3>' + esc(t.replace(/^###\s+/, '')) + '</h3>';
      if (/^#{1,2}\s+/.test(t)) return '<h2>' + esc(t.replace(/^#{1,2}\s+/, '')) + '</h2>';
      if (/^[-*•✓✔✅]\s+/m.test(t)) {
        var lis = t.split('\n').map(function (l) {
          return '<li>' + esc(l.replace(/^(?:-\s*\[[ xX]\]|[-*•✓✔✅])\s+/, '')) + '</li>';
        }).join('');
        return '<ul>' + lis + '</ul>';
      }
      if (/^\d+\.\s+/m.test(t)) {
        var olis = t.split('\n').map(function (l) {
          return '<li>' + esc(l.replace(/^\d+\.\s+/, '')) + '</li>';
        }).join('');
        return '<ol>' + olis + '</ol>';
      }
      return '<p>' + esc(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  // Parse pasted plain-text outline into chapters automatically!
  function splitTextIntoChapters(rawText) {
    var txt = String(rawText || '').replace(/\r\n/g, '\n').trim();
    if (!txt) return [];
    var parts = [];
    if (/^={3,}\s*$/m.test(txt)) {
      parts = txt.split(/^={3,}\s*$/m).map(function (s) { return s.trim(); }).filter(Boolean);
    } else if (/^(?:第\s*[0-9一二三四五六七八九十]+\s*[章堂課節]|#\s+)/m.test(txt)) {
      var lines = txt.split('\n');
      var cur = [];
      lines.forEach(function (line) {
        if (/^(?:第\s*[0-9一二三四五六七八九十]+\s*[章堂課節]|#\s+)/.test(line.trim()) && cur.length) {
          parts.push(cur.join('\n').trim());
          cur = [line];
        } else {
          cur.push(line);
        }
      });
      if (cur.length) parts.push(cur.join('\n').trim());
    } else {
      parts = [txt];
    }

    return parts.map(function (chunk, idx) {
      var ls = chunk.split('\n');
      var firstLine = (ls[0] || '').trim().replace(/^#+\s*/, '');
      var title = firstLine || ('第 ' + (idx + 1) + ' 章');
      var body = ls.slice(1).join('\n').trim() || firstLine;
      return {
        icon: idx === 0 ? '🗺️' : '📘',
        title: title,
        subtitle: idx === 0 ? '免費試讀章節' : '核心實戰講義',
        time: '12 分鐘',
        body: body,
        quiz: []
      };
    });
  }

  // Export standalone self-contained .html course classroom file (optional backup)
  function downloadBlob(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 300);
  }

  // Studio State kept across re-renders
  var ST = {
    draft: makeBlankDraft(),
    activeCh: 0,
    editingExistingId: '',
    showPreview: false,
    showTokenPanel: false,
    showOutlineImporter: false,
    publishBusy: false,
    publishMsg: ''
  };

  function mount(containerEl, opts) {
    injectStudioCSS();
    var CW = window.CourseWorld;
    if (!containerEl || !CW) return;

    if (opts && opts.editId && ST.editingExistingId !== opts.editId) {
      var target = CW.getCourse(opts.editId);
      if (target && target.isCustom) {
        ST.draft = courseToDraft(target);
        ST.editingExistingId = target.id;
        ST.activeCh = 0;
      }
    }

    loadToolsCatalog().then(function (tools) {
      renderStudioDOM(containerEl, CW, tools);
    });
  }

  function collectDraftFromInputs(root) {
    var val = function (id) {
      var el = root.querySelector('#' + id);
      return el ? el.value : '';
    };
    if (root.querySelector('#cws-title')) {
      ST.draft.t = val('cws-title');
      ST.draft.id = val('cws-slug').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
      ST.draft.cat = val('cws-cat') || '投資理財';
      ST.draft.lvl = val('cws-lvl') || '入門';
      ST.draft.price = Math.max(0, Math.round(Number(val('cws-price')) || 0));
      ST.draft.min = Math.max(5, Math.round(Number(val('cws-min')) || 30));
      ST.draft.d = val('cws-desc');
      ST.draft.roadmap = val('cws-roadmap');
      ST.draft.roadmapStage = val('cws-rm-stage') || 'stage-1';

      var toolSel = val('cws-tool-sel');
      if (toolSel) {
        var sp = toolSel.split('||');
        ST.draft.toolUrl = sp[0] || '';
        ST.draft.toolName = sp[1] || '配對工具';
      } else {
        ST.draft.toolUrl = '';
        ST.draft.toolName = '';
      }
    }

    var ch = ST.draft.chapters[ST.activeCh];
    if (ch && root.querySelector('#cws-ch-title')) {
      ch.icon = val('cws-ch-icon') || '📘';
      ch.title = val('cws-ch-title');
      ch.subtitle = val('cws-ch-sub');
      ch.time = val('cws-ch-time') || '10 分鐘';
      ch.body = val('cws-ch-body');

      // Collect quizzes
      root.querySelectorAll('[data-q-card]').forEach(function (qCard) {
        var qIdx = Number(qCard.getAttribute('data-q-card'));
        var qObj = ch.quiz[qIdx];
        if (!qObj) return;
        var qInput = qCard.querySelector('[data-q-text]');
        if (qInput) qObj.q = qInput.value;
        qCard.querySelectorAll('[data-q-opt]').forEach(function (oInp) {
          var oIdx = Number(oInp.getAttribute('data-q-opt'));
          qObj.opts[oIdx] = oInp.value;
        });
        var checkedAns = qCard.querySelector('input[type="radio"]:checked');
        if (checkedAns) qObj.ans = Number(checkedAns.value);
        var expInp = qCard.querySelector('[data-q-exp]');
        if (expInp) qObj.exp = expInp.value;
      });
    }
  }

  function saveDraftToCatalog(root, CW, silent) {
    collectDraftFromInputs(root);
    if (!ST.draft.t.trim()) {
      CW.toast('⚠️ 請先填寫「課程名稱」');
      var tEl = root.querySelector('#cws-title');
      if (tEl) tEl.focus();
      return null;
    }
    if (!ST.draft.id) {
      ST.draft.id = 'course-' + Date.now().toString(36);
    }
    if (CW.BUILTIN_IDS && CW.BUILTIN_IDS[ST.draft.id]) {
      CW.toast('⚠️ 網址代稱「' + ST.draft.id + '」與系統既有的 43 堂靜態課重複，請換一個代稱！');
      return null;
    }
    var saved = CW.upsertCustomCourse({
      id: ST.draft.id,
      t: ST.draft.t,
      cat: ST.draft.cat,
      lvl: ST.draft.lvl,
      price: ST.draft.price,
      min: ST.draft.min,
      on: ST.draft.on !== false,
      tool: ST.draft.toolUrl ? [ST.draft.toolUrl, ST.draft.toolName] : null,
      roadmap: ST.draft.roadmap,
      roadmapStage: ST.draft.roadmapStage,
      d: ST.draft.d || (ST.draft.t + ' — 常溫編集所線上互動實戰課程。'),
      chapters: ST.draft.chapters
    });
    if (saved) {
      ST.editingExistingId = saved.id;
      if (!silent) CW.toast('✅ 已儲存《' + saved.t + '》！可立即預覽教室或點選一鍵發佈至正式站');
    }
    return saved;
  }

  function renderStudioDOM(root, CW, tools) {
    var customList = CW.getCustomCoursesList();
    var hasToken = !!CW.getSavedGitHubToken();
    var d = ST.draft;
    if (ST.activeCh >= d.chapters.length) ST.activeCh = Math.max(0, d.chapters.length - 1);
    var ch = d.chapters[ST.activeCh];

    var cats = ['投資理財', '感情關係', '影音攝影', '行銷企劃', '職場管理', '技術開發'];
    var lvls = ['入門', '進階', '專精'];
    var roadmaps = [
      ['', '不掛載至學習地圖（僅顯示於課程天地）'],
      ['/finance-roadmap', '🧭 理財學習地圖 (/finance-roadmap)'],
      ['/psychology-roadmap', '🧠 心理學學習地圖 (/psychology-roadmap)'],
      ['/design-roadmap', '🎨 設計學習地圖 (/design-roadmap)'],
      ['/coding-roadmap', '💻 程式學習地圖 (/coding-roadmap)']
    ];
    var stages = [
      ['stage-1', 'Stage 01（第一階段：入門地基）'],
      ['stage-2', 'Stage 02（第二階段：核心養成）'],
      ['stage-3', 'Stage 03（第三階段：實務決策）'],
      ['stage-4', 'Stage 04（第四階段：系統配置）'],
      ['stage-5', 'Stage 05（第五階段：進階實戰）'],
      ['stage-6', 'Stage 06（第六階段：高階專精）'],
      ['stage-7', 'Stage 07（第七階段：自由藍圖）']
    ];

    var isFreeCh = function (idx) {
      if (d.price === 0) return true;
      if (d.chapters.length > 2 && /總覽/.test((d.chapters[0] && d.chapters[0].title) || '')) return idx <= 1;
      return idx === 0;
    };

    var selectedToolVal = d.toolUrl ? (d.toolUrl + '||' + d.toolName) : '';

    root.innerHTML =
      '<div class="cws-wrap">' +

      // 1. Cloud Live Publishing & Custom Courses Manager Bar
      '  <div class="cws-cloud-bar">' +
      '    <div class="cws-panel-head">' +
      '      <div>' +
      '        <h3>🚀 免寫程式 · 自建課程管理與一鍵雲端發佈</h3>' +
      '        <p class="muted" style="font-size:calc(13px*var(--fz));margin-top:3px">在此新增或修改的課程會自動套用常溫品牌外觀、第 1 章免費試讀、付費牆解鎖與學習進度記錄，完全不需開啟 AI 或上傳 HTML 程式碼！</p>' +
      '      </div>' +
      '      <div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '        <button type="button" class="cw-btn sm" id="cws-btn-token">' + (hasToken ? '🔑 已綁定雲端金鑰（設定）' : '🔑 設定雲端直推金鑰') + '</button>' +
      '        <button type="button" class="cw-btn sm" id="cws-btn-export-json">📥 備份下載 JSON</button>' +
      '        <label class="cw-btn sm" style="cursor:pointer">📤 匯入 JSON<input type="file" id="cws-file-import" accept=".json,application/json" hidden></label>' +
      '        <button type="button" class="cw-btn pri" id="cws-btn-publish-top"' + (ST.publishBusy ? ' disabled' : '') + '>' +
                 (ST.publishBusy ? '⏳ 正在推送至正式站…' : '🚀 一鍵同步發佈至正式站 (' + customList.length + ' 堂自建課)') +
      '        </button>' +
      '      </div>' +
      '    </div>' +

      (ST.publishMsg ? '<div class="cw-note" style="border-left-color:var(--good);color:var(--fg)">' + esc(ST.publishMsg) + '</div>' : '') +

      (ST.showTokenPanel
        ? '<div class="cws-panel" style="padding:14px 16px;background:var(--surface)">' +
          '  <div style="font-size:13px;line-height:1.7">' +
          '    <b>🔐 GitHub 雲端一鍵上架金鑰設定（只需設定一次，僅加密保存於您目前瀏覽器的 localStorage，絕不外傳）：</b>' +
          '    <ol style="padding-left:20px;margin-top:6px;color:var(--mute);font-size:12.5px">' +
          '      <li>前往 GitHub 右上角頭像 → <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens</b> → 點擊 <b>Generate new token</b>。</li>' +
          '      <li>Repository access 選擇 <b>Only select repositories</b> 並勾選 <code>weichun0203/ambientedit</code>；Permissions 展開 Repository permissions 將 <b>Contents</b> 設為 <b>Read and write</b>。</li>' +
          '      <li>貼入下方欄位並按「儲存金鑰」，往後在任何時候點「🚀 一鍵同步發佈至正式站」，約 20 秒即全球更新上線！</li>' +
          '    </ol>' +
          '  </div>' +
          '  <div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '    <input type="password" id="cws-gh-token-inp" class="cw-field" style="flex:1;min-width:240px" placeholder="貼上 github_pat_... 或 ghp_..." value="' + esc(CW.getSavedGitHubToken()) + '">' +
          '    <button type="button" class="cw-btn pri sm" id="cws-save-token-btn">儲存金鑰</button>' +
          (hasToken ? '<button type="button" class="cw-btn sm" id="cws-clear-token-btn">清除金鑰</button>' : '') +
          '  </div>' +
          '</div>'
        : '') +

      '    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:4px;border-top:1px dashed var(--line)">' +
      '      <b style="font-size:calc(13.5px*var(--fz))">📂 目前已自建的新課程（共 ' + customList.length + ' 堂）：</b>' +
      '      <div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '        <button type="button" class="cw-btn sm pri" id="cws-new-blank-btn">＋ 建立全新空白課程</button>' +
      '        <button type="button" class="cw-btn sm" id="cws-load-sample-btn">✨ 載入 3 章完整範例模板</button>' +
      '      </div>' +
      '    </div>' +

      (customList.length
        ? '<div class="cws-course-list">' +
          customList.map(function (c) {
            var isEd = ST.editingExistingId === c.id;
            return (
              '<div class="cws-course-row' + (isEd ? ' editing' : '') + '">' +
              '  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
              '    <b>' + esc(c.t) + '</b>' +
              '    <span class="cw-pill ' + (c.price === 0 ? 'free' : 'paid') + '">' + (c.price === 0 ? '免費' : CW.nt(c.price)) + '</span>' +
              '    <span class="muted" style="font-size:12px">' + esc(c.cat) + ' · ' + esc(c.lvl) + ' · ' + c.chCount + ' 章 · ID: <code>' + esc(c.id) + '</code></span>' +
              (isEd ? '<span class="cw-pill own">編輯中</span>' : '') +
              '  </div>' +
              '  <div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '    <button type="button" class="cw-btn sm" data-cws-edit="' + esc(c.id) + '">✏️ 編輯講義</button>' +
              '    <a class="cw-btn sm" href="' + esc(CW.courseHref(c)) + '" target="_blank" rel="noopener">👁️ 開啟教室 ↗</a>' +
              '    <button type="button" class="cw-btn sm" data-cws-dup="' + esc(c.id) + '">複製</button>' +
              '    <button type="button" class="cw-btn sm" data-cws-del="' + esc(c.id) + '" style="color:var(--bad)">刪除</button>' +
              '  </div>' +
              '</div>'
            );
          }).join('') +
          '</div>'
        : '<div style="font-size:13px;color:var(--mute);padding:4px 2px">尚無自建課程。您可以直接在下方填寫表單建立第一堂新課，或點選右上角「✨ 載入 3 章完整範例模板」一秒體驗！</div>') +
      '  </div>' +

      // 2. Step 1: Course Metadata Form
      '  <div class="cws-panel">' +
      '    <div class="cws-panel-head">' +
      '      <h3>① 課程基本資訊、定價與配對工具設定</h3>' +
      '      <span class="muted" style="font-size:12.5px">' + (ST.editingExistingId ? '正在編輯既有自建課：<code>' + esc(ST.editingExistingId) + '</code>' : '正在建立新課程草稿') + '</span>' +
      '    </div>' +
      '    <div class="cws-grid-2">' +
      '      <label class="cws-field-lbl">課程名稱（必填）' +
      '        <input type="text" id="cws-title" class="cw-field" placeholder="例如：台股高股息與資產配置實戰課" value="' + esc(d.t) + '">' +
      '      </label>' +
      '      <label class="cws-field-lbl">課程網址代稱 Slug（英數與連字號，唯一識別碼）' +
      '        <div style="display:flex;gap:6px">' +
      '          <input type="text" id="cws-slug" class="cw-field" placeholder="例如：etf-cashflow-101" value="' + esc(d.id) + '">' +
      '          <button type="button" class="cw-btn sm" id="cws-gen-slug" title="產生不重複網址代稱">⚡ 自動編號</button>' +
      '        </div>' +
      '        <small>正式教室網址：<code>ambientedit.com/courses/lesson?id=' + esc(d.id || 'your-id') + '</code></small>' +
      '      </label>' +
      '    </div>' +

      '    <div class="cws-grid-4">' +
      '      <label class="cws-field-lbl">學院分類' +
      '        <select id="cws-cat" class="cw-field">' +
                 cats.map(function (c) { return '<option value="' + c + '"' + (d.cat === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
      '        </select>' +
      '      </label>' +
      '      <label class="cws-field-lbl">難度等級' +
      '        <select id="cws-lvl" class="cw-field">' +
                 lvls.map(function (l) { return '<option value="' + l + '"' + (d.lvl === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') +
      '        </select>' +
      '      </label>' +
      '      <label class="cws-field-lbl">單課定價 NT$（設 0 即免費課）' +
      '        <input type="number" id="cws-price" class="cw-field" min="0" step="10" value="' + Number(d.price || 0) + '">' +
      '        <small>' + (d.price > 0 ? '🔒 第 1 章免費試讀，第 2 章起自動上鎖' : '🎁 免費公開課，全章節開放閱讀') + '</small>' +
      '      </label>' +
      '      <label class="cws-field-lbl">預估總學習時長（分鐘）' +
      '        <input type="number" id="cws-min" class="cw-field" min="5" step="5" value="' + Number(d.min || 60) + '">' +
      '      </label>' +
      '    </div>' +

      '    <div class="cws-grid-3">' +
      '      <label class="cws-field-lbl">配對常溫小工具（課後實算按鈕）' +
      '        <select id="cws-tool-sel" class="cw-field">' +
      '          <option value="">— 不配對工具 —</option>' +
                 tools.map(function (tl) {
                   var v = tl.url + '||' + tl.name;
                   return '<option value="' + esc(v) + '"' + (selectedToolVal === v ? ' selected' : '') + '>' + esc('[' + tl.category + '] ' + tl.name + ' (' + tl.url + ')') + '</option>';
                 }).join('') +
                 (selectedToolVal && !tools.some(function (tl) { return (tl.url + '||' + tl.name) === selectedToolVal; })
                   ? '<option value="' + esc(selectedToolVal) + '" selected>' + esc(d.toolName + ' (' + d.toolUrl + ')') + '</option>'
                   : '') +
      '        </select>' +
      '      </label>' +
      '      <label class="cws-field-lbl">同步掛載至「階段式學習地圖」' +
      '        <select id="cws-roadmap" class="cw-field">' +
                 roadmaps.map(function (rm) { return '<option value="' + rm[0] + '"' + (d.roadmap === rm[0] ? ' selected' : '') + '>' + rm[1] + '</option>'; }).join('') +
      '        </select>' +
      '      </label>' +
      '      <label class="cws-field-lbl">掛載於學習地圖第幾階段' +
      '        <select id="cws-rm-stage" class="cw-field">' +
                 stages.map(function (sg) { return '<option value="' + sg[0] + '"' + (d.roadmapStage === sg[0] ? ' selected' : '') + '>' + sg[1] + '</option>'; }).join('') +
      '        </select>' +
      '      </label>' +
      '    </div>' +

      '    <label class="cws-field-lbl">課程精華簡介（顯示於課程目錄卡片與搜尋引擎摘要，建議 40～80 字）' +
      '      <textarea id="cws-desc" class="cw-field" rows="2" placeholder="用一兩句話告訴學員這堂課能幫他解決什麼問題、學會哪些實戰技能…">' + esc(d.d) + '</textarea>' +
      '    </label>' +
      '  </div>' +

      // 3. Step 2: Visual Chapters & Quizzes Builder
      '  <div class="cws-panel">' +
      '    <div class="cws-panel-head">' +
      '      <h3>② 章節講義與隨堂測驗編輯器（共 ' + d.chapters.length + ' 章）</h3>' +
      '      <div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '        <button type="button" class="cw-btn sm" id="cws-toggle-importer">📋 貼上純文字大綱一鍵自動拆章節</button>' +
      '        <button type="button" class="cw-btn sm pri" id="cws-add-ch-top">＋ 新增章節</button>' +
      '      </div>' +
      '    </div>' +

      (ST.showOutlineImporter
        ? '<div class="cws-editor-box" style="border-color:var(--accent)">' +
          '  <div style="font-size:13px"><b>🪄 智慧純文字／Notion／Word 講義快速拆章節：</b>貼上整份文字稿（用一行 <code>===</code> 或 <code>第1章：標題</code> 分隔不同章節），系統會自動幫您切分成獨立章節！</div>' +
          '  <textarea id="cws-outline-raw" class="cws-textarea" style="min-height:140px" placeholder="第1章：課程核心導覽\n這裡是第一章的內容...\n===\n第2章：實戰步驟拆解\n這裡是第二章的內容..."></textarea>' +
          '  <div style="display:flex;gap:8px;justify-content:flex-end">' +
          '    <button type="button" class="cw-btn sm" id="cws-cancel-import">取消</button>' +
          '    <button type="button" class="cw-btn sm pri" id="cws-run-import">🪄 自動拆分為章節（取代目前章節）</button>' +
          '  </div>' +
          '</div>'
        : '') +

      '    <div class="cws-layout">' +
      // Left chapter list
      '      <div class="cws-ch-nav">' +
               d.chapters.map(function (cItem, idx) {
                 var free = isFreeCh(idx);
                 return (
                   '<button type="button" class="cws-ch-btn' + (idx === ST.activeCh ? ' active' : '') + '" data-sel-ch="' + idx + '">' +
                   '  <span class="cws-ch-btn-t">' + esc((idx + 1) + '. ' + (cItem.icon ? cItem.icon + ' ' : '') + (cItem.title || '未命名章節')) + '</span>' +
                   '  <span class="cws-ch-tag ' + (free ? 'free' : 'lock') + '">' + (free ? '試讀' : '付費') + '</span>' +
                   '</button>'
                 );
               }).join('') +
      '        <button type="button" class="cw-btn sm" id="cws-add-ch-side" style="margin-top:4px;justify-content:center">＋ 新增一章</button>' +
      '      </div>' +

      // Right active chapter editor
      '      <div class="cws-editor-box">' +
      '        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-bottom:8px;border-bottom:1px solid var(--line)">' +
      '          <b>正在編輯：第 ' + (ST.activeCh + 1) + ' 章 ' + (isFreeCh(ST.activeCh) ? '<span class="cws-ch-tag free">📖 免費試讀章</span>' : '<span class="cws-ch-tag lock">🔒 付費會員解鎖章</span>') + '</b>' +
      '          <div style="display:flex;gap:6px;flex-wrap:wrap">' +
      '            <button type="button" class="cw-btn sm" id="cws-ch-up"' + (ST.activeCh === 0 ? ' disabled' : '') + '>↑ 上移</button>' +
      '            <button type="button" class="cw-btn sm" id="cws-ch-down"' + (ST.activeCh === d.chapters.length - 1 ? ' disabled' : '') + '>↓ 下移</button>' +
      '            <button type="button" class="cw-btn sm" id="cws-ch-dup">複製本章</button>' +
      '            <button type="button" class="cw-btn sm" id="cws-ch-del"' + (d.chapters.length <= 1 ? ' disabled' : '') + ' style="color:var(--bad)">刪除本章</button>' +
      '          </div>' +
      '        </div>' +

      '        <div style="display:grid;grid-template-columns:84px 1fr 1fr 120px;gap:10px">' +
      '          <label class="cws-field-lbl">圖示' +
      '            <input type="text" id="cws-ch-icon" class="cw-field" value="' + esc(ch.icon) + '" placeholder="📘">' +
      '          </label>' +
      '          <label class="cws-field-lbl">本章標題' +
      '            <input type="text" id="cws-ch-title" class="cw-field" value="' + esc(ch.title) + '" placeholder="例如：第 1 章：建立核心框架">' +
      '          </label>' +
      '          <label class="cws-field-lbl">本章副標題（選填）' +
      '            <input type="text" id="cws-ch-sub" class="cw-field" value="' + esc(ch.subtitle) + '" placeholder="一句話說明本章重點">' +
      '          </label>' +
      '          <label class="cws-field-lbl">閱讀時間' +
      '            <input type="text" id="cws-ch-time" class="cw-field" value="' + esc(ch.time) + '" placeholder="10 分鐘">' +
      '          </label>' +
      '        </div>' +

      '        <div style="display:grid;gap:8px">' +
      '          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">' +
      '            <span style="font-size:12.5px;font-weight:600;color:var(--mute)">講義內容（點選下方快捷鈕即可插入精美排版區塊，免寫 HTML）</span>' +
      '            <button type="button" class="cw-btn sm" id="cws-toggle-preview">' + (ST.showPreview ? '✍️ 隱藏即時預覽' : '👁️ 開啟即時排版預覽') + '</button>' +
      '          </div>' +
      '          <div class="cws-fmt-bar">' +
      '            <button type="button" class="cws-fmt-btn" data-ins="h2">＋ 段落大標題</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="bold">B 粗體強調</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="tip">💡 重點提示框</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="warn">⚠️ 注意事項框</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="ok">✅ 行動建議框</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="danger">🚨 避坑警告框</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="formula">📐 公式／金句卡</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="steps">🔢 步驟流程卡</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="check">☑️ 檢核清單</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="table">📊 比較表格</button>' +
      '            <button type="button" class="cws-fmt-btn" data-ins="media">🖼️ 圖片／YouTube</button>' +
      '          </div>' +
      '          <textarea id="cws-ch-body" class="cws-textarea" placeholder="直接輸入章節內容，空一行即自動分段…">' + esc(ch.body) + '</textarea>' +
      (ST.showPreview
        ? '<div><div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:6px">👁️ 即時章節畫面預覽：</div><div class="cws-preview" id="cws-live-preview">' + renderQuickPreviewHTML(ch.body) + '</div></div>'
        : '') +
      '        </div>' +

      // Interactive Quiz Builder for Active Chapter
      '        <div style="border-top:1px solid var(--line);padding-top:14px;display:grid;gap:10px">' +
      '          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">' +
      '            <b>✍️ 本章隨堂互動選擇題（共 ' + ch.quiz.length + ' 題，選填）</b>' +
      '            <button type="button" class="cw-btn sm" id="cws-add-quiz">＋ 新增一題選擇題</button>' +
      '          </div>' +
      (ch.quiz.length
        ? ch.quiz.map(function (q, qIdx) {
            var letters = ['A', 'B', 'C', 'D'];
            return (
              '<div class="cws-quiz-item" data-q-card="' + qIdx + '">' +
              '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
              '    <b style="font-size:13px;color:var(--accent)">第 ' + (qIdx + 1) + ' 題（點選圓鈕指定正確答案）</b>' +
              '    <button type="button" class="cw-btn sm" data-del-quiz="' + qIdx + '" style="color:var(--bad)">刪除此題</button>' +
              '  </div>' +
              '  <input type="text" class="cw-field" data-q-text="1" placeholder="輸入題目問題…" value="' + esc(q.q) + '">' +
              '  <div class="cws-grid-2">' +
                   [0, 1, 2, 3].map(function (oIdx) {
                     return (
                       '<div class="cws-opt-row">' +
                       '  <label style="display:inline-flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;cursor:pointer" title="設為正確答案">' +
                       '    <input type="radio" name="cws-q-ans-' + ST.activeCh + '-' + qIdx + '" value="' + oIdx + '"' + (Number(q.ans) === oIdx ? ' checked' : '') + '> ' + letters[oIdx] +
                       '  </label>' +
                       '  <input type="text" class="cw-field" style="padding:7px 10px" data-q-opt="' + oIdx + '" placeholder="選項 ' + letters[oIdx] + '" value="' + esc((q.opts && q.opts[oIdx]) || '') + '">' +
                       '</div>'
                     );
                   }).join('') +
              '  </div>' +
              '  <input type="text" class="cw-field" style="padding:7px 10px" data-q-exp="1" placeholder="💡 答題後顯示的解析說明（選填）" value="' + esc(q.exp) + '">' +
              '</div>'
            );
          }).join('')
        : '<div style="font-size:12.5px;color:var(--mute)">本章尚未加入隨堂測驗，點擊「＋ 新增一題選擇題」即可為學員建立互動測驗卡。</div>') +
      '        </div>' +

      '      </div>' +
      '    </div>' +
      '  </div>' +

      // 4. Sticky Save & Live Preview Action Bar
      '  <div class="cws-sticky-save">' +
      '    <div style="font-size:calc(13px*var(--fz))">' +
      '      <b>💡 編輯完成後：</b>先按「儲存課程」即可在本機開新分頁測試完整教室；確認無誤再按「一鍵同步發佈至正式站」！' +
      '    </div>' +
      '    <div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '      <button type="button" class="cw-btn" id="cws-save-only-btn">💾 儲存課程變更</button>' +
      '      <button type="button" class="cw-btn" id="cws-save-preview-btn">👁️ 儲存並開啟教室預覽 ↗</button>' +
      '      <button type="button" class="cw-btn pri" id="cws-save-publish-btn"' + (ST.publishBusy ? ' disabled' : '') + '>🚀 儲存並一鍵發佈至正式站</button>' +
      '    </div>' +
      '  </div>' +

      '</div>';

    // --- Event Bindings ---
    var rerender = function () {
      renderStudioDOM(root, CW, tools);
    };

    // Live preview updater without full DOM re-render (preserves IME & cursor!)
    var bodyArea = root.querySelector('#cws-ch-body');
    if (bodyArea) {
      bodyArea.addEventListener('input', function () {
        var pv = root.querySelector('#cws-live-preview');
        if (pv) pv.innerHTML = renderQuickPreviewHTML(bodyArea.value);
      });
    }

    // Formatting toolbar insertion
    var snippets = {
      h2: '\n\n## 段落重點標題\n\n',
      bold: '**重點粗體文字**',
      tip: '\n\n> [!重點] 在這裡寫下最關鍵的核心觀念提示。\n\n',
      warn: '\n\n> [!警告] 在這裡提醒學員實務上需要留意的風險或限制。\n\n',
      ok: '\n\n> [!行動] 看完這一段後，現在就可以立刻執行的小步驟。\n\n',
      danger: '\n\n> [!避坑] 新手最常踩雷的錯誤做法，務必避開！\n\n',
      formula: '\n\n```text\n核心公式：目標成果 ＝ 關鍵變數 A × 關鍵變數 B\n```\n\n',
      steps: '\n\n1. 第一步標題：具體執行說明文字\n2. 第二步標題：具體執行說明文字\n3. 第三步標題：具體執行說明文字\n\n',
      check: '\n\n- [x] 檢核項目一：確認已完成這項準備\n- [x] 檢核項目二：確認已避開常見風險\n\n',
      table: '\n\n| 比較項目 | 方案 A | 方案 B |\n| :--- | :--- | :--- |\n| 優點 | 穩定好上手 | 彈性空間大 |\n| 適合對象 | 初學者 | 進階實戰者 |\n\n',
      media: '\n\n![圖解或影片說明](https://ambientedit.com/assets/og-cover.png)\n\n'
    };
    root.querySelectorAll('[data-ins]').forEach(function (btn) {
      btn.onclick = function () {
        if (!bodyArea) return;
        var snip = snippets[btn.getAttribute('data-ins')] || '';
        var start = bodyArea.selectionStart || 0;
        var end = bodyArea.selectionEnd || 0;
        var cur = bodyArea.value;
        bodyArea.value = cur.slice(0, start) + snip + cur.slice(end);
        bodyArea.focus();
        var nextPos = start + snip.length;
        bodyArea.setSelectionRange(nextPos, nextPos);
        var pv = root.querySelector('#cws-live-preview');
        if (pv) pv.innerHTML = renderQuickPreviewHTML(bodyArea.value);
      };
    });

    // Token Panel
    var btnToken = root.querySelector('#cws-btn-token');
    if (btnToken) btnToken.onclick = function () { collectDraftFromInputs(root); ST.showTokenPanel = !ST.showTokenPanel; rerender(); };
    var saveTok = root.querySelector('#cws-save-token-btn');
    if (saveTok) {
      saveTok.onclick = function () {
        var inp = root.querySelector('#cws-gh-token-inp');
        var v = inp ? inp.value.trim() : '';
        if (!v) { CW.toast('請貼上 GitHub Personal Access Token'); return; }
        CW.setSavedGitHubToken(v);
        ST.showTokenPanel = false;
        CW.toast('🔑 已在本機瀏覽器安全綁定雲端發佈金鑰！');
        rerender();
      };
    }
    var clrTok = root.querySelector('#cws-clear-token-btn');
    if (clrTok) {
      clrTok.onclick = function () {
        CW.setSavedGitHubToken('');
        CW.toast('已清除本機儲存的金鑰');
        rerender();
      };
    }

    // Export / Import JSON
    var expBtn = root.querySelector('#cws-btn-export-json');
    if (expBtn) {
      expBtn.onclick = function () {
        var payload = CW.buildCustomCoursesPayload();
        downloadBlob('courses-custom.json', JSON.stringify(payload, null, 2) + '\n', 'application/json;charset=utf-8');
        CW.toast('📥 已下載 courses-custom.json（共 ' + payload.courses.length + ' 堂自建課）');
      };
    }
    var impFile = root.querySelector('#cws-file-import');
    if (impFile) {
      impFile.onchange = function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var count = CW.importCustomCoursesJSON(String(reader.result || ''));
            var list = CW.getCustomCoursesList();
            if (list.length) {
              ST.draft = courseToDraft(list[0]);
              ST.editingExistingId = list[0].id;
              ST.activeCh = 0;
            }
            CW.toast('✅ 成功匯入 ' + count + ' 堂自建課程！');
            rerender();
          } catch (err) {
            CW.toast('❌ 匯入失敗：' + err.message);
          }
        };
        reader.readAsText(f);
      };
    }

    // New Blank / Sample Template / Custom Course List Actions
    var newBlank = root.querySelector('#cws-new-blank-btn');
    if (newBlank) {
      newBlank.onclick = function () {
        ST.draft = makeBlankDraft();
        ST.editingExistingId = '';
        ST.activeCh = 0;
        CW.toast('✨ 已開啟全新空白課程草稿');
        rerender();
      };
    }
    var loadSample = root.querySelector('#cws-load-sample-btn');
    if (loadSample) {
      loadSample.onclick = function () {
        ST.draft = makeSampleTemplateDraft();
        ST.editingExistingId = '';
        ST.activeCh = 0;
        ST.showPreview = true;
        CW.toast('✨ 已載入 3 章完整範例模板！可直接點下方「儲存並開啟教室預覽」體驗');
        rerender();
      };
    }
    root.querySelectorAll('[data-cws-edit]').forEach(function (b) {
      b.onclick = function () {
        var c = CW.getCourse(b.getAttribute('data-cws-edit'));
        if (c) {
          ST.draft = courseToDraft(c);
          ST.editingExistingId = c.id;
          ST.activeCh = 0;
          CW.toast('✏️ 已載入《' + c.t + '》至下方編輯器');
          rerender();
        }
      };
    });
    root.querySelectorAll('[data-cws-dup]').forEach(function (b) {
      b.onclick = function () {
        var c = CW.getCourse(b.getAttribute('data-cws-dup'));
        if (c) {
          var copy = courseToDraft(c);
          copy.id = c.id + '-copy-' + Math.floor(10 + Math.random() * 89);
          copy.t = c.t + '（副本）';
          ST.draft = copy;
          ST.editingExistingId = '';
          ST.activeCh = 0;
          CW.toast('📋 已複製《' + c.t + '》副本，修改後按儲存即可新增');
          rerender();
        }
      };
    });
    root.querySelectorAll('[data-cws-del]').forEach(function (b) {
      b.onclick = function () {
        var cid = b.getAttribute('data-cws-del');
        var c = CW.getCourse(cid);
        if (!c) return;
        if (!window.confirm('確定要刪除自建課程《' + c.t + '》嗎？（刪除後若要同步至正式站，請再點選一次一鍵同步發佈）')) return;
        CW.deleteCustomCourse(cid);
        if (ST.editingExistingId === cid) {
          ST.draft = makeBlankDraft();
          ST.editingExistingId = '';
          ST.activeCh = 0;
        }
        CW.toast('🗑️ 已刪除《' + c.t + '》');
        rerender();
      };
    });

    // Slug generator
    var genSlug = root.querySelector('#cws-gen-slug');
    if (genSlug) {
      genSlug.onclick = function () {
        collectDraftFromInputs(root);
        var ascii = ST.draft.t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        var stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '');
        ST.draft.id = (ascii && ascii.length >= 3 ? ascii : 'course-' + stamp) + '-' + Math.floor(100 + Math.random() * 900);
        rerender();
      };
    }

    // Outline Importer
    var togImp = root.querySelector('#cws-toggle-importer');
    if (togImp) togImp.onclick = function () { collectDraftFromInputs(root); ST.showOutlineImporter = !ST.showOutlineImporter; rerender(); };
    var canImp = root.querySelector('#cws-cancel-import');
    if (canImp) canImp.onclick = function () { ST.showOutlineImporter = false; rerender(); };
    var runImp = root.querySelector('#cws-run-import');
    if (runImp) {
      runImp.onclick = function () {
        collectDraftFromInputs(root);
        var rawEl = root.querySelector('#cws-outline-raw');
        var parsed = splitTextIntoChapters(rawEl ? rawEl.value : '');
        if (!parsed.length) { CW.toast('請先貼上講義文字內容'); return; }
        ST.draft.chapters = parsed;
        ST.activeCh = 0;
        ST.showOutlineImporter = false;
        CW.toast('🪄 已自動拆分為 ' + parsed.length + ' 個章節！');
        rerender();
      };
    }

    // Chapter Switching & CRUD
    root.querySelectorAll('[data-sel-ch]').forEach(function (b) {
      b.onclick = function () {
        collectDraftFromInputs(root);
        ST.activeCh = Number(b.getAttribute('data-sel-ch'));
        rerender();
      };
    });
    var addChFn = function () {
      collectDraftFromInputs(root);
      var nextNum = ST.draft.chapters.length + 1;
      ST.draft.chapters.push({
        icon: '📘',
        title: '第 ' + nextNum + ' 章：新章節標題',
        subtitle: '',
        time: '12 分鐘',
        body: '## 本章核心重點\n\n在此輸入第 ' + nextNum + ' 章的教學內容…',
        quiz: []
      });
      ST.activeCh = ST.draft.chapters.length - 1;
      rerender();
    };
    var addTop = root.querySelector('#cws-add-ch-top');
    var addSide = root.querySelector('#cws-add-ch-side');
    if (addTop) addTop.onclick = addChFn;
    if (addSide) addSide.onclick = addChFn;

    var chUp = root.querySelector('#cws-ch-up');
    if (chUp) {
      chUp.onclick = function () {
        collectDraftFromInputs(root);
        if (ST.activeCh <= 0) return;
        var tmp = ST.draft.chapters[ST.activeCh - 1];
        ST.draft.chapters[ST.activeCh - 1] = ST.draft.chapters[ST.activeCh];
        ST.draft.chapters[ST.activeCh] = tmp;
        ST.activeCh--;
        rerender();
      };
    }
    var chDown = root.querySelector('#cws-ch-down');
    if (chDown) {
      chDown.onclick = function () {
        collectDraftFromInputs(root);
        if (ST.activeCh >= ST.draft.chapters.length - 1) return;
        var tmp = ST.draft.chapters[ST.activeCh + 1];
        ST.draft.chapters[ST.activeCh + 1] = ST.draft.chapters[ST.activeCh];
        ST.draft.chapters[ST.activeCh] = tmp;
        ST.activeCh++;
        rerender();
      };
    }
    var chDup = root.querySelector('#cws-ch-dup');
    if (chDup) {
      chDup.onclick = function () {
        collectDraftFromInputs(root);
        var copy = JSON.parse(JSON.stringify(ST.draft.chapters[ST.activeCh]));
        copy.title = copy.title + '（複製）';
        ST.draft.chapters.splice(ST.activeCh + 1, 0, copy);
        ST.activeCh++;
        rerender();
      };
    }
    var chDel = root.querySelector('#cws-ch-del');
    if (chDel) {
      chDel.onclick = function () {
        collectDraftFromInputs(root);
        if (ST.draft.chapters.length <= 1) return;
        ST.draft.chapters.splice(ST.activeCh, 1);
        ST.activeCh = Math.max(0, ST.activeCh - 1);
        rerender();
      };
    }

    var togPrev = root.querySelector('#cws-toggle-preview');
    if (togPrev) {
      togPrev.onclick = function () {
        collectDraftFromInputs(root);
        ST.showPreview = !ST.showPreview;
        rerender();
      };
    }

    // Quiz CRUD
    var addQuiz = root.querySelector('#cws-add-quiz');
    if (addQuiz) {
      addQuiz.onclick = function () {
        collectDraftFromInputs(root);
        ST.draft.chapters[ST.activeCh].quiz.push({
          q: '',
          opts: ['', '', '', ''],
          ans: 0,
          exp: ''
        });
        rerender();
      };
    }
    root.querySelectorAll('[data-del-quiz]').forEach(function (b) {
      b.onclick = function () {
        collectDraftFromInputs(root);
        var qIdx = Number(b.getAttribute('data-del-quiz'));
        ST.draft.chapters[ST.activeCh].quiz.splice(qIdx, 1);
        rerender();
      };
    });

    // Save / Preview / Cloud Publish Actions
    var btnSave = root.querySelector('#cws-save-only-btn');
    if (btnSave) {
      btnSave.onclick = function () {
        if (saveDraftToCatalog(root, CW, false)) rerender();
      };
    }
    var btnSavePrev = root.querySelector('#cws-save-preview-btn');
    if (btnSavePrev) {
      btnSavePrev.onclick = function () {
        var saved = saveDraftToCatalog(root, CW, false);
        if (saved) {
          window.open(CW.courseHref(saved), '_blank', 'noopener');
          rerender();
        }
      };
    }

    var runCloudPublish = function (saveCurrentFirst) {
      if (saveCurrentFirst && root.querySelector('#cws-title') && root.querySelector('#cws-title').value.trim()) {
        var ok = saveDraftToCatalog(root, CW, true);
        if (!ok) return;
      } else {
        collectDraftFromInputs(root);
      }

      var tok = CW.getSavedGitHubToken();
      if (!tok) {
        ST.showTokenPanel = true;
        CW.toast('🔑 請先在上方貼入一次 GitHub 發佈金鑰，即可啟用免寫程式一鍵雲端上架！');
        rerender();
        var inp = root.querySelector('#cws-gh-token-inp');
        if (inp) inp.focus();
        return;
      }

      ST.publishBusy = true;
      ST.publishMsg = '';
      rerender();

      CW.publishCustomCoursesToGitHub(tok)
        .then(function () {
          ST.publishBusy = false;
          var count = CW.getCustomCoursesList().length;
          ST.publishMsg = '🎉 雲端發佈成功！已將最新 ' + count + ' 堂自建課程同步寫入 GitHub 正式站（assets/courses-custom.json），Cloudflare 約 20 秒內自動完成全球更新！';
          CW.toast('🚀 已成功同步上架至正式站！');
          rerender();
        })
        .catch(function (err) {
          ST.publishBusy = false;
          ST.publishMsg = '❌ 雲端發佈失敗：' + (err && err.message ? err.message : '請檢查 GitHub 金鑰權限是否包含 Contents: Read and write');
          ST.showTokenPanel = true;
          CW.toast('❌ 發佈失敗：' + (err && err.message ? err.message : '請檢查金鑰'));
          rerender();
        });
    };

    var btnPubTop = root.querySelector('#cws-btn-publish-top');
    if (btnPubTop) btnPubTop.onclick = function () { runCloudPublish(false); };
    var btnSavePub = root.querySelector('#cws-save-publish-btn');
    if (btnSavePub) btnSavePub.onclick = function () { runCloudPublish(true); };
  }

  window.CourseWorldStudio = {
    mount: mount
  };
})();
