/* ============================================================
   LegalEase v2.0 应用逻辑 · 纯前端零依赖
   结构规范：ui_spec_v2.md（.lr- / .dict-pop / .cmp- / .qz- / .wb-）
   数据契约：.research/v2/SCHEMA.md（<script> 懒加载，禁止 fetch）
   路由兼容：#reading / #reading?doc=C001 / #reading/C001
   ============================================================ */
(function () {
  "use strict";

  var VD = window.VOCAB_DATA || { meta: {}, categories: [], vocab: [] };
  var ALL = (VD.vocab || []).slice();
  var CATEGORIES = VD.categories || [];
  var LEGACY_CASES = (window.CONTENT && window.CONTENT.cases) || [];
  var STORE_KEY = "legalease_state_v2";

  var VOCAB_MAP = {};
  ALL.forEach(function (v) { if (v.term) VOCAB_MAP[v.term.toLowerCase().trim()] = v; });
  // 110 词库常见搭配索引（用于短语固定搭配匹配）
  var COLLOC_VOCAB = {};
  ALL.forEach(function (v) {
    (v.collocations || []).forEach(function (c) {
      var k = normPhrase(c);
      if (k && !COLLOC_VOCAB[k]) COLLOC_VOCAB[k] = v;
    });
  });

  var KIND_ZH = { contract: "完整合同", treaty: "国际条约", case: "判例研读" };
  var KIND_SHORT = { contract: "合同", treaty: "条约", case: "判例" };
  var TOPIC_ZH = {
    "governing-law": "准据法", "dispute-resolution": "争议解决与仲裁", "indemnity": "赔偿与补偿",
    "limitation-liability": "责任限制", "confidentiality": "保密义务", "termination": "终止与解除",
    "force-majeure": "不可抗力", "assignment": "转让与继受", "entire-agreement": "完整协议与可分割性",
    "warranties": "陈述与保证", "non-compete": "排他与竞业限制", "conditions": "先决条件与交割",
    "jurisdiction-scope": "适用范围与管辖"
  };
  var QTYPE_ZH = {
    mixed: "综合实战（混合题型）", context_meaning: "语境词义辨析", connector_cloze: "逻辑连接词完形",
    logic: "条款逻辑与要件", synonym: "近义法律词辨析", collocation: "法律搭配填空"
  };
  var QTYPE_SHORT = {
    mixed: "混合实战", context_meaning: "语境词义", connector_cloze: "逻辑连接词",
    logic: "条款逻辑", synonym: "近义辨析", collocation: "搭配完形"
  };
  var QTYPE_SUB = {
    mixed: "五大实战题型混合抽题，错题与未做题优先",
    context_meaning: "多义词在法律文本中的精确义项，如 avoid 表「宣告无效」",
    connector_cloze: "完整功能短语：subject to / notwithstanding / provided that",
    logic: "条件、但书、例外、时间前提与义务主体的准确理解",
    synonym: "indemnify / compensate、warranty / representation 等辨析",
    collocation: "breach of / governing law / enter into force 等固定搭配"
  };
  var QTYPE_TIP = {
    mixed: "按错题优先与未做优先从五大实战题型中抽题。先通读整句理解条款语境，再作答。",
    context_meaning: "不要凭日常第一词义作答。把选项代回原句，判断该词在合同、公约或判决上下文中的确切法律含义。",
    connector_cloze: "先分清主句义务与修饰条件的边界，再判断连接短语表达的是前提、让步、补充还是排除关系。",
    logic: "先找主句义务主体，再圈出 unless / provided that / subject to 等条件与例外的适用范围，注意必要条件和充分条件的区别。",
    synonym: "比较近义词在法律上的精确边界（如赔偿与补偿、保证与陈述），结合句中宾语、介词搭配与主体判断。",
    collocation: "法律搭配通常整体固定（如 enter into force、breach of），同时核对空格前后的介词与冠词。"
  };
  var TOPIC_FOCUS_POINTS = {
    "governing-law": ["准据法是否明确排除或纳入《联合国国际货物销售合同公约》（CISG）？", "合同准据法与仲裁协议准据法是否分别约定、是否一致？", "是否将「法律」限定为不包括冲突规范（排除反致）？"],
    "dispute-resolution": ["诉讼与仲裁是否互斥明确，仲裁机构、仲裁地与语言是否写全？", "仲裁裁决终局性、临时救济与法院管辖的衔接是否清楚？", "多份关联合同的争议是否允许合并或协调审理？"],
    "indemnity": ["赔偿触发是「违约」还是更宽的「第三方索赔」？", "赔偿范围是否含律师费、利润损失或惩罚性赔偿？", "索赔通知、抗辩控制权与和解同意权如何分配？"],
    "limitation-liability": ["责任上限的计算基数（合同总额/已付费用/倍数）与期限？", "间接损失排除与责任上限的例外是否完整？", "双方责任限制是否对等？"],
    "confidentiality": ["保密信息定义是否含口头披露与衍生资料？", "法定披露例外是否有提前通知程序？", "保密义务在合同终止后是否继续存续及期限？"],
    "termination": ["任意解除与约定解除的条件、通知期如何设定？", "重大违约是否给予补救期（cure period）？", "终止后存续条款（保密、责任、争议解决）范围？"],
    "force-majeure": ["不可抗力事件清单是穷尽式还是开放式？", "受影响方是否有及时通知与减损义务？", "持续超过一定期限时是否触发解除权？"],
    "assignment": ["合同权利转让与义务转移（novation）是否区分处理？", "关联方转让是否豁免或附条件？", "未经同意的转让效力是「无效」还是「可解除」？"],
    "entire-agreement": ["完整协议条款是否排除先前口头/书面陈述的效力？", "是否保留对欺诈性虚假陈述（fraud）的追责空间？", "可分割性条款是否指定了替代条款修改原则？"],
    "warranties": ["陈述与保证是签约日作出还是交割日重复作出？", "是否存在披露函（disclosure letter）限定？", "违反保证的救济是直接违约赔偿还是触发价格调整？"],
    "non-compete": ["限制的业务范围、地域范围与期限是否过宽？", "对高管、核心员工的限制与补偿是否匹配？", "是否允许被动持有少量上市公司股份？"],
    "conditions": ["交割先决条件由哪方受益、可否单方豁免？", "满足先决条件的最晚期限（outside date）与延长机制？", "条件未满足时的终止与费用承担？"],
    "jurisdiction-scope": ["协议适用范围是否明确涵盖关联公司或特定产品？", "地域管辖条款是否排除部分法域的强制监管？", "本条款与其他条款适用范围的优先顺序？"]
  };
  var TOPIC_FALLBACK_FOCUS = ["适用范围与触发条件是否界定清晰？", "义务主体、履行时间节点与通知程序是否明确？", "例外情形、违约责任与救济后果如何分配？"];

  // 内置 48 个真实法律固定搭配（人工校对中文释义）
  var COLLOC_ZH = {
    "force majeure": "不可抗力", "governing law": "准据法（管辖合同的法律）", "applicable law": "适用法律",
    "burden of proof": "举证责任", "standard of proof": "证明标准", "duty of care": "注意义务（谨慎义务）",
    "breach of contract": "违约；违反合同", "material breach": "重大违约", "fundamental breach": "根本违约",
    "liquidated damages": "约定违约金（预定损害赔偿金）", "punitive damages": "惩罚性赔偿", "exemplary damages": "惩戒性赔偿（示范性赔偿）",
    "nominal damages": "象征性赔偿", "specific performance": "实际履行（强制履行）", "without prejudice": "不影响（权利）；无损于（权利）",
    "without prejudice to": "在不损害……的前提下", "subject to": "在符合……的前提下；受……约束", "provided that": "但须；前提是",
    "in accordance with": "依照；按照", "pursuant to": "依据；根据", "by virtue of": "凭借；由于……的效力",
    "in lieu of": "代替；取代", "except as otherwise provided": "除非另有规定", "force of law": "法律效力",
    "enter into force": "生效；施行", "pacta sunt servanda": "约定必须遵守（条约必须信守）", "good faith": "诚信；善意",
    "bona fide": "善意的；真诚行事的", "res judicata": "既判力（一事不再理）", "prima facie": "初步的；表面证据确凿的",
    "ratio decidendi": "判决理由（判决核心理由）", "obiter dictum": "附带意见（法官附带说明）", "due diligence": "尽职调查；应有的注意",
    "letter of credit": "信用证", "bill of lading": "提单", "letter of intent": "意向书",
    "memorandum of understanding": "谅解备忘录", "intellectual property": "知识产权", "trade secret": "商业秘密",
    "unfair competition": "不正当竞争", "statute of limitations": "诉讼时效（时效法规）", "choice of law": "法律选择（选法）",
    "dispute resolution": "争议解决", "arbitral award": "仲裁裁决", "arbitral tribunal": "仲裁庭",
    "set aside": "撤销（判决或裁决）", "in respect of": "关于；就……而言", "on behalf of": "代表；为了……的利益",
    "as of": "截至；自……起（以约定时点为准）", "inter alia": "除其他事项外；其中包括", "mutatis mutandis": "经必要修改后适用",
    "ex aequo et bono": "依公允与善良原则（裁判）"
  };

  var STEP_LABELS = [
    ["step1_facts", "事实梳理"], ["step2_issues", "争点提炼"], ["step3_legalBasis", "依据定位"],
    ["step4_reasoning", "裁判逻辑"], ["step5_chineseStudentTakeaway", "中国法学生启示"]
  ];
  // 显式文档映射（不模糊匹配案名；优先使用 bundle 自带 caseBrief）
  var CASE_DOC_MAP = {};

  // ---------- 工具函数 ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function on(el, ev, fn) { var n = typeof el === "string" ? $(el) : el; if (n) n.addEventListener(ev, fn); return n; }
  function setText(sel, v, r) { var n = $(sel, r); if (n) n.textContent = v; }
  function setHTML(sel, h, r) { var n = $(sel, r); if (n) n.innerHTML = h; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function arr(x) { return Array.isArray(x) ? x : (x == null || x === "" ? [] : [x]); }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : ""; }
  function urlHTML(u, cls, label) {
    var s = safeUrl(u);
    return s ? '<a class="' + (cls || "") + '" href="' + esc(s) + '" target="_blank" rel="noopener noreferrer">' + esc(label || s) + "</a>" : "";
  }
  function shuffle(list) {
    var a = (list || []).slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function fmtNum(n) { return Number(n || 0).toLocaleString("en-US"); }
  function normPhrase(s) { return String(s || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase(); }
  function cleanWord(raw) {
    return String(raw == null ? "" : raw).toLowerCase().replace(/\s+/g, " ")
      .replace(/^[^a-z]+/, "").replace(/[^a-z]+$/, "").trim();
  }
  function escReg(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function docsIndex() { return window.DOCS_INDEX || []; }
  function docIndexById(id) {
    var list = docsIndex();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  var toastTimer;
  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }

  function speakText(text) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      toast("当前浏览器不支持语音朗读"); return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text || "").replace(/_{3,}/g, " blank "));
      u.lang = "en-US"; u.rate = String(text || "").length > 60 ? 0.95 : 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* 忽略 */ }
  }

  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      var old = btn.textContent; btn.textContent = "已复制";
      setTimeout(function () { btn.textContent = old; }, 1200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.left = "-9999px";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast("复制失败，请手动选中复制"); }
    document.body.removeChild(ta);
  }

  // ---------- 状态（兼容 wordbook/quizWrong 对象与 savedWords/wrongLog 数组） ----------
  function loadState() {
    var base = {
      progress: {}, wrong: [], custom: [], drafts: {},
      wordbook: {}, quizWrong: {},
      savedWords: [], masteredWords: [], wrongLog: [],
      quizStats: {}, dictHover: false,
      wordHighlight: { enabled: true, hideMastered: true },
      readerPrefs: { mode: "bi", fontSize: 16, tocOpen: true, asideOpen: true },
      lastDocId: "", lastDocView: "reading"
    };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw) || {};
        Object.keys(base).forEach(function (k) {
          if (s[k] !== undefined && s[k] !== null) base[k] = s[k];
        });
      }
    } catch (e) { /* 忽略损坏数据 */ }
    if (!base.wordbook || typeof base.wordbook !== "object" || Array.isArray(base.wordbook)) base.wordbook = {};
    if (!base.quizWrong || typeof base.quizWrong !== "object" || Array.isArray(base.quizWrong)) base.quizWrong = {};
    if (!Array.isArray(base.wrong)) base.wrong = [];
    if (!Array.isArray(base.custom)) base.custom = [];
    if (!base.wordHighlight) base.wordHighlight = { enabled: true, hideMastered: true };
    if (!base.readerPrefs) base.readerPrefs = { mode: "bi", fontSize: 16, tocOpen: true, asideOpen: true };
    if (base.readerPrefs.mode === "parallel") base.readerPrefs.mode = "bi";
    // 迁移早期版本 savedWords 数组到 wordbook 对象
    if (Array.isArray(safeArr(base.savedWords))) {
      base.savedWords.forEach(function (w) {
        var k = normPhrase(w);
        if (k && !base.wordbook[k]) {
          base.wordbook[k] = { key: k, type: k.indexOf(" ") >= 0 ? "phrase" : "word", surface: k, lemma: k, addedAt: Date.now(), mastered: false };
        }
      });
    }
    return base;
  }
  function safeArr(x) { return Array.isArray(x) ? x : []; }
  var state = loadState();
  var vocab = ALL.concat(state.custom || []);
  var VOCAB_ALL_MAP = {};
  vocab.forEach(function (v) { if (v.term) VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });

  function syncDerivedState() {
    state.savedWords = Object.keys(state.wordbook);
    state.masteredWords = Object.keys(state.wordbook).filter(function (k) { return state.wordbook[k] && state.wordbook[k].mastered; });
    state.wrongLog = Object.keys(state.quizWrong).map(function (k) {
      var w = state.quizWrong[k];
      return { q: wrongItemToQ(w), chosen: w.chosen, ts: w.lastAt };
    }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
  }
  function saveState() {
    syncDerivedState();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (e) { toast("保存失败：浏览器本地存储不可用"); }
  }
  function updateBadges() {
    setText("#wordCount", state.savedWords.length);
    var nQuiz = Object.keys(state.quizWrong).length, nVocab = state.wrong.length;
    setText("#wrongCount", nQuiz + nVocab);
    var wc = $("#wrongCount"); if (wc) wc.title = "实战错题 " + nQuiz + " · 术语错题 " + nVocab;
    setText("#wbkQuizN", nQuiz); setText("#wbkVocabN", nVocab);
    setText("#statSaved", state.savedWords.length);
    setText("#dashSavedCount", state.savedWords.length);
  }

  // ---------- 单词切分与词典查词 ----------
  // 单词级 DOM：<span class="w" data-w="小写">，先切分再逐段 esc，绝不破坏 HTML
  function tokenizeHTML(text) {
    var raw = String(text == null ? "" : text);
    var re = /[A-Za-z]+(?:[-'’][A-Za-z]+)*/g;
    var out = "", last = 0, m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += esc(raw.slice(last, m.index));
      var w = m[0], low = cleanWord(w);
      if (low) out += '<span class="w" data-w="' + esc(low) + '">' + esc(w) + "</span>";
      else out += esc(w);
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
  function cleanDictPos(raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    if (/^[a-z]+:\d+$/i.test(s)) s = s.split(":")[0];
    else if (s.indexOf(",") >= 0 && /:/.test(s)) s = s.split(",")[0].split(":")[0];
    var map = { a: "adj.", adj: "adj.", ad: "adv.", adv: "adv.", v: "v.", vt: "vt.", vi: "vi.", n: "n.", p: "prep.", prep: "prep.", c: "conj.", conj: "conj.", u: "int.", int: "int.", pron: "pron.", r: "pron.", num: "num.", art: "art.", abbr: "abbr." };
    return map[s.toLowerCase()] || s;
  }
  function readDictObj(obj, key) {
    if (!obj || !obj[key]) return null;
    var v = obj[key];
    if (Array.isArray(v)) {
      return { phonetic: normalizePhonetic(v[0]), pos: cleanDictPos(v[1]), zh: String(v[2] || ""), en: String(v[3] || ""), collins: v[4] || 0 };
    }
    if (typeof v === "object") {
      return { phonetic: normalizePhonetic(v.phonetic || v.ipa || ""), pos: String(v.pos || ""), zh: String(v.zh || v.translation || ""), en: String(v.en || v.definition || ""), collins: v.collins || 0 };
    }
    return null;
  }
  function dictLookup(key) {
    var hit = readDictObj(window.DICT_CORE, key);
    if (hit) return hit;
    return readDictObj(window.DICT_EXTRA, key);
  }
  function stripPossessive(w) {
    if (/['’]s$/.test(w)) return { stem: w.slice(0, -2), possessive: true };
    return { stem: w, possessive: false };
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
      if (word.length >= 4 && word.slice(-3) === "ies") push(word.slice(0, -3) + "y");
      if (word.length >= 4 && word.slice(-3) === "ied") push(word.slice(0, -3) + "y");
      if (word.length > 3 && word.slice(-2) === "es") { push(word.slice(0, -2)); push(word.slice(0, -1)); }
      else if (word.length > 3 && word.slice(-1) === "s" && !/ss$|us$|is$/.test(word)) push(word.slice(0, -1));
      if (word.length >= 4 && word.slice(-2) === "ed") {
        var s2 = word.slice(0, -2), s1 = word.slice(0, -1);
        push(s2); push(s1);
        if (s2.length > 2 && /([^aeiou])\1$/.test(s2)) push(s2.slice(0, -1));
      }
      if (word.length >= 4 && word.slice(-3) === "ing") {
        var g = word.slice(0, -3);
        push(g); push(g + "e");
        if (g.length > 2 && /([^aeiou])\1$/.test(g)) push(g.slice(0, -1));
      }
    }
    return out;
  }

  function lookupWord(raw) {
    var cleaned = cleanWord(raw);
    var posInfo = stripPossessive(cleaned);
    var baseWord = posInfo.stem;
    var res = {
      word: cleaned, lemma: cleaned, phonetic: "", pos: "", zhLines: [],
      enDef: "", collins: 0, legal: null, found: false,
      possessive: posInfo.possessive
    };
    if (!cleaned) return res;

    if (cleaned.indexOf(" ") >= 0) {
      var legalPhr = VOCAB_ALL_MAP[cleaned] || null, dphr = dictLookup(cleaned);
      res.legal = legalPhr;
      if (dphr) fillDictRes(res, dphr);
      res.found = !!(legalPhr || dphr);
      return res;
    }

    var cands = lemmaCandidates(baseWord);
    // 1. 精确词形本身命中
    var exactLegal = VOCAB_ALL_MAP[baseWord] || null, exactDict = dictLookup(baseWord);
    if (exactDict) {
      var mappedLemma = (window.DICT_FORMS && window.DICT_FORMS[baseWord]) ? window.DICT_FORMS[baseWord] : baseWord;
      res.lemma = mappedLemma;
      var lemmaDict = mappedLemma !== baseWord ? dictLookup(mappedLemma) : null;
      if (lemmaDict && lemmaDict.zh) {
        fillDictRes(res, lemmaDict);
        var surfaceFirst = String(exactDict.zh || "").split(/\n+/)[0];
        if (surfaceFirst && res.zhLines.indexOf(surfaceFirst) < 0 && surfaceFirst.length < 60) res.zhLines.push("〔本形释义〕" + surfaceFirst);
      } else {
        fillDictRes(res, exactDict);
      }
      res.legal = exactLegal || (VOCAB_ALL_MAP[mappedLemma] || null);
      res.found = true;
      return res;
    }
    // 2. 变形候选：先找 110 法律词库命中，再找通用词典命中
    for (var i = 1; i < cands.length; i++) {
      if (VOCAB_ALL_MAP[cands[i]]) {
        res.lemma = cands[i]; res.legal = VOCAB_ALL_MAP[cands[i]];
        var ld = dictLookup(cands[i]);
        if (ld) fillDictRes(res, ld);
        res.found = true; return res;
      }
    }
    for (var j = 1; j < cands.length; j++) {
      if (Math.abs(cands[j].length - baseWord.length) > 3) continue;
      var dj = dictLookup(cands[j]);
      if (dj) {
        res.lemma = cands[j]; fillDictRes(res, dj);
        res.legal = exactLegal || null; res.found = true; return res;
      }
    }
    // 3. 仅法律词库命中（无通用词典时也可展示法律义项）
    if (exactLegal) {
      res.legal = exactLegal; res.found = true;
      res.phonetic = normalizePhonetic(exactLegal.ipa);
      return res;
    }
    res.lemma = cands.length > 1 ? cands[1] : baseWord;
    return res;
  }
  function fillDictRes(res, d) {
    res.phonetic = d.phonetic; res.pos = d.pos; res.collins = d.collins;
    res.zhLines = String(d.zh || "").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    res.enDef = String(d.en || "").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 3).join("\n");
  }

  function lookupPhrase(text) {
    var phrase = String(text || "").replace(/\s+/g, " ").trim();
    var key = normPhrase(phrase);
    var fixedZh = COLLOC_ZH[key] || "";
    var legal = VOCAB_ALL_MAP[key] || null;
    var viaColloc = false;
    if (!legal && COLLOC_VOCAB[key]) { legal = COLLOC_VOCAB[key]; viaColloc = true; }
    var dictHit = dictLookup(key);
    if (window.PHRASE_DICT && window.PHRASE_DICT[key]) fixedZh = window.PHRASE_DICT[key].zh || fixedZh;

    if (fixedZh || legal || dictHit) {
      var zh = fixedZh || (legal ? legal.zh : "") || (dictHit ? dictHit.zh.split("\n")[0] : "");
      return { mode: "fixed", text: phrase, key: key, zh: zh, legal: legal, viaColloc: viaColloc, dict: dictHit, isFixedZh: !!fixedZh };
    }
    var words = phrase.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || [];
    var parts = words.slice(0, 8).map(function (w) {
      // 先尝试 2 词子搭配再查单词首义
      var r = lookupWord(w);
      var line = r.legal ? r.legal.zh.split(/[；;]/)[0] : (r.zhLines[0] || "—");
      return { w: w, zh: line };
    });
    return { mode: "approx", text: phrase, key: key, words: parts, legal: null };
  }

  // dict_extra 按需异步加载（不首屏加载 3.6MB 文件）
  var extraState = "idle", extraCbs = [];
  function ensureExtraDict(cb) {
    if (extraState === "loaded" || (window.DICT_EXTRA && Object.keys(window.DICT_EXTRA).length > 100)) {
      extraState = "loaded"; if (cb) cb(); return;
    }
    if (extraState === "error") { if (cb) cb(); return; }
    if (cb) extraCbs.push(cb);
    if (extraState === "loading") return;
    extraState = "loading";
    var s = document.createElement("script");
    s.src = "data/dict_extra.js"; s.async = true;
    function finish() {
      var list = extraCbs.splice(0);
      list.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    s.onload = function () { extraState = "loaded"; finish(); };
    s.onerror = function () { extraState = "error"; finish(); };
    document.head.appendChild(s);
  }

  // ---------- 生词本操作（state.wordbook） ----------
  function entrySavedFor(wordRes) {
    return state.wordbook[wordRes.lemma] || state.wordbook[wordRes.word] || null;
  }
  function toggleWordSaved(surface, ctxInfo, forceLemma) {
    var r = lookupWord(surface);
    var key = r.lemma || cleanWord(surface);
    if (state.wordbook[key]) {
      delete state.wordbook[key];
      saveState(); afterWordbookChange();
      toast("已移出生词本");
      return false;
    }
    var phr = key.indexOf(" ") >= 0 ? lookupPhrase(key) : null;
    var legal = r.legal;
    var cInfo = ctxInfo || {};
    state.wordbook[key] = {
      key: key,
      type: key.indexOf(" ") >= 0 ? "phrase" : "word",
      surface: r.word, lemma: key,
      phonetic: r.phonetic || (legal && legal.ipa) || "",
      pos: r.pos || (legal && legal.pos) || "",
      zhLegal: legal ? legal.zh : (phr && phr.mode === "fixed" && phr.isFixedZh ? phr.zh : ""),
      zh: phr && phr.mode === "fixed" ? phr.zh : (r.zhLines.slice(0, 2).join("；") || (phr && phr.mode === "approx" ? phr.words.map(function (x) { return x.zh; }).join("；") : "")),
      en: r.enDef || (legal && legal.en ? String(legal.en) : ""),
      isLegal: !!legal, category: (legal && legal.category) || "",
      contextEn: cInfo.contextEn || cInfo.text || "",
      contextZh: cInfo.contextZh || "",
      docId: cInfo.docId || "", secIndex: cInfo.secIndex != null ? cInfo.secIndex : null,
      paraIndex: cInfo.paraIndex != null ? cInfo.paraIndex : null,
      docTitle: cInfo.docTitle || activeDocTitleFor(cInfo.docId) || "点词收藏",
      addedAt: Date.now(), mastered: false, reviewCount: 0
    };
    saveState(); afterWordbookChange();
    toast("已加入生词本：" + key);
    return true;
  }
  function activeDocTitleFor(docId) {
    if (!docId) return "";
    var di = docIndexById(docId);
    return di ? (di.titleZh || di.title || docId) : (docCache[docId] ? (docCache[docId].titleZh || docCache[docId].title || docId) : "");
  }
  function removeWordbookKey(key) {
    if (state.wordbook[key]) { delete state.wordbook[key]; saveState(); afterWordbookChange(); }
  }
  function afterWordbookChange() {
    updateBadges(); refreshSavedHighlight();
    if (currentView === "wordbook") renderWordbook();
    if (reader && reader.host && document.contains(reader.host)) renderReaderTermsIfOpen();
    renderOpenPopSaveButton();
    renderTrainPoolInfo();
  }

  // 正文生词高亮（.w 加 .w-saved，控制开关）
  var savedLemmaCache = null, savedCacheTs = 0;
  function buildSavedMatchSet() {
    var set = {};
    Object.keys(state.wordbook).forEach(function (k) {
      var e = state.wordbook[k] || {};
      if (e.type === "phrase" || k.indexOf(" ") >= 0) return;
      if (state.wordHighlight.hideMastered && e.mastered) return;
      set[k] = true;
      if (e.surface) set[e.surface] = true;
      lemmaCandidates(k).slice(1).forEach(function (l) { set[l] = true; });
    });
    return set;
  }
  function refreshSavedHighlight() {
    var enabled = state.wordHighlight && state.wordHighlight.enabled;
    var set = enabled ? buildSavedMatchSet() : {};
    $$(".w").forEach(function (el) {
      var w = el.getAttribute("data-w") || "", hit = !!set[w];
      if (!hit && enabled) {
        var c = lemmaCandidates(w);
        for (var i = 1; i < c.length; i++) if (set[c[i]]) { hit = true; break; }
      }
      el.classList.toggle("w-saved", hit);
      el.classList.toggle("lr-vocab-saved", hit);
    });
  }

  // ---------- 词典气泡（单实例 #dictPop） ----------
  var popOpen = false, popType = "word", popData = null, popCtx = null, popRect = null;
  var popExpanded = false, popKey = "", popTrigger = "click", lastPopAt = 0;
  var hoverTimer = null, popCloseTimer = null, bridgeTimer = null, activeWordSpan = null;
  var ABBRS = ["Art.", "Arts.", "Sec.", "No.", "Nos.", "Inc.", "Ltd.", "Corp.", "Co.", "U.S.", "U.K.", "e.g.", "i.e.", "v.", "Mr.", "Ms.", "Dr.", "cl.", "para.", "Fig.", "Eq."];
  var SPEAKER_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>';

  function splitSentencesEn(text) {
    var raw = String(text || "");
    var out = [], start = 0, re = /[.?!]+(?:[”"')\]]*)\s+/g, m;
    while ((m = re.exec(raw)) !== null) {
      var end = m.index + m[0].length;
      var piece = raw.slice(start, end).trim();
      var beforeDot = piece.replace(/[.?!]+.*$/, "") + (piece.match(/[.?!]+/) ? piece.match(/[.?!]+/)[0] : "");
      var isAbbr = false;
      for (var i = 0; i < ABBRS.length; i++) {
        if (piece.slice(0, piece.indexOf(ABBRS[i]) + ABBRS[i].length) === piece.slice(0, ABBRS[i].length + (piece.length - ABBRS[i].length)) && piece.indexOf(ABBRS[i]) >= 0) {
          // 末尾命中缩写检查（下面用精确尾部判断）
        }
      }
      var tailCheck = piece.trim();
      for (var j = 0; j < ABBRS.length; j++) {
        if (tailCheck.slice(-ABBRS[j].length).toLowerCase() === ABBRS[j].toLowerCase()) { isAbbr = true; break; }
      }
      if (/(\b[A-Z]\.){1,3}$/.test(tailCheck)) isAbbr = true;
      if (isAbbr) continue;
      out.push({ text: piece, start: start, end: end });
      start = end;
    }
    if (start < raw.length && raw.slice(start).trim()) out.push({ text: raw.slice(start).trim(), start: start, end: raw.length });
    return out;
  }

  function contextForElement(el, clickedWord) {
    if (!el || !el.closest) return {};
    var pair = el.closest(".lr-pair");
    if (pair) {
      var docId = pair.getAttribute("data-doc-id") || (pair.getAttribute("data-sec-index") != null && reader.doc ? reader.doc.id : "");
      var si = parseInt(pair.getAttribute("data-sec-index") || pair.getAttribute("data-sec") || "0", 10);
      var pi = parseInt(pair.getAttribute("data-para-index") || pair.getAttribute("data-para") || "0", 10);
      var doc = docCache[docId] || (reader.doc && reader.doc.id === docId ? reader.doc : null);
      var p = doc && doc.sections && doc.sections[si] && doc.sections[si].paragraphs && doc.sections[si].paragraphs[pi];
      var en = p ? String(p.en || "") : (pair.querySelector(".lr-en") || {}).textContent || "";
      var zh = p ? String(p.zh || "") : (pair.querySelector(".lr-zh") || {}).textContent || "";
      var dIdx = docIndexById(docId);
      return buildSentenceContext(en, zh, clickedWord, { docId: docId, secIndex: si, paraIndex: pi, docTitle: (doc && (doc.titleZh || doc.title)) || (dIdx && (dIdx.titleZh || dIdx.title)) || docId, el: pair });
    }
    var sentEl = el.closest(".qz-sentence, [data-ctx-root], .lr-en");
    if (sentEl) {
      var txt = (sentEl.textContent || "").replace(/\s+/g, " ").trim();
      var docId2 = sentEl.getAttribute("data-doc-id") || "";
      return { text: txt, contextEn: txt.slice(0, 180), contextZh: "", docId: docId2, el: sentEl };
    }
    return { text: "", el: null };
  }

  function buildSentenceContext(en, zh, word, info) {
    en = String(en || "").replace(/\s+/g, " ");
    var sentences = splitSentencesEn(en);
    var targetIdx = -1;
    if (word) targetIdx = en.toLowerCase().indexOf(String(word).toLowerCase());
    var k = -1;
    if (targetIdx >= 0) {
      for (var i = 0; i < sentences.length; i++) {
        if (targetIdx >= sentences[i].start && targetIdx <= sentences[i].end) { k = i; break; }
      }
    }
    var sentEn, foundWordIdx = -1;
    if (k >= 0) {
      sentEn = sentences[k].text;
      foundWordIdx = sentEn.toLowerCase().indexOf(String(word || "").toLowerCase());
    } else {
      sentEn = targetIdx >= 0 && en.length > 360 ? en.slice(Math.max(0, targetIdx - 120), targetIdx + 240) : en.slice(0, 360);
      if (en.length > 360) {
        if (targetIdx >= 120) sentEn = "…" + sentEn;
        if (targetIdx + 240 < en.length) sentEn += "…";
      }
      foundWordIdx = sentEn.toLowerCase().indexOf(String(word || "").toLowerCase());
    }

    var out = {
      text: sentEn, contextEn: sentEn, contextZh: "",
      docId: info.docId, secIndex: info.secIndex, paraIndex: info.paraIndex,
      docTitle: info.docTitle, el: info.el, ctxLabelZh: "", sentEnHTML: ""
    };
    if (foundWordIdx >= 0 && word) {
      out.sentEnHTML = esc(sentEn.slice(0, foundWordIdx)) + "<strong>" + esc(sentEn.substr(foundWordIdx, String(word).length)) + "</strong>" + esc(sentEn.slice(foundWordIdx + String(word).length));
    } else out.sentEnHTML = esc(sentEn);

    var z = String(zh || "").trim();
    if (z) {
      var zhSents = z.match(/[^。！？]+[。！？]*/g) || [];
      zhSents = zhSents.map(function (s) { return s.trim(); }).filter(Boolean);
      if (k >= 0 && zhSents.length === sentences.length && k < zhSents.length) {
        out.contextZh = zhSents[k];
        out.ctxLabelZh = "所在句参考译文";
      } else {
        out.contextZh = z.length > 90 ? z.slice(0, 90) + "…" : z;
        out.ctxLabelZh = "本段译文参考（节选）";
      }
    }
    return out;
  }

  function openWordPop(raw, rect, ctxInfo, trigger) {
    clearTimeout(popCloseTimer); clearTimeout(bridgeTimer); clearTimeout(hoverTimer);
    var prevWordEl = activeWordSpan;
    if (prevWordEl && document.contains(prevWordEl)) prevWordEl.classList.remove("lr-w-active");
    var r = lookupWord(raw);
    var dispW = String(raw || "").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    if (dispW && dispW.indexOf(" ") < 0) r.word = dispW;
    popType = "word"; popData = r; popRect = rect || null; popCtx = ctxInfo || {};
    popExpanded = false; popTrigger = trigger || "click";
    popKey = "w:" + r.word + "|" + r.lemma;
    renderWordPop();
    lastPopAt = Date.now();
    var pop = $("#dictPop");
    pop.hidden = false; pop.classList.remove("is-phrase"); popOpen = true;
    var sc = $(".dict-pop__scroll", pop); if (sc) sc.scrollTop = 0;
    placePop(popRect);

    // 找到正文中对应的 .w 元素加激活标记
    var wEl = rect && rect._srcEl ? rect._srcEl : findActiveSpanForWord(r.word, ctxInfo && ctxInfo.el);
    activeWordSpan = wEl || null;
    if (activeWordSpan) activeWordSpan.classList.add("lr-w-active");

    // core / vocab 均未命中时按需加载 dict_extra 后刷新当前气泡
    if ((!r.found || (!r.zhLines.length && !r.legal)) && extraState !== "loaded" && extraState !== "error") {
      var want = popKey;
      ensureExtraDict(function () {
        if (!popOpen || popType !== "word" || popKey !== want) return;
        var again = lookupWord(raw);
        if (again.found && (again.zhLines.length || again.legal)) {
          popData = again; renderWordPop(); placePop(popRect);
        }
      });
    }
  }

  function findActiveSpanForWord(w, rootEl) {
    var scope = rootEl || (reader && reader.host) || document;
    return scope.querySelector('.w[data-w="' + String(w || "").replace(/["\\]/g, "") + '"]');
  }

  function openPhrasePop(text, rect, ctxInfo, trigger) {
    clearTimeout(popCloseTimer); clearTimeout(hoverTimer);
    var p = lookupPhrase(text);
    popType = "phrase"; popData = p; popRect = rect || null; popCtx = ctxInfo || {};
    popExpanded = false; popTrigger = trigger || "phrase"; popKey = "p:" + p.key;
    renderPhrasePop();
    lastPopAt = Date.now();
    var pop = $("#dictPop");
    pop.hidden = false; pop.classList.add("is-phrase"); popOpen = true;
    var sc = $(".dict-pop__scroll", pop); if (sc) sc.scrollTop = 0;
    placePop(popRect);

    if (p.mode === "approx" && extraState !== "loaded" && extraState !== "error") {
      var want = popKey;
      ensureExtraDict(function () {
        if (!popOpen || popType !== "phrase" || popKey !== want) return;
        popData = lookupPhrase(text); renderPhrasePop(); placePop(popRect);
      });
    }
  }

  function popContextHTML() {
    if (!popCtx || (!popCtx.contextEn && !popCtx.text)) return "";
    var enHtml = popCtx.sentEnHTML || esc((popCtx.contextEn || popCtx.text || "").slice(0, 180));
    var zhPart = popCtx.contextZh ? '<div class="dict-pop__ctx-zh"><span class="dict-pop__ctx-zh-label">' + esc(popCtx.ctxLabelZh || "参考译文") + '</span>' + esc(popCtx.contextZh) + '</div>' : "";
    return '<div class="dict-pop__ctx"><div class="dict-pop__ctx-label"><span>当前句语境</span><button type="button" class="dict-pop__locate" data-dp="locate">定位本段</button></div>' +
      '<div class="dict-pop__ctx-en">' + enHtml + '</div>' + zhPart + '</div>';
  }

  function renderWordPop() {
    var r = popData;
    var legal = r.legal;
    var ipa = normalizePhonetic(legal && legal.ipa) || r.phonetic || "";
    var canTTS = !!("speechSynthesis" in window);
    var savedEntry = entrySavedFor(r);
    var isSavedNow = !!savedEntry;

    var head = '<div class="dict-pop__head"><span class="dict-pop__word">' + esc(r.word) + '</span>' +
      (ipa ? '<span class="dict-pop__ipa">' + esc(ipa) + '</span>' : '') +
      (canTTS ? '<button type="button" class="dict-pop__speak" data-dp="speak" aria-label="朗读 ' + esc(r.word) + '">' + SPEAKER_SVG + '<span>发音</span></button>' : '') +
      '<button type="button" class="dict-pop__close" data-dp="close" aria-label="关闭释义">×</button></div>';

    var tags = [];
    if (r.lemma && r.lemma !== r.word) tags.push('原形 <button type="button" class="dict-pop__lemma-btn" data-dp="lemma"> ' + esc(r.lemma) + '</button>');
    if (r.possessive) tags.push('<span>所属格形式</span>');
    if (legal) tags.push('<span class="dict-pop__tag">法律术语</span><span>' + esc(legal.category || "法律词库") + '</span>');
    var subline = tags.length ? '<div class="dict-pop__subline">' + tags.join("") + '</div>' : "";

    var secs = "";
    if (legal) {
      secs += '<div class="dict-pop__sec"><div class="dict-pop__label">法律义项 · ' + esc(legal.category || "法律词库") + '</div>' +
        '<div class="dict-pop__zh-line dict-pop__zh-line--legal">' + esc(legal.zh) + '</div></div>';
    }
    if (r.zhLines.length) {
      var showLines = popExpanded ? r.zhLines : r.zhLines.slice(0, 4);
      var linesHtml = showLines.map(function (line) {
        var m = line.match(/^((?:n|v|vt|vi|adj|adv|prep|conj|pron|art|num|int|abbr|phr)\.\s*)(.*)$/i);
        return '<div class="dict-pop__zh-line">' + (m ? '<span class="dict-pop__pos">' + esc(m[1]) + '</span>' + esc(m[2]) : esc(line)) + '</div>';
      }).join("");
      if (!popExpanded && r.zhLines.length > 4) {
        linesHtml += '<button type="button" class="dict-pop__more" data-dp="expand">展开全部 (共 ' + r.zhLines.length + ' 条)</button>';
      } else if (popExpanded && r.zhLines.length > 4) {
        linesHtml += '<button type="button" class="dict-pop__more" data-dp="expand">收起</button>';
      }
      secs += '<div class="dict-pop__sec"><div class="dict-pop__label">' + (legal ? "通用释义" : "词典释义") + '</div>' + linesHtml + '</div>';
    } else if (!legal) {
      secs += '<div class="dict-pop__sec"><div class="dict-pop__miss">本地法律词库与一般词典暂未收录该词，已保留语境供收藏核对。</div>' +
        '<a class="dict-pop__cambridge" href="https://dictionary.cambridge.org/dictionary/english/' + encodeURIComponent(r.lemma || r.word) + '" target="_blank" rel="noopener noreferrer">在剑桥词典查询 ↗</a></div>';
    }

    var enParts = [];
    if (legal && legal.en) enParts.push('<div class="dict-pop__label">法律</div><p>' + esc(String(legal.en).slice(0, 450)) + '</p>');
    if (r.enDef) enParts.push('<div class="dict-pop__label">通用</div><p>' + esc(r.enDef).replace(/\n/g, "<br>") + '</p>');
    if (enParts.length) {
      secs += '<div class="dict-pop__sec dict-pop__en"><details><summary>英文释义</summary>' + enParts.join("") + '</details></div>';
    }

    var colls = legal && (legal.collocations || []).length ? '<div class="dict-pop__sec"><div class="dict-pop__label">常见搭配</div><div class="dict-pop__colls">' +
      legal.collocations.slice(0, 4).map(function (c) { return '<button type="button" class="dict-pop__coll-btn" data-dp-coll="' + esc(c) + '">' + esc(c) + '</button>'; }).join("") + '</div></div>' : "";

    var foot = '<div class="dict-pop__actions">' +
      '<button type="button" class="dict-pop__save' + (isSavedNow ? " is-saved" : "") + '" data-dp="save">' + (isSavedNow ? "★ 已在生词本" : "☆ 加入生词本") + '</button>' +
      '<button type="button" class="dict-pop__find" data-dp="find">在全文查找该词</button></div>';

    var pop = $("#dictPop");
    pop.innerHTML = head + subline + '<div class="dict-pop__scroll">' + secs + colls + popContextHTML() + '</div>' + foot;
    pop.setAttribute("data-speak", r.word);
  }

  function renderPhrasePop() {
    var p = popData;
    var isSavedNow = !!state.wordbook[p.key];
    var canTTS = !!("speechSynthesis" in window);
    var head = '<div class="dict-pop__head"><span class="dict-pop__word is-phrase">' + esc(p.text) + '</span>' +
      (canTTS ? '<button type="button" class="dict-pop__speak" data-dp="speak" aria-label="朗读短语">' + SPEAKER_SVG + '<span>发音</span></button>' : '') +
      '<button type="button" class="dict-pop__close" data-dp="close" aria-label="关闭释义">×</button></div>';
    var subline = '<div class="dict-pop__subline"><span class="dict-pop__tag">短语速查</span><span>' + (p.mode === "fixed" ? "固定搭配 / 词组" : "非固定词组搭配") + '</span></div>';

    var body = "";
    if (p.mode === "fixed") {
      body = '<div class="dict-pop__sec"><div class="dict-pop__label">固定释义</div><div class="dict-pop__zh-line dict-pop__zh-line--legal">' + esc(p.zh) + '</div>' +
        (p.viaColloc && p.legal ? '<div class="dict-pop__label" style="margin-top:4px">所属词条：' + esc(p.legal.term) + '</div>' : "") + '</div>';
    } else {
      body = '<div class="dict-pop__sec"><div class="dict-pop__label">逐词参考释义（非固定搭配译法）</div>' +
        p.words.map(function (x) {
          return '<div class="dict-pop__part"><b>' + esc(x.w) + '</b><span>' + esc(x.zh) + '</span></div>';
        }).join("") + '</div>';
    }
    var foot = '<div class="dict-pop__actions">' +
      '<button type="button" class="dict-pop__save' + (isSavedNow ? " is-saved" : "") + '" data-dp="save">' + (isSavedNow ? "★ 已在生词本" : "☆ 加入生词本") + '</button>' +
      '<button type="button" class="dict-pop__find" data-dp="find">在全文查找短语</button></div>';

    var pop = $("#dictPop");
    pop.innerHTML = head + subline + '<div class="dict-pop__scroll">' + body + popContextHTML() + '</div>' + foot;
    pop.setAttribute("data-speak", p.text);
  }

  function renderOpenPopSaveButton() {
    if (!popOpen) return;
    var btn = $("#dictPop [data-dp='save']");
    if (!btn) return;
    var saved = false;
    if (popType === "word" && popData) saved = !!entrySavedFor(popData);
    else if (popData) saved = !!state.wordbook[popData.key];
    btn.classList.toggle("is-saved", saved);
    btn.textContent = saved ? "★ 已在生词本" : "☆ 加入生词本";
  }

  function placePop(anchorRect) {
    var pop = $("#dictPop");
    if (!pop || pop.hidden) return;
    if (window.innerWidth <= 600) { pop.style.left = ""; pop.style.top = ""; applyMobileBodyPad(true); return; }
    applyMobileBodyPad(false);
    var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    var pw = pop.offsetWidth || 348, ph = pop.offsetHeight || 300;
    var r = anchorRect && typeof anchorRect.left === "number" ? anchorRect : { left: vw / 2 - 40, right: vw / 2 + 40, top: vh / 3, bottom: vh / 3 + 20 };
    var margin = 10, gap = 8;
    var top = r.bottom + gap;
    if (top + ph > vh - margin) top = r.top - ph - gap;
    if (top < margin) {
      var spaceBelow = vh - r.bottom - gap - margin, spaceAbove = r.top - gap - margin;
      if (spaceBelow >= spaceAbove) { top = r.bottom + gap; pop.style.maxHeight = Math.max(240, spaceBelow) + "px"; }
      else { top = margin; pop.style.maxHeight = Math.max(240, spaceAbove) + "px"; }
    } else pop.style.maxHeight = "min(74vh,460px)";
    var left = Math.max(margin, Math.min(r.left, vw - pw - margin));
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.max(margin, Math.round(top)) + "px";
    // 自检避免遮挡所点单词
    var pr = pop.getBoundingClientRect();
    var overlapX = Math.min(pr.right, r.right) - Math.max(pr.left, r.left);
    var overlapY = Math.min(pr.bottom, r.bottom) - Math.max(pr.top, r.top);
    if (overlapX > 0 && overlapY > 0) {
      var altAbove = r.top - pr.height - gap;
      if (altAbove >= margin) pop.style.top = Math.round(altAbove) + "px";
      else pop.style.top = Math.round(Math.min(vh - pr.height - margin, r.bottom + gap)) + "px";
    }
  }
  function applyMobileBodyPad(onFlag) {
    $$(".lr-body").forEach(function (b) {
      b.style.paddingBottom = onFlag ? "calc(42vh + 32px)" : "";
    });
  }
  function closeDictPop() {
    var pop = $("#dictPop"); if (pop) pop.hidden = true;
    popOpen = false; popKey = ""; popTrigger = "click";
    clearTimeout(popCloseTimer); clearTimeout(hoverTimer); clearTimeout(bridgeTimer);
    if (activeWordSpan && document.contains(activeWordSpan)) activeWordSpan.classList.remove("lr-w-active");
    activeWordSpan = null;
    applyMobileBodyPad(false);
  }

  // ---------- 文档懒加载（相对路径 + 缓存 + 并发限制） ----------
  var docCache = {}, docWaiters = {};
  function loadDoc(id, cb) {
    if (!id || !/^[A-Za-z0-9_-]{2,20}$/.test(String(id))) { if (cb) cb(null); return; }
    id = String(id);
    if (docCache[id]) { if (cb) cb(docCache[id]); return; }
    if (window.LEGAL_DOCS && window.LEGAL_DOCS[id]) { docCache[id] = window.LEGAL_DOCS[id]; if (cb) cb(docCache[id]); return; }
    if (docWaiters[id]) { if (cb) docWaiters[id].push(cb); return; }
    docWaiters[id] = cb ? [cb] : [];
    var script = document.createElement("script");
    script.src = "data/docs/" + encodeURIComponent(id) + ".js";
    script.async = true;
    var finished = false;
    var timer = setTimeout(function () { finish(false); }, 25000);
    function finish(ok) {
      if (finished) return; finished = true; clearTimeout(timer);
      var d = ok && window.LEGAL_DOCS ? window.LEGAL_DOCS[id] : null;
      if (d) docCache[id] = d;
      var cbs = docWaiters[id] || []; delete docWaiters[id];
      try { if (script.parentNode) script.parentNode.removeChild(script); } catch (e) {}
      cbs.forEach(function (fn) { try { fn(d || null); } catch (err) { console.error(err); } });
    }
    script.onload = function () { finish(true); };
    script.onerror = function () { finish(false); };
    document.head.appendChild(script);
  }
  function loadMany(ids, done) {
    var uniq = [], seen = {};
    (ids || []).forEach(function (id) { if (id && !seen[id]) { seen[id] = true; uniq.push(id); } });
    var pending = uniq.filter(function (id) { return !docCache[id]; });
    if (!pending.length) { if (done) done(); return; }
    var idx = 0, active = 0, finished = 0;
    function next() {
      if (finished >= pending.length) { if (done) done(); return; }
      while (active < 4 && idx < pending.length) {
        var id = pending[idx++]; active++;
        loadDoc(id, function () { active--; finished++; next(); });
      }
    }
    next();
  }

  // ---------- 路由（支持 #view、#view/ID、#view?doc=ID&sec=1&para=0） ----------
  var TITLES = {
    cover: "封面", dashboard: "工作台", terms: "术语学习", reading: "法律文献阅览室",
    clauses: "合同条款比较台", cases: "判例研读", wordbook: "生词本", wrongbook: "错题本",
    train: "实战训练", writing: "法律写作（未开放）", data: "数据与维护", about: "关于项目"
  };
  var currentView = "cover";

  function parseLocation() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var qIdx = raw.indexOf("?");
    var pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    var queryStr = qIdx >= 0 ? raw.slice(qIdx + 1) : "";
    var parts = pathPart.split("/").filter(Boolean);
    var v = parts[0] || "cover";
    if (!TITLES[v]) v = "cover";
    var sub = parts.length > 1 ? decodeURIComponent(parts.slice(1).join("/")) : "";
    var params = new URLSearchParams(queryStr);
    var docId = params.get("doc") || sub || "";
    var sec = params.has("sec") ? parseInt(params.get("sec"), 10) : null;
    var para = params.has("para") ? parseInt(params.get("para"), 10) : null;
    if (!isNaN(sec) || !isNaN(para)) {
      // 若来自 URL 参数也支持跳转
    } else { sec = null; para = null; }
    return { view: v, docId: docId, sec: sec != null && !isNaN(sec) ? sec : null, para: para != null && !isNaN(para) ? para : null, topic: params.get("topic") || "" };
  }

  function buildHash(view, opts) {
    if (!opts) return "#" + view;
    var qs = [];
    if (opts.doc) qs.push("doc=" + encodeURIComponent(opts.doc));
    if (opts.sec != null) qs.push("sec=" + encodeURIComponent(opts.sec));
    if (opts.para != null) qs.push("para=" + encodeURIComponent(opts.para));
    if (opts.topic) qs.push("topic=" + encodeURIComponent(opts.topic));
    return "#" + view + (qs.length ? "?" + qs.join("&") : "");
  }

  function go(view, opts) {
    if (typeof opts === "string") opts = { doc: opts };
    if (!TITLES[view]) view = "cover";
    var h = buildHash(view, opts || null);
    if (location.hash === h || (view === "reading" && !opts && location.hash === "#reading/")) {
      applyRoute(view, opts || {});
    } else {
      location.hash = h; // hashchange 触发 applyRoute
    }
  }
  window.__go = go;
  window.loadDoc = loadDoc;
  window.openDocContext = function (docId, secIndex, paraIndex) { openDocAt(docId, secIndex, paraIndex); };
  window.__reader = { lookupWord: lookupWord, lookupPhrase: lookupPhrase, tokenizeHTML: tokenizeHTML };

  function openDocAt(docId, secIndex, paraIndex, returnTo, forceView) {
    if (!docId) return;
    var di = docIndexById(docId) || docCache[docId];
    var isCase = di && di.kind === "case";
    var targetView = forceView || (isCase ? "cases" : "reading");
    try {
      if (secIndex != null || paraIndex != null) {
        sessionStorage.setItem("legalease_pending_loc", JSON.stringify({ docId: docId, secIndex: secIndex, paraIndex: paraIndex }));
      } else sessionStorage.removeItem("legalease_pending_loc");
      if (returnTo) sessionStorage.setItem("legalease_return_to", JSON.stringify(returnTo));
      else sessionStorage.removeItem("legalease_return_to");
      if (targetView === "cases") sessionStorage.setItem("legalease_last_case_doc", docId);
      else sessionStorage.setItem("legalease_last_read_doc", docId);
    } catch (e) {}
    state.lastDocId = docId; state.lastDocView = targetView;
    saveState();
    go(targetView, { doc: docId, sec: secIndex != null ? secIndex : undefined, para: paraIndex != null ? paraIndex : undefined });
  }
  window.openDocAt = openDocAt;

  function applyRoute(view, opts) {
    opts = opts || {};
    closeDictPop();
    closeGlobalSearch();
    closeContentDrawer();
    currentView = view;

    var shell = $("#appShell");
    var inReader = (view === "reading" && !!opts.docId) || (view === "cases" && !!opts.docId);
    var inCompare = view === "clauses";
    if (shell) {
      shell.classList.toggle("mode-reader", inReader);
      shell.classList.toggle("mode-compare", inCompare);
      if (!inReader && !inCompare) shell.classList.remove("nav-expanded");
    }

    $$(".view").forEach(function (v) { v.classList.remove("active"); });
    var target = document.getElementById("view-" + view);
    if (target) target.classList.add("active");
    $$(".nav-item").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === view); });
    setText("#crumbCurrent", TITLES[view] || view);
    var sb = $("#sidebar"); if (sb) sb.classList.remove("open");

    if (view === "cover") renderCover();
    else if (view === "dashboard") renderDashboard();
    else if (view === "terms") renderTerms();
    else if (view === "reading") {
      var sv = $("#shelfView"), rh = $("#readerHost");
      if (opts.docId) {
        if (sv) sv.hidden = true; if (rh) rh.hidden = false;
        mountReader(rh, opts.docId, "reading", opts);
      } else {
        if (reader && reader.origin === "reading") reader.docId = null;
        if (rh) { rh.hidden = true; }
        if (sv) sv.hidden = false;
        renderShelf();
        window.scrollTo(0, 0);
      }
    } else if (view === "clauses") {
      if (opts.topic) { cmpFilter.topicId = opts.topic; cmpFilter.scope = "current"; }
      renderClauses();
      window.scrollTo(0, 0);
    } else if (view === "cases") {
      var ci = $("#caseIndexView"), crh = $("#caseReaderHost");
      if (opts.docId) {
        if (ci) ci.hidden = true; if (crh) crh.hidden = false;
        mountReader(crh, opts.docId, "cases", opts);
      } else {
        if (reader && reader.origin === "cases") reader.docId = null;
        if (crh) crh.hidden = true;
        if (ci) ci.hidden = false;
        renderCases();
        window.scrollTo(0, 0);
      }
    } else if (view === "wordbook") {
      renderWordbook();
      window.scrollTo(0, 0);
    } else if (view === "wrongbook") {
      renderWrongbook();
      window.scrollTo(0, 0);
    } else if (view === "train") {
      renderTrainSetup();
      // 若已有未销毁的训练会话 DOM（#trainSession 未 hidden），保持原会话原题不动，实现跳原文后无损返回
      var ses = $("#trainSession"), st = $("#trainSetup"), res = $("#trainResult");
      if (ses && !ses.hidden) { if (st) st.hidden = true; if (res) res.hidden = true; }
      window.scrollTo(0, 0);
    } else if (view === "data") {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
    var crumb = $("#crumbCurrent");
    if (crumb) {
      if (inReader && reader && reader.doc) crumb.textContent = "法律文献阅览室 / " + (reader.doc.titleZh || reader.doc.title || opts.docId);
      else crumb.textContent = TITLES[view] || view;
    }
  }

  // ---------- 封面与工作台 ----------
  function moduleList() {
    var di = docsIndex(), ct = window.CLAUSE_TOPICS || [];
    var nc = di.filter(function (d) { return d.kind === "case"; }).length;
    return [
      { idx: "01", zh: "术语学习", en: "Legal Terminology", desc: "110 条核心法律术语检索、法律义项、搭配与来源例句学习。", live: vocab.length > 0, nav: "terms" },
      { idx: "02", zh: "法律文献阅览室", en: "Library & Reader", desc: "完整英文合同与官方条约全文对照阅读，点词查义与旁注解析。", live: di.length > 0, nav: "reading" },
      { idx: "03", zh: "合同条款比较台", en: "Clause Comparison", desc: "同一法律问题下横向对比不同真实合同的完整条款与起草差异。", live: ct.length > 0, nav: "clauses" },
      { idx: "04", zh: "判例研读", en: "Case Law Reading", desc: "判决长文与五步 Brief 导读结合，通读法院裁判论证原文。", live: nc > 0, nav: "cases" },
      { idx: "05", zh: "实战训练与生词错题", en: "Practice & Review", desc: "取自真实原句的语境词义、逻辑连接词与条款逻辑题库训练。", live: true, nav: "train" }
    ];
  }
  function bindGoto(root) {
    $$("[data-goto]", root || document).forEach(function (b) {
      if (b.__boundGoto) return; b.__boundGoto = true;
      b.addEventListener("click", function (e) { e.preventDefault(); go(b.getAttribute("data-goto")); });
    });
  }
  function renderCover() {
    var di = docsIndex();
    var facts = [
      { n: vocab.length, label: "法律英语核心术语" },
      { n: di.length, label: "全文合同 / 条约 / 判例" },
      { n: (window.CLAUSE_TOPICS || []).length, label: "条款对比主题" },
      { n: (window.QUIZ_BANK || []).length, label: "实战原句题" }
    ];
    setHTML("#coverFacts", facts.map(function (x) {
      return '<div class="cf-item"><span class="cf-num">' + fmtNum(x.n) + '</span><span class="cf-label">' + esc(x.label) + "</span></div>";
    }).join(""));
    setHTML("#coverToc", moduleList().map(function (m) {
      return '<li class="ct-item is-link" data-goto="' + m.nav + '"><span class="ct-num">' + m.idx + '</span>' +
        '<span class="ct-body"><span class="ct-name">' + m.zh + '</span><span class="ct-en">' + m.en + '</span>' +
        '<span class="ct-desc">' + m.desc + '</span></span><span class="ct-state' + (m.live ? " live" : "") + '">' +
        (m.live ? "已开放" : "数据更新中") + "</span></li>";
    }).join(""));
    bindGoto($("#coverToc"));
  }
  function renderDashboard() {
    setText("#statTotal", vocab.length); setText("#statDocs", docsIndex().length);
    setText("#statTopics", (window.CLAUSE_TOPICS || []).length); setText("#statSaved", state.savedWords.length);
    setText("#noteTotal", vocab.length); setText("#dashSavedCount", state.savedWords.length);
    var attempts = 0;
    Object.keys(state.quizStats || {}).forEach(function (k) { var s = state.quizStats[k]; attempts += (s.right || 0) + (s.wrong || 0); });
    setText("#dashQuizStat", attempts);
    setText("#contentScaleNote", "当前阅览室收录 " + docsIndex().length + " 篇全文文献，跨合同对比主题 " +
      (window.CLAUSE_TOPICS || []).length + " 个，实战题库 " + (window.QUIZ_BANK || []).length + " 题，核心法律术语 " + vocab.length + " 条。");
    var lastId = state.lastDocId, cb = $("#dashContinueBlock");
    if (lastId && cb) {
      cb.hidden = false;
      var di = docIndexById(lastId);
      setText("#dashContinueTitle", di ? (di.titleZh || di.title) : lastId);
      var btn = $("#dashContinueBtn"); if (btn) btn.onclick = function () { openDocAt(lastId, null, null, null, state.lastDocView); };
    } else if (cb) cb.hidden = true;

    setHTML("#moduleList", moduleList().map(function (m) {
      return '<div class="module-row clickable" data-goto="' + m.nav + '"><div class="mr-idx">' + m.idx + '</div>' +
        '<div class="mr-main"><h3><span class="mr-en">' + m.en + '</span>' + m.zh + '</h3><p>' + m.desc + '</p></div>' +
        '<div class="mr-side"><span class="mr-state ' + (m.live ? "live" : "soon") + '">' + (m.live ? "已开放" : "数据更新中") + '</span><span class="mr-arrow">→</span></div></div>';
    }).join(""));
    bindGoto($("#moduleList"));
    renderMastery($("#masteryBars"));
  }
  function levelOf(id) {
    var p = state.progress[id]; if (!p) return "new";
    if (p.level >= 3) return "mastered"; if (p.level >= 1) return "learning"; return "new";
  }
  function renderMastery(el) {
    if (!el) return;
    var counts = { new: 0, learning: 0, mastered: 0 };
    vocab.forEach(function (v) { counts[levelOf(v.id)]++; });
    var total = Math.max(vocab.length, 1);
    el.innerHTML = [{ key: "new", label: "未学习术语", n: counts.new }, { key: "learning", label: "学习中术语", n: counts.learning }, { key: "mastered", label: "已掌握术语", n: counts.mastered }].map(function (r) {
      return '<div class="mastery-row"><span>' + r.label + '</span><div class="mastery-track"><div class="mastery-fill ' + r.key + '" style="width:' + Math.round(r.n / total * 100) + '%"></div></div><b>' + r.n + "</b></div>";
    }).join("");
  }

  // ---------- 01 术语学习（保留 110 词列表与详情） ----------
  var currentCat = "all", searchTerm = "", sortMode = "default", selectedId = null;
  function catName(code) { for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].code === code) return CATEGORIES[i].zh; return code || "综合"; }
  function renderTermCats() {
    var html = '<div class="tc-title">法律领域</div>' +
      '<div class="tc-item' + (currentCat === "all" ? " active" : "") + '" data-cat="all">全部术语 <span class="tc-n">' + vocab.length + "</span></div>" +
      CATEGORIES.map(function (c) {
        var n = vocab.filter(function (v) { return v.id && v.id.indexOf(c.code) === 0; }).length;
        return '<div class="tc-item' + (currentCat === c.code ? " active" : "") + '" data-cat="' + esc(c.code) + '">' + esc(c.zh) + ' <span class="tc-n">' + n + "</span></div>";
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
      return [v.term, v.zh, v.en, v.example, v.ipa, (v.collocations || []).join(" ")].join(" ").toLowerCase().indexOf(q) >= 0;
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
    var em = $("#termEmpty"); if (em) em.hidden = list.length > 0;
    $$("#termList .term-item").forEach(function (b) { b.addEventListener("click", function () { selectTerm(b.getAttribute("data-id")); }); });
    if (selectedId) showDetail(selectedId);
  }
  function selectTerm(id) {
    selectedId = id;
    $$("#termList .term-item").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-id") === id); });
    showDetail(id);
    var tw = $("#termWorkbench"); if (tw && window.innerWidth <= 980) tw.classList.add("detail-open");
  }
  function detailInnerHTML(v, inDrawer) {
    var saved = !!state.wordbook[v.term.toLowerCase()];
    return '<div class="detail-inner">' +
      (inDrawer ? "" : '<button class="detail-back" id="detailBack">← 返回列表</button>') +
      '<div class="di-cat">' + esc(v.category || catName((v.id || "").slice(0, 2))) + " · " + esc(v.id) + '</div>' +
      '<div class="di-term">' + esc(v.term) + '</div><div class="di-ipa">' + esc(v.ipa || "") + " <em>" + esc(v.pos || "") + "</em></div>" +
      '<div class="di-zh">' + esc(v.zh) + '</div>' +
      '<div class="di-sec"><h4>English Definition</h4><div class="cd-text lr-en" data-dict-scope="1">' + tokenizeHTML(v.en) + '</div></div>' +
      ((v.collocations || []).length ? '<div class="di-sec"><h4>常见搭配</h4><div class="di-coll">' + v.collocations.map(function (c) {
        return '<button type="button" class="kt-chip" data-kt="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("") + '</div></div>' : "") +
      (v.example ? '<div class="di-sec"><h4>例句 · ' + (v.exampleType === "Source Quote" ? "原文引用" : "教学示例") + '</h4>' +
        '<div class="di-example"><div class="en lr-en" data-dict-scope="1">' + tokenizeHTML(v.example) + '</div>' +
        (v.exampleZh ? '<div class="zh">' + esc(v.exampleZh) + '</div>' : "") + "</div></div>" : "") +
      '<div class="di-meta"><div>法律体系：<b>' + esc(v.legalSystem || "—") + '</b></div><div>来源：<b>' + esc(String(v.source || "—").slice(0, 300)) + '</b></div></div>' +
      '<div class="di-actions"><button class="btn-outline btn-sm" data-save-term="' + esc(v.term.toLowerCase()) + '">' + (saved ? "★ 已在生词本（点击移除）" : "☆ 加入生词本") + "</button></div></div>";
  }
  function showDetail(id) {
    var v = vocab.filter(function (x) { return x.id === id; })[0]; if (!v) return;
    setHTML("#termDetail", detailInnerHTML(v, false));
    on("#detailBack", "click", function () { var tw = $("#termWorkbench"); if (tw) tw.classList.remove("detail-open"); });
  }
  function openDrawer(id) {
    var v = vocab.filter(function (x) { return x.id === id; })[0]; if (!v) return;
    setHTML("#drawerBody", detailInnerHTML(v, true));
    var p = $("#wordDrawer .drawer-panel"); if (p) p.classList.remove("is-content");
    var wd = $("#wordDrawer"); if (wd) wd.hidden = false;
  }
  function openLegacyCaseDrawer(id) {
    var c = LEGACY_CASES.filter(function (x) { return String(x.id) === String(id); })[0]; if (!c) return;
    var tpl = c.analysisTemplate || {};
    var steps = STEP_LABELS.filter(function (s) { return tpl[s[0]]; }).map(function (s) {
      var val = tpl[s[0]];
      return '<div class="di-sec"><h4>' + s[1] + '</h4>' + (Array.isArray(val) ? '<ul class="detail-list">' + val.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p class='cd-text'>" + esc(val) + "</p>") + "</div>";
    }).join("");
    setHTML("#drawerBody", '<div class="detail-inner content-detail"><div class="di-cat">历史案例研读摘要（非判决全文）</div>' +
      '<div class="cd-title">' + esc(c.nameZh || "") + '</div><div class="cd-title-en">' + esc(c.name || "") + '</div>' +
      '<p class="cd-text">' + esc(c.factsZh || c.facts || "") + '</p><h4>裁判要旨</h4><p class="cd-text">' + esc(c.holdingZh || c.holding || "") + '</p>' +
      steps + '<div class="di-sec"><h4>来源</h4><p class="cd-src">' + esc(c.source || "") + '</p>' + urlHTML(c.sourceUrl, "rm-url", "查看来源 ↗") + "</div></div>");
    var p = $("#wordDrawer .drawer-panel"); if (p) p.classList.add("is-content");
    var wd = $("#wordDrawer"); if (wd) wd.hidden = false;
  }
  function closeContentDrawer() { var wd = $("#wordDrawer"); if (wd) wd.hidden = true; }

  // ---------- 全局检索面板 ----------
  function openGlobalSearch() {
    var m = $("#gsModal"); if (!m) return;
    m.hidden = false;
    var i = $("#gsInput"); if (i) { i.value = ""; i.focus(); }
    renderGlobalSearch("");
  }
  function closeGlobalSearch() { var m = $("#gsModal"); if (m) m.hidden = true; }
  function renderGlobalSearch(q) {
    q = q.trim().toLowerCase();
    var html = "";
    var dHits = docsIndex().filter(function (d) {
      return !q || [d.title, d.titleZh, d.category, d.subtitle, d.introZh].join(" ").toLowerCase().indexOf(q) >= 0;
    }).slice(0, q ? 10 : 6);
    var vHits = vocab.filter(function (v) {
      return q && [v.term, v.zh, v.en].join(" ").toLowerCase().indexOf(q) >= 0;
    }).slice(0, 10);
    if (dHits.length) {
      html += '<div class="gs-group-title">全文文献（点击直达原文）</div>' + dHits.map(function (d) {
        return '<button type="button" class="gs-item" data-gs-doc="' + esc(d.id) + '"><span><b>' + esc(d.titleZh || d.title) + '</b><span class="gs-item-sub">' + esc(d.title || "") + " · " + esc(d.category || "") + '</span></span><span class="gs-item-go">' + esc(KIND_SHORT[d.kind] || "") + ' 原文 →</span></button>';
      }).join("");
    }
    if (vHits.length) {
      html += '<div class="gs-group-title">法律术语</div>' + vHits.map(function (v) {
        return '<button type="button" class="gs-item" data-gs-term="' + esc(v.id) + '"><span><b>' + esc(v.term) + '</b> <span class="gs-item-sub" style="display:inline"> ' + esc(v.zh) + '</span></span><span class="gs-item-go">词条详情 →</span></button>';
      }).join("");
    }
    if (!html) html = '<div class="gs-group-title">未找到匹配的文献或术语，可尝试其他关键词。</div>';
    setHTML("#gsResults", html);
  }

  // ---------- 02 书目 ----------
  var shelf = { kind: "all", cat: "", q: "", sort: "default" };
  function renderShelf() {
    var di = docsIndex();
    var nC = di.filter(function (d) { return d.kind === "contract"; }).length;
    var nT = di.filter(function (d) { return d.kind === "treaty"; }).length;
    var nK = di.filter(function (d) { return d.kind === "case"; }).length;
    setText("#shelfSummaryLine", "收录完整合同 " + nC + " 份 · 官方条约 " + nT + " 部" + (nK ? " · 判例长文 " + nK + " 份" : "") + "。点击任意文献进入三栏全文阅读器，随时点词查义。");

    var cats = [];
    di.forEach(function (d) { if (d.category && cats.indexOf(d.category) < 0) cats.push(d.category); });
    var catSel = $("#shelfCategory");
    if (catSel) {
      catSel.innerHTML = '<option value="">全部主题分类</option>' + cats.map(function (c) {
        return '<option value="' + esc(c) + '"' + (c === shelf.cat ? " selected" : "") + ">" + esc(c) + "</option>";
      }).join("");
      catSel.value = cats.indexOf(shelf.cat) >= 0 ? shelf.cat : "";
    }
    var q = shelf.q.toLowerCase();
    var list = di.filter(function (d) {
      if (shelf.kind !== "all" && d.kind !== shelf.kind) return false;
      if (shelf.cat && d.category !== shelf.cat) return false;
      if (!q) return true;
      return [d.id, d.title, d.titleZh, d.subtitle, d.introZh, d.source, d.category, d.jurisdiction, arr(d.keyTerms).join(" ")].join(" ").toLowerCase().indexOf(q) >= 0;
    });
    if (shelf.sort === "words-desc") list.sort(function (a, b) { return (b.wordCount || 0) - (a.wordCount || 0); });
    else if (shelf.sort === "words-asc") list.sort(function (a, b) { return (a.wordCount || 0) - (b.wordCount || 0); });
    else if (shelf.sort === "year-desc") list.sort(function (a, b) { return (Number(b.year) || 0) - (Number(a.year) || 0); });

    setText("#shelfCount", "显示 " + list.length + " / " + di.length + " 篇");
    $$("#shelfKindTabs .seg").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-kind") === shelf.kind); });
    var cb = $("#shelfSearchClear"); if (cb) cb.classList.toggle("show", !!shelf.q);

    var html = list.map(function (d) {
      var intro = d.introZh || ""; if (intro.length > 110) intro = intro.slice(0, 110) + "…";
      return '<tr class="lr-cat-row" data-doc-id="' + esc(d.id) + '" tabindex="0">' +
        '<td><div class="lr-cat-title-zh">' + esc(d.titleZh || d.title) + '</div><div class="lr-cat-title-en">' + esc(d.title) + '</div>' +
        (d.subtitle ? '<div class="lr-cat-sub">' + esc(d.subtitle) + '</div>' : "") + '</td>' +
        '<td><span class="lr-kind-tag k-' + esc(d.kind) + '">' + esc(KIND_ZH[d.kind] || d.kind || "文献") + '</span><div class="lr-cat-cat">' + esc(d.category || "") + '</div></td>' +
        '<td class="lr-cat-meta">' + esc([d.jurisdiction, d.year].filter(Boolean).join(" · ")) + '</td>' +
        '<td class="lr-cat-nums">' + fmtNum(d.wordCount) + ' 词<br>' + (d.secCount != null ? d.secCount : "—") + ' Sections</td>' +
        '<td><div class="lr-cat-intro">' + esc(intro) + '</div></td>' +
        '<td><span class="lr-cat-go">开始阅读 →</span></td></tr>';
    }).join("");
    setHTML("#shelfTbody", html);
    var se = $("#shelfEmpty");
    if (se) {
      se.hidden = list.length > 0;
      if (!di.length && !list.length) se.querySelector("span").textContent = "文献索引正在整理发布中，稍后刷新即可浏览完整合同、条约与判例。";
      else se.querySelector("span").textContent = "没有匹配的文献，请调整分类或搜索词。";
    }
    $$("#shelfTbody .lr-cat-row").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var id = tr.getAttribute("data-doc-id");
        openDocAt(id, null, null, null, "reading");
      });
      tr.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); var id = tr.getAttribute("data-doc-id"); openDocAt(id, null, null, null, "reading"); }
      });
    });
  }

  // ---------- 三栏全文阅读器（02 与 04 共用 .lr-*） ----------
  var reader = null; // { host, rootEl, doc, docId, origin, secCur, notesOnlyCur, asideTab, findMarks, findIdx, findQ, tocClosed, asideClosed }
  var FONT_STEPS = [14, 15, 16, 17.5];
  var FIND_LAST_WHOLE = false;

  function mountReader(host, docId, origin, opts) {
    opts = opts || {};
    // 同一容器同一文档已加载完成：不重复销毁 DOM，只处理定位与返回条
    if (reader && reader.host === host && reader.docId === docId && reader.doc) {
      applyReaderMode(readerPrefsMode(), false);
      updateReturnBar();
      if (opts.sec != null || opts.para != null) scrollReaderToPara(opts.sec, opts.para, true);
      consumePendingLoc(docId);
      return;
    }

    reader = {
      host: host, rootEl: null, doc: null, docId: docId, origin: origin,
      secCur: 0, notesOnlyCur: false, asideTab: origin === "cases" ? "brief" : "notes",
      findMarks: [], findIdx: -1, findQ: "", tocClosed: false, asideClosed: false,
      hlMap: {}, loadFailed: false
    };
    var crumbTitle = "法律文献阅览室 / " + docId;
    setText("#crumbCurrent", crumbTitle);
    try { sessionStorage.setItem(origin === "cases" ? "legalease_last_case_doc" : "legalease_last_read_doc", docId); } catch (e) {}
    state.lastDocId = docId; state.lastDocView = origin; saveState();

    host.innerHTML = '<div class="lr-reader">' +
      '<aside class="lr-toc"><div class="lr-toc-top"><button type="button" class="lr-tool-btn" data-ract="back">' + (origin === "cases" ? "‹ 判例索引" : "‹ 书目") + '</button><div class="lr-toc-top-btns"><button type="button" class="lr-tool-btn" data-ract="toc-close" aria-label="收起目录">«</button></div></div>' +
      '<select class="lr-doc-select select-field" data-r="doc-select" aria-label="切换文献"></select>' +
      '<div data-r="brief-btn-wrap"></div>' +
      '<input type="text" class="lr-toc-filter" data-r="toc-filter" placeholder="筛选条款号或标题…">' +
      '<div class="lr-toc-list" data-r="toc-list"></div></aside>' +
      '<section class="lr-main"><div class="lr-toolbar">' +
        '<button type="button" class="lr-tool-btn" data-ract="toc-toggle" title="目录">目录</button>' +
        '<div class="lr-mode-switch">' +
          '<button type="button" class="lr-mode-btn lr-mode-bi" data-mode="parallel" data-rmode="bi">对照</button>' +
          '<button type="button" class="lr-mode-btn lr-mode-en" data-mode="en" data-rmode="en">纯英</button>' +
          '<button type="button" class="lr-mode-btn lr-mode-zh" data-mode="zh" data-rmode="zh">纯中</button>' +
        '</div>' +
        '<div class="lr-font-ctrl"><button type="button" data-ract="font-minus" title="减小字号">A-</button><span class="lf-val" data-r="font-val">16</span><button type="button" data-ract="font-plus" title="增大字号">A+</button></div>' +
        '<label class="chk-inline lr-hl-inline" title="高亮生词本中的词汇" style="font-size:11.5px;display:inline-flex;align-items:center;gap:4px;white-space:nowrap"><input type="checkbox" data-r="hl-saved-chk"> 高亮生词</label>' +
        '<div class="lr-find"><span class="lf-ico">⌕</span><input type="text" class="lr-find-input" placeholder="在本文查找…" autocomplete="off"><span class="lr-find-count" data-r="find-count" hidden></span><button type="button" data-ract="find-prev" title="上一处" disabled>↑</button><button type="button" data-ract="find-next" title="下一处" disabled>↓</button><button type="button" data-ract="find-clear" title="清除">×</button></div>' +
        '<div class="lr-pref-wrap"><button type="button" class="lr-tool-btn" data-ract="pref-menu">设置 ▾</button><div class="lr-pref-menu" data-r="pref-menu" hidden>' +
          '<label><input type="checkbox" data-r="pref-hover"> 悬停查词（450ms）</label>' +
          '<label><input type="checkbox" data-r="pref-hl"> 生词下划线标记</label>' +
          '<label><input type="checkbox" data-r="pref-hide-m"> 隐藏已掌握词高亮</label>' +
        '</div></div>' +
        '<button type="button" class="lr-tool-btn lr-btn-aside" data-ract="aside-toggle">' + (origin === "cases" ? "Brief / 解析" : "解析") + '</button>' +
      '</div><div class="lr-scroll" data-r="scroll"><div class="lr-doc-head-wrap" data-r="doc-head"><p class="lr-aside-pad">正在载入全文…</p></div><div class="lr-body" data-r="body"></div></div></section>' +
      '<aside class="lr-aside"><div class="lr-tabs" data-r="tabs"></div><div class="lr-aside-body" data-r="aside-body"><p class="lr-aside-pad">正在载入…</p></div></aside>' +
      '</div><div class="lr-backdrop" data-r="backdrop" hidden></div>' +
      '<button type="button" class="lr-return-bar" data-r="return-bar" hidden></button>';

    var rootEl = host.querySelector(".lr-reader");
    reader.rootEl = rootEl;
    bindReaderInnerEvents(host, rootEl);
    syncPrefCheckboxes();
    fillDocSelect();
    applyFontPref();
    applyReaderMode(readerPrefsMode(), false);

    // 初始化左右栏显隐
    var narrow = window.innerWidth <= 1099;
    setTocClosed(!narrow && !state.readerPrefs.tocOpen ? true : false, true);
    setAsideClosed(!narrow && !state.readerPrefs.asideOpen ? true : false, true);

    loadDoc(docId, function (doc) {
      if (!reader || reader.docId !== docId || !document.contains(host)) return;
      if (!doc) {
        reader.loadFailed = true;
        setHTML("[data-r='doc-head']", '<div class="lr-empty-bar" style="margin:20px"><span>文献数据加载失败：' + esc(docId) + '</span><button type="button" class="btn-outline btn-sm" data-ract="retry-load">重试</button></div>', host);
        setHTML("[data-r='aside-body']", '<p class="lr-aside-pad">文档载入失败，请刷新重试。</p>', host);
        return;
      }
      reader.doc = doc;
      docCache[doc.id] = doc;
      reader.hlMap = buildHlMap(doc);
      reader.asideTab = (doc.kind === "case") ? "brief" : (reader.notesOnlyCur && false ? "notes" : reader.asideTab);
      if (doc.kind !== "case" && reader.asideTab === "brief") reader.asideTab = "notes";
      if (reader.asideTab === "brief" && !reader.caseBriefData) {
        // 无 caseBrief 也保留 Brief tab 显示诚实空态
      }
      renderReaderDocHead();
      renderReaderToc();
      renderReaderBody();
      renderReaderTabs();
      renderReaderAside();
      applyReaderMode(readerPrefsMode(), false);
      updateReturnBar();
      fillDocSelect();
      refreshSavedHighlight();
      consumePendingLoc(docId);
      // 若气泡「在全文查找该词」排队了搜索词
      try {
        var psRaw = sessionStorage.getItem("legalease_pending_find");
        if (psRaw) {
          var pf = JSON.parse(psRaw);
          if (pf && pf.docId === docId && pf.q) {
            sessionStorage.removeItem("legalease_pending_find");
            setTimeout(function () { runReaderSearch(pf.q, { wholeWord: true, jump: true }); }, 120);
          }
        }
      } catch (e) {}
    });
  }

  function readerPrefsMode() { return (state.readerPrefs && state.readerPrefs.mode) || "bi"; }
  function buildHlMap(doc) {
    var m = {};
    arr(doc.highlights).forEach(function (h, i) {
      var k = h.secIndex + ":" + h.paraIndex;
      (m[k] || (m[k] = [])).push(i);
    });
    return m;
  }

  function bindReaderInnerEvents(host, rootEl) {
    var scroller = rootEl.querySelector("[data-r='scroll']");
    on(scroller, "scroll", function () {
      if (!reader || reader.host !== host || !reader.doc) return;
      if (scroller.__tick) return; scroller.__tick = true;
      requestAnimationFrame(function () {
        scroller.__tick = false;
        updateReaderScrollSpy();
      });
    }, { passive: true });

    // 内部按钮点击委托
    on(rootEl, "click", function (e) {
      var b = e.target.closest("[data-ract]");
      if (b) {
        var act = b.getAttribute("data-ract");
        if (act === "back") {
          if (reader.origin === "cases") go("cases");
          else go("reading");
        } else if (act === "toc-close") { if (window.innerWidth <= 1099) closeMobileReaderDrawers(); else setTocClosed(true); }
        else if (act === "toc-toggle") toggleTocPanel();
        else if (act === "aside-toggle") toggleAsidePanel();
        else if (act === "font-minus") stepFont(-1);
        else if (act === "font-plus") stepFont(1);
        else if (act === "pref-menu") {
          var menu = rootEl.querySelector("[data-r='pref-menu']"); if (menu) menu.hidden = !menu.hidden;
        } else if (act === "find-prev") stepReaderFind(-1);
        else if (act === "find-next") stepReaderFind(1);
        else if (act === "find-clear") { var inp = rootEl.querySelector(".lr-find-input"); if (inp) inp.value = ""; runReaderSearch("", {}); }
        else if (act === "retry-load") {
          var id = reader.docId; reader.docId = null; mountReader(host, id, reader.origin, {});
        }
        return;
      }
      // 旁注角标 / 旁注跳转
      var badge = e.target.closest("[data-hl-idx]");
      if (badge) { focusHighlightCard(Number(badge.getAttribute("data-hl-idx"))); return; }
      var locBtn = e.target.closest("[data-note-goto]");
      if (locBtn) {
        var hi = (reader.doc.highlights || [])[Number(locBtn.getAttribute("data-note-goto"))];
        if (hi) scrollReaderToPara(hi.secIndex, hi.paraIndex, true);
        return;
      }
      // TOC 项
      var ti = e.target.closest(".lr-toc-item");
      if (ti) {
        var si = Number(ti.getAttribute("data-sec-index"));
        scrollReaderToSec(si, true);
        closeMobileReaderDrawers();
        return;
      }
      // 段落复制操作条
      var pact = e.target.closest("[data-pact]");
      if (pact && reader.doc) {
        var pair = pact.closest(".lr-pair");
        var sIdx = Number(pair.getAttribute("data-sec-index")), pIdx = Number(pair.getAttribute("data-para-index"));
        var p = reader.doc.sections[sIdx].paragraphs[pIdx];
        var kind = pact.getAttribute("data-pact");
        if (kind === "copy-en") copyText(p.en, pact);
        else if (kind === "copy-zh") copyText(p.zh, pact);
        else if (kind === "note") {
          var list = reader.hlMap[sIdx + ":" + pIdx] || [];
          if (list.length) focusHighlightCard(list[0]);
        }
        return;
      }
      // 右栏 Tab
      var tab = e.target.closest(".lr-tab");
      if (tab) { reader.asideTab = tab.getAttribute("data-atab"); renderReaderTabs(); renderReaderAside(); return; }
      var asAct = e.target.closest("[data-ra]");
      if (asAct) {
        var a = asAct.getAttribute("data-ra");
        if (a === "toggle-only-cur") { reader.notesOnlyCur = !reader.notesOnlyCur; renderReaderAside(); }
        else if (a === "show-all-notes") { reader.notesOnlyCur = false; renderReaderAside(); }
        else if (a === "switch-intro") { reader.asideTab = "intro"; renderReaderTabs(); renderReaderAside(); }
        else if (a === "switch-notes") { reader.asideTab = "notes"; renderReaderTabs(); renderReaderAside(); }
        else if (a === "term-find") {
          var t = asAct.getAttribute("data-term") || "";
          var inp2 = rootEl.querySelector(".lr-find-input"); if (inp2) inp2.value = t;
          runReaderSearch(t, { wholeWord: t.indexOf(" ") < 0, jump: true });
        }
      }
    });

    // 文档切换下拉
    on(rootEl.querySelector("[data-r='doc-select']"), "change", function () {
      var nid = this.value;
      if (nid && nid !== reader.docId) {
        closeDictPop();
        go(reader.origin, { doc: nid });
      }
    });
    on(rootEl.querySelector("[data-r='toc-filter']"), "input", function () {
      var q = this.value.trim().toLowerCase();
      $$(".lr-toc-item", rootEl).forEach(function (it) {
        it.style.display = !q || (it.textContent || "").toLowerCase().indexOf(q) >= 0 ? "" : "none";
      });
    });

    // 模式按钮
    $$(".lr-mode-btn", rootEl).forEach(function (b) {
      b.addEventListener("click", function () { applyReaderMode(b.getAttribute("data-rmode"), true); });
    });

    // 开关
    on(rootEl.querySelector("[data-r='hl-saved-chk']"), "change", function () {
      state.wordHighlight.enabled = this.checked; saveState(); syncPrefCheckboxes(); refreshSavedHighlight();
    });
    on(rootEl.querySelector("[data-r='pref-hover']"), "change", function () {
      state.dictHover = this.checked; saveState();
    });
    on(rootEl.querySelector("[data-r='pref-hl']"), "change", function () {
      state.wordHighlight.enabled = this.checked; saveState(); syncPrefCheckboxes(); refreshSavedHighlight();
    });
    on(rootEl.querySelector("[data-r='pref-hide-m']"), "change", function () {
      state.wordHighlight.hideMastered = this.checked; saveState(); refreshSavedHighlight();
    });

    // 文内查找
    var findInp = rootEl.querySelector(".lr-find-input"), fTimer = null;
    on(findInp, "input", function () {
      var val = this.value;
      clearTimeout(fTimer);
      fTimer = setTimeout(function () { runReaderSearch(val, { jump: true }); }, 180);
    });
    on(findInp, "keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); stepReaderFind(e.shiftKey ? -1 : 1); }
      else if (e.key === "Escape") { e.preventDefault(); this.value = ""; runReaderSearch("", {}); }
    });

    // 返回条
    on(host.querySelector("[data-r='return-bar']"), "click", function () {
      var label = "";
      try {
        var rt = JSON.parse(sessionStorage.getItem("legalease_return_to") || "null");
        sessionStorage.removeItem("legalease_return_to");
        if (rt) {
          if (rt.view === "clauses" && rt.topicId) { cmpFilter.topicId = rt.topicId; cmpFilter.scope = "current"; go("clauses", { topic: rt.topicId }); return; }
          go(rt.view || "reading"); return;
        }
      } catch (e) {}
      go(reader && reader.origin === "cases" ? "cases" : "reading");
    });

    // 抽屉遮罩点击
    on(host.querySelector("[data-r='backdrop']"), "click", closeMobileReaderDrawers);

    // 点击设置菜单外部收起
    document.addEventListener("click", function (e) {
      var menu = rootEl.querySelector("[data-r='pref-menu']");
      if (menu && !menu.hidden && !menu.parentNode.contains(e.target)) menu.hidden = true;
    });
  }

  function fillDocSelect() {
    if (!reader || !reader.rootEl) return;
    var sel = reader.rootEl.querySelector("[data-r='doc-select']"); if (!sel) return;
    var pool = reader.origin === "cases" ? docsIndex().filter(function (d) { return d.kind === "case"; }) : docsIndex();
    if (!pool.length) pool = docsIndex();
    sel.innerHTML = pool.map(function (d) {
      var t = d.titleZh || d.title || d.id;
      return '<option value="' + esc(d.id) + '"' + (d.id === reader.docId ? " selected" : "") + ">" + esc(d.id + " · " + t.slice(0, 18)) + "</option>";
    }).join("");
    if (pool.every(function (d) { return d.id !== reader.docId; })) {
      var o = document.createElement("option"); o.value = reader.docId; o.textContent = reader.docId; o.selected = true; sel.appendChild(o);
    }
  }

  function setTocClosed(closed, silent) {
    if (!reader || !reader.rootEl) return;
    reader.tocClosed = closed;
    reader.rootEl.classList.toggle("is-toc-closed", closed && window.innerWidth > 1099);
    if (!silent) { state.readerPrefs.tocOpen = !closed; saveState(); }
  }
  function setAsideClosed(closed, silent) {
    if (!reader || !reader.rootEl) return;
    reader.asideClosed = closed;
    reader.rootEl.classList.toggle("is-aside-closed", closed && window.innerWidth > 1099);
    if (!silent) { state.readerPrefs.asideOpen = !closed; saveState(); }
  }
  function toggleTocPanel() {
    if (!reader || !reader.rootEl) return;
    if (window.innerWidth <= 1099) {
      var toc = reader.rootEl.querySelector(".lr-toc");
      var open = toc && !toc.classList.contains("is-drawer-open");
      closeMobileReaderDrawers();
      if (open && toc) { toc.classList.add("is-drawer-open"); updateReaderBackdrop(true); }
    } else setTocClosed(!reader.tocClosed);
  }
  function toggleAsidePanel(openOnly) {
    if (!reader || !reader.rootEl) return;
    if (window.innerWidth <= 1099) {
      var as = reader.rootEl.querySelector(".lr-aside");
      var willOpen = openOnly === true ? true : (as && !as.classList.contains("is-drawer-open"));
      closeMobileReaderDrawers();
      if (willOpen && as) { as.classList.add("is-drawer-open"); updateReaderBackdrop(true); }
    } else setAsideClosed(openOnly === true ? false : !reader.asideClosed);
  }
  function closeMobileReaderDrawers() {
    if (!reader || !reader.rootEl) return;
    $$(".is-drawer-open", reader.rootEl).forEach(function (el) { el.classList.remove("is-drawer-open"); });
    updateReaderBackdrop(false);
  }
  function updateReaderBackdrop(open) {
    if (!reader || !reader.host) return;
    var bd = reader.host.querySelector("[data-r='backdrop']"); if (bd) bd.hidden = !open;
  }

  function applyFontPref() {
    if (!reader || !reader.rootEl) return;
    var size = state.readerPrefs.fontSize || 16;
    var idx = FONT_STEPS.indexOf(size); if (idx < 0) { size = 16; idx = 2; }
    reader.rootEl.style.setProperty("--lr-en-size", size + "px");
    var val = reader.rootEl.querySelector("[data-r='font-val']"); if (val) val.textContent = size;
    var minus = reader.rootEl.querySelector("[data-ract='font-minus']"), plus = reader.rootEl.querySelector("[data-ract='font-plus']");
    if (minus) { minus.disabled = idx === 0; minus.title = idx === 0 ? "已达最小字号" : "减小字号"; }
    if (plus) { plus.disabled = idx === FONT_STEPS.length - 1; plus.title = idx === FONT_STEPS.length - 1 ? "已达最大字号" : "增大字号"; }
  }
  function stepFont(delta) {
    var cur = state.readerPrefs.fontSize || 16, idx = FONT_STEPS.indexOf(cur);
    if (idx < 0) idx = 2;
    var next = Math.max(0, Math.min(FONT_STEPS.length - 1, idx + delta));
    state.readerPrefs.fontSize = FONT_STEPS[next]; saveState(); applyFontPref();
  }
  function syncPrefCheckboxes() {
    if (!reader || !reader.rootEl) return;
    var r = function (n) { return reader.rootEl.querySelector("[data-r='" + n + "']"); };
    if (r("hl-saved-chk")) r("hl-saved-chk").checked = !!state.wordHighlight.enabled;
    if (r("pref-hover")) r("pref-hover").checked = !!state.dictHover;
    if (r("pref-hl")) r("pref-hl").checked = !!state.wordHighlight.enabled;
    if (r("pref-hide-m")) r("pref-hide-m").checked = !!state.wordHighlight.hideMastered;
  }

  function applyReaderMode(mode, save) {
    if (!reader || !reader.rootEl) return;
    if (["bi", "parallel", "en", "zh"].indexOf(mode) < 0) mode = "bi";
    if (mode === "parallel") mode = "bi";
    reader.rootEl.classList.remove("lr-mode-bi", "lr-mode-en", "lr-mode-zh");
    reader.rootEl.classList.add("lr-mode-" + mode);
    $$(".lr-mode-btn", reader.rootEl).forEach(function (b) {
      var bm = b.getAttribute("data-rmode");
      b.classList.toggle("active", bm === mode);
      b.setAttribute("aria-pressed", bm === mode ? "true" : "false");
    });
    if (save) {
      state.readerPrefs.mode = mode; saveState();
      closeDictPop();
      runReaderSearch(reader.findQ, { jump: false });
    }
  }

  function renderReaderDocHead() {
    var doc = reader.doc; if (!doc) return;
    var meta = [KIND_ZH[doc.kind] || doc.kind, doc.category, doc.level, doc.wordCount ? "约 " + fmtNum(doc.wordCount) + " 词" : "", (doc.sections || []).length + " 节"].filter(Boolean).join(" · ");
    var html = '<div class="lrh-kicker">' + esc(meta) + '</div>' +
      '<h1 class="lr-title-en">' + esc(doc.title) + '</h1>' +
      (doc.titleZh ? '<div class="lr-title-zh">' + esc(doc.titleZh) + '</div>' : "") +
      (doc.subtitle ? '<div class="lr-sub-line">' + esc(doc.subtitle) + (doc.jurisdiction ? " · " + esc(doc.jurisdiction) : "") + '</div>' : "") +
      '<div class="lr-source-line">' + (doc.source ? '<span>' + esc(doc.source) + '</span>' : "") +
      (doc.zhSource ? '<span class="lr-zhsource-tag">' + esc(doc.zhSource) + '</span>' : "") +
      (safeUrl(doc.sourceUrl) ? urlHTML(doc.sourceUrl, "lr-url", "官方原文 ↗") : "") + '</div>' +
      (doc.introZh ? '<div class="lr-intro">' + esc(doc.introZh) + '</div>' : "");

    var kts = arr(doc.keyTerms).slice(0, 60);
    if (kts.length) {
      html += '<div class="lr-keyterms"><div class="lr-kt-label">核心术语（点击查义）</div><div class="kt-cloud">' +
        kts.map(function (t) { var s = typeof t === "string" ? t : t.term; return s ? '<button type="button" class="kt-chip" data-kt="' + esc(s) + '">' + esc(s) + "</button>" : ""; }).join("") + '</div></div>';
    }
    setHTML("[data-r='doc-head']", html, reader.rootEl);
  }

  function fmtSecNum(num, kind) {
    num = String(num == null ? "" : num).trim();
    if (!num) return "§";
    if (/^\d+$/.test(num)) return "§ " + num;
    return num;
  }

  function renderReaderToc() {
    var doc = reader.doc; if (!doc || !reader.rootEl) return;
    var hlBySec = {};
    arr(doc.highlights).forEach(function (h) { hlBySec[h.secIndex] = (hlBySec[h.secIndex] || 0) + 1; });
    var html = "", lastChap = null;
    (doc.sections || []).forEach(function (s, i) {
      if (s.chapter && s.chapter !== lastChap) { lastChap = s.chapter; html += '<div class="lr-toc-chap">' + esc(lastChap) + '</div>'; }
      var name = s.headingEn || s.headingZh || "未命名条款";
      html += '<button type="button" class="lr-toc-item lvl-' + (s.level || 1) + '" data-sec-index="' + i + '" title="' + esc(name) + '">' +
        '<span class="t-num">' + esc(fmtSecNum(s.num, doc.kind)) + (hlBySec[i] ? " · 解析 " + hlBySec[i] : "") + '</span>' +
        '<span class="t-name">' + esc(name) + '</span>' +
        (s.headingZh && s.headingEn ? '<span class="t-zh-sub">' + esc(s.headingZh) + "</span>" : "") + '</button>';
    });
    setHTML("[data-r='toc-list']", html, reader.rootEl);
    var bw = "";
    if (doc.kind === "case" || doc.caseBrief) bw = '<button type="button" class="lr-toc-brief-btn" data-ra="open-brief" data-ract-openbrief="1">☰ 案例要点 brief</button>';
    setHTML("[data-r='brief-btn-wrap']", bw, reader.rootEl);
    var bb = reader.rootEl.querySelector("[data-ract-openbrief]");
    if (bb) bb.addEventListener("click", function () {
      reader.asideTab = (doc.kind === "case") ? "brief" : "intro";
      renderReaderTabs(); renderReaderAside();
      toggleAsidePanel(true);
      var ab = reader.rootEl.querySelector("[data-r='aside-body']"); if (ab) ab.scrollTop = 0;
    });
  }

  function renderReaderBody() {
    var doc = reader.doc; if (!doc || !reader.rootEl) return;
    var html = "", pOrdinal = 0;
    (doc.sections || []).forEach(function (s, si) {
      var numTxt = fmtSecNum(s.num, doc.kind);
      var enH = s.headingEn || s.headingZh || "";
      var showEn = enH && enH.toLowerCase().indexOf(numTxt.replace(/^§\s*/, "").toLowerCase()) === 0 && !/^[§\d]/.test(numTxt) ? enH : enH;
      var headingLine = '<span class="lr-sec-num">' + esc(numTxt) + '</span><span>' + esc(enH) + '</span>' + (s.headingZh && s.headingEn ? '<span class="lr-sec-zh">' + esc(s.headingZh) + '</span>' : (s.headingZh && !enH ? '' : ""));
      if (!s.headingEn && s.headingZh) headingLine = '<span class="lr-sec-num">' + esc(numTxt) + '</span><span>' + esc(s.headingZh) + '</span>';
      html += '<section class="lr-sec" id="lr-sec-' + si + '" data-sec-index="' + si + '">' +
        '<h2 class="lr-sec-head lvl-' + (s.level || 1) + '" tabindex="-1">' + headingLine + '</h2>';
      (s.paragraphs || []).forEach(function (p, pi) {
        pOrdinal++;
        var hIdxs = reader.hlMap[si + ":" + pi] || [];
        var badges = hIdxs.map(function (hi) {
          var h = doc.highlights[hi];
          return '<button type="button" class="lr-hl-badge" data-hl-idx="' + hi + '" aria-label="查看重点条款解析：' + esc(h.label || "") + '">' + (hi + 1) + '</button>';
        }).join("");
        html += '<div class="lr-pair' + (hIdxs.length ? " has-hl" : "") + '" id="lr-p-' + si + '-' + pi + '" data-doc-id="' + esc(doc.id) + '" data-sec-index="' + si + '" data-para-index="' + pi + '" data-sec="' + si + '" data-para="' + pi + '">' +
          '<div class="lr-p-ops"><span class="lr-p-ops-label">段 ' + pOrdinal + '</span><button type="button" data-pact="copy-en">原文</button><button type="button" data-pact="copy-zh">译文</button>' + (hIdxs.length ? '<button type="button" data-pact="note">解析 ' + hIdxs.length + '</button>' : "") + '</div>' +
          '<div class="lr-en" data-doc-id="' + esc(doc.id) + '" data-sec-index="' + si + '" data-para-index="' + pi + '"><span class="lr-p-tag-en">第 ' + (pi + 1) + ' 段 EN</span>' + tokenizeHTML(p.en) + badges + '</div>' +
          '<div class="lr-zh"><span class="lr-p-tag-zh">译文 · 第 ' + (pi + 1) + ' 段</span>' + esc(p.zh || "") + '</div></div>';
      });
      html += '</section>';
    });
    setHTML("[data-r='body']", html, reader.rootEl);
  }

  function updateReaderScrollSpy() {
    if (!reader || !reader.doc || !reader.rootEl) return;
    var sc = reader.rootEl.querySelector("[data-r='scroll']"); if (!sc) return;
    var secs = $$(".lr-sec", reader.rootEl);
    if (!secs.length) return;
    var sTop = sc.getBoundingClientRect().top, cur = 0;
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top - sTop <= 72) cur = i; else break;
    }
    if (cur !== reader.secCur) {
      reader.secCur = cur;
      $$(".lr-toc-item", reader.rootEl).forEach(function (t) { t.classList.toggle("is-active", Number(t.getAttribute("data-sec-index")) === cur); });
      if (reader.asideTab === "notes" && (reader.notesOnlyCur || !document.contains(document.activeElement))) {
        // 仅更新列表（保持右栏滚动若用户未主动切节）
        renderReaderAside(true);
      }
    }
  }

  function scrollReaderToSec(si, flash) {
    if (!reader || !reader.rootEl) return;
    var sc = reader.rootEl.querySelector("[data-r='scroll']"), sec = $("#lr-sec-" + si, reader.rootEl);
    if (!sc || !sec) return;
    var y = sec.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 12;
    sc.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
    reader.secCur = si;
    $$(".lr-toc-item", reader.rootEl).forEach(function (t) { t.classList.toggle("is-active", Number(t.getAttribute("data-sec-index")) === si); });
    if (flash) { var h = sec.querySelector(".lr-sec-head"); if (h) flashPair(h); }
    if (reader.asideTab === "notes") renderReaderAside(true);
  }
  function scrollReaderToPara(si, pi, flash) {
    if (!reader || !reader.rootEl) return;
    var sc = reader.rootEl.querySelector("[data-r='scroll']");
    var target = (pi != null && si != null) ? $("#lr-p-" + si + "-" + pi, reader.rootEl) : null;
    if (!target && si != null) target = $("#lr-sec-" + si, reader.rootEl);
    if (!target || !sc) { toast("未找到对应段落位置"); return; }
    var y = target.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 20;
    sc.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
    if (flash) flashPair(target);
  }
  function flashPair(el) {
    el.classList.remove("is-flash"); void el.offsetWidth; el.classList.add("is-flash");
    setTimeout(function () { el.classList.remove("is-flash"); }, 1850);
  }
  function consumePendingLoc(docId) {
    try {
      var raw = sessionStorage.getItem("legalease_pending_loc");
      if (!raw) return;
      var loc = JSON.parse(raw);
      if (!loc || loc.docId !== docId) return;
      sessionStorage.removeItem("legalease_pending_loc");
      setTimeout(function () {
        if (reader && reader.docId === docId) {
          if (loc.secIndex != null) scrollReaderToPara(loc.secIndex, loc.paraIndex, true);
          else scrollReaderToSec(0, true);
        }
      }, 80);
    } catch (e) {}
  }
  function updateReturnBar() {
    if (!reader || !reader.host) return;
    var bar = reader.host.querySelector("[data-r='return-bar']"); if (!bar) return;
    try {
      var rt = JSON.parse(sessionStorage.getItem("legalease_return_to") || "null");
      if (rt && rt.view) {
        bar.hidden = false;
        bar.textContent = rt.label || (rt.view === "clauses" ? "← 返回合同条款比较" : rt.view === "train" ? "← 返回本次训练" : "← 返回来源页面");
      } else bar.hidden = true;
    } catch (e) { bar.hidden = true; }
  }

  function renderReaderTabs() {
    if (!reader || !reader.rootEl) return;
    var isCase = reader.doc && reader.doc.kind === "case";
    var tabs = isCase
      ? [["brief", "Brief"], ["intro", "导读"], ["notes", "解析"], ["terms", "术语"], ["saved", "生词"]]
      : [["intro", "导读"], ["notes", "本节解析"], ["terms", "核心术语"], ["saved", "生词"]];
    if (!tabs.some(function (t) { return t[0] === reader.asideTab; })) reader.asideTab = tabs[0][0];
    setHTML("[data-r='tabs']", tabs.map(function (t) {
      return '<button type="button" class="lr-tab' + (reader.asideTab === t[0] ? " active" : "") + '" data-atab="' + t[0] + '" aria-label="' + t[1] + '">' + t[1] + '</button>';
    }).join(""), reader.rootEl);
  }

  function getCaseBriefData(doc) {
    if (doc.caseBrief && typeof doc.caseBrief === "object") {
      var cb = doc.caseBrief;
      return {
        metaHtml: '<dl class="lr-meta-dl">' + (doc.subtitle ? '<dt>法院/案号</dt><dd>' + esc(doc.subtitle) + '</dd>' : "") + (doc.year ? '<dt>年份</dt><dd>' + esc(doc.year) + '</dd>' : "") + (safeUrl(doc.sourceUrl) ? '<dt>出处</dt><dd>' + urlHTML(doc.sourceUrl, "lr-url", "官方文书 ↗") + '</dd>' : "") + '</dl>',
        steps: [
          ["1 · 事实梳理", cb.factsZh], ["2 · 争点提炼", cb.issuesZh], ["3 · 裁判结果", cb.holdingZh],
          ["4 · 法律规则", cb.ruleZh], ["5 · 意义与启示", cb.significanceZh]
        ],
        raw: cb
      };
    }
    var mapId = CASE_DOC_MAP[doc.id];
    if (mapId) {
      var c = LEGACY_CASES.filter(function (x) { return String(x.id) === String(mapId); })[0];
      if (c && c.analysisTemplate) {
        var tpl = c.analysisTemplate;
        return {
          metaHtml: '<dl class="lr-meta-dl"><dt>裁判机构</dt><dd>' + esc(c.court || doc.subtitle || "") + '</dd><dt>案号</dt><dd>' + esc(c.forum || "—") + '</dd></dl>',
          steps: STEP_LABELS.filter(function (s) { return tpl[s[0]]; }).map(function (s, i) { return [(i + 1) + " · " + s[1], tpl[s[0]]]; }),
          raw: c
        };
      }
    }
    return null;
  }

  function renderReaderAside(fromScroll) {
    if (!reader || !reader.rootEl || !reader.doc) return;
    var doc = reader.doc, ab = reader.rootEl.querySelector("[data-r='aside-body']"); if (!ab) return;
    var prevTop = ab.scrollTop;
    var html = "";

    if (reader.asideTab === "brief") {
      var bd = getCaseBriefData(doc);
      if (bd) {
        html += '<div class="lr-aside-pad" style="padding-bottom:4px">' + bd.metaHtml + '</div>';
        html += bd.steps.map(function (s, i) {
          var val = s[1], inner = Array.isArray(val) ? '<ul class="detail-list">' + val.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>" + esc(val) + "</p>";
          return '<details class="lr-brief-step"' + (i < 2 ? " open" : "") + '><summary>' + esc(s[0]) + '</summary><div class="bs-body">' + inner + '</div></details>';
        }).join("");
      } else {
        html += '<div class="lr-aside-pad"><p>本篇已收录完整判决原文；五步人工解析尚未与该文本建立关联。可先阅读「导读」「解析」，或使用判决书原文。</p>' +
          (doc.introZh ? '<p style="color:var(--ink)">' + esc(doc.introZh) + '</p>' : "") +
          '<div style="display:flex;gap:14px"><button type="button" class="lr-link-btn" data-ra="switch-intro">切换到导读</button><button type="button" class="lr-link-btn" data-ra="switch-notes">查看本篇重点解析</button></div></div>';
      }
    } else if (reader.asideTab === "intro") {
      html += '<div class="lr-aside-pad">' + (doc.introZh ? '<p>' + esc(doc.introZh) + '</p>' : '<p>本篇暂无导读。</p>') +
        '<dl class="lr-meta-dl"><dt>法域/准据法</dt><dd>' + esc(doc.jurisdiction || "—") + '</dd><dt>年份</dt><dd>' + esc(doc.year || "—") + '</dd><dt>当事人/机构</dt><dd>' + esc(doc.subtitle || "—") + '</dd><dt>难度</dt><dd>' + esc(doc.level || "—") + '</dd><dt>篇幅</dt><dd>' + fmtNum(doc.wordCount) + ' 词 · ' + (doc.sections || []).length + ' 节</dd><dt>中文文本</dt><dd>' + esc(doc.zhSource || "—") + '</dd><dt>来源</dt><dd>' + esc(doc.source || "—") + ' ' + (safeUrl(doc.sourceUrl) ? urlHTML(doc.sourceUrl, "lr-url", "官方原文 ↗") : "") + '</dd></dl>' +
        '</div>';

      html += '<div class="lr-aside-pad" style="padding-top:0" data-topics-mount="1"></div>';
    } else if (reader.asideTab === "notes") {
      var notes = arr(doc.highlights);
      var curIdxs = notes.map(function (h, i) { return h.secIndex === reader.secCur ? i : -1; }).filter(function (x) { return x >= 0; });
      var list = reader.notesOnlyCur ? curIdxs.map(function (i) { return { h: notes[i], i: i }; }) : notes.map(function (h, i) { return { h: h, i: i }; });
      // 全部列表时把当前节优先排前
      if (!reader.notesOnlyCur) list.sort(function (a, b) { var ac = a.h.secIndex === reader.secCur ? 0 : 1, bc = b.h.secIndex === reader.secCur ? 0 : 1; return ac - bc || a.i - b.i; });
      var sec = (doc.sections || [])[reader.secCur] || {};
      html += '<div class="lr-aside-sec-head"><span>当前：' + esc(sec.num ? "Section " + sec.num + " · " : "") + esc(sec.headingZh || sec.headingEn || "") + '</span>' +
        '<button type="button" class="lr-link-btn" data-ra="toggle-only-cur">' + (reader.notesOnlyCur ? '查看全篇 (' + notes.length + ')' : '只看本节') + '</button></div>';
      html += list.map(function (o) {
        var h = o.h, s2 = (doc.sections || [])[h.secIndex] || {};
        var p = (s2.paragraphs || [])[h.paraIndex] || {};
        var quote = String(p.en || ""); if (quote.length > 145) quote = quote.slice(0, 145) + "…";
        var tZh = TOPIC_ZH[h.topic] || h.topic || "";
        return '<div class="lr-note-card' + (h.secIndex === reader.secCur ? " is-current-sec" : "") + '" data-hl-card="' + o.i + '">' +
          '<div class="lr-note-top"><div><div class="lr-note-loc">' + esc(s2.num ? "Sec. " + s2.num : "Section " + (Number(h.secIndex) + 1)) + '</div><div class="lr-note-label">' + esc(h.label || "") + (tZh ? ' <em>' + esc(tZh) + '</em>' : "") + '</div></div></div>' +
          (quote ? '<div class="lr-note-quote">' + esc(quote) + '</div>' : "") +
          '<p class="lr-note-point">' + esc(h.pointZh || "") + '</p>' +
          '<button type="button" class="lr-link-btn" data-note-goto="' + o.i + '">跳到原文 →</button></div>';
      }).join("");
      if (!list.length) {
        html += '<div class="lr-aside-pad"><p>' + (notes.length ? '本节暂无重点标注。' : '本篇暂无重点条款解析。') + '</p>' +
          (notes.length ? '<button type="button" class="lr-link-btn" data-ra="show-all-notes">查看本篇全部解析（' + notes.length + '）</button>' : "") + '</div>';
      }
    } else if (reader.asideTab === "terms") {
      var kts = arr(doc.keyTerms).slice(0, 60);
      var textAll = (doc.sections || []).map(function (s) { return (s.paragraphs || []).map(function (p) { return p.en; }).join(" "); }).join(" ");
      html += '<div class="lr-aside-sec-head"><span>点击词条查释义与发音；右侧数字为本文出现次数</span></div>';
      html += kts.map(function (t) {
        var term = typeof t === "string" ? t : t.term; if (!term) return "";
        var low = term.toLowerCase();
        var cnt = term.indexOf(" ") >= 0 ? textAll.toLowerCase().split(low).length - 1 : (textAll.toLowerCase().match(new RegExp("(^|[^a-z])" + escReg(low) + "($|[^a-z])", "g")) || []).length;
        var ks = state.wordbook[low];
        return '<div class="lr-term-row" data-kt="' + esc(term) + '"><span class="lr-term-word">' + esc(term) + '</span><span class="lr-term-n">' + (cnt || 0) + '</span>' +
          '<button type="button" class="lr-term-star' + (ks ? " is-saved" : "") + '" data-star-term="' + esc(term) + '" title="加入/移出生词本">' + (ks ? "★" : "☆") + '</button></div>';
      }).join("");
    } else if (reader.asideTab === "saved") {
      var wk = Object.keys(state.wordbook);
      html += '<div class="lr-aside-sec-head"><span>生词本共 ' + wk.length + ' 项（点击查看释义）</span></div>';
      html += wk.length ? wk.map(function (k) {
        var e = state.wordbook[k] || {};
        return '<div class="lr-saved-mini-row"><button type="button" class="lr-link-btn" style="font-family:var(--font-reader-en);font-size:13px;color:var(--navy)" data-saved-pop="' + esc(k) + '">' + esc(k) + '</button><button type="button" class="lr-link-btn danger" data-unsave-key="' + esc(k) + '">移出</button></div>';
      }).join("") : '<div class="lr-aside-pad">还没有收藏生词。单击正文英文单词，在气泡里点「加入生词本」即可收藏。</div>';
    }

    ab.innerHTML = html;
    if (fromScroll) ab.scrollTop = prevTop;
    // 绑定导读底部主题跳转（避免与上方 div 重复，直接清理空挂载点并渲染）
    var tm = ab.querySelector("[data-topics-mount]");
    if (tm) {
      if (arr(doc.topics).length) {
        tm.innerHTML = '<div class="dict-pop__label">涉及法律主题（点击到比较台核对）</div>' +
          arr(doc.topics).map(function (tid) {
            return '<button type="button" class="lr-topic-link" data-topic-goto="' + esc(tid) + '">' + esc(TOPIC_ZH[tid] || tid) + ' · 在条款比较台查看 →</button>';
          }).join("");
      } else tm.remove();
    }
    $$("[data-topic-goto]", ab).forEach(function (b) {
      b.addEventListener("click", function () {
        var tid = b.getAttribute("data-topic-goto");
        cmpFilter.topicId = tid; cmpFilter.scope = "current"; cmpFilter.q = "";
        go("clauses", { topic: tid });
      });
    });
  }

  function renderReaderTermsIfOpen() {
    if (reader && reader.rootEl && reader.asideTab === "terms") renderReaderAside();
  }

  function focusHighlightCard(hi) {
    if (!reader || !reader.doc) return;
    closeDictPop();
    reader.asideTab = "notes";
    var h = reader.doc.highlights[hi];
    if (h && reader.notesOnlyCur && h.secIndex !== reader.secCur) reader.notesOnlyCur = false;
    renderReaderTabs(); renderReaderAside();
    toggleAsidePanel(true);
    setTimeout(function () {
      if (!reader || !reader.rootEl) return;
      var card = reader.rootEl.querySelector('[data-hl-card="' + hi + '"]');
      var ab = reader.rootEl.querySelector("[data-r='aside-body']");
      if (card) {
        $$(".lr-note-card", reader.rootEl).forEach(function (c) { c.classList.remove("is-picked"); });
        card.classList.add("is-picked");
        if (ab) {
          var y = card.getBoundingClientRect().top - ab.getBoundingClientRect().top + ab.scrollTop - 40;
          ab.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
        }
      }
    }, 60);
  }

  // 文内搜索（TreeWalker 包 <mark class="lr-hit">，位于单个文本节点内，不拆散 .w span）
  function runReaderSearch(query, opts) {
    opts = opts || {};
    if (!reader || !reader.rootEl || !reader.doc) return;
    clearReaderSearchDOM();
    reader.findQ = String(query || "");
    reader.findWhole = !!opts.wholeWord;
    var q = reader.findQ;
    var countEl = reader.rootEl.querySelector("[data-r='find-count']");
    var prevB = reader.rootEl.querySelector("[data-ract='find-prev']"), nextB = reader.rootEl.querySelector("[data-ract='find-next']");
    if (!q) {
      if (countEl) countEl.hidden = true;
      if (prevB) prevB.disabled = true; if (nextB) nextB.disabled = true;
      return;
    }
    var mode = readerPrefsMode();
    var cls = mode === "zh" ? ".lr-zh" : ".lr-en";
    var body = reader.rootEl.querySelector("[data-r='body']"); if (!body) return;
    var needle = q.toLowerCase();
    var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var el = node.parentElement;
        if (!el || !el.closest(cls)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var txt = node.nodeValue, low = txt.toLowerCase(), pos = 0, idx, cursor = 0, frag = null;
      while ((idx = low.indexOf(needle, pos)) >= 0) {
        var end = idx + needle.length;
        var okMatch = true;
        if (opts.wholeWord) {
          var before = idx > 0 ? txt.charAt(idx - 1) : " ", after = end < txt.length ? txt.charAt(end) : " ";
          if (/[A-Za-z]/.test(before) || /[A-Za-z]/.test(after)) okMatch = false;
        }
        if (okMatch) {
          if (!frag) frag = document.createDocumentFragment();
          if (idx > cursor) frag.appendChild(document.createTextNode(txt.slice(cursor, idx)));
          var mk = document.createElement("mark"); mk.className = "lr-hit"; mk.textContent = txt.slice(idx, end);
          frag.appendChild(mk); reader.findMarks.push(mk);
          cursor = end;
        }
        pos = end;
      }
      if (frag) {
        if (cursor < txt.length) frag.appendChild(document.createTextNode(txt.slice(cursor)));
        node.parentNode.replaceChild(frag, node);
      }
    });
    if (countEl) countEl.hidden = false;
    if (prevB) prevB.disabled = reader.findMarks.length === 0;
    if (nextB) nextB.disabled = reader.findMarks.length === 0;
    if (reader.findMarks.length) {
      var startIdx = 0;
      reader.findIdx = startIdx;
      updateReaderFindCurrent(!!opts.jump);
    } else {
      reader.findIdx = -1;
      if (countEl) countEl.textContent = "0/0";
      if (opts.jump) toast("本文未检索到「" + q + "」");
    }
  }
  function clearReaderSearchDOM() {
    if (!reader || !reader.rootEl) { if (reader) { reader.findMarks = []; reader.findIdx = -1; } return; }
    var body = reader.rootEl.querySelector("[data-r='body']");
    if (body) {
      $$("mark.lr-hit", body).forEach(function (mk) {
        var p = mk.parentNode; if (!p) return;
        p.replaceChild(document.createTextNode(mk.textContent), mk); p.normalize();
      });
    }
    reader.findMarks = []; reader.findIdx = -1;
  }
  function stepReaderFind(delta) {
    if (!reader || !reader.findMarks.length) return;
    reader.findIdx = (reader.findIdx + delta + reader.findMarks.length) % reader.findMarks.length;
    updateReaderFindCurrent(true);
  }
  function updateReaderFindCurrent(scrollIt) {
    reader.findMarks.forEach(function (m, i) { m.classList.toggle("is-current", i === reader.findIdx); });
    setText("[data-r='find-count']", (reader.findIdx + 1) + "/" + reader.findMarks.length, reader.rootEl);
    if (scrollIt && reader.findMarks[reader.findIdx]) {
      var sc = reader.rootEl.querySelector("[data-r='scroll']");
      var mk = reader.findMarks[reader.findIdx];
      if (sc) {
        var y = mk.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - sc.clientHeight / 2;
        sc.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
      }
    }
  }

  // ---------- 03 合同条款比较台 .cmp-* ----------
  var cmpFilter = { q: "", lang: "parallel", layout: "side", topicId: "", scope: "current", selected: {} }; // selected[topicId] = {docIdIdx: bool}
  var cmpSeq = 0, cmpLoadedDocs = {};

  function defaultSelectedIdxs(topic) {
    var n = (topic.items || []).length;
    return n >= 2 ? [0, 1] : (n === 1 ? [0] : []);
  }
  function getSelectedForTopic(t) {
    var key = t.id;
    if (!cmpFilter.selected[key]) {
      var map = {};
      defaultSelectedIdxs(t).forEach(function (i) { map[i] = true; });
      cmpFilter.selected[key] = map;
    }
    var arrIdx = Object.keys(cmpFilter.selected[key]).map(Number).filter(function (k) { return cmpFilter.selected[key][k]; }).sort(function (a, b) { return a - b; });
    if (!arrIdx.length && (t.items || []).length) { cmpFilter.selected[key][0] = true; arrIdx = [0]; }
    return arrIdx;
  }

  function renderClauses() {
    var seq = ++cmpSeq;
    var topics = window.CLAUSE_TOPICS || [];
    var q = cmpFilter.q.trim().toLowerCase();

    // 横向主题 chips + 下拉
    setHTML("#clauseTopicStrip", topics.map(function (t) {
      return '<button type="button" class="cmp-topic-chip' + (t.id === cmpFilter.topicId && cmpFilter.scope === "current" ? " is-active" : "") + '" data-topic-chip="' + esc(t.id) + '" title="' + esc(t.nameEn || "") + '">' + esc(t.nameZh) + "</button>";
    }).join(""));
    var tSel = $("#clauseTopicSelect");
    if (tSel) {
      tSel.innerHTML = '<option value="">全部主题（共 ' + topics.length + '）</option>' + topics.map(function (t) {
        return '<option value="' + esc(t.id) + '"' + (t.id === cmpFilter.topicId ? " selected" : "") + '>' + esc(t.nameZh) + "</option>";
      }).join("");
    }
    $$("#clauseViewScope .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-scope") === cmpFilter.scope); });
    $$("#clauseLang .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-clang") === cmpFilter.lang); });
    $$("#clauseLayout .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-clayout") === cmpFilter.layout); });

    if (!cmpFilter.topicId && topics.length) cmpFilter.topicId = topics[0].id;

    var visible = topics.filter(function (t) {
      if (cmpFilter.scope === "current" && !q && t.id !== cmpFilter.topicId) return false;
      if (!q) return true;
      var headHay = [t.id, t.nameZh, t.nameEn, t.whyZh].join(" ").toLowerCase();
      if (headHay.indexOf(q) >= 0) return true;
      return (t.items || []).some(function (it) {
        if ([it.party, it.analysisZh, it.clauseRef].join(" ").toLowerCase().indexOf(q) >= 0) return true;
        var doc = cmpLoadedDocs[it.docId] || docCache[it.docId];
        if (!doc) return false;
        var sec = (doc.sections || [])[it.secIndex];
        if (!sec) return false;
        return (sec.headingEn || "") + " " + (sec.paragraphs || []).map(function (p) { return p.en + " " + p.zh; }).join(" ").toLowerCase().indexOf(q) >= 0;
      });
    });

    setText("#clauseCount", topics.length ? "共 " + topics.length + " 个主题 · 当前显示 " + visible.length + " 个" : "");
    var listHost = $("#clauseTopicsList"); if (!listHost) return;
    if (!topics.length) {
      listHost.innerHTML = '<div class="lr-empty-bar"><span>条款对比数据正在整理发布中，请稍后刷新查看。</span><button type="button" class="btn-outline btn-sm" data-goto="reading">前往法律文献阅览室</button></div>';
      bindGoto(listHost);
      var st0 = $("#clauseStatus"); if (st0) st0.hidden = true;
      return;
    }
    if (!visible.length) {
      listHost.innerHTML = '<div class="lr-empty-bar"><span>没有匹配「' + esc(cmpFilter.q) + '」的主题或条款。</span><button type="button" class="btn-outline btn-sm" data-cmp-reset="1">清除搜索</button></div>';
      on(listHost.querySelector("[data-cmp-reset]"), "click", function () { cmpFilter.q = ""; var iq = $("#clauseQ"); if (iq) iq.value = ""; cmpFilter.scope = "all"; renderClauses(); });
      var st1 = $("#clauseStatus"); if (st1) st1.hidden = true;
      return;
    }

    listHost.innerHTML = visible.map(function (t, vi) {
      var items = t.items || [];
      var selIdxs = getSelectedForTopic(t);
      var focus = TOPIC_FOCUS_POINTS[t.id] || TOPIC_FALLBACK_FOCUS;
      var optsHtml = items.map(function (it, ii) {
        var chk = !!cmpFilter.selected[t.id][ii];
        return '<label class="cmp-src-chk"><input type="checkbox" data-cmp-src="' + esc(t.id) + '" data-item-i="' + ii + '"' + (chk ? " checked" : "") + '>' + esc(it.party || it.docId) + ' · ' + esc(it.clauseRef || "") + '</label>';
      }).join("");
      return '<section class="cmp-topic" id="cmp-topic-' + esc(t.id) + '" data-topic-id="' + esc(t.id) + '" data-vi="' + vi + '">' +
        '<div class="cmp-topic-head"><h2 class="cmp-topic-title">' + esc(t.nameZh) + '<span>' + esc(t.nameEn || "") + '</span></h2><span class="cmp-topic-n">' + items.length + ' 份样本</span></div>' +
        '<div class="cmp-topic-grid"><aside class="cmp-brief"><details open><summary style="list-style:none"><span class="cmp-brief-title">' + esc(t.nameEn || t.nameZh) + '</span></summary>' +
          '<p class="cmp-why">' + esc(t.whyZh || "") + '</p>' +
          '<div class="cmp-focus-head">谈判关注点（通用核对问题）</div><ol class="cmp-focus-list">' + focus.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + '</ol>' +
          '<p class="cmp-howto">勾选右侧公司标签可换入并排对比位（最多 3 份）。</p>' +
        '</details></aside>' +
        '<div class="cmp-stage"><div class="cmp-source-bar">' + optsHtml + '<select class="cmp-cols-sel select-field" data-cmp-colcount="' + esc(t.id) + '" title="每栏并排份数"><option value="2"' + (selIdxs.length <= 2 ? " selected" : "") + '>并排 2 份</option><option value="3"' + (selIdxs.length >= 3 ? " selected" : "") + '>并排 3 份</option></select></div>' +
        '<div class="cmp-items-wrap" data-cmp-items-for="' + esc(t.id) + '"></div></div></div></section>';
    }).join("");

    // 并发加载所需文档 bundle，完成后渲染完整条款列
    var needIds = [];
    visible.forEach(function (t) { getSelectedForTopic(t).forEach(function (ii) { var it = t.items[ii]; if (it && it.docId) needIds.push(it.docId); }); });
    var pending = needIds.filter(function (id, idx) { return needIds.indexOf(id) === idx && !docCache[id]; });
    var stEl = $("#clauseStatus");
    if (stEl) {
      stEl.hidden = pending.length === 0;
      stEl.textContent = "正在载入条款全文…（已完成 0/" + pending.length + "）";
    }
    visible.forEach(function (t) { drawCmpStage(t); });

    if (pending.length) {
      var finished = 0;
      var queue = pending.slice(), active = 0;
      function runNext() {
        if (seq !== cmpSeq) return;
        if (finished >= pending.length) {
          if (stEl) stEl.hidden = true;
          if (q) renderClauses(); // 全文就绪后按全文命中再过滤一次
          return;
        }
        while (active < 4 && queue.length) {
          var id = queue.shift(); active++;
          loadDoc(id, function (d) {
            active--; finished++;
            if (d) cmpLoadedDocs[id] = d;
            if (seq !== cmpSeq) return;
            if (stEl) stEl.textContent = "正在载入条款全文…（已完成 " + finished + "/" + pending.length + "）";
            visible.forEach(function (t) { if ((t.items || []).some(function (it) { return it.docId === id; })) drawCmpStage(t); });
            runNext();
          });
        }
      }
      runNext();
    }
  }

  function drawCmpStage(topic) {
    if (!readerIsOnPage("#view-clauses")) return;
    var host = $('[data-cmp-items-for="' + cssSelEsc(topic.id) + '"]'); if (!host) return;
    var selIdxs = getSelectedForTopic(topic);
    var layout = cmpFilter.layout;
    var cls = layout === "vertical" ? "cmp-items cmp-items--vertical" : (selIdxs.length >= 3 ? "cmp-items cmp-items--triple" : "cmp-items cmp-items--side");
    var modeClass = cmpFilter.lang === "parallel" ? "lr-mode-bi" : "lr-mode-" + cmpFilter.lang;

    var cards = selIdxs.map(function (ii) {
      var it = (topic.items || [])[ii]; if (!it) return "";
      var doc = docCache[it.docId] || cmpLoadedDocs[it.docId];
      var head = '<header class="cmp-item-head"><div class="cmp-item-party-row"><span class="cmp-item-party">' + esc(it.party || "—") + '</span>' +
        '<span class="cmp-item-ref">' + esc(it.docId) + ' · ' + esc(it.clauseRef || "") + '</span></div>' +
        '<div class="cmp-item-doc">' + (doc ? esc(doc.titleZh || doc.title) + (doc.jurisdiction ? " · " + esc(doc.jurisdiction) : "") + (doc.year ? " · " + esc(doc.year) : "") : esc(it.docId) + " · 载入中") + '</div></header>';

      if (!doc) {
        var pendingHtml = '<div class="cmp-item-body"><p class="lr-aside-pad" data-cmp-pending="' + esc(it.docId) + '">正在载入 ' + esc(it.docId) + ' 完整条款…</p></div>';
        return '<article class="cmp-item">' + head + pendingHtml + cmpItemFootHTML(it, ii, false) + '</article>';
      }
      cmpLoadedDocs[it.docId] = doc;
      var sec = (doc.sections || [])[it.secIndex];
      if (!sec) {
        return '<article class="cmp-item">' + head + '<div class="cmp-item-body"><p class="lr-aside-pad">未找到对应 Section（索引 ' + esc(it.secIndex) + '）。</p></div>' + cmpItemFootHTML(it, ii, true) + '</article>';
      }
      var rawParas = sec.paragraphs || [];
      var dispIdxs = [];
      for (var xi = 0; xi < rawParas.length; xi++) {
        var xEn = (rawParas[xi].en || "").trim();
        if (/^(?:\[?\s*SIGNATURE PAGE FOLLOWS\s*\]?|IN WITNESS WHEREOF\b)/i.test(xEn)) {
          if (xi > 0) break;
        }
        dispIdxs.push(xi);
      }
      function cmpLetter(txt) {
        var mm = String(txt || "").match(/^\s*(?:\(([a-z])\)|([a-z])\s*\.)\s*/i);
        return mm ? (mm[1] || mm[2]).toLowerCase() : "";
      }
      var cmMatch = String(it.clauseRef || "").match(/\(([a-z])\)(?:\s*[-–—]\s*\(?([a-z])\)?)?/i);
      var rangeLabel = "";
      if (cmMatch) {
        var L1 = cmMatch[1].toLowerCase(), L2 = (cmMatch[2] || cmMatch[1]).toLowerCase();
        var sPos = -1;
        for (var di0 = 0; di0 < dispIdxs.length; di0++) {
          if (cmpLetter(rawParas[dispIdxs[di0]].en) === L1) { sPos = di0; break; }
        }
        if (sPos >= 0) {
          var ePos = dispIdxs.length;
          for (var di1 = sPos + 1; di1 < dispIdxs.length; di1++) {
            var ml = cmpLetter(rawParas[dispIdxs[di1]].en);
            if (ml && ml !== "i" && ml !== "v" && ml.charCodeAt(0) > L2.charCodeAt(0)) { ePos = di1; break; }
          }
          dispIdxs = dispIdxs.slice(sPos, ePos);
          rangeLabel = "（已定位至子款 " + cmMatch[0] + "，点击底部按钮查看完整本节）";
        }
      }
      var firstPi = dispIdxs.length ? dispIdxs[0] : 0;
      var paras = dispIdxs.map(function (pi) {
        var p = rawParas[pi];
        return '<div class="lr-pair" data-doc-id="' + esc(it.docId) + '" data-sec-index="' + it.secIndex + '" data-para-index="' + pi + '">' +
          '<div class="lr-en" data-doc-id="' + esc(it.docId) + '" data-sec-index="' + it.secIndex + '" data-para-index="' + pi + '">' + tokenizeHTML(p.en) + '</div>' +
          '<div class="lr-zh">' + esc(p.zh || "") + '</div></div>';
      }).join("");
      var secHead = '<div class="cmp-item-sec-head">' + esc(sec.num ? "Section " + sec.num + " · " : "") + esc(sec.headingEn || "") + (sec.headingZh ? ' <span style="color:var(--muted);font-weight:400">（' + esc(sec.headingZh) + '）</span>' : "") + '</div>' + (rangeLabel ? '<div style="font-size:11.5px;color:var(--muted);margin:2px 0 8px">' + esc(rangeLabel) + '</div>' : "");
      // 相关 highlights 解析附在折叠解析中
      var extraNotes = arr(doc.highlights).filter(function (h) { return h.secIndex === it.secIndex; });
      return '<article class="cmp-item">' + head +
        '<div class="cmp-item-body"><div class="' + modeClass + '">' + secHead + paras + '</div></div>' +
        cmpItemFootHTML(it, ii, true, extraNotes, firstPi) + '</article>';
    }).join("");

    host.innerHTML = '<div class="' + cls + '">' + cards + '</div>' +
      (selIdxs.length === 1 && (topic.items || []).length === 1 ? '<p class="cmp-howto">本主题当前仅收录 1 份样本，后续补充更多合同后自动并排。</p>' : "");

    // 绑定阶段内按钮
    $$("[data-cmp-goto]", host).forEach(function (b) {
      b.addEventListener("click", function () {
        var docId = b.getAttribute("data-cmp-goto"), si = Number(b.getAttribute("data-sec")), pi0 = Number(b.getAttribute("data-para") || 0);
        openDocAt(docId, si, pi0, { view: "clauses", topicId: topic.id, label: "← 返回合同条款比较（" + topic.nameZh + "）" });
      });
    });
    $$("[data-cmp-toggle-an]", host).forEach(function (b) {
      b.addEventListener("click", function () {
        var panel = $("#" + b.getAttribute("data-cmp-toggle-an"));
        if (!panel) return;
        var open = panel.hidden;
        panel.hidden = !open;
        b.textContent = open ? "收起解析 ▴" : "逐条解析 ▾";
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    refreshSavedHighlight();
  }
  function cssSelEsc(s) { return String(s).replace(/["\\]/g, "\\$&"); }
  function readerIsOnPage(sel) { var el = $(sel); return el && el.classList.contains("active"); }

  function cmpItemFootHTML(it, ii, hasDoc, extraNotes, firstPi) {
    var aid = "cmp-an-" + Math.random().toString(36).slice(2, 9);
    var notesHtml = (extraNotes || []).map(function (h) {
      return '<div style="margin-top:8px"><b>' + esc(h.label || "") + '</b><p style="margin:3px 0 0">' + esc(h.pointZh || "") + '</p></div>';
    }).join("");
    return '<footer class="cmp-item-foot"><button type="button" class="cmp-analysis-toggle" data-cmp-toggle-an="' + aid + '" aria-expanded="false">逐条解析 ▾</button>' +
      '<button type="button" class="text-action cmp-goto-full" data-cmp-goto="' + esc(it.docId) + '" data-sec="' + it.secIndex + '" data-para="' + (firstPi || 0) + '">在完整合同中查看前后文 →</button></footer>' +
      '<div class="cmp-analysis" id="' + aid + '" hidden><h4>起草与风险解析</h4><p>' + esc(it.analysisZh || "本条暂无补充分析。") + '</p>' + (notesHtml ? '<h4>对应段落解析（来源：该文献重点解析）</h4>' + notesHtml : "") + '</div>';
  }

  // ---------- 04 判例研读索引 ----------
  var caseFilter = { mode: "full", q: "", cat: "", year: "" };
  function renderCases() {
    var di = docsIndex(), allCases = di.filter(function (d) { return d.kind === "case"; });
    var cats = [], years = [];
    allCases.forEach(function (d) {
      if (d.category && cats.indexOf(d.category) < 0) cats.push(d.category);
      if (d.year != null && years.indexOf(String(d.year)) < 0) years.push(String(d.year));
    });
    years.sort(function (a, b) { return Number(b) - Number(a); });
    var cs = $("#caseCategory");
    if (cs) cs.innerHTML = '<option value="">全部判例分类</option>' + cats.map(function (c) { return '<option value="' + esc(c) + '"' + (c === caseFilter.cat ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("");
    var ys = $("#caseYear");
    if (ys) ys.innerHTML = '<option value="">全部年份</option>' + years.map(function (y) { return '<option value="' + esc(y) + '"' + (y === caseFilter.year ? " selected" : "") + ">" + esc(y) + "</option>"; }).join("");

    $$("#caseViewMode .seg").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-cmode") === caseFilter.mode); });
    var q = caseFilter.q.toLowerCase();
    var list = allCases.filter(function (d) {
      if (caseFilter.cat && d.category !== caseFilter.cat) return false;
      if (caseFilter.year && String(d.year) !== caseFilter.year) return false;
      if (!q) return true;
      return [d.title, d.titleZh, d.subtitle, d.jurisdiction, d.introZh, d.source].join(" ").toLowerCase().indexOf(q) >= 0;
    });
    setText("#caseCount", allCases.length ? "显示 " + list.length + " / " + allCases.length + " 件判例全文" : "");

    var fullEl = $("#caseFullList"), tblWrap = $("#caseTableWrap"), em = $("#caseEmpty");
    if (!allCases.length) {
      if (fullEl) { fullEl.hidden = false; fullEl.innerHTML = '<div class="lr-empty-bar"><span>判例全文数据正在整理发布中，稍后刷新即可研读判决长文。</span><button type="button" class="btn-outline btn-sm" data-goto="reading">前往阅览室</button></div>'; bindGoto(fullEl); }
      if (tblWrap) tblWrap.hidden = true; if (em) em.hidden = true;
    } else if (caseFilter.mode === "table") {
      if (fullEl) fullEl.hidden = true; if (tblWrap) tblWrap.hidden = false;
      setHTML("#caseTableBody", list.map(function (d) {
        return '<tr><td><div class="case-name-zh">' + esc(d.titleZh || d.title) + '</div><div class="case-name-en">' + esc(d.title) + '</div></td><td>' + esc(d.subtitle || "") + '</td><td>' + esc(d.year || "") + '</td><td>' + fmtNum(d.wordCount) + '</td><td><button type="button" class="lr-link-btn" data-case-open="' + esc(d.id) + '">研读原文 →</button></td></tr>';
      }).join(""));
      if (em) em.hidden = list.length > 0;
    } else {
      if (fullEl) { fullEl.hidden = false; fullEl.innerHTML = list.map(function (d) {
        var issues = arr(d.topics).slice(0, 3).map(function (t) { return TOPIC_ZH[t] || t; }).join("、");
        return '<div class="case-row-v2"><div><div class="cc-case-zh">' + esc(d.titleZh || d.title) + '</div><div class="cc-case-en">' + esc(d.title) + '</div></div>' +
          '<div><div class="cc-court-line">' + esc(d.subtitle || d.jurisdiction || "—") + '</div><div class="cc-issues-line">' + esc(issues || (d.introZh || "").slice(0, 45)) + '</div></div>' +
          '<div class="cc-cat-cell">' + esc(d.category || "") + '<br><span style="font-family:var(--mono);font-size:11px;color:var(--muted)">' + fmtNum(d.wordCount) + ' 词</span></div>' +
          '<div class="cc-ops-cell"><span class="cc-mat-tag">判决全文</span><button type="button" class="btn-outline btn-sm" data-case-open="' + esc(d.id) + '">研读判决书原文 →</button></div></div>';
      }).join(""); }
      if (tblWrap) tblWrap.hidden = true;
      if (em) em.hidden = list.length > 0;
    }
    // 历史案例研读摘要折叠（仅展示未关联到 K 全文的旧摘要，明确标注非全文）
    var lcBox = $("#legacyCasesBox");
    if (lcBox) {
      var mappedIds = {};
      Object.keys(CASE_DOC_MAP).forEach(function (k) { mappedIds[String(CASE_DOC_MAP[k])] = true; });
      var leg = LEGACY_CASES.filter(function (c) { return (c.kind || "case") === "case" && !mappedIds[String(c.id)]; });
      if (leg.length) {
        lcBox.hidden = false;
        lcBox.innerHTML = '<details class="legacy-cases"><summary>历史案例研读摘要（仅研读摘要，未收录判决全文，共 ' + leg.length + ' 条）</summary>' +
          leg.map(function (c) { return '<div class="lc-item" data-legacy-case="' + esc(c.id) + '"><span><b>' + esc(c.nameZh || c.name) + '</b> · ' + esc(c.year || "") + '</span><span class="lr-link-btn">查看摘要 →</span></div>'; }).join("") + '</details>';
      } else lcBox.hidden = true;
    }
  }

  // ---------- 生词本视图（state.wordbook） ----------
  var wbFilter = { q: "", type: "all", status: "all", docId: "all", sort: "recent" };
  var wbChecked = {}; // key -> true

  function wordbookEntries() {
    var wb = state.wordbook || {};
    return Object.keys(wb).map(function (k) {
      var e = wb[k];
      if (!e || typeof e !== "object") return null;
      if (!e.key) e.key = k;
      if (!e.surface) e.surface = e.word || e.lemma || e.key;
      if (!e.zh && Array.isArray(e.zhLines)) e.zh = e.zhLines.slice(0, 2).join("；");
      if (!e.zh && e.zhMeaning) e.zh = e.zhMeaning;
      if (e.addedAt == null && e.savedAt != null) e.addedAt = e.savedAt;
      if (e.type !== "phrase" && e.type !== "word") e.type = String(e.key).indexOf(" ") >= 0 ? "phrase" : "word";
      return e;
    }).filter(Boolean);
  }

  function filteredWordbook() {
    var q = wbFilter.q.toLowerCase();
    var list = wordbookEntries();
    list = list.filter(function (e) {
      if (wbFilter.type !== "all" && e.type !== wbFilter.type) return false;
      if (wbFilter.status === "unmastered" && e.mastered) return false;
      if (wbFilter.status === "mastered" && !e.mastered) return false;
      if (wbFilter.docId !== "all" && (e.docId || "") !== wbFilter.docId) return false;
      if (q) {
        var hay = [e.key, e.surface, e.lemma, e.zhLegal, e.zh, e.contextEn].join(" ").toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    if (wbFilter.sort === "az") list.sort(function (a, b) { return a.key.localeCompare(b.key); });
    else if (wbFilter.sort === "unmastered") list.sort(function (a, b) { return Number(!!a.mastered) - Number(!!b.mastered) || (b.addedAt || 0) - (a.addedAt || 0); });
    else list.sort(function (a, b) { return (b.addedAt || 0) - (a.addedAt || 0); });
    return list;
  }

  function renderWordbook() {
    updateBadges();
    var all = wordbookEntries();
    var unMasteredCount = all.filter(function (e) { return !e.mastered; }).length;
    setText("#wbSummary", "共 " + all.length + " 词 / 短语 · 未掌握 " + unMasteredCount);

    // 来源文献下拉
    var docsSeen = {}, docsList = [];
    all.forEach(function (e) { if (e.docId && !docsSeen[e.docId]) { docsSeen[e.docId] = true; docsList.push({ id: e.docId, title: e.docTitle || activeDocTitleFor(e.docId) || e.docId }); } });
    var df = $("#wbDocFilter");
    if (df) {
      df.innerHTML = '<option value="all">全部来源文献</option>' + docsList.map(function (d) { return '<option value="' + esc(d.id) + '"' + (d.id === wbFilter.docId ? " selected" : "") + ">" + esc(d.id + " · " + d.title.slice(0, 14)) + "</option>"; }).join("");
      if (wbFilter.docId !== "all" && !docsSeen[wbFilter.docId]) { wbFilter.docId = "all"; df.value = "all"; }
    }
    ["wbTypeFilter", "wbStatusFilter", "wbSort"].forEach(function (id) {
      var el = $("#" + id); if (!el) return;
      if (id === "wbTypeFilter") el.value = wbFilter.type;
      if (id === "wbStatusFilter") el.value = wbFilter.status;
      if (id === "wbSort") el.value = wbFilter.sort;
    });

    var list = filteredWordbook();
    setText("#wbCountTip", "当前显示 " + list.length + " 项" + (Object.keys(wbChecked).length ? " · 已选 " + Object.keys(wbChecked).length + " 项" : ""));
    var delBtn = $("#wbDelSelBtn");
    if (delBtn) {
      delBtn.disabled = Object.keys(wbChecked).length === 0;
      delBtn.title = delBtn.disabled ? "先在表格左侧勾选词条" : "删除已勾选的词条";
    }
    setHTML("#wbTbody", list.map(function (e) {
      var k = String(e.key || ""), low = k.toLowerCase();
      var r = (!e.zh && !e.zhLegal) ? lookupWord(low) : null;
      var phon = e.phonetic || (r && r.phonetic) || "";
      var legalZh = e.zhLegal || (r && r.legal && r.legal.zh) || "";
      var commonZh = e.zh || (r && r.zhLines[0]) || "";
      var ctxEn = e.contextEn || "";
      if (ctxEn && low && low.indexOf(" ") < 0) {
        var idx = ctxEn.toLowerCase().indexOf(low);
        if (idx >= 0) ctxEn = ctxEn.slice(0, idx) + "<strong>" + ctxEn.slice(idx, idx + low.length) + "</strong>" + esc(ctxEn.slice(idx + low.length)); else ctxEn = esc(ctxEn);
      } else ctxEn = esc(ctxEn);
      var canGoDoc = e.docId && (docIndexById(e.docId) || docCache[e.docId]);
      return '<tr data-wb-key="' + esc(k) + '">' +
        '<td class="wb-cb-col"><input type="checkbox" data-wb-chk="' + esc(k) + '"' + (wbChecked[k] ? " checked" : "") + ' aria-label="选择 ' + esc(k) + '"></td>' +
        '<td><button type="button" class="wb-term-btn" data-wb-open="' + esc(k) + '">' + esc(e.type === "phrase" ? (e.surface || k) : (e.surface || k)) + '</button>' +
          (e.surface && e.surface !== e.lemma ? '<div class="wb-phon">原形 ' + esc(e.lemma || k) + '</div>' : "") +
          (phon ? '<div class="wb-phon">' + esc(phon) + '</div>' : "") +
          '<button type="button" class="wb-mini-speak" data-wb-speak="' + esc(e.surface || k) + '">🔊 发音</button></td>' +
        '<td>' + (legalZh ? '<div class="wb-zh-legal">' + esc(legalZh) + '</div>' : "") + (commonZh ? '<div class="wb-zh-common">' + esc(commonZh) + '</div>' : (!legalZh ? '<div class="wb-zh-common" style="color:var(--muted)">（释义待查，可点词查看）</div>' : "")) +
          ((e.isLegal || legalZh) ? '<span class="wb-tag-legal">法律术语</span>' : "") + '</td>' +
        '<td><div class="wb-ctx-en">' + (ctxEn || '<span style="color:var(--muted)">（未记录语境原句）</span>') + '</div>' +
          (e.contextZh ? '<div class="wb-ctx-zh">' + esc(e.contextZh.slice(0, 60)) + '</div>' : "") +
          (e.docId ? '<button type="button" class="wb-src-link" data-wb-goto="' + esc(e.docId) + '" data-sec="' + (e.secIndex != null ? e.secIndex : "") + '" data-para="' + (e.paraIndex != null ? e.paraIndex : "") + '">' + esc(e.docId) + (e.secIndex != null ? " · Section " + e.secIndex : "") + " 原文 ↗</button>" : '<div class="wb-phon">来源：' + esc(e.docTitle || "点词收藏") + '</div>') + '</td>' +
        '<td><div class="wb-row-ops"><button type="button" data-wb-master="' + esc(k) + '">' + (e.mastered ? "移回生词" : "标为已掌握") + '</button>' +
          '<button type="button" class="wb-remove" data-wb-del="' + esc(k) + '">移除</button></div></td></tr>';
    }).join(""));
    var empty = $("#wbEmpty"); if (empty) empty.hidden = list.length > 0;
    var wtw = $(".wb-table-wrap"); if (wtw) wtw.hidden = list.length === 0;
    var checkAll = $("#wbCheckAll");
    if (checkAll) {
      checkAll.checked = list.length > 0 && list.every(function (e) { return wbChecked[e.key]; });
    }
  }

  function exportWordbookCSV() {
    var all = wordbookEntries();
    if (!all.length) { toast("生词本为空，暂无可导出词汇"); return; }
    var rows = [["单词或短语", "原形", "音标", "词性", "法律释义", "通用释义", "英文释义", "来源文献", "原句", "参考译文", "收藏时间"]];
    all.forEach(function (e) {
      rows.push([e.surface || e.key, e.lemma || "", e.phonetic || "", e.pos || "", e.zhLegal || "", e.zh || "", e.en || "",
        (e.docId || "") + (e.docTitle ? " " + e.docTitle : ""), (e.contextEn || "").replace(/\s+/g, " "), e.contextZh || "",
        e.addedAt ? new Date(e.addedAt).toLocaleString() : ""]);
    });
    downloadText("\uFEFF" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n"), "legalease-wordbook-" + ymd() + ".csv", "text/csv;charset=utf-8;");
    toast("已导出带 BOM 的生词本 CSV");
  }
  function csvCell(c) { return '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"'; }
  function ymd() {
    var d = new Date();
    return "" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  }
  function exportWordbookTSV() {
    var all = wordbookEntries();
    if (!all.length) { toast("生词本为空，暂无可导出词汇"); return; }
    var lines = all.map(function (e) {
      var zh = (e.zhLegal || e.zh || "").replace(/[\r\n]+/g, " ");
      var tail = ((e.contextEn || "").replace(/[\r\n]+/g, " ") + (e.docTitle ? " — " + e.docTitle : "")).trim();
      return [e.key, zh, tail].join("\t");
    });
    downloadText("\uFEFF" + lines.join("\r\n"), "legalease-wordbook-anki-" + ymd() + ".tsv", "text/tab-separated-values;charset=utf-8;");
    toast("已导出 TSV 背诵表");
  }
  function downloadText(text, filename, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 500);
  }

  // 「针对生词出题」：严格按 QUIZ_BANK 的 target/tags/sentence 匹配，不现场拼凑题
  function buildWordbookQuiz(keysToUse) {
    var list = (keysToUse && keysToUse.length ? keysToUse : Object.keys(state.wordbook)).map(function (k) { return state.wordbook[k]; }).filter(Boolean);
    var S = [];
    list.forEach(function (e) {
      [e.key, e.lemma, e.surface].forEach(function (w) {
        w = normPhrase(w); if (w && S.indexOf(w) < 0) S.push(w);
      });
    });
    if (!S.length) { toast("生词本为空，请先收藏生词"); return { matched: [], catCandidates: [] }; }

    var scored = [];
    (window.QUIZ_BANK || []).forEach(function (q) {
      var score = 0;
      var tLow = normPhrase(q.target || "");
      if (q.type === "context_meaning" && tLow && S.some(function (w) { return w === tLow || lemmaCandidates(w).indexOf(tLow) >= 0 || lemmaCandidates(tLow).indexOf(w) >= 0; })) score = 100;
      if (!score && (q.tags || []).some(function (tag) { return S.indexOf(normPhrase(tag)) >= 0; })) score = 60;
      if (!score) {
        for (var i = 0; i < S.length; i++) {
          var w = S[i];
          if (w.length <= 2 || /^(in|of|to|be|by|or|at|as|is|it|on)$/i.test(w)) continue;
          if (sentenceHasTerm(q.sentence, w)) { score = 30; break; }
        }
      }
      // 收藏语境原句命中题句
      if (!score) {
        var hitCtx = list.some(function (e) { return e.contextEn && q.sentence && sentenceHasTerm(e.contextEn, (q.target || "").toLowerCase()) && normPhrase(e.contextEn) === normPhrase(q.sentence); });
        if (hitCtx) score = 50;
      }
      if (score) scored.push({ q: q, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score || Math.random() - 0.5; });
    var matched = scored.map(function (x) { return x.q; });

    var cats = {};
    list.forEach(function (e) { if (e.category) cats[e.category] = (cats[e.category] || 0) + 1; });
    return { matched: matched, categories: Object.keys(cats) };
  }
  function sentenceHasTerm(sentence, term) {
    if (!term || !sentence) return false;
    var re = new RegExp("(^|[^A-Za-z])" + escReg(term) + "($|[^A-Za-z])", "i");
    return re.test(sentence);
  }
  function startWordbookQuiz(keysToUse) {
    var res = buildWordbookQuiz(keysToUse);
    var matched = res.matched;
    if (!matched.length) {
      var catBtns = (res.categories || []).slice(0, 3).map(function (c) { return '<button type="button" class="btn-outline btn-sm" data-wbq-cat="' + esc(c) + '">练习「' + esc(c) + '」题库</button>'; }).join(" ");
      showConfirmPanel("当前本地实战题库中暂未收录这些生词的原句题（已匹配 0 题）。可先导出词表复习，或练习生词所属分类的题目。", catBtns, function (panel) {
        $$("[data-wbq-cat]", panel).forEach(function (b) {
          b.addEventListener("click", function () {
            removeConfirmPanel();
            var cat = b.getAttribute("data-wbq-cat");
            go("train");
            trainFilter.cat = cat; trainFilter.type = "mixed"; trainFilter.onlyWrong = false;
            var sel = $("#trainCat"); if (sel) sel.value = cat;
            renderTrainSetup();
            toast("已筛选来源类别「" + cat + "」，可点击开始训练");
          });
        });
      });
      return;
    }
    var nWanted = parseInt(($("#trainCount") || {}).value || "10", 10) || 10;
    var picked = matched.slice(0, Math.max(nWanted, 3));
    if (matched.length < 4) toast("匹配到 " + matched.length + " 道相关原句题，已全部加入本轮练习");
    else toast("生词本匹配到 " + matched.length + " 道相关原句题，本轮抽取 " + picked.length + " 题");
    go("train");
    startQuiz(picked, "wordbook");
  }
  function showConfirmPanel(msg, buttonsHtml, bindFn) {
    removeConfirmPanel();
    var box = document.createElement("div");
    box.className = "lr-empty-bar"; box.id = "wbqPromptPanel";
    box.style.marginBottom = "16px";
    box.innerHTML = '<div style="flex:1;min-width:240px"><div>' + esc(msg) + '</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' + (buttonsHtml || "") + '<button type="button" class="btn-outline btn-sm" data-wbq-cancel="1">取消</button></div></div>';
    var anchor = $(".wb-actions-row") || $("#trainSetup");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
    bindFn && bindFn(box);
    on(box.querySelector("[data-wbq-cancel]"), "click", removeConfirmPanel);
  }
  function removeConfirmPanel() { var p = $("#wbqPromptPanel"); if (p && p.parentNode) p.parentNode.removeChild(p); }

  // ---------- 实战训练（QUIZ_BANK） ----------
  var trainFilter = { type: "mixed", cat: "", docKind: "", tagQ: "", onlyWrong: false };
  var quiz = {
    queue: [], idx: 0, correct: 0, answered: false, current: null,
    modeSource: "normal", chosenMap: {}, runWrong: [], answeredAt: 0
  };
  function bank() { return window.QUIZ_BANK || []; }

  function questionMatchesFilter(q, ignoreType) {
    if (!ignoreType && trainFilter.type !== "mixed" && q.type !== trainFilter.type) return false;
    if (trainFilter.cat && q.category !== trainFilter.cat) return false;
    if (trainFilter.docKind) {
      var docId = q.sourceRef && q.sourceRef.docId ? String(q.sourceRef.docId) : "";
      // 文献类型严格按 sourceRef.docId 首字母 C/T/K 判断，不按题号前缀猜
      if (docId.charAt(0).toUpperCase() !== trainFilter.docKind) return false;
    }
    if (trainFilter.tagQ) {
      var tq = trainFilter.tagQ.toLowerCase();
      var tagsTxt = (q.tags || []).join(" ").toLowerCase();
      if (tagsTxt.indexOf(tq) < 0) return false;
    }
    return true;
  }

  function wrongItemsList() { return Object.keys(state.quizWrong).map(function (k) { return state.quizWrong[k]; }).filter(Boolean); }
  function wrongItemToQ(w) {
    if (w.sentence == null && w.q) return w.q;
    return {
      id: w.qid || w.id, type: w.type, category: w.category, tags: w.tags || [],
      prompt: w.prompt || "", sentence: w.sentence || "", target: w.target || "",
      options: w.options || [], answer: w.answer, explanations: w.explanations || [],
      summaryZh: w.summaryZh || "", sourceRef: w.sourceRef || null
    };
  }

  function currentFilteredPool() {
    if (trainFilter.onlyWrong) {
      return wrongItemsList().map(wrongItemToQ).filter(function (q) { return questionMatchesFilter(q, false); });
    }
    return bank().filter(function (q) { return questionMatchesFilter(q, false); });
  }

  function renderTrainSetup() {
    var b = bank();
    // 题型列表（含各题型在当前来源/文献类型筛选下的可用数）
    var modeOrder = ["mixed", "context_meaning", "connector_cloze", "logic", "synonym", "collocation"];
    setHTML("#trainModeList", modeOrder.map(function (t) {
      var pool = b.filter(function (q) {
        if (t !== "mixed" && q.type !== t) return false;
        if (trainFilter.cat && q.category !== trainFilter.cat) return false;
        if (trainFilter.docKind) {
          var did = q.sourceRef && q.sourceRef.docId ? String(q.sourceRef.docId) : "";
          if (did.charAt(0).toUpperCase() !== trainFilter.docKind) return false;
        }
        return true;
      });
      return '<button type="button" class="qz-mode-btn' + (trainFilter.type === t ? " is-active" : "") + '" data-qtype="' + t + '">' +
        '<span><span class="qm-title">' + esc(t === "mixed" ? QTYPE_ZH.mixed : QTYPE_ZH[t]) + '</span><span class="qm-sub">' + esc(QTYPE_SUB[t] || "") + '</span></span><span class="qm-n">' + pool.length + ' 题</span></button>';
    }).join(""));
    $$("#trainModeList .qz-mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { trainFilter.type = btn.getAttribute("data-qtype"); renderTrainSetup(); });
    });

    setText("#trainModeTitle", QTYPE_ZH[trainFilter.type] || QTYPE_ZH.mixed);
    setText("#trainModeTip", QTYPE_TIP[trainFilter.type] || QTYPE_TIP.mixed);

    // 来源类别下拉
    var cats = [];
    b.forEach(function (q) { if (q.category && cats.indexOf(q.category) < 0) cats.push(q.category); });
    var catSel = $("#trainCat");
    if (catSel) {
      catSel.innerHTML = '<option value="">全部领域</option>' + cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
      catSel.value = cats.indexOf(trainFilter.cat) >= 0 ? trainFilter.cat : "";
      if (trainFilter.cat && cats.indexOf(trainFilter.cat) < 0) trainFilter.cat = "";
    }
    var dk = $("#trainDocKind"); if (dk) dk.value = trainFilter.docKind;
    var tq = $("#trainTagQ"); if (tq && tq.value !== trainFilter.tagQ) tq.value = trainFilter.tagQ;
    var oc = $("#qzOnlyWrong"); if (oc) oc.checked = trainFilter.onlyWrong;
    renderTrainPoolInfo();
  }

  function renderTrainPoolInfo() {
    var pool = currentFilteredPool();
    var n = parseInt(($("#trainCount") || {}).value || "10", 10) || 10;
    var take = Math.min(n, pool.length);
    var info = $("#trainPoolInfo");
    var startBtn = $("#startTrain");
    if (!bank().length && !trainFilter.onlyWrong) {
      if (info) info.textContent = "题库正在生成中，完成后即可开始实战训练。";
      if (startBtn) { startBtn.disabled = true; startBtn.textContent = "开始实战训练 →"; }
    } else {
      if (info) info.textContent = "当前条件下可抽 " + pool.length + " 题" + (0 < pool.length && pool.length < n ? "（筛选范围内仅 " + pool.length + " 题，已按实际题数准备）" : "") + (pool.length === 0 ? "。当前筛选下暂无题目，请放宽来源类别或文献类型。" : "");
      if (startBtn) { startBtn.disabled = pool.length === 0; startBtn.textContent = (pool.length > 0 && pool.length < n) ? "开始训练（共 " + pool.length + " 题）" : (trainFilter.onlyWrong ? "开始错题重练 →" : "开始实战训练 →"); }
    }
    // 当前筛选下未攻克错题数
    var wpool = wrongItemsList().map(wrongItemToQ).filter(function (q) { return questionMatchesFilter(q, false); });
    setText("#qzOnlyWrongText", "只练错题（当前筛选下 " + wpool.length + " 道未攻克错题）");
    var ow = $("#qzOnlyWrong"); if (ow) ow.disabled = false;
    void take;
  }

  function pickQueueFromPool(pool, n) {
    var bWrong = [], bFresh = [], bDone = [];
    pool.forEach(function (q) {
      var s = state.quizStats[q.id];
      if (state.quizWrong[q.id]) bWrong.push(q);
      else if (!s) bFresh.push(q);
      else bDone.push(q);
    });
    var ordered = shuffle(bWrong).concat(shuffle(bFresh), shuffle(bDone));
    var take = Math.min(n, ordered.length), out = [], deferred = [];
    for (var i = 0; i < ordered.length && out.length < take; i++) {
      var c = ordered[i], prev = out[out.length - 1];
      var keyC = c.sourceRef ? (c.sourceRef.docId + ":" + c.sourceRef.secIndex) : "";
      var keyP = prev && prev.sourceRef ? (prev.sourceRef.docId + ":" + prev.sourceRef.secIndex) : "";
      if (keyC && keyC === keyP) deferred.push(c); else out.push(c);
    }
    // 先尝试用其他同优先级的剩余题回填避免连续同段
    for (var d = 0; d < deferred.length && out.length < take; d++) out.push(deferred[d]);
    return out;
  }

  function startQuiz(forcedQueue, modeSource) {
    var pool = currentFilteredPool();
    var n = parseInt(($("#trainCount") || {}).value || "10", 10) || 10;
    var queue;
    if (forcedQueue) queue = forcedQueue.slice();
    else if (trainFilter.onlyWrong) queue = pool.slice(0, n);
    else queue = pickQueueFromPool(pool, n);

    if (!queue.length) { toast(bank().length ? "当前筛选下没有可抽取的题目，请调整筛选条件" : "题库正在生成中，请稍后再试"); return; }
    quiz.queue = queue; quiz.idx = 0; quiz.correct = 0; quiz.answered = false; quiz.current = null;
    quiz.modeSource = modeSource || (trainFilter.onlyWrong ? "wrong" : "normal");
    quiz.chosenMap = {}; quiz.runWrong = []; quiz.answeredAt = 0;

    var st = $("#trainSetup"), ses = $("#trainSession"), res = $("#trainResult");
    if (st) st.hidden = true; if (res) res.hidden = true; if (ses) ses.hidden = false;
    setText("#qTotal", queue.length);
    var mp = $("#trainSessionMode");
    if (mp) { mp.hidden = quiz.modeSource !== "wrong" && quiz.modeSource !== "wordbook"; mp.textContent = quiz.modeSource === "wordbook" ? "生词专项" : "错题重练"; }
    window.scrollTo(0, 0);
    renderQuestion();
    preloadQuizDocs();
  }

  function preloadQuizDocs() {
    var ids = [];
    quiz.queue.forEach(function (q) { if (q.sourceRef && q.sourceRef.docId && ids.indexOf(q.sourceRef.docId) < 0) ids.push(q.sourceRef.docId); });
    var idx = 0, active = 0;
    function next() {
      if (idx >= ids.length) return;
      while (active < 4 && idx < ids.length) {
        var id = ids[idx++]; active++;
        loadDoc(id, function () { active--; next(); });
      }
    }
    next();
  }

  function citationLabel(q) {
    if (q.citation) return q.citation + " · 查看原文 ↗";
    var sr = q.sourceRef || {};
    var docId = sr.docId || "";
    if (!docId) return q.__dynamic ? "词库例句改编（无原文出处跳转）" : "未标注出处";
    var d = docIndexById(docId) || docCache[docId];
    var kindCh = docId.charAt(0).toUpperCase() === "T" ? "treaty" : docId.charAt(0).toUpperCase() === "K" ? "case" : "contract";
    var shortName = d ? (d.titleZh || d.title || docId) : docId;
    var sec = d && docCache[docId] && docCache[docId].sections ? docCache[docId].sections[sr.secIndex] : null;
    var secLabel = "";
    if (sec && sec.num != null) {
      var num = String(sec.num);
      secLabel = kindCh === "treaty" && /^\d+$/.test(num) ? ("Art. " + num) : (/^\d+$/.test(num) ? "Section " + num : num);
    } else secLabel = sr.secIndex != null ? "Section " + (Number(sr.secIndex) + 1) : "";
    return (shortName.length > 34 ? shortName.slice(0, 32) + "…" : shortName) + (secLabel ? " · " + secLabel : "") + " · 查看原文 ↗";
  }

  // 在原始字符串上计算区间后安全构建 HTML（不污染转义后字符串）
  function buildSentenceHTML(q) {
    var s = String(q.sentence || "");
    var spans = [];
    var re = /_{3,}/g, m;
    while ((m = re.exec(s)) !== null) spans.push({ s: m.index, e: m.index + m[0].length, type: "blank" });
    if (q.type === "context_meaning" && q.target) {
      var pos = s.indexOf(q.target);
      var tLen = String(q.target).length;
      if (pos < 0) { pos = s.toLowerCase().indexOf(String(q.target).toLowerCase()); }
      if (pos >= 0) {
        var overlap = spans.some(function (b) { return pos < b.e && pos + tLen > b.s; });
        if (!overlap) spans.push({ s: pos, e: pos + tLen, type: "target" });
      }
    }
    spans.sort(function (a, b) { return a.s - b.s; });
    var out = "", cur = 0;
    spans.forEach(function (sp) {
      if (sp.s < cur) return;
      out += tokenizeHTML(s.slice(cur, sp.s));
      if (sp.type === "blank") out += '<span class="qz-blank"></span>';
      else out += '<span class="qz-target">' + tokenizeHTML(s.slice(sp.s, sp.e)) + "</span>";
      cur = sp.e;
    });
    out += tokenizeHTML(s.slice(cur));
    return out;
  }

  function renderQuestion() {
    var q = quiz.queue[quiz.idx];
    quiz.current = q;
    quiz.answered = Object.prototype.hasOwnProperty.call(quiz.chosenMap, quiz.idx);
    var chosen = quiz.chosenMap[quiz.idx];

    setText("#qIndex", quiz.idx + 1);
    setText("#qTotal", quiz.queue.length);
    var pf = $("#progressFill"); if (pf) pf.style.width = (quiz.idx / quiz.queue.length * 100) + "%";
    setText("#quizType", QTYPE_ZH[q.type] || q.type || "实战题");
    setText("#quizCatText", q.category ? " · " + q.category : "");

    var citeBtn = $("#quizCitation");
    if (citeBtn) {
      var hasSrc = !!(q.sourceRef && q.sourceRef.docId);
      citeBtn.hidden = false;
      citeBtn.textContent = citationLabel(q) + (hasSrc ? "" : "");
      citeBtn.disabled = !hasSrc;
      citeBtn.title = hasSrc ? "跳转到原文段落定位（顶部可一键返回本训练）" : "本题无原文定位参数";
    }
    setText("#quizPrompt", q.prompt || "请选择最恰当的一项：");
    setHTML("#quizQuestion", buildSentenceHTML(q));

    setHTML("#quizOptions", (q.options || []).map(function (o, i) {
      return '<button type="button" class="qz-opt" data-i="' + i + '"><span class="qz-opt-key">' + ["A", "B", "C", "D"][i] + '</span><span class="qz-opt-text">' + esc(o) + "</span></button>";
    }).join(""));
    $$("#quizOptions .qz-opt").forEach(function (b) {
      b.addEventListener("click", function () { answerQuestion(Number(b.getAttribute("data-i"))); });
    });

    var fb = $("#quizFeedback"), ac = $("#quizActions");
    if (quiz.answered) renderFeedbackUI(q, chosen, false);
    else { if (fb) fb.hidden = true; if (ac) ac.hidden = true; }
  }

  function answerWordForQuestion(q) {
    // ui_spec §8.4 收藏目标优先级：logic 中文选项取 tags[0]
    var t = "";
    if (q.type === "context_meaning" && q.target) t = q.target;
    else if (q.type === "collocation") {
      var optC = (q.options || [])[q.answer] || "";
      t = /^[A-Za-z]/.test(optC) ? optC : ((q.tags || [])[0] || "");
    } else if (q.type === "connector_cloze") {
      t = (q.options || [])[q.answer] || (q.tags || [])[0] || "";
    } else if (q.type === "synonym") {
      var optS = (q.options || [])[q.answer] || "";
      t = /^[A-Za-z]/.test(optS) ? optS : ((q.tags || [])[0] || "");
    } else if (q.type === "logic") {
      t = (q.tags || [])[0] || "";
    } else {
      t = q.target || (q.tags || [])[0] || "";
    }
    t = cleanWord(String(t || "").replace(/_{3,}/g, ""));
    return t && /[a-z]/.test(t) ? t : "";
  }

  function fullSentenceAnswered(q) {
    return String(q.sentence || "").replace(/_{3,}/g, (q.options || [])[q.answer] || "");
  }

  function answerQuestion(i) {
    if (quiz.answered) return;
    var q = quiz.current; if (!q) return;
    quiz.answered = true; quiz.answeredAt = Date.now();
    quiz.chosenMap[quiz.idx] = i;
    var correct = i === q.answer;
    if (correct) quiz.correct++;

    // quizStats 记录
    var qid = q.id || ("Q" + Math.random().toString(36).slice(2, 8));
    var st = state.quizStats[qid] || { right: 0, wrong: 0, lastWrong: 0 };
    if (correct) st.right = (st.right || 0) + 1; else { st.wrong = (st.wrong || 0) + 1; st.lastWrong = Date.now(); }
    state.quizStats[qid] = st;

    // quizWrong：答错写入并 streakRight 归零；答对 streakRight++，连续 2 次自动移出
    if (!correct) {
      var prevW = state.quizWrong[qid];
      state.quizWrong[qid] = {
        qid: qid, id: qid, type: q.type, category: q.category, tags: q.tags || [], prompt: q.prompt || "",
        sentence: q.sentence, target: q.target || "", options: q.options, answer: q.answer, chosen: i,
        chosenText: (q.options || [])[i], answerText: (q.options || [])[q.answer],
        explanations: q.explanations || [], summaryZh: q.summaryZh || "", sourceRef: q.sourceRef || null,
        wrongCount: (prevW ? prevW.wrongCount || 1 : 0) + 1, streakRight: 0, lastAt: Date.now()
      };
      quiz.runWrong.push({ q: q, chosen: i });
    } else if (state.quizWrong[qid]) {
      var wObj = state.quizWrong[qid];
      wObj.streakRight = (wObj.streakRight || 0) + 1;
      if (wObj.streakRight >= 2) {
        delete state.quizWrong[qid];
        toast("该题已连续答对 2 次，自动移出错题本");
      }
    }
    saveState(); updateBadges(); renderFeedbackUI(q, i, true);
  }

  function renderFeedbackUI(q, chosen, doScroll) {
    var correct = chosen === q.answer;
    $$("#quizOptions .qz-opt").forEach(function (b, bi) {
      b.disabled = true;
      b.classList.remove("is-correct", "is-wrong");
      if (bi === q.answer) b.classList.add("is-correct");
      else if (bi === chosen) b.classList.add("is-wrong");
    });
    $$("#quizQuestion .qz-blank").forEach(function (b) {
      b.textContent = (q.options || [])[q.answer] || "";
      b.classList.add("is-filled");
    });

    var fb = $("#quizFeedback");
    var banner = correct
      ? '<div class="qz-fb-banner ok">✓ 回答正确</div>'
      : '<div class="qz-fb-banner no">✗ 回答错误 · 正确答案是 ' + ["A", "B", "C", "D"][q.answer] + '（' + esc((q.options || [])[q.answer]) + '）</div>';
    var rows = (q.options || []).map(function (opt, oi) {
      var tag = "", cls = "is-other";
      if (oi === q.answer) { tag = '<span class="qz-exp-tag is-ok">' + (oi === chosen ? "正确答案 · 你的选择" : "正确答案") + '</span>'; cls = "is-correct"; }
      else if (oi === chosen) { tag = '<span class="qz-exp-tag is-err">你的选择</span>'; cls = "is-wrong-chosen"; }
      else tag = '<span class="qz-exp-tag is-muted">排除</span>';
      return '<div class="qz-exp-row ' + cls + '"><span class="qz-exp-letter">' + ["A", "B", "C", "D"][oi] + '</span><div><div class="qz-exp-opt">' + tag + esc(opt) + '</div><div class="qz-exp-text">' + esc((q.explanations || [])[oi] || "") + '</div></div></div>';
    }).join("");
    fb.innerHTML = banner + '<div class="qz-exp-list">' + rows + '</div>' +
      (q.summaryZh ? '<div class="qz-summary"><b>考点总结</b>' + esc(q.summaryZh) + '</div>' : "");
    fb.hidden = false;
    var ac = $("#quizActions"); if (ac) ac.hidden = false;
    var nb = $("#nextQuestion"); if (nb) nb.textContent = quiz.idx + 1 >= quiz.queue.length ? "查看本轮结果 →" : "下一题 →";
    updateQuizSaveWordBtn();

    if (doScroll && fb.getBoundingClientRect().bottom > window.innerHeight) {
      fb.scrollIntoView({ block: "nearest", behavior: reducedMotion() ? "auto" : "smooth" });
    }
  }

  function updateQuizSaveWordBtn() {
    var q = quiz.current; if (!q) return;
    var btn = $("#quizSaveWord"); if (!btn) return;
    var w = answerWordForQuestion(q);
    if (!w) { btn.hidden = true; return; }
    btn.hidden = false;
    var saved = !!state.wordbook[w.toLowerCase()];
    btn.classList.toggle("is-saved", saved);
    btn.textContent = saved ? "★ 已在生词本" : "☆ 加入生词本（" + (w.length > 14 ? w.slice(0, 12) + "…" : w) + "）";
  }

  function goSourceFromQuiz() {
    var q = quiz.current; if (!q) return;
    var sr = q.sourceRef;
    if (!sr || !sr.docId) { toast("该题未标注可跳转的原文出处"); return; }
    if (!docIndexById(sr.docId) && !(window.LEGAL_DOCS && window.LEGAL_DOCS[sr.docId])) {
      toast("该题来源文献（" + sr.docId + "）暂未收录进阅览室，暂无法跳转"); return;
    }
    openDocAt(sr.docId, sr.secIndex != null ? sr.secIndex : 0, sr.paraIndex != null ? sr.paraIndex : 0, {
      view: "train", label: "← 返回本次训练（第 " + (quiz.idx + 1) + " / " + quiz.queue.length + " 题）"
    });
  }

  function showQuizResult() {
    var ses = $("#trainSession"), res = $("#trainResult");
    if (ses) ses.hidden = true; if (res) res.hidden = false;
    var total = quiz.queue.length, pct = total ? Math.round(quiz.correct / total * 100) : 0;
    setText("#resultScore", quiz.correct); setText("#resultTotal", total); setText("#resultPct", pct);
    // 按题型统计
    var byType = {};
    quiz.queue.forEach(function (q) {
      var t = q.type || "other";
      byType[t] = byType[t] || { right: 0, n: 0 }; byType[t].n++;
    });
    for (var k in quiz.chosenMap) {
      var idx = Number(k), q2 = quiz.queue[idx];
      if (quiz.chosenMap[idx] === q2.answer && byType[q2.type]) byType[q2.type].right++;
    }
    var rows = Object.keys(byType).map(function (t) {
      return '<tr><td>' + esc(QTYPE_ZH[t] || t) + '</td><td>' + byType[t].right + '</td><td>' + byType[t].n + '</td></tr>';
    }).join("");
    setHTML("#resultByType", '<table><thead><tr><th>题型</th><th>答对</th><th>题数</th></tr></thead><tbody>' + rows + '</tbody></table>');
    var rw = $("#resultWrongList");
    if (rw) {
      rw.innerHTML = quiz.runWrong.length ? quiz.runWrong.map(function (w) {
        return '<div class="qz-wrong-item"><div class="qz-wr-sent">' + tokenizeHTML(w.q.sentence || "") + '</div>' +
          '<dl class="qz-wr-ans-row"><dt>我的错选</dt><dd class="qz-wr-bad">' + ["A", "B", "C", "D"][w.chosen] + ' · ' + esc((w.q.options || [])[w.chosen]) + '</dd></dl>' +
          '<dl class="qz-wr-ans-row"><dt>正确答案</dt><dd class="qz-wr-good">' + ["A", "B", "C", "D"][w.q.answer] + ' · ' + esc((w.q.options || [])[w.q.answer]) + '</dd></dl></div>';
      }).join("") : '<div class="lr-aside-pad" style="background:var(--surface);border:1px solid var(--line)">本轮全部答对，无新增错题！</div>';
    }
    var retryB = $("#retryRunWrong"); if (retryB) retryB.disabled = quiz.runWrong.length === 0;
    window.scrollTo(0, 0);
  }

  // 训练「术语错题」与词库严谨 context_meaning 生成（严格同分类同词性干扰项，不泄露中文）
  function posGroup(pos) {
    var p = String(pos || "").toLowerCase();
    if (/adj/.test(p)) return "adj";
    if (/adv/.test(p)) return "adv";
    if (/v\./.test(p)) return "v";
    if (/n\./.test(p)) return "n";
    return p.split(/[\s\/;,]+/)[0] || "other";
  }
  function makeVocabQuestion(v) {
    if (!v.example || !v.term || !v.zh) return null;
    var m = v.example.match(new RegExp("(^|[^A-Za-z])(" + escReg(v.term) + ")($|[^A-Za-z])", "i"));
    if (!m) return null;
    var target = m[2], vPos = posGroup(v.pos), code = (v.id || "").slice(0, 2);
    var tiers = [
      vocab.filter(function (x) { return x.id !== v.id && x.zh && x.category === v.category && posGroup(x.pos) === vPos; }),
      vocab.filter(function (x) { return x.id !== v.id && x.zh && (x.id || "").slice(0, 2) === code && posGroup(x.pos) === vPos; })
    ];
    var seen = {}; seen[v.zh] = true; var dstr = [];
    for (var ti = 0; ti < tiers.length && dstr.length < 3; ti++) {
      shuffle(tiers[ti]).forEach(function (x) {
        if (dstr.length >= 3 || seen[x.zh]) return; seen[x.zh] = true;
        dstr.push({ term: x.term, zh: x.zh });
      });
    }
    if (dstr.length < 3) return null;
    var opts = shuffle([{ zh: v.zh, ok: true, term: v.term }].concat(dstr.map(function (d) { return { zh: d.zh, term: d.term, ok: false }; })));
    var ans = 0; opts.forEach(function (o, i) { if (o.ok) ans = i; });
    return {
      id: "VT_" + v.id, __vocabQuiz: true, type: "context_meaning", category: v.category || "术语错题",
      tags: [v.term], prompt: "根据例句语境，句中突出显示的术语所表达的含义是？", sentence: v.example, target: target,
      options: opts.map(function (o) { return o.zh; }), answer: ans,
      explanations: opts.map(function (o) { return o.ok ? (v.term + " 在此句中的含义为「" + v.zh + "」。") : (o.term + " 含义为「" + o.zh + "」，代入原句语境不符合该词在此处的搭配。"); }),
      summaryZh: v.term + " 常用搭配：" + ((v.collocations || [])[0] || "—"), sourceRef: null
    };
  }

  // ---------- 错题本视图（双 Tab：实战错题 / 术语错题） ----------
  var wrongTab = "quiz";
  function renderWrongbook() {
    updateBadges();
    $$(".wbk-tab").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-wbtab") === wrongTab); });
    var qp = $("#wbkQuizPane"), vp = $("#wbkVocabPane");
    if (qp) qp.hidden = wrongTab !== "quiz";
    if (vp) vp.hidden = wrongTab !== "vocab";

    if (wrongTab === "quiz") {
      var tf = ($("#wbkTypeFilter") || {}).value || "all";
      var items = wrongItemsList().sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); }).filter(function (w) { return tf === "all" || w.type === tf; });
      setHTML("#wbkQuizList", items.map(function (w) {
        var q = wrongItemToQ(w);
        return '<div class="qz-wrong-item" data-wqid="' + esc(w.qid) + '">' +
          '<div class="qz-wr-meta"><span>' + esc(QTYPE_SHORT[w.type] || w.type || "题目") + (w.category ? " · " + esc(w.category) + " · 答错 " + (w.wrongCount || 1) + " 次 · 连续答对 " + (w.streakRight || 0) + "/2" : "") + '</span>' +
          (w.sourceRef && w.sourceRef.docId ? '<button type="button" class="lr-link-btn" data-wrong-src="' + esc(w.qid) + '">' + esc(w.sourceRef.docId) + ' · 定位原条款 ↗</button>' : "") + '</div>' +
          '<div class="qz-wr-sent lr-en" data-dict-scope="1">' + tokenizeHTML(w.sentence || "") + '</div>' +
          '<dl class="qz-wr-ans-row"><dt>我的错选</dt><dd class="qz-wr-bad">' + ["A", "B", "C", "D"][w.chosen] + ' · ' + esc(w.chosenText || (w.options || [])[w.chosen] || "—") + '</dd></dl>' +
          '<dl class="qz-wr-ans-row"><dt>正确答案</dt><dd class="qz-wr-good">' + ["A", "B", "C", "D"][w.answer] + ' · ' + esc(w.answerText || (w.options || [])[w.answer] || "—") + '</dd></dl>' +
          '<details><summary>逐项解析与考点总结</summary><div style="padding:8px 0 4px;font-size:12.5px;line-height:1.75">' +
            (w.explanations || []).map(function (ex, ei) { return '<p style="margin:4px 0"><b>' + ["A", "B", "C", "D"][ei] + '.</b> ' + esc(ex) + '</p>'; }).join("") +
            (w.summaryZh ? '<p style="color:var(--green)"><b>考点：</b>' + esc(w.summaryZh) + '</p>' : "") + '</div></details>' +
          '<div class="qz-wr-ops"><button type="button" class="btn-outline btn-sm" data-wrong-speak="' + esc(w.qid) + '">朗读原句</button>' +
          '<button type="button" class="btn-outline btn-sm" data-wrong-one="' + esc(w.qid) + '">只重练这道题</button>' +
          '<button type="button" class="lr-link-btn danger" data-wrong-del="' + esc(w.qid) + '">移出错题本</button></div></div>';
      }).join(""));
      var we = $("#wbkQuizEmpty"); if (we) we.hidden = items.length > 0;
      var rb = $("#wbkRetrainBtn"); if (rb) rb.disabled = !wrongItemsList().length;
    } else {
      var list = vocab.filter(function (v) { return state.wrong.indexOf(v.id) >= 0; });
      setHTML("#legacyWrongList", list.map(termItemHTML).join(""));
      $$("#legacyWrongList .term-item").forEach(function (b) { b.addEventListener("click", function () { openDrawer(b.getAttribute("data-id")); }); });
      var le = $("#legacyWrongEmpty"); if (le) le.hidden = list.length > 0;
      var lw = $("#legacyWrongList"); if (lw) lw.hidden = list.length === 0;
    }
  }

  function startWrongRetrain(onlyQid) {
    var items = wrongItemsList().filter(function (w) { return !onlyQid || w.qid === onlyQid; });
    var tf = ($("#wbkTypeFilter") || {}).value || "all";
    items = items.filter(function (w) { return tf === "all" || w.type === tf; }).sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });
    var countSel = ($("#wbkRetrainCount") || {}).value || "10";
    if (!onlyQid && countSel !== "all") items = items.slice(0, parseInt(countSel, 10) || 10);
    var qs = shuffle(items.map(wrongItemToQ));
    if (!qs.length) { toast("当前筛选下没有可重练的错题"); return; }
    go("train");
    startQuiz(qs, "wrong");
  }

  // ---------- CSV 导入 ----------
  function parseCSVLine(line) {
    var out = [], cur = "", inQ = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === '"') { if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else inQ = !inQ; }
      else if (c === "," && !inQ) { out.push(cur); cur = ""; }
      else cur += c;
    }
    out.push(cur); return out.map(function (s) { return s.trim(); });
  }
  function importCSV(text) {
    var lines = String(text).replace(/^\uFEFF/, "").split(/\r?\n/).filter(function (l) { return l.trim() !== ""; }).map(parseCSVLine);
    if (lines.length < 2) throw new Error("文件至少需要表头和一行数据");
    var head = lines[0];
    function col(names) { for (var i = 0; i < head.length; i++) if (names.indexOf(head[i]) >= 0) return i; return -1; }
    var iT = col(["英文词汇", "term", "英文术语"]), iZ = col(["中文释义", "zh", "中文"]);
    if (iT < 0 || iZ < 0) throw new Error("缺少「英文词汇」或「中文释义」列");
    var idxs = {
      ipa: col(["音标", "ipa"]), pos: col(["词性/结构", "词性", "pos"]), en: col(["英文解释", "en", "英文释义"]),
      category: col(["所属分类", "category"]), collocations: col(["常见搭配", "collocations"]),
      example: col(["英文例句", "example"]), exampleZh: col(["例句翻译", "exampleZh"]),
      legalSystem: col(["法律体系", "legalSystem"]), source: col(["来源", "source"]), id: col(["ID", "id"])
    };
    function g(row, k) { return idxs[k] >= 0 ? (row[idxs[k]] || "") : ""; }
    var exist = {}; vocab.forEach(function (v) { exist[(v.term || "").toLowerCase()] = true; });
    var added = 0, skipped = 0;
    for (var r = 1; r < lines.length; r++) {
      var row = lines[r], term = row[iT] || "", zh = row[iZ] || "";
      if (!term || !zh || exist[term.toLowerCase()]) { skipped++; continue; }
      var item = { id: g(row, "id") || ("IM" + String(state.custom.length + 1).padStart(3, "0")), term: term, zh: zh, ipa: g(row, "ipa"), pos: g(row, "pos"), en: g(row, "en"), category: g(row, "category") || "自定义导入", collocations: g(row, "collocations").split(";").map(function (s) { return s.trim(); }).filter(Boolean), example: g(row, "example"), exampleZh: g(row, "exampleZh"), exampleType: "Original Teaching Example", legalSystem: g(row, "legalSystem") || "Custom", source: g(row, "source") || "用户导入" };
      state.custom.push(item); exist[term.toLowerCase()] = true; added++;
    }
    if (!added) throw new Error("没有新增词条（可能重复或为空行）");
    saveState(); vocab = ALL.concat(state.custom);
    state.custom.forEach(function (v) { VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });
    return { added: added, skipped: skipped };
  }

  // ---------- 划词短语 & 悬停查词 & 全局点击委托 ----------
  function handleSelectionPhrase() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
    var rawSel = sel.toString();
    var txt = rawSel.replace(/\s+/g, " ").trim();
    var words = txt.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || [];
    if (words.length < 2 || words.length > 8 || txt.length >= 120) return; // 超过 8 词不打扰
    var range = sel.getRangeAt(0);
    var a = range.startContainer, b = range.endContainer;
    var elA = a.nodeType === 1 ? a : a.parentElement, elB = b.nodeType === 1 ? b : b.parentElement;
    if (!elA || !elB || !elA.closest || !elB.closest) return;
    var pairA = elA.closest(".lr-pair"), pairB = elB.closest(".lr-pair");
    if ((pairA || pairB) && pairA !== pairB) return; // 跨段不拼假短语
    var inScope = elA.closest(".lr-en, .cmp-item-body, .qz-sentence, [data-dict-scope]") || (elB.closest(".lr-en"));
    if (!inScope) return;
    var rects = range.getClientRects();
    var r = rects && rects.length ? rects[rects.length - 1] : range.getBoundingClientRect();
    var pairEl = pairA || elA.closest(".qz-sentence") || elA;
    var ctx = contextForElement(elA, null);
    openPhrasePop(txt, { left: r.left, right: r.right, top: r.top, bottom: r.bottom }, ctx, "phrase");
  }

  function setupEvents() {
    // 导航
    $$(".nav-item").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var nav = a.getAttribute("data-nav");
        go(nav);
      });
    });
    bindGoto(document);
    window.addEventListener("hashchange", function () { var r = parseLocation(); applyRoute(r.view, r); });
    window.addEventListener("resize", function () { if (popOpen) placePop(popRect); });

    // 专注轨下的汉堡按钮：展开/收起全局导航
    on("#menuToggle", "click", function () {
      var shell = $("#appShell");
      if (shell && (shell.classList.contains("mode-reader") || shell.classList.contains("mode-compare")) && window.innerWidth >= 980) {
        shell.classList.toggle("nav-expanded");
      } else {
        var sb = $("#sidebar"); if (sb) sb.classList.toggle("open");
      }
    });

    on("#topSearch", "click", openGlobalSearch);
    on("#gsInput", "input", function () { renderGlobalSearch(this.value); });
    $$("[data-gs-close]").forEach(function (el) { el.addEventListener("click", closeGlobalSearch); });
    on("#gsResults", "click", function (e) {
      var d = e.target.closest("[data-gs-doc]");
      if (d) { closeGlobalSearch(); openDocAt(d.getAttribute("data-gs-doc"), null, null, null, "reading"); return; }
      var t = e.target.closest("[data-gs-term]");
      if (t) {
        var id = t.getAttribute("data-gs-term"); closeGlobalSearch();
        go("terms"); setTimeout(function () { selectTerm(id); }, 40);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (popOpen) { closeDictPop(); e.preventDefault(); return; }
        var gm = $("#gsModal"); if (gm && !gm.hidden) { closeGlobalSearch(); return; }
        closeContentDrawer(); closeMobileReaderDrawers();
        var sb = $("#sidebar"); if (sb) sb.classList.remove("open");
        return;
      }
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) {
        e.preventDefault(); openGlobalSearch(); return;
      }
      // 训练键盘快捷键 1-4 / A-D 作答；Enter 下一题（延迟 250ms 防误连按）
      if (currentView === "train" && quiz.current && $("#trainSession") && !$("#trainSession").hidden) {
        if (!/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) {
          if (!quiz.answered) {
            var key = e.key.toUpperCase(), map = { "1": 0, "2": 1, "3": 2, "4": 3, "A": 0, "B": 1, "C": 2, "D": 3 };
            if (map[key] != null) { e.preventDefault(); answerQuestion(map[key]); }
          } else if (e.key === "Enter" && Date.now() - quiz.answeredAt > 250) {
            e.preventDefault(); nextStepQuiz();
          }
        }
      }
    });

    $$("[data-close]").forEach(function (el) { el.addEventListener("click", closeContentDrawer); });

    // 全局点击：优先 .w 单词 -> keyTerms -> 卡片动作 -> 空白关气泡
    document.addEventListener("click", function (e) {
      var pop = $("#dictPop");
      if (pop && !pop.hidden && pop.contains(e.target)) return; // 气泡内部点击由气泡自身处理
      if (e.target.closest && e.target.closest("[data-dp]")) return;

      var saveTermBtn = e.target.closest("[data-save-term]");
      if (saveTermBtn) {
        var st = saveTermBtn.getAttribute("data-save-term");
        var wr = lookupWord(st);
        if (state.wordbook[wr.lemma] || state.wordbook[wr.word]) { delete state.wordbook[wr.lemma]; delete state.wordbook[wr.word]; saveState(); afterWordbookChange(); toast("已移出生词本"); }
        else toggleWordSaved(st, { contextEn: wr.enDef ? "" : "", docTitle: "法律词库" });
        var nowS = !!(state.wordbook[wr.lemma] || state.wordbook[wr.word]);
        saveTermBtn.textContent = nowS ? "★ 已在生词本（点击移除）" : "☆ 加入生词本";
        return;
      }

      // 点词：.w 单词 span
      var wEl = e.target.closest(".w");
      if (wEl) {
        var selTxt = window.getSelection() ? window.getSelection().toString() : "";
        if (selTxt && selTxt.trim()) return; // 正在划选文字时不触发单词单击
        var rect = wEl.getBoundingClientRect();
        rect._srcEl = wEl;
        popTrigger = "click";
        openWordPop(wEl.getAttribute("data-w"), rect, contextForElement(wEl, wEl.getAttribute("data-w")), "click");
        return;
      }

      // keyTerms 芯片 / 术语行（排除行内 ☆ 收藏小按钮）
      var starBtn = e.target.closest("[data-star-term]");
      if (starBtn) {
        e.stopPropagation();
        var stTerm = starBtn.getAttribute("data-star-term");
        var rS = lookupWord(stTerm);
        var keyS = rS.lemma || cleanWord(stTerm);
        if (state.wordbook[keyS]) { removeWordbookKey(keyS); toast("已移出生词本"); }
        else toggleWordSaved(stTerm, { docId: reader && reader.doc ? reader.doc.id : "", docTitle: reader && reader.doc ? (reader.doc.titleZh || reader.doc.title) : "" });
        return;
      }
      var kt = e.target.closest("[data-kt]");
      if (kt) {
        var term = kt.getAttribute("data-kt");
        var ctx = contextForElement(kt, term.split(/\s+/)[0]);
        if (term.indexOf(" ") >= 0) openPhrasePop(term, kt.getBoundingClientRect(), ctx, "click");
        else openWordPop(term, kt.getBoundingClientRect(), ctx, "click");
        return;
      }

      // 比较台来源勾选与份数（change 事件已单独处理）
      var unsaveKey = e.target.closest("[data-unsave-key]");
      if (unsaveKey) { removeWordbookKey(unsaveKey.getAttribute("data-unsave-key")); return; }
      var savedPop = e.target.closest("[data-saved-pop]");
      if (savedPop) {
        var spw = savedPop.getAttribute("data-saved-pop"), rect2 = savedPop.getBoundingClientRect();
        if (spw.indexOf(" ") >= 0) openPhrasePop(spw, rect2, null, "click"); else openWordPop(spw, rect2, null, "click");
        return;
      }

      // 生词本行按钮
      var wbChk = e.target.closest("[data-wb-chk]");
      if (wbChk) return; // change 处理
      var wbOpen = e.target.closest("[data-wb-open]");
      if (wbOpen) {
        var k = wbOpen.getAttribute("data-wb-open"), eObj = state.wordbook[k] || {};
        var ctxO = { contextEn: eObj.contextEn || "", contextZh: eObj.contextZh || "", text: eObj.contextEn || "", docId: eObj.docId, secIndex: eObj.secIndex, paraIndex: eObj.paraIndex, docTitle: eObj.docTitle, el: wbOpen };
        if (k.indexOf(" ") >= 0) openPhrasePop(k, wbOpen.getBoundingClientRect(), ctxO, "click");
        else openWordPop(eObj.lemma || k, wbOpen.getBoundingClientRect(), ctxO, "click");
        return;
      }
      var wbSpeak = e.target.closest("[data-wb-speak]");
      if (wbSpeak) { speakText(wbSpeak.getAttribute("data-wb-speak")); return; }
      var wbMaster = e.target.closest("[data-wb-master]");
      if (wbMaster) {
        var mk = wbMaster.getAttribute("data-wb-master");
        if (state.wordbook[mk]) { state.wordbook[mk].mastered = !state.wordbook[mk].mastered; saveState(); afterWordbookChange(); }
        return;
      }
      var wbDel = e.target.closest("[data-wb-del]");
      if (wbDel) { removeWordbookKey(wbDel.getAttribute("data-wb-del")); return; }
      var wbGoto = e.target.closest("[data-wb-goto]");
      if (wbGoto) {
        var dId = wbGoto.getAttribute("data-wb-goto");
        var sec = wbGoto.getAttribute("data-sec"), para = wbGoto.getAttribute("data-para");
        openDocAt(dId, sec !== "" ? parseInt(sec, 10) : null, para !== "" ? parseInt(para, 10) : null, null);
        return;
      }

      // 错题本按钮
      var wSrc = e.target.closest("[data-wrong-src]");
      if (wSrc) {
        var wid = wSrc.getAttribute("data-wrong-src"), wObj = state.quizWrong[wid];
        if (wObj && wObj.sourceRef && wObj.sourceRef.docId) {
          openDocAt(wObj.sourceRef.docId, wObj.sourceRef.secIndex, wObj.sourceRef.paraIndex, { view: "wrongbook", label: "← 返回错题本" });
        }
        return;
      }
      var wSpk = e.target.closest("[data-wrong-speak]");
      if (wSpk) { var wo = state.quizWrong[wSpk.getAttribute("data-wrong-speak")]; if (wo) speakText(fullSentenceAnswered(wrongItemToQ(wo))); return; }
      var wOne = e.target.closest("[data-wrong-one]");
      if (wOne) { startWrongRetrain(wOne.getAttribute("data-wrong-one")); return; }
      var wDel = e.target.closest("[data-wrong-del]");
      if (wDel) { delete state.quizWrong[wDel.getAttribute("data-wrong-del")]; saveState(); updateBadges(); renderWrongbook(); renderTrainPoolInfo(); toast("已移出该错题"); return; }

      // 判例列表按钮 / 历史摘要
      var caseOpen = e.target.closest("[data-case-open]");
      if (caseOpen) { e.stopPropagation(); openDocAt(caseOpen.getAttribute("data-case-open"), null, null, null, "cases"); return; }
      var legC = e.target.closest("[data-legacy-case]");
      if (legC) { openLegacyCaseDrawer(legC.getAttribute("data-legacy-case")); return; }

      // 空白处点击关闭气泡
      if (popOpen && Date.now() - lastPopAt > 200) {
        var selNow = window.getSelection() ? window.getSelection().toString().trim() : "";
        if (!selNow) closeDictPop();
      }
    });

    // 气泡内交互
    on("#dictPop", "click", function (e) {
      e.stopPropagation();
      var pop = $("#dictPop");
      var colB = e.target.closest("[data-dp-coll]");
      if (colB) {
        var ctxt = popCtx;
        openPhrasePop(colB.getAttribute("data-dp-coll"), pop.getBoundingClientRect(), ctxt, "click");
        return;
      }
      var btn = e.target.closest("[data-dp]"); if (!btn) return;
      var act = btn.getAttribute("data-dp");
      if (act === "close") closeDictPop();
      else if (act === "speak") speakText(pop.getAttribute("data-speak") || "");
      else if (act === "lemma") {
        var lem = popData && popData.lemma;
        if (lem) openWordPop(lem, pop.getBoundingClientRect(), popCtx, "click");
      } else if (act === "expand") { popExpanded = !popExpanded; renderWordPop(); placePop(popRect); }
      else if (act === "save") {
        if (popType === "word" && popData) {
          var surf = popData.word;
          var savedBefore = !!entrySavedFor(popData);
          toggleWordSaved(surf, popCtx);
          renderOpenPopSaveButton();
          if (!savedBefore) refreshSavedHighlight();
        } else if (popType === "phrase" && popData) {
          var pk = popData.key;
          if (state.wordbook[pk]) { removeWordbookKey(pk); toast("已移出生词本"); }
          else {
            toggleWordSaved(popData.text, popCtx);
          }
          renderOpenPopSaveButton();
        }
      } else if (act === "locate") {
        var ctx = popCtx; closeDictPop();
        if (ctx && ctx.docId && (currentView === "reading" || currentView === "cases") && reader && reader.doc && reader.doc.id === ctx.docId) {
          scrollReaderToPara(ctx.secIndex, ctx.paraIndex, true);
        } else if (ctx && ctx.docId && (ctx.secIndex != null || ctx.paraIndex != null)) {
          openDocAt(ctx.docId, ctx.secIndex, ctx.paraIndex, null);
        } else if (ctx && ctx.el && document.contains(ctx.el)) {
          ctx.el.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
          flashPair(ctx.el);
        }
      } else if (act === "find") {
        var q = popType === "word" ? (popData.word || "") : (popData.text || "");
        var isWord = popType === "word";
        closeDictPop();
        if ((currentView === "reading" || currentView === "cases") && reader && reader.doc) {
          var inp = reader.rootEl && reader.rootEl.querySelector(".lr-find-input");
          if (inp) inp.value = q;
          runReaderSearch(q, { wholeWord: isWord, jump: true });
        } else if (popCtx && popCtx.docId) {
          try { sessionStorage.setItem("legalease_pending_find", JSON.stringify({ docId: popCtx.docId, q: q })); } catch (e) {}
          openDocAt(popCtx.docId, null, null, null, reader && reader.origin === "cases" ? "cases" : undefined);
        } else {
          toast("请在全文阅读器中使用「在全文查找」，当前页面无全文上下文");
        }
      }
    });

    // 移动端底部面板打开时点正文空白不关？（允许点其他单词直接切换；点其他非词区域也不强制关以免误触丢失，桌面按 Esc/×/外部点关闭）
    document.addEventListener("click", function (e) {
      if (!popOpen || window.innerWidth > 600) return;
      if (e.target.closest("#dictPop") || e.target.closest(".w")) return;
    });

    // 划词与悬停查词
    document.addEventListener("mouseup", function (e) {
      if (e.target && e.target.closest && e.target.closest("#dictPop")) return;
      setTimeout(handleSelectionPhrase, 10);
    });
    var selTimer = null;
    document.addEventListener("selectionchange", function () {
      if (window.innerWidth > 980) return;
      clearTimeout(selTimer);
      selTimer = setTimeout(handleSelectionPhrase, 700);
    });

    // 悬停查词（默认关闭 state.dictHover）
    var hX = 0, hY = 0;
    document.addEventListener("pointerover", function (e) {
      if (!state.dictHover || e.pointerType !== "mouse") return;
      var wEl = e.target && e.target.closest && e.target.closest(".w");
      if (!wEl || !wEl.closest(".lr-en, .cmp-item-body")) return;
      if (popOpen && popTrigger === "click") return; // 单击锁定气泡不被路过词冲掉
      clearTimeout(hoverTimer);
      hX = e.clientX; hY = e.clientY;
      hoverTimer = setTimeout(function () {
        if (!document.contains(wEl)) return;
        openWordPop(wEl.getAttribute("data-w"), wEl.getBoundingClientRect(), contextForElement(wEl, wEl.getAttribute("data-w")), "hover");
      }, 450);
    });
    document.addEventListener("pointermove", function (e) {
      if (!state.dictHover || !hoverTimer) return;
      if (Math.abs(e.clientX - hX) + Math.abs(e.clientY - hY) > 6) clearTimeout(hoverTimer);
    });
    document.addEventListener("pointerout", function (e) {
      if (!state.dictHover) return;
      var fromW = e.target && e.target.closest && e.target.closest(".w");
      if (fromW) {
        clearTimeout(hoverTimer);
        if (popOpen && popTrigger === "hover") {
          clearTimeout(bridgeTimer);
          bridgeTimer = setTimeout(function () { if (popOpen && popTrigger === "hover") closeDictPop(); }, 320);
        }
      }
    });
    on("#dictPop", "mouseenter", function () { clearTimeout(bridgeTimer); clearTimeout(popCloseTimer); });
    on("#dictPop", "mouseleave", function () {
      if (popOpen && popTrigger === "hover") {
        clearTimeout(popCloseTimer);
        popCloseTimer = setTimeout(function () { if (popOpen && popTrigger === "hover") closeDictPop(); }, 240);
      }
    });

    // 比较台 change 委托（来源勾选、并排份数下拉、主题下拉）
    document.addEventListener("change", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.hasAttribute("data-cmp-src")) {
        var tid = t.getAttribute("data-cmp-src"), ii = Number(t.getAttribute("data-item-i"));
        var map = cmpFilter.selected[tid] || (cmpFilter.selected[tid] = {});
        if (t.checked) {
          var curCount = Object.keys(map).filter(function (k) { return map[k]; }).length;
          if (curCount >= 3) { t.checked = false; toast("最多同时并排 3 份，请先取消一份"); return; }
          map[ii] = true;
        } else {
          map[ii] = false;
        }
        var topic = (window.CLAUSE_TOPICS || []).filter(function (x) { return x.id === tid; })[0];
        if (topic) { cmpFilter.scope = cmpFilter.q ? cmpFilter.scope : "current"; drawCmpStage(topic); }
      } else if (t.hasAttribute("data-cmp-colcount")) {
        var tid2 = t.getAttribute("data-cmp-colcount"), want = Number(t.value) || 2;
        var topic2 = (window.CLAUSE_TOPICS || []).filter(function (x) { return x.id === tid2; })[0];
        if (topic2) {
          var map2 = {};
          (topic2.items || []).slice(0, want).forEach(function (_, i) { map2[i] = true; });
          cmpFilter.selected[tid2] = map2;
          $$('[data-cmp-src="' + cssSelEsc(tid2) + '"]').forEach(function (c) { c.checked = !!map2[Number(c.getAttribute("data-item-i"))]; });
          drawCmpStage(topic2);
        }
      } else if (t.hasAttribute("data-wb-chk")) {
        var k = t.getAttribute("data-wb-chk");
        if (t.checked) wbChecked[k] = true; else delete wbChecked[k];
        renderWordbook();
      }
    });

    // 01 术语筛选
    on("#termSearch", "input", function () { searchTerm = this.value.trim(); var c = $("#termSearchClear"); if (c) c.classList.toggle("show", !!searchTerm); renderTerms(); });
    on("#termSearchClear", "click", function () { var i = $("#termSearch"); if (i) i.value = ""; searchTerm = ""; this.classList.remove("show"); renderTerms(); });
    on("#termSort", "change", function () { sortMode = this.value; renderTerms(); });
    on("#goTrainFromTerms", "click", function () { go("train"); });

    // 02 书目筛选
    $$("#shelfKindTabs .seg").forEach(function (b) { b.addEventListener("click", function () { shelf.kind = b.getAttribute("data-kind"); renderShelf(); }); });
    on("#shelfSearch", "input", function () { shelf.q = this.value.trim(); renderShelf(); });
    on("#shelfSearchClear", "click", function () { var i = $("#shelfSearch"); if (i) i.value = ""; shelf.q = ""; renderShelf(); });
    on("#shelfCategory", "change", function () { shelf.cat = this.value; renderShelf(); });
    on("#shelfSort", "change", function () { shelf.sort = this.value; renderShelf(); });
    on("#shelfResetBtn", "click", function () {
      shelf = { kind: "all", cat: "", q: "", sort: "default" };
      var i = $("#shelfSearch"); if (i) i.value = ""; renderShelf();
    });

    // 03 比较台顶部
    on("#clauseTopicStrip", "click", function (e) {
      var chip = e.target.closest("[data-topic-chip]"); if (!chip) return;
      var tid = chip.getAttribute("data-topic-chip");
      if (cmpFilter.scope === "current") {
        cmpFilter.topicId = tid;
        go("clauses", { topic: tid });
        var top = $("#cmp-topic-" + cssSelEsc(tid));
        if (top) window.scrollTo(0, 0);
      } else {
        var sec = $("#cmp-topic-" + cssSelEsc(tid));
        if (sec) sec.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
      }
    });
    on("#clauseTopicSelect", "change", function () {
      cmpFilter.topicId = this.value;
      if (this.value) { cmpFilter.scope = "current"; go("clauses", { topic: this.value }); window.scrollTo(0, 0); }
      else { cmpFilter.scope = "all"; renderClauses(); }
    });
    $$("#clauseViewScope .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () { cmpFilter.scope = b.getAttribute("data-scope"); renderClauses(); });
    });
    on("#clauseQ", "input", function () {
      cmpFilter.q = this.value;
      clearTimeout(cmpFilter._t);
      cmpFilter._t = setTimeout(renderClauses, 200);
    });
    $$("#clauseLang .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () { cmpFilter.lang = b.getAttribute("data-clang"); renderClauses(); });
    });
    $$("#clauseLayout .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () { cmpFilter.layout = b.getAttribute("data-clayout"); renderClauses(); });
    });

    // 04 判例索引
    $$("#caseViewMode .seg").forEach(function (b) { b.addEventListener("click", function () { caseFilter.mode = b.getAttribute("data-cmode"); renderCases(); }); });
    on("#caseSearch", "input", function () { caseFilter.q = this.value.trim(); renderCases(); });
    on("#caseCategory", "change", function () { caseFilter.cat = this.value; renderCases(); });
    on("#caseYear", "change", function () { caseFilter.year = this.value; renderCases(); });

    // 生词本筛选与操作
    on("#wbSearch", "input", function () { wbFilter.q = this.value.trim(); renderWordbook(); });
    on("#wbTypeFilter", "change", function () { wbFilter.type = this.value; renderWordbook(); });
    on("#wbStatusFilter", "change", function () { wbFilter.status = this.value; renderWordbook(); });
    on("#wbDocFilter", "change", function () { wbFilter.docId = this.value; renderWordbook(); });
    on("#wbSort", "change", function () { wbFilter.sort = this.value; renderWordbook(); });
    on("#wbCheckAll", "change", function () {
      var checked = this.checked;
      filteredWordbook().forEach(function (e) { if (checked) wbChecked[e.key] = true; else delete wbChecked[e.key]; });
      renderWordbook();
    });
    on("#wbDelSelBtn", "click", function () {
      var keys = Object.keys(wbChecked);
      if (!keys.length) return;
      if (!confirm("确定从生词本移除所选 " + keys.length + " 项？")) return;
      keys.forEach(function (k) { delete state.wordbook[k]; });
      wbChecked = {}; saveState(); afterWordbookChange(); toast("已删除所选词条");
    });
    on("#wbCsvBtn", "click", exportWordbookCSV);
    on("#wbTsvBtn", "click", exportWordbookTSV);
    on("#wbQuizBtn", "click", function () {
      var selKeys = Object.keys(wbChecked);
      if (selKeys.length) startWordbookQuiz(selKeys);
      else {
        var unM = filteredWordbook().filter(function (e) { return !e.mastered; }).map(function (e) { return e.key; });
        startWordbookQuiz(unM.length ? unM : null);
      }
    });

    // 错题本
    $$(".wbk-tab").forEach(function (b) { b.addEventListener("click", function () { wrongTab = b.getAttribute("data-wbtab"); renderWrongbook(); }); });
    on("#wbkTypeFilter", "change", renderWrongbook);
    on("#wbkRetrainBtn", "click", function () { startWrongRetrain(null); });
    on("#wbkClearBtn", "click", function () {
      if (!Object.keys(state.quizWrong).length) { toast("实战错题本已是空的"); return; }
      if (confirm("确定清空全部实战错题？此操作不可撤销。")) { state.quizWrong = {}; saveState(); updateBadges(); renderWrongbook(); renderTrainPoolInfo(); toast("已清空实战错题"); }
    });
    on("#trainWrong", "click", function () {
      var vs = vocab.filter(function (v) { return state.wrong.indexOf(v.id) >= 0; });
      var qs = [];
      shuffle(vs).forEach(function (v) { var q = makeVocabQuestion(v); if (q && qs.length < 20) qs.push(q); });
      if (!qs.length) { toast("术语错题本为空或暂无可生成例句题的词条"); return; }
      go("train"); startQuiz(qs, "wrong");
    });
    on("#clearWrong", "click", function () {
      if (!state.wrong.length) { toast("术语错题本已是空的"); return; }
      if (confirm("确定清空术语错题？此操作不可撤销。")) { state.wrong = []; saveState(); updateBadges(); renderWrongbook(); toast("已清空术语错题"); }
    });

    // 实战训练
    on("#trainCat", "change", function () { trainFilter.cat = this.value; renderTrainSetup(); });
    on("#trainDocKind", "change", function () { trainFilter.docKind = this.value; renderTrainSetup(); });
    on("#trainCount", "change", renderTrainPoolInfo);
    on("#trainTagQ", "input", function () { trainFilter.tagQ = this.value.trim(); renderTrainPoolInfo(); });
    on("#qzOnlyWrong", "change", function () { trainFilter.onlyWrong = this.checked; renderTrainPoolInfo(); });
    on("#resetTrainFilter", "click", function () {
      trainFilter = { type: "mixed", cat: "", docKind: "", tagQ: "", onlyWrong: false };
      renderTrainSetup();
    });
    on("#startTrain", "click", function () { startQuiz(null, trainFilter.onlyWrong ? "wrong" : "normal"); });
    on("#startSavedQuiz", "click", function () { startWordbookQuiz(null); });
    on("#quitTrain", "click", function () {
      var ses = $("#trainSession"); if (ses) ses.hidden = true;
      var st = $("#trainSetup"); if (st) st.hidden = false;
      renderTrainSetup();
    });
    function nextStepQuiz() {
      quiz.idx++;
      if (quiz.idx >= quiz.queue.length) showQuizResult(); else renderQuestion();
    }
    on("#nextQuestion", "click", nextStepQuiz);
    on("#quizCitation", "click", goSourceFromQuiz);
    on("#quizGoSource", "click", goSourceFromQuiz);
    function speakCurrentSentence() {
      var q = quiz.current; if (!q) return;
      var text = quiz.answered ? fullSentenceAnswered(q) : String(q.sentence || "").replace(/_{3,}/g, " blank ");
      speakText(text);
    }
    on("#quizSpeak", "click", speakCurrentSentence);
    on("#quizTopSpeak", "click", speakCurrentSentence);
    on("#quizSaveWord", "click", function () {
      var w = answerWordForQuestion(quiz.current || {}); if (!w) { toast("本题无可收藏的英文考点词"); return; }
      var q = quiz.current || {};
      var fullS = fullSentenceAnswered(q), sr = q.sourceRef || {};
      var ctx = { contextEn: fullS, text: fullS, contextZh: "", docId: sr.docId || "", secIndex: sr.secIndex != null ? sr.secIndex : null, paraIndex: sr.paraIndex != null ? sr.paraIndex : null };
      toggleWordSaved(w, ctx);
      updateQuizSaveWordBtn();
    });
    on("#retryRunWrong", "click", function () {
      var qs = quiz.runWrong.map(function (x) { return x.q; });
      if (qs.length) startQuiz(shuffle(qs), "wrong");
    });
    on("#againTrain", "click", function () {
      if (quiz.modeSource === "wrong" && Object.keys(state.quizWrong).length) {
        var qz = wrongItemsList().slice(0, 20).map(wrongItemToQ); startQuiz(shuffle(qz), "wrong");
      } else startQuiz(null, quiz.modeSource === "wordbook" ? "normal" : "normal");
    });
    on("#backSetup", "click", function () {
      var r = $("#trainResult"); if (r) r.hidden = true;
      var st = $("#trainSetup"); if (st) st.hidden = false;
      renderTrainSetup();
    });

    // 写作本地草稿（仅 #writing 直达或数据维护次级链接可达）
    function loadDraftForType() {
      var t = ($("#draftType") || {}).value || "default";
      var da = $("#draftArea"); if (da) da.value = (state.drafts && state.drafts[t]) || "";
      setText("#draftStatus", "草稿保存在本机浏览器");
    }
    on("#draftType", "change", loadDraftForType);
    on("#saveDraft", "click", function () {
      var t = ($("#draftType") || {}).value || "default", da = $("#draftArea");
      state.drafts = state.drafts || {}; state.drafts[t] = da ? da.value : "";
      saveState(); setText("#draftStatus", "已保存 · " + new Date().toLocaleTimeString()); toast("草稿已保存");
    });
    on("#draftArea", "input", function () {
      var t = ($("#draftType") || {}).value || "default";
      state.drafts = state.drafts || {}; state.drafts[t] = this.value;
      saveState(); setText("#draftStatus", "自动保存中…");
    });
    loadDraftForType();

    // 数据导入导出
    var dz = $("#dropZone"), fi = $("#fileInput");
    on(dz, "click", function () { if (fi) fi.click(); });
    ["dragenter", "dragover"].forEach(function (ev) { on(dz, ev, function (e) { e.preventDefault(); dz.classList.add("dragover"); }); });
    ["dragleave", "drop"].forEach(function (ev) { on(dz, ev, function (e) { e.preventDefault(); dz.classList.remove("dragover"); }); });
    on(dz, "drop", function (e) { if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); });
    on(fi, "change", function () { if (fi.files && fi.files[0]) handleFile(fi.files[0]); fi.value = ""; });
    function handleFile(file) {
      var st = $("#importStatus"); if (!st) return;
      st.hidden = false; st.className = "import-status";
      if (!/\.csv$/i.test(file.name)) { st.className = "import-status err"; st.textContent = "请上传 .csv 文件。"; return; }
      var reader = new FileReader();
      reader.onload = function (e) {
        try {
          var res = importCSV(String(e.target.result));
          st.className = "import-status ok"; st.textContent = "导入成功：新增 " + res.added + " 条，跳过 " + res.skipped + " 条。已加入 01 术语学习。";
          renderTerms(); renderDashboard();
        } catch (err) { st.className = "import-status err"; st.textContent = "导入失败：" + err.message; }
      };
      reader.readAsText(file, "UTF-8");
    }
    on("#resetImport", "click", function () {
      state.custom = []; saveState(); vocab = ALL.slice();
      VOCAB_ALL_MAP = {}; vocab.forEach(function (v) { if (v.term) VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });
      renderTerms(); renderDashboard(); toast("已恢复内置词库");
    });
    on("#exportBackupJson", "click", function () {
      var payload = { wordbook: state.wordbook, quizWrong: state.quizWrong, quizStats: state.quizStats, progress: state.progress };
      downloadText(JSON.stringify(payload, null, 2), "legalease-backup-" + ymd() + ".json", "application/json;charset=utf-8");
      toast("已导出学习进度 JSON 备份");
    });
  }

  function init() {
    setupEvents();
    syncDerivedState();
    renderDashboard(); renderTerms(); renderShelf(); renderClauses(); renderCases();
    renderWordbook(); renderWrongbook(); renderTrainSetup();
    updateBadges();
    var r = parseLocation();
    applyRoute(r.view, r);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
