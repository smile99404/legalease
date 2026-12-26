/* ============================================================
   LegalEase v2.0 交互引擎 · 纯前端零依赖
   数据：data/vocab.js（110词库）+ dict_core/forms/extra（离线词典）
         + docs_index.js（索引）+ data/docs/{id}.js（按需懒加载）
         + topics.js（条款对比）+ quiz_bank.js（实战题库）
   存储：localStorage（生词本、错题、答题统计、阅读偏好）
   所有相对路径均相对于 index.html，兼容 GitHub Pages 子路径与 file://
   ============================================================ */
(function () {
  "use strict";

  var VD = window.VOCAB_DATA || { meta: {}, categories: [], vocab: [] };
  var ALL = (VD.vocab || []).slice();
  var CATEGORIES = VD.categories || [];
  var STORE_KEY = "legalease_state_v2";

  var VOCAB_MAP = {};
  ALL.forEach(function (v) { if (v.term) VOCAB_MAP[v.term.toLowerCase().trim()] = v; });

  var TOPIC_ZH = {
    "governing-law": "准据法", "dispute-resolution": "争议解决与仲裁", "indemnity": "赔偿与补偿",
    "limitation-liability": "责任限制", "confidentiality": "保密义务", "termination": "终止与解除",
    "force-majeure": "不可抗力", "assignment": "转让与继受", "entire-agreement": "完整协议与可分割性",
    "warranties": "陈述与保证", "non-compete": "排他与竞业限制", "conditions": "先决条件与交割",
    "jurisdiction-scope": "适用范围与管辖"
  };
  var KIND_ZH = { contract: "完整合同", treaty: "国际条约", case: "判例研读" };
  var QTYPE_ZH = {
    mixed: "混合实战", context_meaning: "语境词义", connector_cloze: "逻辑连接词",
    logic: "条款逻辑", synonym: "近义辨析", collocation: "搭配完形"
  };
  var OPTION_KEYS = ["A", "B", "C", "D"];

  // 常见法律固定搭配（中文释义人工校对）
  var COLLOC_ZH = {
    "force majeure": "不可抗力",
    "governing law": "准据法（管辖合同的法律）",
    "applicable law": "适用法律",
    "burden of proof": "举证责任",
    "standard of proof": "证明标准",
    "duty of care": "注意义务（谨慎义务）",
    "breach of contract": "违约；违反合同",
    "material breach": "重大违约",
    "fundamental breach": "根本违约",
    "liquidated damages": "约定违约金（预定损害赔偿金）",
    "punitive damages": "惩罚性赔偿",
    "exemplary damages": "惩戒性赔偿（示范性赔偿）",
    "nominal damages": "象征性赔偿",
    "specific performance": "实际履行（强制履行）",
    "without prejudice": "不影响（权利）；无损于（权利）",
    "without prejudice to": "在不损害……的前提下",
    "subject to": "在符合……的前提下；受……约束",
    "provided that": "但须；前提是",
    "in accordance with": "依照；按照",
    "pursuant to": "依据；根据",
    "by virtue of": "凭借；由于……的效力",
    "in lieu of": "代替；取代",
    "except as otherwise provided": "除非另有规定",
    "force of law": "法律效力",
    "enter into force": "生效；施行",
    "pacta sunt servanda": "约定必须遵守（条约必须信守）",
    "good faith": "诚信；善意",
    "bona fide": "善意的；真诚行事的",
    "res judicata": "既判力（一事不再理）",
    "prima facie": "初步的；表面证据确凿的",
    "ratio decidendi": "判决理由（判决核心理由）",
    "obiter dictum": "附带意见（法官附带说明）",
    "due diligence": "尽职调查；应有的注意",
    "letter of credit": "信用证",
    "bill of lading": "提单",
    "letter of intent": "意向书",
    "memorandum of understanding": "谅解备忘录",
    "intellectual property": "知识产权",
    "trade secret": "商业秘密",
    "unfair competition": "不正当竞争",
    "statute of limitations": "诉讼时效（时效法规）",
    "choice of law": "法律选择（选法）",
    "dispute resolution": "争议解决",
    "arbitral award": "仲裁裁决",
    "arbitral tribunal": "仲裁庭",
    "set aside": "撤销（判决或裁决）",
    "in respect of": "关于；就……而言",
    "on behalf of": "代表；为了……的利益",
    "as of": "截至；自……起（以约定时点为准）"
  };

  // ---------- 基础工具 ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function on(el, ev, fn) {
    var node = typeof el === "string" ? $(el) : el;
    if (node) node.addEventListener(ev, fn);
    return node;
  }
  function setText(sel, val) { var el = $(sel); if (el) el.textContent = val; }
  function setHTML(sel, html) { var el = $(sel); if (el) el.innerHTML = html; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function f(o, keys, dft) {
    for (var i = 0; i < keys.length; i++) {
      var v = o ? o[keys[i]] : null;
      if (v != null && v !== "") return v;
    }
    return dft == null ? "" : dft;
  }
  function arr(x) { return Array.isArray(x) ? x : (x == null || x === "" ? [] : [x]); }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : ""; }
  function urlHTML(u, cls, label) {
    var s = safeUrl(u);
    return s ? '<a class="' + (cls || "") + '" href="' + esc(s) + '" target="_blank" rel="noopener noreferrer">' + esc(label || s) + "</a>" : "";
  }
  function shuffle(list) {
    var a = (list || []).slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fmtNum(n) { return Number(n || 0).toLocaleString("en-US"); }
  function escReg(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function docsIndex() { return window.DOCS_INDEX || []; }
  function docIndexById(id) {
    var list = docsIndex();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3000);
  }

  function speakText(text) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      toast("当前浏览器不支持语音朗读"); return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text || "").replace(/_{3,}/g, " blank "));
      u.lang = "en-US";
      window.speechSynthesis.speak(u);
    } catch (e) { /* 忽略朗读异常 */ }
  }

  // ---------- 状态 ----------
  function loadState() {
    var base = {
      progress: {}, wrong: [], custom: [], drafts: {},
      savedWords: [], masteredWords: [], savedMeta: {},
      quizStats: {}, wrongLog: [], rdFont: 1
    };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw) || {};
        Object.keys(base).forEach(function (k) {
          if (s[k] !== undefined && s[k] !== null) base[k] = s[k];
        });
      }
    } catch (e) { /* 损坏数据回退默认 */ }
    if (!Array.isArray(base.savedWords)) base.savedWords = [];
    if (!Array.isArray(base.masteredWords)) base.masteredWords = [];
    if (!Array.isArray(base.wrongLog)) base.wrongLog = [];
    return base;
  }
  var state = loadState();
  var vocab = ALL.concat(state.custom || []);
  var VOCAB_ALL_MAP = {};
  vocab.forEach(function (v) { if (v.term) VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (e) { toast("保存失败：浏览器本地存储不可用"); }
  }
  function savedSet() {
    var s = {};
    state.savedWords.forEach(function (w) { s[String(w).toLowerCase()] = true; });
    return s;
  }
  function isSaved(key) { return state.savedWords.indexOf(String(key).toLowerCase()) >= 0; }
  function toggleSaved(key, source) {
    key = cleanWord(String(key || ""));
    if (!key) return false;
    var idx = state.savedWords.indexOf(key), nowSaved;
    if (idx >= 0) {
      state.savedWords.splice(idx, 1);
      delete state.savedMeta[key];
      nowSaved = false;
    } else {
      state.savedWords.push(key);
      state.savedMeta[key] = { source: source || "阅读点词收藏", ts: Date.now() };
      nowSaved = true;
    }
    saveState();
    updateBadges();
    refreshSavedHighlight();
    syncOpenPopSaveBtn();
    return nowSaved;
  }
  function updateBadges() {
    setText("#wrongCount", state.savedWords.length);
    setText("#savedTabCount", state.savedWords.length);
    setText("#wrongTabCount", state.wrongLog.length);
    setText("#statSaved", state.savedWords.length);
    setText("#dashSavedCount", state.savedWords.length);
  }

  // ---------- 单词切分与词典 ----------
  function cleanWord(raw) {
    return String(raw == null ? "" : raw)
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/^[^a-z]+|[^a-z]+$/g, "")
      .trim();
  }
  function tokenizeHTML(text, paraContext) {
    var raw = String(text == null ? "" : text);
    var re = /[A-Za-z]+(?:[-'’][A-Za-z]+)*/g;
    var out = "", last = 0, m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += esc(raw.slice(last, m.index));
      var w = m[0];
      var low = cleanWord(w);
      out += '<span class="w" data-w="' + esc(low) + '">' + esc(w) + "</span>";
      last = m.index + w.length;
    }
    if (last < raw.length) out += esc(raw.slice(last));
    return out;
  }

  function normalizePhonetic(ph) {
    ph = String(ph || "").trim();
    if (!ph) return "";
    if (/^[\/[]/.test(ph)) return ph;
    return "/" + ph + "/";
  }
  function readDictObj(obj, key) {
    if (!obj || !obj[key]) return null;
    var v = obj[key];
    if (Array.isArray(v)) {
      return { phonetic: normalizePhonetic(v[0]), pos: String(v[1] || "").trim(), zh: String(v[2] || ""), en: String(v[3] || ""), collins: v[4] || 0 };
    }
    if (typeof v === "object") {
      return { phonetic: normalizePhonetic(v.phonetic || v.ipa || ""), pos: String(v.pos || ""), zh: String(v.zh || v.translation || ""), en: String(v.en || v.definition || ""), collins: v.collins || 0 };
    }
    return null;
  }
  function dictLookup(key) {
    var core = window.DICT_CORE || {};
    var hit = readDictObj(core, key);
    if (hit) return hit;
    if (window.DICT_EXTRA) {
      var ext = readDictObj(window.DICT_EXTRA, key);
      if (ext) return ext;
    }
    return null;
  }
  function lemmaCandidates(word) {
    var out = [];
    function push(w) {
      w = String(w || "").toLowerCase();
      if (w.length >= 2 && /^[a-z][a-z'-]*$/.test(w) && out.indexOf(w) < 0) out.push(w);
    }
    push(word);
    if (window.DICT_FORMS && window.DICT_FORMS[word]) push(window.DICT_FORMS[word]);
    if (/^[a-z]+$/.test(word)) {
      if (word.length > 4 && word.slice(-3) === "ies") push(word.slice(0, -3) + "y");
      if (word.length > 4 && word.slice(-3) === "ied") push(word.slice(0, -3) + "y");
      if (word.length > 3 && word.slice(-2) === "es") { push(word.slice(0, -2)); push(word.slice(0, -1)); }
      else if (word.length > 3 && word.slice(-1) === "s" && !/ss$|us$|is$/.test(word)) push(word.slice(0, -1));
      if (word.length > 4 && word.slice(-2) === "ed") {
        var stem = word.slice(0, -2), stem1 = word.slice(0, -1);
        push(stem); push(stem1);
        if (stem.length > 2 && /([^aeiou])\1$/.test(stem)) push(stem.slice(0, -1));
      }
      if (word.length > 5 && word.slice(-3) === "ing") {
        var s3 = word.slice(0, -3);
        push(s3); push(s3 + "e");
        if (s3.length > 2 && /([^aeiou])\1$/.test(s3)) push(s3.slice(0, -1));
      }
    }
    return out;
  }

  function lookupWord(raw) {
    var cleaned = cleanWord(raw);
    var res = { word: cleaned, lemma: cleaned, phonetic: "", pos: "", zhLines: [], enDef: "", collins: 0, legal: null, found: false };
    if (!cleaned) return res;

    var legal = VOCAB_ALL_MAP[cleaned] || null;
    // 多词短语：先匹配词库短语或词典短语
    if (cleaned.indexOf(" ") >= 0) {
      var dphr = dictLookup(cleaned);
      res.legal = legal;
      if (dphr) {
        res.phonetic = dphr.phonetic; res.pos = dphr.pos;
        res.zhLines = dphr.zh.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
        res.enDef = dphr.en.split(/\n+/).filter(Boolean).slice(0, 3).join("\n");
        res.collins = dphr.collins;
      }
      res.found = !!(legal || dphr);
      return res;
    }

    var exactDict = dictLookup(cleaned);
    if (exactDict) {
      res.legal = legal;
      fillFromDict(res, exactDict);
      res.found = true;
      return res;
    }
    // 词形还原：DICT_FORMS + 常见规则
    var cands = lemmaCandidates(cleaned);
    for (var i = 1; i < cands.length; i++) {
      var c = cands[i];
      var cd = dictLookup(c), cl = VOCAB_ALL_MAP[c] || null;
      if (cd || cl) {
        res.lemma = c;
        if (cd) fillFromDict(res, cd);
        res.legal = legal || cl;
        res.found = true;
        return res;
      }
    }
    res.legal = legal;
    res.found = !!legal;
    return res;
  }
  function fillFromDict(res, d) {
    res.phonetic = d.phonetic; res.pos = d.pos; res.collins = d.collins;
    res.zhLines = String(d.zh || "").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    res.enDef = String(d.en || "").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 3).join("\n");
  }

  function lookupPhrase(text) {
    var phrase = String(text || "").trim().replace(/\s+/g, " ");
    var lower = phrase.toLowerCase();
    var legal = VOCAB_ALL_MAP[lower] || null;
    var fixedZh = COLLOC_ZH[lower] || (legal ? legal.zh : "") || "";
    var dictHit = dictLookup(lower);
    if (fixedZh || dictHit) {
      return { mode: "fixed", text: phrase, key: lower, zh: fixedZh || dictHit.zh.split("\n")[0], legal: legal, dict: dictHit };
    }
    var words = phrase.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || [];
    var parts = [], firstLines = [];
    words.forEach(function (w) {
      var r = lookupWord(w);
      var line = r.legal ? r.legal.zh.split(/[；;]/)[0] : (r.zhLines[0] || "");
      parts.push({ w: w, zh: line });
      firstLines.push(line || w);
    });
    return { mode: "approx", text: phrase, key: lower, words: parts, zh: firstLines.join(" + ") };
  }

  // dict_extra 按需懒加载
  var extraState = "idle"; // idle | loading | loaded | error
  var extraCbs = [];
  function ensureExtraDict(cb) {
    if (extraState === "loaded" || (window.DICT_EXTRA && Object.keys(window.DICT_EXTRA).length > 100)) {
      extraState = "loaded";
      if (cb) cb(); return;
    }
    if (cb) extraCbs.push(cb);
    if (extraState === "loading") return;
    extraState = "loading";
    var s = document.createElement("script");
    s.src = "data/dict_extra.js";
    s.async = true;
    function finish() {
      var cbs = extraCbs.splice(0);
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    s.onload = function () { extraState = "loaded"; finish(); };
    s.onerror = function () { extraState = "error"; finish(); };
    document.head.appendChild(s);
  }

  // ---------- 词典气泡 #dictPop ----------
  var popOpen = false, popType = "word", popData = null, popRect = null, popCtx = null;
  var popExpanded = false, popTargetKey = "";
  var lastPopOpenedAt = 0;

  function contextForElement(el) {
    if (!el || !el.closest) return null;
    var root = el.closest("[data-ctx-root]") || el.closest(".rd-en, .ct-en, .qz-sentence, .di-example, .cd-en");
    if (!root) return null;
    var txt = (root.textContent || "").replace(/\s+/g, " ").trim();
    return { text: txt, el: root };
  }

  function openWordPop(raw, rect, ctxInfo) {
    var res = lookupWord(raw);
    popType = "word"; popData = res; popRect = rect || null; popCtx = ctxInfo || null;
    popExpanded = false;
    popTargetKey = "w:" + res.word + "|" + res.lemma;
    renderWordPop();
    lastPopOpenedAt = Date.now();
    var pop = $("#dictPop");
    pop.hidden = false; popOpen = true;
    placePop(popRect);

    if (!res.found || (!res.zhLines.length && !res.legal)) {
      var wantKey = popTargetKey;
      ensureExtraDict(function () {
        if (!popOpen || popType !== "word" || popTargetKey !== wantKey) return;
        var again = lookupWord(raw);
        if (again.found && (!res.found || again.zhLines.length)) {
          popData = again;
          renderWordPop();
          placePop(popRect);
        }
      });
    }
  }

  function openPhrasePop(text, rect, ctxInfo) {
    var info = lookupPhrase(text);
    popType = "phrase"; popData = info; popRect = rect || null; popCtx = ctxInfo || null;
    popExpanded = false;
    popTargetKey = "p:" + info.key;
    renderPhrasePop();
    lastPopOpenedAt = Date.now();
    var pop = $("#dictPop");
    pop.hidden = false; popOpen = true;
    placePop(popRect);

    if (info.mode === "approx") {
      var wantKey = popTargetKey;
      ensureExtraDict(function () {
        if (!popOpen || popType !== "phrase" || popTargetKey !== wantKey) return;
        popData = lookupPhrase(text);
        renderPhrasePop();
        placePop(popRect);
      });
    }
  }

  function popContextHTML() {
    if (!popCtx || !popCtx.text) return "";
    var t = popCtx.text;
    var shown = t.length > 180 ? t.slice(0, 180) + "…" : t;
    return '<div class="dp-ctx"><div class="dp-ctx-label">所在句语境</div><div class="dp-ctx-text">' + esc(shown) + '</div>' +
      '<button type="button" class="dp-link-btn" data-dp="locate">定位本段 →</button></div>';
  }

  function renderWordPop() {
    var r = popData;
    var wkey = r.word.toLowerCase();
    var saved = isSaved(wkey);
    var speakTarget = r.lemma || r.word;
    var html = '<div class="dp-top"><div class="dp-word-box"><span class="dp-word">' + esc(r.word) + '</span>' +
      (r.lemma && r.lemma !== r.word ? '<span class="dp-lemma">原形 ' + esc(r.lemma) + '</span>' : '') + '</div>' +
      '<button type="button" class="dp-close" data-dp="close" aria-label="关闭">×</button></div>' +
      '<div class="dp-sub-row">' +
      (r.phonetic ? '<span class="dp-phon">' + esc(r.phonetic) + '</span>' : '') +
      (r.pos ? '<span class="dp-pos">' + esc(r.pos) + '</span>' : '') +
      '<button type="button" class="dp-speak" data-dp="speak" title="朗读">🔊 发音</button></div>';

    if (r.legal) {
      var colls = (r.legal.collocations || []).slice(0, 4);
      html += '<div class="dp-legal"><div class="dp-tag">法律英语词库释义</div><div class="dp-legal-zh">' + esc(r.legal.zh) + '</div>' +
        (r.legal.en ? '<div class="dp-legal-en">' + esc(String(r.legal.en).slice(0, 200)) + (String(r.legal.en).length > 200 ? "…" : "") + '</div>' : '') +
        (colls.length ? '<div class="dp-colls">' + colls.map(function (c) {
          return '<button type="button" class="dp-coll-chip" data-dp-coll="' + esc(c) + '">' + esc(c) + '</button>';
        }).join("") + '</div>' : '') + '</div>';
    }

    if (r.zhLines.length) {
      var lines = popExpanded ? r.zhLines : r.zhLines.slice(0, 4);
      html += '<ol class="dp-zh-list">' + lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ol>";
      if (r.zhLines.length > 4) {
        html += '<button type="button" class="dp-link-btn" data-dp="expand">' +
          (popExpanded ? "收起释义" : "展开全部（共 " + r.zhLines.length + " 条）") + '</button>';
      }
    }

    if (!r.found) {
      var camUrl = "https://dictionary.cambridge.org/dictionary/english/" + encodeURIComponent(r.lemma || r.word);
      html += '<div class="dp-notfound">离线词库暂未收录该词</div>' +
        '<a class="dp-cambridge" href="' + camUrl + '" target="_blank" rel="noopener noreferrer">在剑桥词典查询 ↗</a>';
    }

    if (r.enDef) {
      html += '<details class="dp-en"><summary>英文释义</summary><p>' + esc(r.enDef).replace(/\n/g, "<br>") + "</p></details>";
    }
    html += popContextHTML();
    html += '<div class="dp-actions"><button type="button" class="dp-btn primary' + (saved ? " is-saved" : "") + '" data-dp="save">' +
      (saved ? "已在生词本 ✓" : "加入生词本") + '</button>' +
      '<button type="button" class="dp-btn" data-dp="inpage">本篇查词</button></div>';

    var pop = $("#dictPop");
    pop.innerHTML = html;
    pop.setAttribute("data-speak", speakTarget);
    pop.setAttribute("data-savekey", wkey);
  }

  function renderPhrasePop() {
    var p = popData;
    var saved = isSaved(p.key);
    var html = '<div class="dp-top"><div class="dp-word-box"><span class="dp-word is-phrase">' + esc(p.text) + '</span></div>' +
      '<button type="button" class="dp-close" data-dp="close" aria-label="关闭">×</button></div>' +
      '<div class="dp-sub-row"><span class="dp-pos">短语查询</span><button type="button" class="dp-speak" data-dp="speak">🔊 朗读短语</button></div>';

    if (p.mode === "fixed") {
      html += '<div class="dp-legal"><div class="dp-tag">固定搭配 / 词组释义</div><div class="dp-legal-zh">' + esc(p.zh) + '</div></div>';
    } else {
      html += '<div class="dp-tag dp-tag-muted">逐词参考释义（非固定词组翻译）</div>' +
        '<ul class="dp-parts">' + p.words.map(function (x) {
          return "<li><b>" + esc(x.w) + "</b><span>" + esc(x.zh) + "</span></li>";
        }).join("") + "</ul>" +
        '<div class="dp-approx-sum">' + esc(p.zh) + '</div>';
    }
    html += popContextHTML();
    html += '<div class="dp-actions"><button type="button" class="dp-btn primary' + (saved ? " is-saved" : "") + '" data-dp="save">' +
      (saved ? "已在生词本 ✓" : "加入生词本（词组）") + '</button>' +
      '<button type="button" class="dp-btn" data-dp="inpage">本篇查词</button></div>';

    var pop = $("#dictPop");
    pop.innerHTML = html;
    pop.setAttribute("data-speak", p.text);
    pop.setAttribute("data-savekey", p.key);
  }

  function syncOpenPopSaveBtn() {
    if (!popOpen) return;
    var pop = $("#dictPop");
    var k = pop.getAttribute("data-savekey") || "";
    var btn = pop && $('[data-dp="save"]', pop);
    if (btn) {
      var s = isSaved(k);
      btn.classList.toggle("is-saved", s);
      btn.textContent = s ? "已在生词本 ✓" : (popType === "phrase" ? "加入生词本（词组）" : "加入生词本");
    }
  }

  function placePop(rect) {
    var pop = $("#dictPop");
    if (!pop || pop.hidden) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var pw = pop.offsetWidth || 340, ph = pop.offsetHeight || 300;
    var anchor = rect;
    if (!anchor && popData && popData.word) {
      var el = document.querySelector('.w[data-w="' + cssEscAttr(popData.word) + '"]');
      if (el) anchor = el.getBoundingClientRect();
    }
    if (!anchor) anchor = { left: vw / 2 - 20, right: vw / 2 + 20, top: vh / 3, bottom: vh / 3 + 10 };
    var left = anchor.left + ((anchor.right || anchor.left) - anchor.left) / 2 - pw / 2;
    left = Math.max(10, Math.min(left, vw - pw - 10));
    var top = (anchor.bottom || anchor.top) + 8;
    if (top + ph > vh - 10) top = (anchor.top || 0) - ph - 8;
    if (top < 10) top = Math.max(10, Math.min(vh - ph - 10, vh - ph - 10));
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
  }
  function cssEscAttr(s) { return String(s).replace(/["\\]/g, "\\$&"); }

  function closeDictPop() {
    var pop = $("#dictPop");
    if (pop) pop.hidden = true;
    popOpen = false; popTargetKey = "";
  }

  // 当前生词本来源描述（用于收藏时记录来源）
  function defaultSaveSource() {
    if (activeDoc && currentView === "reading") return "文献阅读：《" + (activeDoc.titleZh || activeDoc.title || activeDoc.id) + "》";
    if (currentView === "clauses") return "合同条款比较台";
    if (currentView === "train") return "实战训练";
    return "点词收藏";
  }

  // ---------- 生词高亮（正文中的 .w） ----------
  function refreshSavedHighlight() {
    var words = state.savedWords.filter(function (w) { return w.indexOf(" ") < 0; });
    var set = {};
    words.forEach(function (w) {
      set[w] = true;
      lemmaCandidates(w).slice(1).forEach(function (l) { set[l] = true; });
    });
    var enable = readerPrefs.hlSaved;
    $$(".w").forEach(function (el) {
      var w = el.getAttribute("data-w") || "";
      var match = false;
      if (enable) {
        if (set[w]) match = true;
        else {
          var cands = lemmaCandidates(w);
          for (var i = 0; i < cands.length && !match; i++) if (set[cands[i]]) match = true;
        }
      }
      el.classList.toggle("w-saved", match);
    });
  }

  // ---------- 文档懒加载 ----------
  var docCache = {}, docWaiters = {};
  function loadDoc(id, cb) {
    if (!id) { if (cb) cb(null); return; }
    if (docCache[id]) { if (cb) cb(docCache[id]); return; }
    if (docWaiters[id]) { if (cb) docWaiters[id].push(cb); return; }
    docWaiters[id] = cb ? [cb] : [];
    var script = document.createElement("script");
    script.src = "data/docs/" + encodeURIComponent(id) + ".js";
    script.async = true;
    var done = false;
    var timer = setTimeout(function () { finish(false); }, 25000);
    function finish(ok) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      var d = ok && window.LEGAL_DOCS ? window.LEGAL_DOCS[id] : null;
      if (d) docCache[id] = d;
      var cbs = docWaiters[id] || [];
      delete docWaiters[id];
      try { if (script.parentNode) script.parentNode.removeChild(script); } catch (e) {}
      cbs.forEach(function (fn) { try { fn(d || null); } catch (e) { console.error(e); } });
    }
    script.onload = function () { finish(true); };
    script.onerror = function () { finish(false); };
    document.head.appendChild(script);
  }

  // ---------- 路由与视图切换 ----------
  var TITLES = {
    cover: "封面", dashboard: "工作台", terms: "法律词库", reading: "法律文献阅览室",
    clauses: "合同条款比较台", cases: "判例研读", writing: "法律写作",
    train: "实战训练", wrongbook: "生词与错题", data: "数据与维护", about: "关于项目"
  };
  var currentView = "cover";

  function parseLocation() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    var v = parts[0] || "cover";
    if (!TITLES[v]) v = "cover";
    return { view: v, param: parts.slice(1).join("/") ? decodeURIComponent(parts.slice(1).join("/")) : "" };
  }

  function go(id, sub) {
    if (!TITLES[id]) id = "cover";
    var target = "#" + id + (sub ? "/" + encodeURIComponent(sub) : "");
    if (location.hash === target) {
      applyRoute(id, sub || "");
    } else {
      location.hash = target; // 触发 hashchange -> applyRoute
    }
  }

  function applyRoute(id, sub) {
    currentView = id;
    closeDictPop();
    closeContentDrawer();
    $$(".view").forEach(function (v) { v.classList.remove("active"); });
    var target = document.getElementById("view-" + id);
    if (target) target.classList.add("active");
    $$(".nav-item").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === id); });
    setText("#crumbCurrent", TITLES[id] || id);
    var sb = $("#sidebar"); if (sb) sb.classList.remove("open");

    if (id !== "reading") {
      // 离开阅览室时重置滚动位置与文档定位监听（activeDocId 保留缓存即可）
      window.scrollTo(0, 0);
    }
    if (id === "cover") renderCover();
    else if (id === "dashboard") renderDashboard();
    else if (id === "terms") renderTerms();
    else if (id === "reading") {
      if (sub) openDocInReader(sub);
      else showShelf();
    } else if (id === "clauses") renderClauses();
    else if (id === "cases") renderCases();
    else if (id === "train") refreshTrainSide();
    else if (id === "wrongbook") renderWrongbook();
  }

  window.__go = go;
  window.loadDoc = loadDoc;
  window.__reader = { lookupWord: lookupWord, lookupPhrase: lookupPhrase, tokenizeHTML: tokenizeHTML };

  // 供条款台/训练跳转到具体文档段落
  function openDocContext(docId, secIndex, paraIndex) {
    if (secIndex != null) {
      try {
        sessionStorage.setItem("legalease_pending_loc", JSON.stringify({
          docId: docId, secIndex: secIndex, paraIndex: paraIndex || 0
        }));
      } catch (e) {}
    }
    if (currentView === "reading" && activeDocId === docId && location.hash === "#reading/" + encodeURIComponent(docId)) {
      consumePendingLoc(docId);
    } else {
      go("reading", docId);
    }
  }
  window.openDocContext = openDocContext;

  function consumePendingLoc(docId) {
    try {
      var raw = sessionStorage.getItem("legalease_pending_loc");
      if (!raw) return;
      var loc = JSON.parse(raw);
      if (!loc || loc.docId !== docId) return;
      sessionStorage.removeItem("legalease_pending_loc");
      setTimeout(function () { scrollToSectionPara(loc.secIndex, loc.paraIndex); }, 60);
    } catch (e) {}
  }

  function scrollToSectionPara(secIndex, paraIndex) {
    var el = null;
    if (secIndex != null && paraIndex != null) el = $("#rd-p-" + secIndex + "-" + paraIndex);
    if (!el && secIndex != null) el = $("#rd-sec-" + secIndex);
    if (!el) { toast("未找到对应段落位置"); return; }
    scrollToWithOffset(el);
    flashEl(el);
  }

  function stickyOffset() {
    var topbar = $(".topbar");
    var h = topbar ? topbar.offsetHeight : 56;
    var rdt = $("#rdTopbar");
    if (rdt && currentView === "reading" && activeDocId) h += rdt.offsetHeight;
    return h + 12;
  }
  function scrollToWithOffset(el) {
    var y = window.pageYOffset + el.getBoundingClientRect().top - stickyOffset();
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }
  function flashEl(el) {
    el.classList.remove("flash-hl");
    void el.offsetWidth;
    el.classList.add("flash-hl");
    setTimeout(function () { el.classList.remove("flash-hl"); }, 1800);
  }

  // ---------- 封面与工作台 ----------
  function moduleList() {
    var di = docsIndex();
    var ct = window.CLAUSE_TOPICS || [];
    var nc = di.filter(function (d) { return d.kind === "case"; }).length;
    return [
      { idx: "01", zh: "法律词库", en: "Legal Terminology", desc: "110 条核心法律英语术语，含音标、法律义项、搭配、来源例句与详情检索。", live: vocab.length > 0, nav: "terms" },
      { idx: "02", zh: "法律文献阅览室", en: "Library & Reader", desc: "完整英文合同、国际条约与判例长文逐段对照，点词查义、旁注解析与生词高亮。", live: di.length > 0, nav: "reading" },
      { idx: "03", zh: "合同条款比较台", en: "Clause Comparison", desc: "同一法律主题下并置多家真实企业合同条款全文，比较起草差异并回跳原文。", live: ct.length > 0, nav: "clauses" },
      { idx: "04", zh: "判例研读", en: "Case Law Reading", desc: "从五步法要点导读进入判决书英文原文，支持上下文检索与逐词词典查询。", live: nc > 0, nav: "cases" },
      { idx: "05", zh: "实战训练与生词本", en: "Practice & Wordbook", desc: "源自真实文本的语境词义、逻辑连接词与条款逻辑题库，配生词收藏与错题重练。", live: true, nav: "train" }
    ];
  }
  function bindGoto(root) {
    $$("[data-goto]", root || document).forEach(function (b) {
      if (b.__boundGoto) return;
      b.__boundGoto = true;
      b.addEventListener("click", function (e) { e.preventDefault(); go(b.getAttribute("data-goto")); });
    });
  }
  function renderCover() {
    var di = docsIndex();
    var facts = [
      { n: vocab.length, label: "法律英语核心术语" },
      { n: di.length, label: "全文合同/条约/判例" },
      { n: (window.CLAUSE_TOPICS || []).length, label: "条款对比主题" },
      { n: (window.QUIZ_BANK || []).length, label: "实战题库原句题" }
    ];
    setHTML("#coverFacts", facts.map(function (x) {
      return '<div class="cf-item"><span class="cf-num">' + fmtNum(x.n) + '</span><span class="cf-label">' + esc(x.label) + "</span></div>";
    }).join(""));
    setHTML("#coverToc", moduleList().map(function (m) {
      return '<li class="ct-item is-link" data-goto="' + m.nav + '">' +
        '<span class="ct-num">' + m.idx + '</span>' +
        '<span class="ct-body"><span class="ct-name">' + m.zh + '</span>' +
        '<span class="ct-en">' + m.en + '</span>' +
        '<span class="ct-desc">' + m.desc + '</span></span>' +
        '<span class="ct-state' + (m.live ? " live" : "") + '">' + (m.live ? "已开放" : "数据更新中") + "</span></li>";
    }).join(""));
    bindGoto($("#coverToc"));
  }
  function renderDashboard() {
    setText("#statTotal", vocab.length);
    setText("#statDocs", docsIndex().length);
    setText("#statTopics", (window.CLAUSE_TOPICS || []).length);
    setText("#statSaved", state.savedWords.length);
    setText("#noteTotal", vocab.length);
    setText("#dashSavedCount", state.savedWords.length);
    var attempts = 0;
    Object.keys(state.quizStats || {}).forEach(function (k) {
      var s = state.quizStats[k]; attempts += (s.right || 0) + (s.wrong || 0);
    });
    setText("#dashQuizStat", attempts);
    setText("#contentScaleNote", "当前阅览室已收录 " + docsIndex().length + " 篇全文文献，跨合同对比主题 " +
      (window.CLAUSE_TOPICS || []).length + " 个，实战题库 " + (window.QUIZ_BANK || []).length + " 题，法律核心词库 " + vocab.length + " 条。");

    setHTML("#moduleList", moduleList().map(function (m) {
      return '<div class="module-row clickable" data-goto="' + m.nav + '">' +
        '<div class="mr-idx">' + m.idx + '</div>' +
        '<div class="mr-main"><h3><span class="mr-en">' + m.en + '</span>' + m.zh + '</h3><p>' + m.desc + '</p></div>' +
        '<div class="mr-side"><span class="mr-state ' + (m.live ? "live" : "soon") + '">' + (m.live ? "已开放" : "数据更新中") +
        '</span><span class="mr-arrow">→</span></div></div>';
    }).join(""));
    bindGoto($("#moduleList"));
    renderMastery($("#masteryBars"));
  }
  function levelOf(id) {
    var p = state.progress[id];
    if (!p) return "new";
    if (p.level >= 3) return "mastered";
    if (p.level >= 1) return "learning";
    return "new";
  }
  function renderMastery(el) {
    if (!el) return;
    var counts = { new: 0, learning: 0, mastered: 0 };
    vocab.forEach(function (v) { counts[levelOf(v.id)]++; });
    var total = Math.max(vocab.length, 1);
    var rows = [
      { key: "new", label: "未学习术语", n: counts.new },
      { key: "learning", label: "学习中术语", n: counts.learning },
      { key: "mastered", label: "已掌握术语", n: counts.mastered }
    ];
    el.innerHTML = rows.map(function (r) {
      var w = Math.round(r.n / total * 100);
      return '<div class="mastery-row"><span>' + r.label + '</span><div class="mastery-track"><div class="mastery-fill ' +
        r.key + '" style="width:' + w + '%"></div></div><b>' + r.n + "</b></div>";
    }).join("");
  }

  // ---------- 01 法律词库（保留 110 词列表与抽屉详情） ----------
  var currentCat = "all", searchTerm = "", sortMode = "default", selectedId = null;
  function catName(code) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].code === code) return CATEGORIES[i].zh;
    return code || "综合";
  }
  function renderTermCats() {
    var html = '<div class="tc-title">法律领域</div>' +
      '<div class="tc-item' + (currentCat === "all" ? " active" : "") + '" data-cat="all">全部术语 <span class="tc-n">' + vocab.length + "</span></div>" +
      CATEGORIES.map(function (c) {
        var n = vocab.filter(function (v) { return v.id && v.id.indexOf(c.code) === 0; }).length;
        return '<div class="tc-item' + (currentCat === c.code ? " active" : "") + '" data-cat="' + esc(c.code) + '">' +
          esc(c.zh) + ' <span class="tc-n">' + n + "</span></div>";
      }).join("");
    setHTML("#termCats", html);
    $$("#termCats .tc-item").forEach(function (el) {
      el.addEventListener("click", function () { currentCat = el.getAttribute("data-cat"); renderTerms(); });
    });
  }
  function filteredVocab() {
    var q = searchTerm.toLowerCase();
    var list = vocab.filter(function (v) {
      if (!(currentCat === "all" || (v.id && v.id.indexOf(currentCat) === 0))) return false;
      if (!q) return true;
      var hay = [v.term, v.zh, v.en, v.example, v.ipa, (v.collocations || []).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (sortMode === "az") list.sort(function (a, b) { return a.term.localeCompare(b.term); });
    else if (sortMode === "zh") list.sort(function (a, b) { return (a.zh || "").localeCompare(b.zh || "", "zh-CN"); });
    return list;
  }
  function termItemHTML(v) {
    return '<button class="term-item' + (selectedId === v.id ? " active" : "") + '" data-id="' + esc(v.id) + '">' +
      '<div class="ti-term">' + esc(v.term) + '</div><div class="ti-zh">' + esc(v.zh) + '</div>' +
      '<div class="ti-meta"><span class="ti-cat">' + esc(v.category || catName((v.id || "").slice(0, 2))) + "</span></div></button>";
  }
  function renderTerms() {
    renderTermCats();
    var list = filteredVocab();
    setText("#termResultCount", "显示 " + list.length + " / " + vocab.length + " 条术语");
    setHTML("#termList", list.map(termItemHTML).join(""));
    var empty = $("#termEmpty"); if (empty) empty.hidden = list.length > 0;
    $$("#termList .term-item").forEach(function (b) {
      b.addEventListener("click", function () { selectTerm(b.getAttribute("data-id")); });
    });
    if (selectedId) showDetail(selectedId);
  }
  function selectTerm(id) {
    selectedId = id;
    $$("#termList .term-item").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-id") === id); });
    showDetail(id);
    var tw = $("#termWorkbench");
    if (tw && window.innerWidth <= 980) tw.classList.add("detail-open");
  }
  function detailInnerHTML(v, inDrawer) {
    var colls = v.collocations || [];
    var saved = isSaved(v.term.toLowerCase());
    return '<div class="detail-inner">' +
      (inDrawer ? "" : '<button class="detail-back" id="detailBack">← 返回列表</button>') +
      '<div class="di-cat">' + esc(v.category || catName((v.id || "").slice(0, 2))) + " · " + esc(v.id) + '</div>' +
      '<div class="di-term">' + esc(v.term) + '</div>' +
      '<div class="di-ipa">' + esc(v.ipa || "") + " <em>" + esc(v.pos || "") + "</em></div>" +
      '<div class="di-zh">' + esc(v.zh) + '</div>' +
      '<div class="di-sec"><h4>English Definition</h4><div class="cd-text di-click-en" data-ctx-root="1">' + tokenizeHTML(v.en) + '</div></div>' +
      (colls.length ? '<div class="di-sec"><h4>常见搭配</h4><div class="di-coll">' + colls.map(function (c) {
        return '<button type="button" class="kt-chip" data-kt="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("") + '</div></div>' : "") +
      (v.example ? '<div class="di-sec"><h4>例句 · ' + (v.exampleType === "Source Quote" ? "原文引用" : "教学示例") + '</h4>' +
        '<div class="di-example"><div class="en di-click-en" data-ctx-root="1">' + tokenizeHTML(v.example) + '</div>' +
        (v.exampleZh ? '<div class="zh">' + esc(v.exampleZh) + '</div>' : "") + "</div></div>" : "") +
      '<div class="di-meta"><div>法律体系：<b>' + esc(v.legalSystem || "—") + '</b></div>' +
      '<div>来源：<b>' + esc(String(v.source || "—").slice(0, 300)) + '</b></div></div>' +
      '<div class="di-actions"><button class="btn-solid btn-sm" data-save-term="' + esc(v.term.toLowerCase()) + '">' +
      (saved ? "已在生词本 ✓（点击移除）" : "加入生词本") + "</button></div></div>";
  }
  function showDetail(id) {
    var v = vocab.filter(function (x) { return x.id === id; })[0];
    if (!v) return;
    setHTML("#termDetail", detailInnerHTML(v, false));
    on("#detailBack", "click", function () { var tw = $("#termWorkbench"); if (tw) tw.classList.remove("detail-open"); });
  }
  function openDrawer(id) {
    var v = vocab.filter(function (x) { return x.id === id; })[0];
    if (!v) return;
    setHTML("#drawerBody", detailInnerHTML(v, true));
    var panel = $("#wordDrawer .drawer-panel");
    if (panel) panel.classList.remove("is-content");
    var wd = $("#wordDrawer"); if (wd) wd.hidden = false;
  }
  function closeContentDrawer() {
    var wd = $("#wordDrawer"); if (wd) wd.hidden = true;
    var panel = $("#wordDrawer .drawer-panel");
    if (panel) panel.classList.remove("is-content");
  }

  // ---------- 02 法律文献阅览室 ----------
  var shelf = { kind: "all", cat: "", q: "", sort: "default" };
  var activeDoc = null, activeDocId = null;
  var asideTab = "notes";
  var readerPrefs = { mode: "parallel", hlSaved: false };
  try {
    var mSaved = localStorage.getItem("legalease_rd_mode");
    if (mSaved === "parallel" || mSaved === "en" || mSaved === "zh") readerPrefs.mode = mSaved;
    readerPrefs.hlSaved = localStorage.getItem("legalease_rd_hl_saved") === "1";
  } catch (e) {}
  var rdSearch = { q: "", marks: [], idx: -1 };
  var currentSecIndex = -1;
  var docWordSet = null, docFullEnLower = "";

  function renderShelf() {
    showShelfDOM(true);
    var di = docsIndex();
    // 二级分类下拉
    var cats = [];
    di.forEach(function (d) { if (d.category && cats.indexOf(d.category) < 0) cats.push(d.category); });
    var catSel = $("#shelfCategory");
    if (catSel) {
      var cur = shelf.cat;
      catSel.innerHTML = '<option value="">全部主题分类</option>' + cats.map(function (c) {
        return '<option value="' + esc(c) + '"' + (c === cur ? " selected" : "") + ">" + esc(c) + "</option>";
      }).join("");
      catSel.value = cats.indexOf(shelf.cat) >= 0 ? shelf.cat : "";
    }

    var q = shelf.q.toLowerCase();
    var list = di.filter(function (d) {
      if (shelf.kind !== "all" && d.kind !== shelf.kind) return false;
      if (shelf.cat && d.category !== shelf.cat) return false;
      if (!q) return true;
      var hay = [d.id, d.title, d.titleZh, d.subtitle, d.introZh, d.source, d.category, d.jurisdiction].join(" ").toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (shelf.sort === "words-desc") list.sort(function (a, b) { return (b.wordCount || 0) - (a.wordCount || 0); });
    else if (shelf.sort === "words-asc") list.sort(function (a, b) { return (a.wordCount || 0) - (b.wordCount || 0); });
    else if (shelf.sort === "year-desc") list.sort(function (a, b) { return (Number(b.year) || 0) - (Number(a.year) || 0); });

    setText("#shelfCount", "显示 " + list.length + " / " + di.length + " 篇");
    $$("#shelfKindTabs .seg").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-kind") === shelf.kind); });
    var clearB = $("#shelfSearchClear"); if (clearB) clearB.classList.toggle("show", !!shelf.q);

    var html = list.map(function (d) {
      var kindLabel = KIND_ZH[d.kind] || d.kind || "文献";
      var intro = d.introZh || "";
      if (intro.length > 110) intro = intro.slice(0, 110) + "…";
      var metaBits = [d.jurisdiction, d.year, d.category].filter(Boolean).join(" · ");
      return '<article class="shelf-row" data-doc-id="' + esc(d.id) + '" tabindex="0" role="button" aria-label="阅读 ' + esc(d.titleZh || d.title) + '">' +
        '<div class="sr-main">' +
          '<div class="sr-tags"><span class="sr-kind k-' + esc(d.kind) + '">' + esc(kindLabel) + '</span>' +
          '<span class="sr-level">' + esc(d.level || "") + '</span><span class="sr-id">' + esc(d.id) + '</span></div>' +
          '<div class="sr-title-zh">' + esc(d.titleZh || d.title) + '</div>' +
          '<div class="sr-title-en">' + esc(d.title) + '</div>' +
          (d.subtitle ? '<div class="sr-subtitle">' + esc(d.subtitle) + '</div>' : "") +
          (intro ? '<p class="sr-intro">' + esc(intro) + '</p>' : "") +
        '</div>' +
        '<div class="sr-side">' +
          '<div class="sr-meta">' + esc(metaBits) + '</div>' +
          '<div class="sr-nums"><span>' + fmtNum(d.wordCount) + ' 词</span><span>' + (d.secCount != null ? d.secCount : "—") + ' Sections</span></div>' +
          '<span class="sr-go">开始阅读 →</span>' +
        '</div></article>';
    }).join("");
    setHTML("#shelfList", html);
    var se = $("#shelfEmpty"); if (se) se.hidden = list.length > 0 || di.length === 0;
    if (!di.length) setHTML("#shelfList", '<div class="empty-note">文献索引正在整理发布中，稍后刷新即可浏览完整合同、条约与判例。</div>');

    $$("#shelfList .shelf-row").forEach(function (row) {
      row.addEventListener("click", function () { go("reading", row.getAttribute("data-doc-id")); });
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go("reading", row.getAttribute("data-doc-id")); }
      });
    });
  }
  function showShelfDOM(show) {
    var sv = $("#shelfView"), dr = $("#docReader");
    if (sv) sv.hidden = !show;
    if (dr) dr.hidden = show;
  }
  function showShelf() {
    activeDocId = null; activeDoc = null;
    showShelfDOM(true);
    closeMobilePanels();
    renderShelf();
  }

  function openDocInReader(id) {
    showShelfDOM(false);
    var sv = $("#shelfView"); if (sv) sv.hidden = true;
    activeDocId = id; activeDoc = null;
    clearDocSearchDOM();
    setHTML("#rdDocHead", ""); setHTML("#rdSections", ""); setHTML("#rdToc", "");
    setHTML("#rdTopTitle", "正在载入…");
    var st = $("#rdStatus");
    if (st) { st.hidden = false; st.textContent = "正在载入全文…"; }
    var ws = $("#rdWorkspace"); if (ws) ws.hidden = true;

    loadDoc(id, function (doc) {
      if (activeDocId !== id || currentView !== "reading") return;
      if (!doc) {
        if (st) { st.hidden = false; st.textContent = "文档载入失败，请刷新重试"; }
        setHTML("#rdTopTitle", id + " 载入失败");
        return;
      }
      activeDoc = doc;
      if (st) st.hidden = true;
      if (ws) ws.hidden = false;
      buildDocWordIndex(doc);
      renderDocHead(doc);
      renderDocToc(doc);
      renderDocSections(doc);
      renderAside();
      applyReaderMode(readerPrefs.mode, true);
      applyFontSize(state.rdFont || 1);
      var hl = $("#rdHighlightSaved"); if (hl) hl.checked = !!readerPrefs.hlSaved;
      var url = safeUrl(doc.sourceUrl), link = $("#rdTopLink");
      setText("#rdTopTitle", doc.titleZh || doc.title || id);
      if (link) {
        if (url) { link.href = url; link.hidden = false; } else link.hidden = true;
      }
      // 窄屏默认收起侧栏抽屉
      var narrow = window.innerWidth <= 1180;
      ws.classList.toggle("toc-open", false);
      ws.classList.toggle("aside-open", !narrow);
      ws.classList.toggle("desk-no-toc", false);
      ws.classList.toggle("desk-no-aside", narrow);
      updateBackdrop();

      window.scrollTo(0, 0);
      consumePendingLoc(id);
      refreshSavedHighlight();
    });
  }

  function buildDocWordIndex(doc) {
    docWordSet = {}; docFullEnLower = [];
    (doc.sections || []).forEach(function (s) {
      (s.paragraphs || []).forEach(function (p) {
        var en = p.en || "";
        docFullEnLower.push(en.toLowerCase());
        (en.toLowerCase().match(/[a-z]+(?:[-'][a-z]+)*/g) || []).forEach(function (w) { docWordSet[w] = true; });
      });
    });
    docFullEnLower = docFullEnLower.join("\n");
  }

  function renderDocHead(doc) {
    var meta = [KIND_ZH[doc.kind] || doc.kind, doc.category, doc.jurisdiction, doc.year, doc.level,
      doc.wordCount ? fmtNum(doc.wordCount) + " 英文词" : "", (doc.sections || []).length + " 个 Section"].filter(Boolean).join(" · ");
    var html = '<div class="rdh-kicker">' + esc(meta) + '</div>' +
      '<h1 class="rdh-title-zh">' + esc(doc.titleZh || doc.title) + '</h1>' +
      (doc.titleZh && doc.title ? '<div class="rdh-title-en">' + esc(doc.title) + '</div>' : "") +
      (doc.subtitle ? '<div class="rdh-subtitle">' + esc(doc.subtitle) + '</div>' : "") +
      '<div class="rdh-source"><div><b>来源说明：</b>' + esc(doc.source || "—") + '</div>' +
      (doc.zhSource ? '<div><b>中文文本：</b>' + esc(doc.zhSource) + '</div>' : "") +
      (safeUrl(doc.sourceUrl) ? '<div>' + urlHTML(doc.sourceUrl, "rm-url", "查看原始出处 ↗") + '</div>' : "") + '</div>' +
      (doc.introZh ? '<div class="rdh-intro"><span class="rdh-intro-label">导读</span><p>' + esc(doc.introZh) + '</p></div>' : "");

    if (doc.caseBrief && typeof doc.caseBrief === "object") {
      var cb = doc.caseBrief;
      var rows = [
        ["案件事实", "Facts", cb.factsZh], ["争议焦点", "Issues", cb.issuesZh],
        ["裁判结果", "Holding", cb.holdingZh], ["法律规则", "Rule", cb.ruleZh],
        ["研究意义", "Significance", cb.significanceZh]
      ].filter(function (r) { return r[2]; });
      if (rows.length) {
        html += '<div class="case-brief" id="caseBriefBox"><div class="cb-head">案例要点导读 · CASE BRIEF</div><table class="cb-table"><tbody>' +
          rows.map(function (r) {
            return '<tr><th>' + esc(r[0]) + '<span>' + r[1] + '</span></th><td>' + esc(r[2]) + '</td></tr>';
          }).join("") + '</tbody></table></div>';
      }
    }

    var kts = arr(doc.keyTerms).slice(0, 60);
    if (kts.length) {
      html += '<div class="rdh-kt"><div class="rdh-kt-label">核心术语（点击查义）</div><div class="kt-cloud">' +
        kts.map(function (t) {
          var s = typeof t === "string" ? t : (t.term || "");
          return s ? '<button type="button" class="kt-chip" data-kt="' + esc(s) + '">' + esc(s) + "</button>" : "";
        }).join("") + '</div></div>';
    }
    setHTML("#rdDocHead", html);
  }

  function renderDocToc(doc) {
    var html = "";
    if (doc.kind === "case" || doc.caseBrief) {
      setHTML("#rdBriefJumpWrap", '<button type="button" class="toc-brief-btn" id="rdBriefJumpBtn">☰ 案例要点 brief</button>');
      on("#rdBriefJumpBtn", "click", function () {
        var target = $("#caseBriefBox") || $("#rdDocHead");
        if (target) { scrollToWithOffset(target); flashEl(target); }
      });
    } else {
      setHTML("#rdBriefJumpWrap", "");
    }
    var lastChap = null;
    html += (doc.sections || []).map(function (s, i) {
      var chapHtml = "";
      if (s.chapter && s.chapter !== lastChap) { lastChap = s.chapter; chapHtml = '<div class="toc-chapter">' + esc(s.chapter) + "</div>"; }
      var zh = s.headingZh || "", en = s.headingEn || "";
      return chapHtml + '<button type="button" class="toc-item lvl-' + (s.level || 1) + '" data-goto-sec="' + i + '">' +
        '<span class="toc-num">' + esc(s.num || (i + 1)) + '</span>' +
        '<span class="toc-txt"><span class="toc-zh">' + esc(zh || en || "（正文）") + '</span>' +
        (zh && en ? '<span class="toc-en">' + esc(en) + '</span>' : "") + "</span></button>";
    }).join("");
    setHTML("#rdToc", html);
  }

  function renderDocSections(doc) {
    // 索引 highlights 到对应段落
    var hlMap = {};
    arr(doc.highlights).forEach(function (h, idx) {
      var key = h.secIndex + "_" + h.paraIndex;
      (hlMap[key] || (hlMap[key] = [])).push(idx);
    });
    var html = "";
    if (readerPrefs.mode === "parallel") {
      html += '<div class="rd-col-bar"><span>英文原文 ENGLISH</span><span>中文参考译文 CHINESE</span></div>';
    }
    (doc.sections || []).forEach(function (s, si) {
      var zh = s.headingZh || "", en = s.headingEn || "";
      html += '<section class="rd-sec lvl-' + (s.level || 1) + '" id="rd-sec-' + si + '" data-sec="' + si + '">' +
        '<div class="rd-sec-head" id="rd-sech-' + si + '"><span class="sec-num">' + esc(s.num || "") + '</span><div class="sec-h-txt">' +
        '<h3 class="sec-h-zh">' + esc(zh || en) + '</h3>' +
        (zh && en ? '<div class="sec-h-en">' + esc(en) + '</div>' : "") + '</div></div>' +
        '<div class="rd-sec-body">';
      (s.paragraphs || []).forEach(function (p, pi) {
        var hIdxs = hlMap[si + "_" + pi] || [];
        var notesBtns = hIdxs.map(function (hi) {
          return '<button type="button" class="margin-note-btn" data-hl="' + hi + '" title="查看本段重点解析">旁注 ' + (hi + 1) + '</button>';
        }).join("");
        html += '<div class="rd-pair" id="rd-p-' + si + '-' + pi + '" data-sec="' + si + '" data-para="' + pi + '">' +
          '<div class="rd-cell rd-en" data-ctx-root="1"><div class="rd-cell-top"><span class="p-tag">第 ' + (pi + 1) + ' 段 EN</span>' + notesBtns + '</div>' +
          '<div class="rd-p-en">' + tokenizeHTML(p.en) + '</div></div>' +
          '<div class="rd-cell rd-zh"><div class="rd-cell-top"><span class="p-tag">译文 · 第 ' + (pi + 1) + ' 段</span></div>' +
          '<div class="rd-p-zh">' + esc(p.zh || "") + '</div></div></div>';
      });
      html += "</div></section>";
    });
    setHTML("#rdSections", html);
    setHTML("#rdDocFoot", '<div class="rd-end-note">—— 全文完 · ' + esc(doc.titleZh || doc.title || "") + ' ——</div>');
  }

  function applyReaderMode(mode, save) {
    readerPrefs.mode = mode;
    var ws = $("#rdWorkspace");
    if (ws) {
      ws.classList.remove("mode-parallel", "mode-en", "mode-zh");
      ws.classList.add("mode-" + mode);
    }
    $$("#rdModeSeg .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-mode") === mode); });
    if (save) { try { localStorage.setItem("legalease_rd_mode", mode); } catch (e) {} }
  }
  function applyFontSize(size) {
    state.rdFont = Math.max(0, Math.min(2, Number(size) || 0));
    var ws = $("#rdWorkspace");
    if (ws) ws.setAttribute("data-font", state.rdFont);
    setText("#rdFontHint", "字号 " + (state.rdFont + 1) + "/3");
    saveState();
  }

  function renderAside() {
    if (!activeDoc) return;
    var tabs = $$("#rdAsideTabs .atab");
    tabs.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-atab") === asideTab); });
    ["notes", "terms", "saved"].forEach(function (t) {
      var el = $("#rdTab" + t.charAt(0).toUpperCase() + t.slice(1));
      if (el) el.hidden = (t !== asideTab);
    });

    // 本段解析（当前节解析排前并标记，其余按顺序在后）
    var notes = arr(activeDoc.highlights);
    var order = notes.map(function (h, i) { return { h: h, i: i }; }).sort(function (a, b) {
      var ac = a.h.secIndex === currentSecIndex ? 0 : 1, bc = b.h.secIndex === currentSecIndex ? 0 : 1;
      return ac - bc || a.i - b.i;
    });
    var nHtml = notes.length ? order.map(function (o) {
      var h = o.h;
      var sec = (activeDoc.sections || [])[h.secIndex] || {};
      var topicZh = TOPIC_ZH[h.topic] || h.topic || "";
      return '<div class="rd-hl-card' + (h.secIndex === currentSecIndex ? " in-current-sec" : "") + '" data-hl-card="' + o.i + '">' +
        '<div class="rd-hl-top"><span class="rd-hl-loc">' + esc((sec.num ? "Sec. " + sec.num + " · " : "") + (sec.headingZh || sec.headingEn || "第" + (Number(h.secIndex) + 1) + "节")) + '</span>' +
        (h.secIndex === currentSecIndex ? '<span class="rd-hl-cur">当前节</span>' : "") + '</div>' +
        '<div class="rd-hl-label">' + esc(h.label || "") + (topicZh ? ' <em class="rd-hl-topic">' + esc(topicZh) + '</em>' : "") + '</div>' +
        '<p class="rd-hl-point">' + esc(h.pointZh || "") + '</p>' +
        '<button type="button" class="dp-link-btn" data-hl-goto="' + o.i + '">定位原文 →</button></div>';
    }).join("") : '<div class="rd-empty">本篇暂无重点条款解析。</div>';
    setHTML("#rdTabNotes", nHtml);

    var kts = arr(activeDoc.keyTerms).slice(0, 60);
    setHTML("#rdTabTerms", kts.length ? '<div class="kt-cloud pad12">' + kts.map(function (t) {
      var s = typeof t === "string" ? t : (t.term || "");
      return s ? '<button type="button" class="kt-chip" data-kt="' + esc(s) + '">' + esc(s) + "</button>" : "";
    }).join("") + '</div><p class="rd-panel-tip">点击任一术语即可弹出词典气泡查看释义与发音。</p>' : '<div class="rd-empty">本篇暂无核心术语列表。</div>');

    // 生词标记：本篇正文中出现的已收藏词
    var inDoc = state.savedWords.filter(function (w) {
      if (w.indexOf(" ") >= 0) return docFullEnLower.indexOf(w) >= 0;
      return docWordSet && docWordSet[w];
    });
    var sHtml = '<div class="rd-saved-head">生词本收藏：<b>' + state.savedWords.length + '</b> 个（其中出现在本篇正文的 ' + inDoc.length + ' 个）</div>';
    sHtml += (inDoc.length || state.savedWords.length) ? state.savedWords.slice().reverse().map(function (w) {
      var r = lookupWord(w);
      var inHere = w.indexOf(" ") >= 0 ? docFullEnLower.indexOf(w) >= 0 : (docWordSet && docWordSet[w]);
      return '<div class="rd-saved-item"><button type="button" class="rd-saved-w" data-saved-pop="' + esc(w) + '">' + esc(w) + '</button>' +
        '<div class="rd-saved-zh">' + esc(r.legal ? r.legal.zh : (r.zhLines[0] || "点击查看释义")) + '</div>' +
        '<div class="rd-saved-foot">' + (inHere ? '<span class="tag-yes">本篇出现</span>' : '<span class="tag-dim">本篇未直接出现</span>') +
        '<button type="button" class="dp-link-btn danger" data-unsave="' + esc(w) + '">移出</button></div></div>';
    }).join("") : '<div class="rd-empty">还没有生词标记。单击正文英文单词，在气泡里点击「加入生词本」即可收藏。</div>';
    setHTML("#rdTabSaved", sHtml);
    refreshSavedHighlight();
  }

  function setAsideTab(t) {
    asideTab = t;
    renderAside();
    var ws = $("#rdWorkspace");
    if (ws && !asideTabVisibleOnDesktop()) openAsidePanel();
  }
  function asideTabVisibleOnDesktop() {
    var ws = $("#rdWorkspace");
    return ws && window.innerWidth > 1180 && ws.classList.contains("aside-open") && !ws.classList.contains("desk-no-aside");
  }
  function openAsidePanel() {
    var ws = $("#rdWorkspace");
    if (!ws) return;
    if (window.innerWidth <= 1180) {
      ws.classList.add("aside-open");
      ws.classList.remove("toc-open");
    } else {
      ws.classList.add("aside-open");
      ws.classList.remove("desk-no-aside");
    }
    updateBackdrop();
  }
  function openTocPanel() {
    var ws = $("#rdWorkspace");
    if (!ws) return;
    if (window.innerWidth <= 1180) {
      ws.classList.add("toc-open");
      ws.classList.remove("aside-open");
    } else {
      ws.classList.remove("desk-no-toc");
    }
    updateBackdrop();
  }
  function closeMobilePanels() {
    var ws = $("#rdWorkspace");
    if (ws) ws.classList.remove("toc-open", "aside-open");
    updateBackdrop();
  }
  function updateBackdrop() {
    var ws = $("#rdWorkspace"), bd = $("#rdPanelBackdrop");
    if (!ws || !bd) return;
    var open = (ws.classList.contains("toc-open") || ws.classList.contains("aside-open")) && window.innerWidth <= 1180;
    bd.hidden = !open;
  }

  // 滚动监听：高亮当前 Section
  var scrollTicking = false;
  function onWindowScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      scrollTicking = false;
      if (currentView !== "reading" || !activeDoc) return;
      var secs = $$("#rdSections .rd-sec");
      if (!secs.length) return;
      var cut = stickyOffset() + 40, cur = 0;
      for (var i = 0; i < secs.length; i++) {
        if (secs[i].getBoundingClientRect().top <= cut) cur = i; else break;
      }
      if (cur !== currentSecIndex) {
        currentSecIndex = cur;
        $$("#rdToc .toc-item").forEach(function (t) {
          var onCur = Number(t.getAttribute("data-goto-sec")) === cur;
          t.classList.toggle("active", onCur);
          if (onCur) {
            var list = $("#rdToc");
            if (list && list.offsetParent !== null) {
              var rel = t.offsetTop - list.offsetTop;
              if (rel < list.scrollTop || rel > list.scrollTop + list.clientHeight - 50) {
                list.scrollTop = Math.max(0, rel - 60);
              }
            }
          }
        });
        $$("#rdTabNotes .rd-hl-card").forEach(function (c) {
          var hi = Number(c.getAttribute("data-hl-card"));
          var h = (activeDoc.highlights || [])[hi];
          c.classList.toggle("in-current-sec", !!(h && h.secIndex === cur));
        });
      }
    });
  }

  // 文档内搜索（<mark class="doc-hit">）
  function clearDocSearchDOM() {
    var root = $("#rdSections");
    if (!root) { rdSearch.marks = []; rdSearch.idx = -1; return; }
    $$("mark.doc-hit", root).forEach(function (mk) {
      var parent = mk.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mk.textContent), mk);
      parent.normalize();
    });
    rdSearch.marks = []; rdSearch.idx = -1;
    setText("#rdSearchCount", "0/0");
  }
  function runDocSearch(query, jumpToFirst) {
    clearDocSearchDOM();
    rdSearch.q = String(query || "");
    if (!rdSearch.q) return;
    var root = $("#rdSections");
    if (!root) return;
    var needle = rdSearch.q.toLowerCase();
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNodes = [], n;
    while ((n = walker.nextNode())) textNodes.push(n);
    textNodes.forEach(function (node) {
      var txt = node.nodeValue, low = txt.toLowerCase();
      var pos = 0, idx, cursor = 0, frag = null;
      while ((idx = low.indexOf(needle, pos)) >= 0) {
        if (!frag) frag = document.createDocumentFragment();
        if (idx > cursor) frag.appendChild(document.createTextNode(txt.slice(cursor, idx)));
        var end = idx + needle.length;
        var mk = document.createElement("mark");
        mk.className = "doc-hit";
        mk.textContent = txt.slice(idx, end);
        frag.appendChild(mk);
        rdSearch.marks.push(mk);
        cursor = end;
        pos = end;
      }
      if (frag) {
        if (cursor < txt.length) frag.appendChild(document.createTextNode(txt.slice(cursor)));
        node.parentNode.replaceChild(frag, node);
      }
    });
    if (rdSearch.marks.length) {
      rdSearch.idx = 0;
      updateSearchCurrent(jumpToFirst !== false);
    } else {
      setText("#rdSearchCount", "0/0");
    }
  }
  function stepDocSearch(delta) {
    if (!rdSearch.marks.length) { toast("文档内暂无搜索命中"); return; }
    rdSearch.idx = (rdSearch.idx + delta + rdSearch.marks.length) % rdSearch.marks.length;
    updateSearchCurrent(true);
  }
  function updateSearchCurrent(scroll) {
    rdSearch.marks.forEach(function (m, i) { m.classList.toggle("current", i === rdSearch.idx); });
    setText("#rdSearchCount", rdSearch.marks.length ? (rdSearch.idx + 1) + "/" + rdSearch.marks.length : "0/0");
    if (scroll && rdSearch.marks[rdSearch.idx]) {
      rdSearch.marks[rdSearch.idx].scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  // ---------- 03 合同条款比较台 ----------
  var clauseState = { q: "", layout: "grid", lang: "parallel" };
  var ctSeq = 0, ctDocsLoaded = {};

  function renderClauses() {
    var seq = ++ctSeq;
    var topics = window.CLAUSE_TOPICS || [];
    $$("#clauseLayout .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-clayout") === clauseState.layout); });
    $$("#clauseLang .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-clang") === clauseState.lang); });

    var q = clauseState.q.trim().toLowerCase();
    function itemMatchesText(it) {
      var doc = ctDocsLoaded[it.docId] || docCache[it.docId];
      if (!doc) return false;
      var sec = (doc.sections || [])[it.secIndex];
      if (!sec) return false;
      var txt = (sec.headingEn || "") + " " + (sec.paragraphs || []).map(function (p) { return p.en; }).join(" ");
      return txt.toLowerCase().indexOf(q) >= 0;
    }
    var visibleTopics = topics.filter(function (t) {
      if (!q) return true;
      var headHay = [t.id, t.nameZh, t.nameEn, t.whyZh].join(" ").toLowerCase();
      if (headHay.indexOf(q) >= 0) return true;
      return (t.items || []).some(function (it) {
        return [it.party, it.analysisZh, it.clauseRef].join(" ").toLowerCase().indexOf(q) >= 0 || itemMatchesText(it);
      });
    });

    setText("#clauseCount", topics.length ? "显示 " + visibleTopics.length + " / " + topics.length + " 个主题" : "");
    var root = $("#clauseTopicsList");
    if (!root) return;
    root.className = "ct-topics layout-" + clauseState.layout + " mode-" + clauseState.lang;

    if (!topics.length) {
      root.innerHTML = '<div class="empty-note">条款对比数据正在生成中，请稍后再来查看。</div>';
      var st0 = $("#clauseStatus"); if (st0) st0.hidden = true;
      return;
    }
    if (!visibleTopics.length) {
      root.innerHTML = '<div class="empty-note">没有匹配的合同条款主题，请尝试其他关键词。</div>';
      var st1 = $("#clauseStatus"); if (st1) st1.hidden = true;
      return;
    }

    var docIds = {};
    visibleTopics.forEach(function (t) { (t.items || []).forEach(function (it) { if (it.docId) docIds[it.docId] = true; }); });
    var ids = Object.keys(docIds);
    var pending = ids.filter(function (id) { return !docCache[id]; });

    var st = $("#clauseStatus");
    if (pending.length) {
      if (st) { st.hidden = false; st.textContent = "正在载入条款全文…（0/" + pending.length + "）"; }
    } else if (st) st.hidden = true;

    // 先渲染骨架，文档到齐后替换为全文卡
    root.innerHTML = visibleTopics.map(function (t, ti) {
      return '<section class="ct-topic" data-topic-i="' + ti + '">' +
        '<div class="ct-head"><div><h2 class="ct-title-zh">' + esc(t.nameZh) + ' <span class="ct-title-en">' + esc(t.nameEn || "") + '</span></h2>' +
        '<p class="ct-why">' + esc(t.whyZh || "") + '</p></div>' +
        '<span class="ct-n-badge">' + (t.items || []).length + ' 份条款</span></div>' +
        '<div class="ct-grid" data-ct-grid="' + ti + '"><div class="ct-loading-cell">载入条款全文…</div></div></section>';
    }).join("");

    function draw() {
      if (seq !== ctSeq) return;
      var listEl = $("#clauseTopicsList");
      if (!listEl) return;
      listEl.className = "ct-topics layout-" + clauseState.layout + " mode-" + clauseState.lang;
      visibleTopics.forEach(function (t, ti) {
        var grid = $('[data-ct-grid="' + ti + '"]', listEl);
        if (!grid) return;
        var cards = (t.items || []).map(function (it, ii) {
          var doc = docCache[it.docId];
          if (!doc) {
            return '<article class="ct-card is-fail"><div class="ct-card-head"><div class="ct-party">' + esc(it.party || it.docId) + '</div>' +
              '<div class="ct-ref">' + esc(it.clauseRef || "") + '</div></div><p class="ct-fail-text">合同全文（' + esc(it.docId) + '）暂未载入成功。</p></article>';
          }
          var sec = (doc.sections || [])[it.secIndex] || null;
          var titleZh = doc.titleZh || doc.title || it.docId;
          var body = sec ? (sec.paragraphs || []).map(function (p) {
            return '<div class="ct-para"><div class="ct-en" data-ctx-root="1"><span class="ct-p-tag">EN</span>' + tokenizeHTML(p.en) + '</div>' +
              '<div class="ct-zh"><span class="ct-p-tag">译</span>' + esc(p.zh || "") + '</div></div>';
          }).join("") : '<p class="ct-fail-text">未找到对应 Section（索引 ' + esc(it.secIndex) + "）。</p>";
          return '<article class="ct-card">' +
            '<header class="ct-card-head"><div class="ct-party">' + esc(it.party || "—") + '</div>' +
            '<div class="ct-ref">' + esc(it.clauseRef || (sec ? sec.num : "")) + ' · ' + esc(shortTitle(titleZh)) + '</div></header>' +
            '<div class="ct-card-body">' + body + '</div>' +
            '<details class="ct-analysis"><summary>解析与特点</summary><p>' + esc(it.analysisZh || "本条暂无补充分析。") + '</p></details>' +
            '<div class="ct-card-foot"><button type="button" class="text-action" data-ct-goto="' + esc(it.docId) + '" data-ct-sec="' + it.secIndex + '">在完整合同中查看上下文 →</button></div>' +
            '</article>';
        }).join("");
        grid.innerHTML = cards;
      });
      refreshSavedHighlight();
    }

    if (!pending.length) { draw(); return; }
    var doneCount = 0;
    pending.forEach(function (id) {
      loadDoc(id, function (d) {
        if (d) ctDocsLoaded[id] = d;
        doneCount++;
        if (seq !== ctSeq) return;
        if (st) st.textContent = "正在载入条款全文…（" + doneCount + "/" + pending.length + "）";
        draw(); // 每到一个文档就刷新可见卡片，避免空白等待
        if (doneCount === pending.length) {
          if (st) st.hidden = true;
          // 文本加载完后，若有关键词也按原文重新过滤一次
          if (clauseState.q.trim()) renderClauses();
        }
      });
    });
  }
  function shortTitle(t) {
    t = String(t || "");
    return t.length > 16 ? t.slice(0, 16) + "…" : t;
  }

  // ---------- 04 判例研读 ----------
  var caseState = { mode: "full", q: "", cat: "" };
  function renderCases() {
    var di = docsIndex();
    var allCases = di.filter(function (d) { return d.kind === "case"; });
    var cats = [];
    allCases.forEach(function (d) { if (d.category && cats.indexOf(d.category) < 0) cats.push(d.category); });
    var catSel = $("#caseCategory");
    if (catSel) {
      catSel.innerHTML = '<option value="">全部判例分类</option>' + cats.map(function (c) {
        return '<option value="' + esc(c) + '"' + (c === caseState.cat ? " selected" : "") + ">" + esc(c) + "</option>";
      }).join("");
      catSel.value = cats.indexOf(caseState.cat) >= 0 ? caseState.cat : "";
    }
    $$("#caseViewMode .seg").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-cmode") === caseState.mode); });

    var q = caseState.q.toLowerCase();
    var list = allCases.filter(function (d) {
      if (caseState.cat && d.category !== caseState.cat) return false;
      if (!q) return true;
      return [d.title, d.titleZh, d.subtitle, d.jurisdiction, d.introZh, d.category].join(" ").toLowerCase().indexOf(q) >= 0;
    });
    setText("#caseCount", allCases.length ? "显示 " + list.length + " / " + allCases.length + " 件判例" : "");
    var fullEl = $("#caseFullList"), tblWrap = $("#caseTableWrap"), emptyEl = $("#caseEmpty");
    if (!allCases.length) {
      if (fullEl) fullEl.innerHTML = '<div class="empty-note">判例全文数据正在整理发布中。</div>';
      if (tblWrap) tblWrap.hidden = true;
      if (emptyEl) emptyEl.hidden = true;
      return;
    }
    if (caseState.mode === "table") {
      if (fullEl) fullEl.hidden = true;
      if (tblWrap) tblWrap.hidden = false;
      setHTML("#caseTableBody", list.map(function (d) {
        return '<tr data-case-open="' + esc(d.id) + '" class="case-row">' +
          '<td><div class="case-name-zh">' + esc(d.titleZh || d.title) + '</div><div class="case-name-en">' + esc(d.title) + '</div></td>' +
          '<td>' + esc(d.subtitle || d.jurisdiction || "—") + '</td><td class="cell-year">' + esc(d.year || "—") + '</td>' +
          '<td>' + fmtNum(d.wordCount) + '</td><td><span class="clause-open">研读原文 →</span></td></tr>';
      }).join(""));
    } else {
      if (fullEl) fullEl.hidden = false;
      if (tblWrap) tblWrap.hidden = true;
      if (fullEl) fullEl.innerHTML = list.map(function (d) {
        var rule = "";
        if (d.introZh) rule = d.introZh.length > 135 ? d.introZh.slice(0, 135) + "…" : d.introZh;
        return '<article class="case-card-v2">' +
          '<div class="cc-main">' +
          '<div class="cc-meta">' + esc([d.jurisdiction, d.year, d.category].filter(Boolean).join(" · ")) + '</div>' +
          '<h2 class="cc-title-zh">' + esc(d.titleZh || d.title) + '</h2>' +
          '<div class="cc-title-en">' + esc(d.title) + '</div>' +
          (d.subtitle ? '<div class="cc-court">法院 / 引注：' + esc(d.subtitle) + '</div>' : "") +
          (rule ? '<p class="cc-summary"><span>导读与要旨：</span>' + esc(rule) + '</p>' : "") +
          '<div class="cc-nums"><span>' + fmtNum(d.wordCount) + ' 英文词</span><span>' + (d.secCount || "—") + ' 节</span><span>' + (d.highlightsCount || 0) + ' 条重点解析</span></div>' +
          '</div>' +
          '<div class="cc-action"><button type="button" class="btn-solid" data-case-open="' + esc(d.id) + '">研读判决书原文 →</button></div>' +
          '</article>';
      }).join("");
    }
    if (emptyEl) emptyEl.hidden = list.length > 0;
  }

  // ---------- 实战训练 ----------
  var quiz = { queue: [], idx: 0, correct: 0, answered: false, current: null, modeKind: "normal", params: null };

  function bank() { return window.QUIZ_BANK || []; }
  function refreshTrainSide() {
    renderMastery($("#masteryBarsTrain"));
    var b = bank();
    // 来源分类下拉
    var cats = [];
    b.forEach(function (q) { if (q.category && cats.indexOf(q.category) < 0) cats.push(q.category); });
    var catSel = $("#trainCat");
    var prevCat = catSel ? catSel.value : "";
    if (catSel) {
      catSel.innerHTML = '<option value="">全部来源</option>' + cats.map(function (c) {
        return '<option value="' + esc(c) + '">' + esc(c) + "</option>";
      }).join("");
      if (cats.indexOf(prevCat) >= 0) catSel.value = prevCat;
    }
    updateTrainPoolInfo();
    var tips = [
      "句中遇到不认识的词，直接单击即可查看离线词典释义，不打断做题节奏。",
      "错题与未做过的题会优先进入下一轮抽题，反复练习薄弱点。",
      "做逻辑完形时，先判断主句与从句的义务/条件关系，再选连接词。",
      "答完后阅读「排除项解析」，比只记正确答案更能提升法律阅读力。"
    ];
    setText("#dailyTip", tips[Math.floor(Math.random() * tips.length)]);
  }
  function updateTrainPoolInfo() {
    var b = bank();
    var type = ($("#trainType") || {}).value || "mixed";
    var cat = ($("#trainCat") || {}).value || "";
    var pool = b.filter(function (q) {
      if (type !== "mixed" && q.type !== type) return false;
      if (cat && q.category !== cat) return false;
      return true;
    });
    setText("#trainPoolInfo", b.length ?
      "题库共 " + b.length + " 题 · 当前筛选可用 " + pool.length + " 题" + (pool.length < (parseInt(($("#trainCount") || {}).value, 10) || 10) ? "（不足所选数量时将按实际题数出题）" : "") :
      "题库正在生成中，完成后即可开始实战训练。");
  }

  function srcKey(q) {
    var sr = q.sourceRef || {};
    return (sr.docId || "") + ":" + (sr.secIndex != null ? sr.secIndex : "") + ":" + (sr.paraIndex != null ? sr.paraIndex : "");
  }

  function pickQueue(n, type, cat) {
    var pool = bank().filter(function (q) {
      if (type !== "mixed" && q.type !== type) return false;
      if (cat && q.category !== cat) return false;
      return true;
    });
    var wrongB = [], freshB = [], doneB = [];
    pool.forEach(function (q) {
      var s = (state.quizStats || {})[q.id];
      if (!s) freshB.push(q);
      else if ((s.wrong || 0) > 0 && (s.wrong || 0) >= (s.right || 0)) wrongB.push(q);
      else doneB.push(q);
    });
    var ordered = shuffle(wrongB).concat(shuffle(freshB), shuffle(doneB));
    var take = Math.min(n, ordered.length), out = [], deferred = [];
    for (var i = 0; i < ordered.length && out.length < take; i++) {
      var cand = ordered[i], prev = out[out.length - 1];
      var sameGroup = prev && srcKey(cand) && srcKey(cand) === srcKey(prev);
      if (sameGroup) deferred.push(cand);
      else out.push(cand);
    }
    // 回填被跳过的相邻同段题（若题池本身段数少）
    for (var j = 0; j < deferred.length && out.length < take; j++) out.push(deferred[j]);
    // 若因严格避免相邻导致 out 不足而还有未用题，补足
    if (out.length < take) {
      for (var k = 0; k < ordered.length && out.length < take; k++) {
        if (out.indexOf(ordered[k]) < 0) out.push(ordered[k]);
      }
    }
    return out;
  }

  function startQuiz(forcedQueue, modeKind) {
    var n = parseInt(($("#trainCount") || {}).value || "10", 10) || 10;
    var type = ($("#trainType") || {}).value || "mixed";
    var cat = ($("#trainCat") || {}).value || "";
    quiz.modeKind = modeKind || "normal";
    quiz.params = { n: n, type: type, cat: cat };
    if (forcedQueue) quiz.queue = forcedQueue.slice(0, n);
    else {
      var available = bank().filter(function (q) {
        return (type === "mixed" || q.type === type) && (!cat || q.category === cat);
      }).length;
      quiz.queue = pickQueue(n, type, cat);
      if (available > 0 && available < n) toast("当前筛选仅 " + available + " 题，已按实际可用题数出题");
    }
    if (!quiz.queue.length) {
      toast(bank().length ? "当前筛选条件下没有可用题目，请调整筛选" : "题库正在生成中，请稍后再试");
      return;
    }
    quiz.idx = 0; quiz.correct = 0; quiz.answered = false;
    var setup = $("#trainSetup"), res = $("#trainResult"), ses = $("#trainSession");
    if (setup) setup.hidden = true;
    if (res) res.hidden = true;
    if (ses) ses.hidden = false;
    setText("#qTotal", quiz.queue.length);
    window.scrollTo(0, 0);
    renderQuestion();
  }

  function sentenceHTML(q) {
    var s = String(q.sentence || "");
    if (q.type === "context_meaning" && q.target) {
      var pos = s.indexOf(q.target);
      var tLen = q.target.length;
      if (pos < 0) {
        pos = s.toLowerCase().indexOf(String(q.target).toLowerCase());
        tLen = String(q.target).length;
      }
      if (pos >= 0) {
        return tokenizeHTML(s.slice(0, pos)) + '<span class="qz-target">' + tokenizeHTML(s.slice(pos, pos + tLen)) + "</span>" +
          tokenizeHTML(s.slice(pos + tLen));
      }
    }
    var parts = s.split(/_{3,}/g);
    return parts.map(function (p) { return tokenizeHTML(p); }).join('<span class="qz-blank">______</span>');
  }

  function renderQuestion() {
    var q = quiz.queue[quiz.idx];
    quiz.current = q; quiz.answered = false;
    setText("#qIndex", quiz.idx + 1);
    var pf = $("#progressFill"); if (pf) pf.style.width = (quiz.idx / quiz.queue.length * 100) + "%";
    setText("#quizType", (QTYPE_ZH[q.type] || q.type || "选择") + (q.category ? " · " + q.category : "") + (q.difficulty ? " · " + q.difficulty : ""));

    var cit = q.citation || "";
    if (!cit && q.sourceRef && q.sourceRef.docId) {
      var d = docIndexById(q.sourceRef.docId);
      cit = d ? (d.titleZh || d.title) + (d.source ? " · " + String(d.source).slice(0, 50) : "") : q.sourceRef.docId;
    }
    setText("#quizCitation", cit || (q.__dynamic ? "110 词库例句改编" : ""));

    setText("#quizPrompt", q.prompt || "请选择最恰当的一项：");
    setHTML("#quizQuestion", sentenceHTML(q));
    setHTML("#quizOptions", (q.options || []).map(function (o, i) {
      return '<button type="button" class="opt" data-i="' + i + '"><span class="opt-key">' + OPTION_KEYS[i] + '</span><span class="opt-text">' + esc(o) + "</span></button>";
    }).join(""));
    $$("#quizOptions .opt").forEach(function (b) {
      b.addEventListener("click", function () { answerQuestion(Number(b.getAttribute("data-i"))); });
    });
    var fb = $("#quizFeedback"), ac = $("#quizActions");
    if (fb) fb.hidden = true;
    if (ac) ac.hidden = true;
  }

  function targetWordForQuestion(q) {
    var t = (q.type === "context_meaning" && q.target) ? q.target : (q.options || [])[q.answer];
    return cleanWord(String(t || "").replace(/_{3,}/g, ""));
  }

  function answerQuestion(i) {
    if (quiz.answered) return;
    quiz.answered = true;
    var q = quiz.current;
    var correct = i === q.answer;
    var qid = q.id || ("ANON_" + quiz.idx);
    var st = state.quizStats[qid] || { right: 0, wrong: 0, lastWrong: 0 };
    if (correct) {
      st.right = (st.right || 0) + 1; quiz.correct++;
    } else {
      st.wrong = (st.wrong || 0) + 1; st.lastWrong = Date.now();
      state.wrongLog = state.wrongLog.filter(function (w) { return w.q && (w.q.id || w.q.sentence) !== (q.id || q.sentence); });
      state.wrongLog.unshift({ q: q, chosen: i, ts: Date.now() });
      state.wrongLog = state.wrongLog.slice(0, 100);
    }
    state.quizStats[qid] = st;
    saveState(); updateBadges();

    $$("#quizOptions .opt").forEach(function (b, bi) {
      b.classList.add("disabled");
      if (bi === q.answer) b.classList.add("correct");
      else if (bi === i) b.classList.add("wrong");
    });

    var expls = arr(q.explanations);
    var expHtml = (q.options || []).map(function (opt, oi) {
      var tag = oi === q.answer ? '<span class="exp-tag right">正确答案</span>' :
        (oi === i ? '<span class="exp-tag mine">你的选择</span>' : '<span class="exp-tag out">排除</span>');
      var cls = oi === q.answer ? "is-right" : (oi === i ? "is-mine" : "");
      return '<div class="fb-exp ' + cls + '"><div class="fb-exp-head"><b>' + OPTION_KEYS[oi] + '</b>' + tag + '</div>' +
        '<div class="fb-exp-opt">' + esc(opt) + '</div>' +
        '<div class="fb-exp-body">' + esc(expls[oi] || (oi === q.answer ? "符合本句语境与法律逻辑。" : "不符合本句语境或条款逻辑。")) + "</div></div>";
    }).join("");

    var fb = $("#quizFeedback");
    if (fb) {
      fb.className = "quiz-feedback " + (correct ? "ok" : "no");
      fb.innerHTML = '<div class="fb-head">' + (correct ? "✓ 回答正确" : "✗ 回答错误") + '</div>' +
        '<div class="fb-expls">' + expHtml + '</div>' +
        (q.summaryZh ? '<div class="fb-summary"><b>考点总结：</b>' + esc(q.summaryZh) + "</div>" : "");
      fb.hidden = false;
    }
    var ac = $("#quizActions"); if (ac) ac.hidden = false;
    updateQuizSaveBtn();
  }

  function updateQuizSaveBtn() {
    var q = quiz.current;
    if (!q) return;
    var w = targetWordForQuestion(q);
    var btn = $("#quizSaveWord");
    if (btn) {
      var s = isSaved(w.toLowerCase());
      btn.textContent = s ? "已在生词本 ✓（点击移除）" : ("加入生词本（" + (w.length > 16 ? w.slice(0, 14) + "…" : w) + "）");
    }
  }

  function showResult() {
    var ses = $("#trainSession"), res = $("#trainResult");
    if (ses) ses.hidden = true;
    if (res) res.hidden = false;
    var total = quiz.queue.length, acc = total ? Math.round(quiz.correct / total * 100) : 0;
    setText("#resultScore", quiz.correct); setText("#resultTotal", total);
    var af = $("#accFill"); if (af) af.style.width = acc + "%";
    setHTML("#resultSummary", "正确率 <b>" + acc + "%</b> · 本轮共 " + total + " 题<br>答错的题目已记入「生词与错题 → 错题记录」，可集中重练。");
    refreshTrainSide();
  }

  // 针对生词本出题：QUIZ_BANK 优先 + 110 词库同词性同分类干扰项例句题
  function sentenceHasTerm(sentence, term) {
    var s = String(sentence || "").toLowerCase(), t = String(term || "").toLowerCase().trim();
    if (!t) return false;
    return new RegExp("(^|[^a-z])" + escReg(t) + "($|[^a-z])").test(s);
  }
  function posGroup(pos) {
    var p = String(pos || "").toLowerCase();
    if (/n\./.test(p) && !/v\./.test(p)) return "n";
    if (/v\./.test(p)) return "v";
    if (/adj/.test(p)) return "adj";
    if (/adv/.test(p)) return "adv";
    if (/phr|prep|conj|adv/.test(p)) return p.slice(0, 4);
    return p.split(/[\s\/;,]+/)[0] || "other";
  }
  function buildSavedQuizQueue() {
    var saved = state.savedWords.slice();
    if (!saved.length) { toast("生词本为空，请先在阅读器点词收藏几个生词"); return []; }
    var n = parseInt(($("#trainCount") || {}).value || "10", 10) || 10;
    var lowerSet = {};
    saved.forEach(function (w) { lowerSet[w.toLowerCase()] = true; });

    var fromBank = bank().filter(function (q) {
      var tagsHit = (q.tags || []).some(function (t) { return lowerSet[String(t).toLowerCase()]; });
      if (tagsHit) return true;
      return saved.some(function (w) { return sentenceHasTerm(q.sentence, w); });
    });
    var out = shuffle(fromBank).slice(0, n);
    if (out.length >= n) return out.slice(0, n);

    // 候选 vocab 词条：优先 term 直接命中生词本，其次例句含生词本单词
    var direct = vocab.filter(function (v) { return lowerSet[(v.term || "").toLowerCase()]; });
    var indirect = vocab.filter(function (v) {
      return lowerSet[(v.term || "").toLowerCase()] === undefined && saved.some(function (w) { return sentenceHasTerm(v.example, w); });
    });
    var candidates = shuffle(direct).concat(shuffle(indirect));

    for (var ci = 0; ci < candidates.length && out.length < n; ci++) {
      var v = candidates[ci];
      if (!v.example || !v.zh) continue;
      // 在例句中定位 v.term 子串
      var ex = v.example, termLow = v.term.toLowerCase();
      var re = new RegExp("(^|[^A-Za-z])(" + escReg(v.term) + ")($|[^A-Za-z])", "i");
      var m = ex.match(re);
      if (!m) continue;
      var targetText = m[2];
      var vPos = posGroup(v.pos);
      var catCode = (v.id || "").slice(0, 2);
      // 同词性 + 同分类优先
      var tiers = [
        vocab.filter(function (x) { return x.id !== v.id && x.zh && x.category === v.category && posGroup(x.pos) === vPos; }),
        vocab.filter(function (x) { return x.id !== v.id && x.zh && (x.id || "").slice(0, 2) === catCode && posGroup(x.pos) === vPos; }),
        vocab.filter(function (x) { return x.id !== v.id && x.zh && posGroup(x.pos) === vPos; })
      ];
      var seenZh = {}; seenZh[v.zh] = true;
      var distractors = [];
      for (var ti = 0; ti < tiers.length && distractors.length < 3; ti++) {
        shuffle(tiers[ti]).forEach(function (x) {
          if (distractors.length >= 3) return;
          if (seenZh[x.zh] || !x.zh || String(x.zh).length > 80) return;
          seenZh[x.zh] = true;
          distractors.push({ term: x.term, zh: x.zh });
        });
      }
      if (distractors.length < 3) continue;
      var options = shuffle([{ term: v.term, zh: v.zh, ok: true }].concat(distractors.map(function (d) { d.ok = false; return d; })));
      var ansIdx = 0;
      options.forEach(function (o, oi) { if (o.ok) ansIdx = oi; });
      var explanations = options.map(function (o) {
        return o.ok ? (v.term + " 在本句中的法律含义是「" + v.zh + "」，与上下文语义一致。") :
          (o.term + " 的含义是「" + o.zh + "」，代入本句语境后无法与 " + targetText + " 的表达功能相符。");
      });
      out.push({
        id: "VQ_" + v.id + "_" + out.length,
        __dynamic: true,
        type: "context_meaning",
        category: v.category || "法律词库",
        tags: [v.term],
        prompt: "根据例句语境，句中突出显示的表达所具有的法律含义是？",
        sentence: ex,
        target: targetText,
        options: options.map(function (o) { return o.zh; }),
        answer: ansIdx,
        explanations: explanations,
        summaryZh: v.term + "：常用搭配如 " + ((v.collocations || [])[0] || "—") + "。",
        sourceRef: null
      });
    }
    return out;
  }

  // ---------- 生词与错题 ----------
  var wbTab = "saved";
  function renderWrongbook() {
    updateBadges();
    $$("#wbTabs .seg").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-wbtab") === wbTab); });
    var sp = $("#wbSavedPane"), wp = $("#wbWrongPane");
    if (sp) sp.hidden = wbTab !== "saved";
    if (wp) wp.hidden = wbTab !== "wrong";

    if (wbTab === "saved") {
      var needExtra = false;
      var rows = state.savedWords.map(function (w) {
        var r = lookupWord(w);
        if (!r.found) needExtra = true;
        var phon = r.phonetic || (r.legal ? r.legal.ipa : "") || "";
        var zh = r.legal ? r.legal.zh : (r.zhLines.slice(0, 2).join("；") || (w.indexOf(" ") >= 0 ? lookupPhrase(w).zh : "离线词库暂未收录"));
        if (r.mode === "approx") zh = r.zh;
        var meta = state.savedMeta[w] || {};
        var timeStr = meta.ts ? new Date(meta.ts).toLocaleDateString() : "";
        return '<div class="wb-row">' +
          '<div class="wb-word-main"><div class="wb-word-top"><button type="button" class="wb-word" data-wb-pop="' + esc(w) + '">' + esc(w) + '</button>' +
          (phon ? '<span class="wb-phon">' + esc(phon) + '</span>' : "") + '</div>' +
          '<div class="wb-zh">' + esc(zh) + '</div>' +
          '<div class="wb-src">来源：' + esc(meta.source || "点词收藏") + (timeStr ? " · " + timeStr : "") + '</div></div>' +
          '<div class="wb-btns"><button type="button" class="btn-outline btn-xs" data-wb-speak="' + esc(w) + '">发音</button>' +
          '<button type="button" class="btn-outline btn-xs danger" data-wb-unsave="' + esc(w) + '">移出</button></div></div>';
      }).join("");
      setHTML("#wbSavedList", rows);
      var we = $("#wbSavedEmpty"); if (we) we.hidden = state.savedWords.length > 0;
      if (needExtra) {
        ensureExtraDict(function () { if (currentView === "wrongbook" && wbTab === "saved") renderWrongbook(); });
      }
    } else {
      var log = state.wrongLog || [];
      var wHtml = log.map(function (item) {
        var q = item.q || {};
        var chosenTxt = q.options && q.options[item.chosen] != null ? (OPTION_KEYS[item.chosen] + ". " + q.options[item.chosen]) : "—";
        var rightTxt = q.options && q.options[q.answer] != null ? (OPTION_KEYS[q.answer] + ". " + q.options[q.answer]) : "—";
        return '<div class="wb-wrong-card">' +
          '<div class="wb-wr-meta">' + esc(QTYPE_ZH[q.type] || q.type || "题目") + (q.category ? " · " + esc(q.category) : "") + '</div>' +
          '<div class="wb-wr-sent" data-ctx-root="1">' + tokenizeHTML(q.sentence || "") + '</div>' +
          '<div class="wb-wr-ans"><span class="wr-bad">我的答案：' + esc(chosenTxt) + '</span><span class="wr-good">正确答案：' + esc(rightTxt) + '</span></div>' +
          (q.summaryZh ? '<div class="wb-wr-sum">' + esc(q.summaryZh) + '</div>' : "") + '</div>';
      }).join("");
      setHTML("#wbWrongList", wHtml);
      var wEmpty = $("#wbWrongEmpty"); if (wEmpty) wEmpty.hidden = log.length > 0;

      var legacy = vocab.filter(function (v) { return (state.wrong || []).indexOf(v.id) >= 0; });
      var lb = $("#legacyWrongBlock"); if (lb) lb.hidden = legacy.length === 0;
      if (legacy.length) {
        setHTML("#legacyWrongList", legacy.map(termItemHTML).join(""));
        $$("#legacyWrongList .term-item").forEach(function (b) {
          b.addEventListener("click", function () { openDrawer(b.getAttribute("data-id")); });
        });
      }
    }
  }

  function exportCSV(filename, rows) {
    var text = "\uFEFF" + rows.map(function (r) {
      return r.map(function (cell) { return '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\r\n");
    var blob = new Blob([text], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 500);
  }
  function exportSavedCsv() {
    if (!state.savedWords.length) { toast("生词本为空，暂无可导出词汇"); return; }
    var rows = [["单词/短语", "音标", "中文释义", "收藏来源", "收藏时间"]];
    state.savedWords.forEach(function (w) {
      var r = lookupWord(w);
      var phon = r.phonetic || (r.legal && r.legal.ipa) || "";
      var zh = r.legal ? r.legal.zh : r.zhLines.slice(0, 2).join("；");
      var meta = state.savedMeta[w] || {};
      rows.push([w, phon, zh, meta.source || "", meta.ts ? new Date(meta.ts).toLocaleString() : ""]);
    });
    exportCSV("legalease_saved_words.csv", rows);
    toast("已导出生词本 CSV");
  }

  // ---------- 划词查短语（mouseup / 移动端 selectionchange 防抖） ----------
  function handleSelectionPhrase() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
    var txt = sel.toString().replace(/\s+/g, " ").trim();
    var words = txt.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || [];
    if (words.length < 2 || words.length > 8 || txt.length >= 120) return;
    var node = sel.getRangeAt(0).commonAncestorContainer;
    var el = node.nodeType === 1 ? node : node.parentElement;
    if (!el || !el.closest) return;
    if (!el.closest(".rd-en, .ct-en, .qz-sentence, #drawerBody, #wbWrongList")) return;
    // 避免选区中全是大写标题按钮误触：上面已限定英文正文容器
    var range = sel.getRangeAt(0);
    var rect = range.getBoundingClientRect();
    if (!rect || (!rect.width && !rect.height)) rect = el.getBoundingClientRect();
    var paraEl = el.closest(".rd-pair, .ct-para, .di-example, .qz-sentence") || el;
    var ctxText = (paraEl.textContent || "").replace(/\s+/g, " ").trim();
    openPhrasePop(txt, { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom }, { text: ctxText, el: paraEl });
  }
  var selTimer = null;

  // ---------- CSV 导入 ----------
  function parseCSVLine(line) {
    var out = [], cur = "", inQ = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === '"') { if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else inQ = !inQ; }
      else if (c === "," && !inQ) { out.push(cur); cur = ""; }
      else cur += c;
    }
    out.push(cur);
    return out.map(function (s) { return s.trim(); });
  }
  function parseCSV(text) {
    var grid = [], lines = String(text).replace(/^\uFEFF/, "").split(/\r?\n/).filter(function (l) { return l.trim() !== ""; });
    lines.forEach(function (l) { grid.push(parseCSVLine(l)); });
    return grid;
  }
  function importCSV(text) {
    var grid = parseCSV(text);
    if (grid.length < 2) throw new Error("文件至少需要表头和一行数据");
    var head = grid[0];
    function col(names) { for (var i = 0; i < head.length; i++) if (names.indexOf(head[i]) >= 0) return i; return -1; }
    var iTerm = col(["英文词汇", "term", "英文术语"]), iZh = col(["中文释义", "zh", "中文"]);
    if (iTerm < 0 || iZh < 0) throw new Error("缺少「英文词汇」或「中文释义」列");
    var idxs = {
      ipa: col(["音标", "ipa"]), pos: col(["词性/结构", "词性", "pos"]), en: col(["英文解释", "en", "英文释义"]),
      category: col(["所属分类", "category"]), collocations: col(["常见搭配", "collocations"]),
      example: col(["英文例句", "example"]), exampleZh: col(["例句翻译", "exampleZh"]),
      exampleType: col(["例句性质", "exampleType"]), legalSystem: col(["法律体系", "legalSystem"]),
      source: col(["来源", "source"]), id: col(["ID", "id"])
    };
    var added = 0, skipped = 0, existing = {};
    vocab.forEach(function (v) { existing[(v.term || "").toLowerCase()] = true; });
    function get(row, k) { return idxs[k] >= 0 ? (row[idxs[k]] || "") : ""; }
    for (var r = 1; r < grid.length; r++) {
      var row = grid[r], term = row[iTerm] || "", zh = row[iZh] || "";
      if (!term || !zh || existing[term.toLowerCase()]) { skipped++; continue; }
      var id = get(row, "id") || ("IM" + String(state.custom.length + 1).padStart(3, "0"));
      state.custom.push({
        id: id, term: term, zh: zh, ipa: get(row, "ipa"), pos: get(row, "pos"), en: get(row, "en"),
        category: get(row, "category") || "自定义导入",
        collocations: get(row, "collocations").split(";").map(function (s) { return s.trim(); }).filter(Boolean),
        example: get(row, "example"), exampleZh: get(row, "exampleZh"),
        exampleType: get(row, "exampleType") || "Original Teaching Example",
        legalSystem: get(row, "legalSystem") || "Custom", source: get(row, "source") || "用户导入"
      });
      existing[term.toLowerCase()] = true; added++;
    }
    if (!added) throw new Error("没有新增词条（可能都与现有词条重复或为空行）");
    saveState();
    vocab = ALL.concat(state.custom || []);
    state.custom.forEach(function (v) { VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });
    return { added: added, skipped: skipped };
  }

  // ---------- 事件绑定 ----------
  function setupEvents() {
    // 导航与路由
    $$(".nav-item").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var nav = a.getAttribute("data-nav");
        if (nav === "reading" && location.hash.indexOf("#reading/") === 0) go("reading");
        else go(nav);
      });
    });
    bindGoto(document);
    window.addEventListener("hashchange", function () { var r = parseLocation(); applyRoute(r.view, r.param); });
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    window.addEventListener("resize", function () { if (popOpen) placePop(popRect); updateBackdrop(); });

    on("#menuToggle", "click", function () { var sb = $("#sidebar"); if (sb) sb.classList.toggle("open"); });
    on("#topSearch", "click", function () { go("terms"); setTimeout(function () { var i = $("#termSearch"); if (i) i.focus(); }, 120); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (popOpen) { closeDictPop(); e.preventDefault(); return; }
        closeContentDrawer();
        closeMobilePanels();
        var sb = $("#sidebar"); if (sb) sb.classList.remove("open");
      }
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) {
        e.preventDefault(); go("terms"); setTimeout(function () { var i = $("#termSearch"); if (i) i.focus(); }, 120);
      }
    });
    $$("[data-close]").forEach(function (el) { el.addEventListener("click", function () { closeContentDrawer(); }); });

    // 全局点击委托：点词 / keyTerms / 抽屉外空白关闭 / 各卡片按钮
    document.addEventListener("click", function (e) {
      var pop = $("#dictPop");
      if (pop && !pop.hidden && pop.contains(e.target)) return; // 气泡内部点击由自身处理

      // 抽屉内保存生词按钮
      var saveTermBtn = e.target.closest("[data-save-term]");
      if (saveTermBtn) {
        var t = saveTermBtn.getAttribute("data-save-term");
        toggleSaved(t, "法律词库");
        var nowS = isSaved(t);
        saveTermBtn.textContent = nowS ? "已在生词本 ✓（点击移除）" : "加入生词本";
        if (selectedId) showDetail(selectedId);
        return;
      }
      // 术语 keyTerms 芯片
      var kt = e.target.closest("[data-kt]");
      if (kt) {
        var term = kt.getAttribute("data-kt");
        var ctx = contextForElement(kt);
        if (term.indexOf(" ") >= 0) openPhrasePop(term, kt.getBoundingClientRect(), ctx);
        else openWordPop(term, kt.getBoundingClientRect(), ctx);
        return;
      }
      // 正文单词
      var wEl = e.target.closest(".w");
      if (wEl) {
        var selTxt = window.getSelection() ? window.getSelection().toString() : "";
        if (selTxt && selTxt.trim()) return; // 划词时不触发单词单击
        openWordPop(wEl.getAttribute("data-w"), wEl.getBoundingClientRect(), contextForElement(wEl));
        return;
      }

      // 阅读器旁注按钮
      var mn = e.target.closest(".margin-note-btn");
      if (mn && activeDoc) {
        var hi = Number(mn.getAttribute("data-hl"));
        asideTab = "notes";
        openAsidePanel();
        renderAside();
        var card = $('[data-hl-card="' + hi + '"]');
        if (card) {
          $$("#rdTabNotes .rd-hl-card").forEach(function (c) { c.classList.toggle("picked", c === card); });
          setTimeout(function () { card.scrollIntoView({ block: "center", behavior: "smooth" }); }, 40);
        }
        return;
      }
      var hlGoto = e.target.closest("[data-hl-goto]");
      if (hlGoto && activeDoc) {
        var h = (activeDoc.highlights || [])[Number(hlGoto.getAttribute("data-hl-goto"))];
        if (h) scrollToSectionPara(h.secIndex, h.paraIndex);
        return;
      }
      var tocItem = e.target.closest("#rdToc .toc-item");
      if (tocItem) {
        var si = Number(tocItem.getAttribute("data-goto-sec"));
        var secEl = $("#rd-sec-" + si);
        if (secEl) {
          currentSecIndex = si;
          scrollToWithOffset(secEl);
          var sh = $("#rd-sech-" + si); if (sh) flashEl(sh);
        }
        if (window.innerWidth <= 1180) closeMobilePanels();
        return;
      }
      var unsaveBtn = e.target.closest("[data-unsave]");
      if (unsaveBtn) {
        toggleSaved(unsaveBtn.getAttribute("data-unsave"));
        if (activeDoc) renderAside();
        return;
      }
      var savedPopBtn = e.target.closest("[data-saved-pop]");
      if (savedPopBtn) {
        var sw = savedPopBtn.getAttribute("data-saved-pop");
        if (sw.indexOf(" ") >= 0) openPhrasePop(sw, savedPopBtn.getBoundingClientRect(), null);
        else openWordPop(sw, savedPopBtn.getBoundingClientRect(), null);
        return;
      }
      var ctGoto = e.target.closest("[data-ct-goto]");
      if (ctGoto) { openDocContext(ctGoto.getAttribute("data-ct-goto"), Number(ctGoto.getAttribute("data-ct-sec")), 0); return; }
      var caseOpen = e.target.closest("[data-case-open]");
      if (caseOpen) { go("reading", caseOpen.getAttribute("data-case-open")); return; }

      // 生词本页按钮
      var wbPop = e.target.closest("[data-wb-pop]");
      if (wbPop) {
        var bw = wbPop.getAttribute("data-wb-pop");
        if (bw.indexOf(" ") >= 0) openPhrasePop(bw, wbPop.getBoundingClientRect(), null);
        else openWordPop(bw, wbPop.getBoundingClientRect(), null);
        return;
      }
      var wbSpeak = e.target.closest("[data-wb-speak]");
      if (wbSpeak) { speakText(wbSpeak.getAttribute("data-wb-speak")); return; }
      var wbUnsave = e.target.closest("[data-wb-unsave]");
      if (wbUnsave) { toggleSaved(wbUnsave.getAttribute("data-wb-unsave")); renderWrongbook(); return; }

      // 空白处点击关闭词典气泡（划词刚弹出的 250ms 内不关）
      if (popOpen && Date.now() - lastPopOpenedAt > 250) {
        var selNow = window.getSelection() ? window.getSelection().toString().trim() : "";
        if (!selNow) closeDictPop();
      }
    });

    // 气泡内部按钮事件
    on("#dictPop", "click", function (e) {
      e.stopPropagation();
      var pop = $("#dictPop");
      var colChip = e.target.closest("[data-dp-coll]");
      if (colChip) {
        openPhrasePop(colChip.getAttribute("data-dp-coll"), popRect || pop.getBoundingClientRect(), popCtx);
        return;
      }
      var btn = e.target.closest("[data-dp]");
      if (!btn) return;
      var act = btn.getAttribute("data-dp");
      if (act === "close") closeDictPop();
      else if (act === "speak") speakText(pop.getAttribute("data-speak") || "");
      else if (act === "expand") { popExpanded = !popExpanded; renderWordPop(); placePop(popRect); }
      else if (act === "save") {
        var k = pop.getAttribute("data-savekey") || "";
        toggleSaved(k, defaultSaveSource());
        syncOpenPopSaveBtn();
      } else if (act === "locate") {
        var ctx = popCtx;
        closeDictPop();
        if (ctx && ctx.el) { scrollToWithOffset(ctx.el); flashEl(ctx.el); }
      } else if (act === "inpage") {
        var q = pop.getAttribute("data-savekey") || "";
        if (activeDoc && currentView === "reading") {
          closeDictPop();
          var inp = $("#rdSearch"); if (inp) inp.value = q;
          runDocSearch(q, true);
          if (!rdSearch.marks.length) toast("本篇正文未检索到「" + q + "」");
        } else {
          toast("请先打开一篇文献全文，再使用「本篇查词」");
        }
      }
    });

    // 划词查短语
    document.addEventListener("mouseup", function (e) {
      if (e.target && e.target.closest && e.target.closest("#dictPop")) return;
      clearTimeout(selTimer);
      selTimer = setTimeout(handleSelectionPhrase, 20);
    });
    document.addEventListener("selectionchange", function () {
      if (!window.getSelection || window.getSelection().isCollapsed) return;
      clearTimeout(selTimer);
      selTimer = setTimeout(function () {
        if (window.innerWidth <= 980) handleSelectionPhrase();
      }, 700);
    });

    // 01 词库筛选
    on("#termSearch", "input", function () {
      searchTerm = this.value.trim();
      var c = $("#termSearchClear"); if (c) c.classList.toggle("show", !!searchTerm);
      renderTerms();
    });
    on("#termSearchClear", "click", function () {
      var i = $("#termSearch"); if (i) i.value = "";
      searchTerm = ""; this.classList.remove("show"); renderTerms();
    });
    on("#termSort", "change", function () { sortMode = this.value; renderTerms(); });
    on("#goTrainFromTerms", "click", function () { go("train"); });

    // 02 书架筛选
    $$("#shelfKindTabs .seg").forEach(function (b) {
      b.addEventListener("click", function () { shelf.kind = b.getAttribute("data-kind"); renderShelf(); });
    });
    on("#shelfSearch", "input", function () {
      shelf.q = this.value.trim(); renderShelf();
    });
    on("#shelfSearchClear", "click", function () {
      var i = $("#shelfSearch"); if (i) i.value = "";
      shelf.q = ""; renderShelf();
    });
    on("#shelfCategory", "change", function () { shelf.cat = this.value; renderShelf(); });
    on("#shelfSort", "change", function () { shelf.sort = this.value; renderShelf(); });

    // 阅读器工具条
    on("#rdBack", "click", function () { go("reading"); });
    on("#rdToggleToc", "click", function () {
      var ws = $("#rdWorkspace"); if (!ws) return;
      if (window.innerWidth <= 1180) {
        var open = ws.classList.toggle("toc-open");
        if (open) ws.classList.remove("aside-open");
      } else ws.classList.toggle("desk-no-toc");
      updateBackdrop();
    });
    on("#rdToggleAside", "click", function () {
      var ws = $("#rdWorkspace"); if (!ws) return;
      if (window.innerWidth <= 1180) {
        var open = ws.classList.toggle("aside-open");
        if (open) ws.classList.remove("toc-open");
      } else ws.classList.toggle("desk-no-aside");
      updateBackdrop();
    });
    on("#rdCloseAside", "click", function () {
      var ws = $("#rdWorkspace"); if (!ws) return;
      if (window.innerWidth <= 1180) ws.classList.remove("aside-open");
      else ws.classList.add("desk-no-aside");
      updateBackdrop();
    });
    on("#rdPanelBackdrop", "click", closeMobilePanels);
    $$("#rdModeSeg .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () { applyReaderMode(b.getAttribute("data-mode"), true); });
    });
    on("#rdFontMinus", "click", function () { applyFontSize((state.rdFont || 0) - 1); });
    on("#rdFontPlus", "click", function () { applyFontSize((state.rdFont || 0) + 1); });
    on("#rdHighlightSaved", "change", function () {
      readerPrefs.hlSaved = this.checked;
      try { localStorage.setItem("legalease_rd_hl_saved", this.checked ? "1" : "0"); } catch (e) {}
      refreshSavedHighlight();
    });
    $$("#rdAsideTabs .atab").forEach(function (b) {
      b.addEventListener("click", function () { setAsideTab(b.getAttribute("data-atab")); });
    });
    on("#rdSearch", "input", function () { runDocSearch(this.value, false); });
    on("#rdSearch", "keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); stepDocSearch(e.shiftKey ? -1 : 1); } });
    on("#rdSearchPrev", "click", function () { stepDocSearch(-1); });
    on("#rdSearchNext", "click", function () { stepDocSearch(1); });

    // 03 条款比较台
    on("#clauseQ", "input", function () {
      clauseState.q = this.value;
      clearTimeout(clauseState._t);
      clauseState._t = setTimeout(renderClauses, 220);
    });
    $$("#clauseLayout .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () { clauseState.layout = b.getAttribute("data-clayout"); renderClauses(); });
    });
    $$("#clauseLang .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () { clauseState.lang = b.getAttribute("data-clang"); renderClauses(); });
    });

    // 04 判例
    $$("#caseViewMode .seg").forEach(function (b) {
      b.addEventListener("click", function () { caseState.mode = b.getAttribute("data-cmode"); renderCases(); });
    });
    on("#caseSearch", "input", function () { caseState.q = this.value.trim(); renderCases(); });
    on("#caseCategory", "change", function () { caseState.cat = this.value; renderCases(); });

    // 实战训练
    ["#trainType", "#trainCat", "#trainCount"].forEach(function (s) { on(s, "change", updateTrainPoolInfo); });
    on("#startTrain", "click", function () { startQuiz(null, "normal"); });
    on("#startSavedQuiz", "click", function () {
      var q = buildSavedQuizQueue();
      if (q.length) startQuiz(q, "saved"); else toast("生词本暂无足够可出题的词条，先收藏几个生词吧");
    });
    on("#quitTrain", "click", function () {
      var ses = $("#trainSession"); if (ses) ses.hidden = true;
      var st = $("#trainSetup"); if (st) st.hidden = false;
      refreshTrainSide();
    });
    on("#nextQuestion", "click", function () {
      quiz.idx++;
      if (quiz.idx >= quiz.queue.length) showResult(); else renderQuestion();
    });
    on("#quizGoSource", "click", function () {
      var q = quiz.current, sr = q && q.sourceRef;
      if (sr && sr.docId && (docIndexById(sr.docId) || (window.LEGAL_DOCS && window.LEGAL_DOCS[sr.docId]))) {
        openDocContext(sr.docId, sr.secIndex, sr.paraIndex != null ? sr.paraIndex : 0);
      } else {
        toast("该题来源文献暂未收录进阅览室，无法跳转原文");
      }
    });
    on("#quizSaveWord", "click", function () {
      if (!quiz.current) return;
      var w = targetWordForQuestion(quiz.current);
      if (!w) { toast("本题没有可保存的目标词"); return; }
      var nowSaved = toggleSaved(w, "实战训练题目");
      toast(nowSaved ? "已加入生词本：" + w : "已移出生词本");
      updateQuizSaveBtn();
    });
    on("#quizSpeak", "click", function () {
      var q = quiz.current; if (!q) return;
      var s = String(q.sentence || "").replace(/_{3,}/g, function () { return q.options[q.answer] || ""; });
      speakText(s);
    });
    on("#againTrain", "click", function () {
      if (quiz.modeKind === "saved") {
        var sq = buildSavedQuizQueue();
        if (sq.length) startQuiz(sq, "saved"); else startQuiz(null, "normal");
      } else if (quiz.modeKind === "wrong" && state.wrongLog.length) {
        startQuiz(dedupeWrongQueue(), "wrong");
      } else startQuiz(null, "normal");
    });
    on("#backSetup", "click", function () {
      var r = $("#trainResult"); if (r) r.hidden = true;
      var st = $("#trainSetup"); if (st) st.hidden = false;
      refreshTrainSide();
    });

    // 生词与错题
    $$("#wbTabs .seg").forEach(function (b) {
      b.addEventListener("click", function () { wbTab = b.getAttribute("data-wbtab"); renderWrongbook(); });
    });
    on("#trainSavedWords", "click", function () {
      var q = buildSavedQuizQueue();
      if (q.length) { go("train"); startQuiz(q, "saved"); }
      else toast("生词本为空，请先去阅读器点词收藏");
    });
    on("#exportSavedCsv", "click", exportSavedCsv);
    function dedupeWrongQueue() {
      var seen = {}, arrOut = [];
      (state.wrongLog || []).forEach(function (w) {
        if (!w.q) return;
        var k = w.q.id || w.q.sentence;
        if (seen[k]) return; seen[k] = true; arrOut.push(w.q);
      });
      return shuffle(arrOut);
    }
    on("#retrainWrongQ", "click", function () {
      var q = dedupeWrongQueue();
      if (!q.length) { toast("暂无错题记录可重练"); return; }
      go("train"); startQuiz(q, "wrong");
    });
    on("#clearWrongLog", "click", function () {
      if (!state.wrongLog.length) { toast("错题记录已是空的"); return; }
      if (confirm("确定清空错题记录？此操作不可撤销。")) {
        state.wrongLog = []; saveState(); updateBadges(); renderWrongbook(); toast("已清空错题记录");
      }
    });

    // 数据导入导出
    var dz = $("#dropZone"), fi = $("#fileInput");
    on(dz, "click", function () { if (fi) fi.click(); });
    ["dragenter", "dragover"].forEach(function (ev) {
      on(dz, ev, function (e) { e.preventDefault(); dz.classList.add("dragover"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      on(dz, ev, function (e) { e.preventDefault(); dz.classList.remove("dragover"); });
    });
    on(dz, "drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    });
    on(fi, "change", function () {
      if (fi.files && fi.files[0]) handleFile(fi.files[0]);
      fi.value = "";
    });
    function handleFile(file) {
      var st = $("#importStatus"); if (!st) return;
      st.hidden = false; st.className = "import-status";
      if (!/\.csv$/i.test(file.name)) { st.className = "import-status err"; st.textContent = "请上传 .csv 文件。"; return; }
      var reader = new FileReader();
      reader.onload = function (e) {
        try {
          var res = importCSV(String(e.target.result));
          st.className = "import-status ok";
          st.textContent = "导入成功：新增 " + res.added + " 条，跳过 " + res.skipped + " 条。已加入 01 法律词库。";
          renderTerms(); renderDashboard();
        } catch (err) { st.className = "import-status err"; st.textContent = "导入失败：" + err.message; }
      };
      reader.readAsText(file, "UTF-8");
    }
    on("#resetImport", "click", function () {
      state.custom = []; saveState(); vocab = ALL.slice();
      VOCAB_ALL_MAP = {}; vocab.forEach(function (v) { if (v.term) VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });
      renderTerms(); renderDashboard(); toast("已恢复内置 110 词库");
    });
    on("#exportBackupJson", "click", function () {
      var payload = { savedWords: state.savedWords, savedMeta: state.savedMeta, quizStats: state.quizStats, wrongLog: state.wrongLog, progress: state.progress };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "legalease_backup.json";
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
      toast("已导出学习进度 JSON 备份");
    });
  }

  function init() {
    setupEvents();
    applyFontSize(state.rdFont || 1);
    renderDashboard();
    renderTerms();
    renderShelf();
    renderClauses();
    renderCases();
    renderWrongbook();
    refreshTrainSide();
    updateBadges();
    var r = parseLocation();
    applyRoute(r.view, r.param);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
