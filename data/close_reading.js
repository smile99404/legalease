/* LegalEase 法律英语智能精读引擎（本地规则层）
 * 依据真实输入句子做结构切分、修饰关系、术语识别、法律逻辑与迁移训练推导；
 * 不按句子查表输出固定答案，不虚构原文不存在的语法结构或法律效果。
 * 核心译文仅在有平台人工对照语料时原样引用；否则如实标注并提供结构直译辅助，不伪装机器译文。
 */
(function (global) {
  "use strict";

  var SE = null;
  try {
    SE = global.LESentenceExtract || (typeof globalThis !== "undefined" ? globalThis.LESentenceExtract : null) || null;
    if (!SE && typeof require === "function") { require("./sentence_extract.js"); SE = global.LESentenceExtract || globalThis.LESentenceExtract || null; }
  } catch (eSE) { SE = null; }

  function countWords(t) {
    if (SE && SE.countEnglishWords) return SE.countEnglishWords(t);
    return (String(t == null ? "" : t).match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || []).length;
  }
  function normLSLocal(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function isBareLabelLocal(t) {
    var s = String(t == null ? "" : t).trim();
    if (!s) return true;
    if (SE && SE.isBareLabel) return SE.isBareLabel(s);
    if (countWords(s) === 0) return true;
    if (/^\([a-z]\)$/i.test(s) || /^\([ivxlcdm]{1,8}\)$/i.test(s)) return true;
    var nd = s.replace(/\s*\.$/, "").trim();
    if (/^(?:sec\.?|section|art\.?|article)\s+\d+(?:\.\d+)*$/i.test(nd)) return true;
    var ph = nd.replace(/^(?:\d{1,3}[.)]|\([a-z0-9]{1,4}\))\s+/i, "");
    if (/\s\.\s*$/.test(s)) return true;
    if (/\b(?:shall|may|must|will|is|are|was|were|be|been)\b/i.test(ph)) return false;
    return ph.split(/\s+/).filter(Boolean).length <= 3 && s.length <= 30;
  }

  var MARKERS = [
    { re: /\bnotwithstanding(?:\s+anything\s+to\s+the\s+contrary|\s+that|\s+the\s+fact\s+that)?\b/gi, kind: "concession", label: "让步 / 排除相反规定", depth: 1 },
    { re: /\bprovided,\s*however,\s*that\b|\bprovided\s+that\b|\bon\s+condition\s+that\b/gi, kind: "condition", label: "约定条件 / 但书前提", depth: 1 },
    { re: /\bunless\b/gi, kind: "exception", label: "否定条件 / 例外", depth: 1 },
    { re: /\bexcept\s+as\s+(?:expressly\s+)?(?:set\s+forth|provided|stated|permitted)\b|\bexcept\s+where\b|\bexcept\s+to\s+the\s+extent\b|\bsave\s+as\b|\bsave\s+where\b|\bother\s+than\b/gi, kind: "exception", label: "例外 / 保留范围", depth: 1 },
    { re: /\bsubject\s+to\b/gi, kind: "limitation", label: "受制于 / 以……为前提", depth: 1 },
    { re: /\bwithout\s+prejudice\s+to\b/gi, kind: "reservation", label: "不影响 / 不损害（权利保留）", depth: 1 },
    { re: /\bto\s+the\s+extent\s+(?:that|permitted\s+by)\b|\binsofar\s+as\b/gi, kind: "limitation", label: "比例限制 / 适用限度", depth: 1 },
    { re: /\bin\s+no\s+event\b|\bunder\s+no\s+circumstances\b/gi, kind: "prohibition", label: "绝对排除 / 禁止", depth: 1 },
    { re: /\bin\s+the\s+event(?:\s+of|\s+that)?\b/gi, kind: "condition", label: "触发条件（若发生……）", depth: 1 },
    { re: /\bif\b|\bwhere\b/gi, kind: "condition", label: "条件 / 适用情形", depth: 1 },
    { re: /\bwhen\b|\bwhenever\b/gi, kind: "condition", label: "时间 / 触发情形", depth: 1 },
    { re: /\bwhereas\b/gi, kind: "contrast", label: "对比 / 转折", depth: 1 },
    { re: /\bbecause\b/gi, kind: "cause", label: "因果 / 理由", depth: 1 },
    { re: /\b(?:which|that|who|whom|whose|whereby|wherein)\b/gi, kind: "relative", label: "定语从句 / 关系结构", depth: 1 },
    { re: /\b(?:including|excluding|such\s+as)\b/gi, kind: "scope", label: "包含 / 排除范围", depth: 1 }
  ];

  var PHRASE_LEX = [
    ["limitation of liability", "责任限制", "合同法 / 商事合同", "约定对赔偿责任总额或类型的上限；不同于完全免责"],
    ["aggregate liability", "累计责任总额", "合同法", "多项索赔合并计算的责任上限，需核对是否含利息与费用"],
    ["consequential damages", "间接损失 / 后果性损失", "合同法", "由违约后果引发的损失（如利润损失），常与直接损失区分并排除"],
    ["indirect damages", "间接损失", "合同法", "常与 consequential damages 并列排除，具体范围依适用法与合同定义"],
    ["special damages", "特别损失", "合同法 / 侵权法", "特定情形下可预见且需特别主张的损失，不等同于惩罚性赔偿"],
    ["liquidated damages", "违约金 / 约定损害赔偿", "合同法", "事先约定的违约赔偿额；需与罚金（penalty）区分"],
    ["specific performance", "实际履行", "合同法 / 衡平法", "法院命令违约方履行约定义务，而非仅支付金钱赔偿"],
    ["indemnify and hold harmless", "赔偿并使免受损害", "合同法", "赔偿对方损失并承担第三方索赔抗辩义务，范围须看条款措辞"],
    ["material breach", "实质性违约", "合同法", "足以影响合同核心目的之违约，常为解除权或赔偿触发条件"],
    ["cure period", "补救期 / 宽限期", "合同法", "违约方在期限内补正即可避免解除或责任的约定期间"],
    ["termination for convenience", "任意解除 / 便利解除", "合同法", "无需证明对方违约即可依约终止，通常需提前通知"],
    ["conditions precedent", "先决条件", "合同法", "必须先成就才触发后续义务或交易交割的事实状态"],
    ["force majeure", "不可抗力", "合同法 / 国际贸易法", "约定免责事由，是否涵盖特定事件取决于条款列举与因果要求"],
    ["governing law", "准据法", "国际私法 / 合同法", "确定合同或争议所适用法律的法律选择条款"],
    ["without prejudice to", "不影响 / 不损害", "法律文书通用", "保留某项权利或主张，不因本处约定而被视作放弃"],
    ["notwithstanding anything to the contrary", "尽管有相反规定", "法律文书通用", "优先适用条款，用于排除同一文件其他相反约定的效力"],
    ["provided that", "但前提是 / 以……为条件", "法律文书通用", "对前句设定条件或例外，需判断其修饰主句还是仅修饰邻近短语"],
    ["subject to", "须受……约束 / 以……为前提", "法律文书通用", "使主句义务受制于所指条款、条件或例外；修饰范围有时需结合上下文"],
    ["in no event", "在任何情况下均不", "合同法", "绝对排除某类责任或权利主张的强硬措辞"],
    ["deemed to", "被视为 / 拟制为", "法律文书通用", "法律拟制，产生特定法律后果，即使事实状态并不完全一致"],
    ["arising out of or relating to", "因……引起或与……有关", "合同法 / 争议解决", "常见宽泛关联表述，决定赔偿或仲裁条款的覆盖边界"],
    ["reasonable care", "合理注意", "侵权法 / 合同法", "以理性人在同等情形下的注意程度为判断标准"],
    ["best efforts", "最大努力", "合同法", "义务强度通常高于 reasonable efforts，但具体标准依适用法与合同界定"],
    ["statute of limitations", "诉讼时效", "民事诉讼法", "权利主张可获法院强制保护的法定期间"],
    ["burden of proof", "举证责任", "证据法 / 诉讼法", "证明特定事实成立的责任归属；与证据分量（standard of proof）不同"],
    ["standard of review", "审查标准", "上诉审 / 司法审查", "上诉法院或审查机关对下级决定尊重程度的规则"],
    ["ratio decidendi", "判决理由（裁判要旨）", "英美判例法", "判决所必需的法律理由，具有先例拘束力；区别于 obiter dictum"],
    ["obiter dictum", "附带意见", "英美判例法", "判决中非必要的附带表述，一般不具有严格先例拘束力"],
    ["res judicata", "既判力 / 一事不再理", "民事诉讼法", "已生效裁判对同一当事人与同一诉因的终局拘束效力"],
    ["stare decisis", "遵循先例", "英美法", "法院原则上受先前同类判决约束的制度"],
    ["due process", "正当程序", "宪法 / 国际法", "要求公正程序与实质保障，具体内涵依法域与语境确定"],
    ["equal protection", "平等保护", "宪法", "要求同类情形受同等法律保护，审查强度依涉及权利或分类而定"],
    ["state responsibility", "国家责任", "国际公法", "国家因违反国际义务而承担的国际法责任"],
    ["customary international law", "国际习惯法", "国际公法", "由国家普遍实践与法律确信形成的国际法规范"],
    ["pacta sunt servanda", "条约必须遵守", "条约法", "条约对当事方有拘束力并须善意履行的原则"],
    ["diplomatic immunity", "外交豁免", "国际公法", "外交人员免受接受国一定管辖的特权与豁免"],
    ["mutatis mutandis", "作必要修改后适用", "法律文书 / 条约", "在作出必要变通后准用前述规定"],
    ["prima facie", "初步表面成立", "诉讼法 / 证据法", "若无相反证据即足以成立的表面证据或推定"],
    ["estoppel", "禁止反言", "合同法 / 衡平法", "一方先前表示使其不得在后续争议中作出相反主张"],
    ["waiver", "弃权", "合同法", "明示或默示放弃某项合同权利；弃权不等于合同变更"],
    ["severability", "可分割性", "合同法", "部分条款无效时不影响其余条款继续有效"],
    ["letter of credit", "信用证", "国际贸易法", "银行依开证申请人指示向受益人付款的独立付款承诺"],
    ["bill of lading", "提单", "国际贸易法 / 海商法", "承运人签发的货物收据、运输合同证明与物权凭证"],
    ["hardship", "情势艰难 / 情势变更", "合同法 / 国际贸易法", "客观情势根本改变致履约负担重大变化时请求调整或终止的制度"],
    ["injunction", "禁令", "衡平法 / 民事诉讼法", "法院命令作为或不作为的救济，区别于损害赔偿"],
    ["the foregoing", "前述 / 上文所述", "法律文书通用", "回指本文档前文内容，须核对具体指向条款"],
    ["hereunder", "依本协议 / 在本协议项下", "法律文书通用", "指代本文件项下的权利义务，具体范围以定义条款为准"],
    ["thereof", "其 / 关于其", "法律文书通用", "回指前述名词，长句中须确认最近合适先行词"],
    ["pursuant to", "依据 / 按照", "法律文书通用", "援引特定条款或法律作为行为依据"],
    ["for the purpose of", "为……之目的", "法律文书通用", "限定行为目的，常影响条款适用范围解释"],
    ["hold harmless", "使免受损害 / 免予索赔", "合同法", "承诺赔偿并使一方免受第三方索赔；须核对前置否定词与索赔范围"],
    ["article of manufacture", "制成品 / 制造品", "专利法", "专利侵权与客体条款中的制造物类别，须结合权利要求界定"],
    ["composition of matter", "物质组合物", "专利法", "专利法上的物质组合客体，常与工艺、制成品并列列举"],
    ["infringement", "侵权（尤指知识产权侵权）", "知识产权法", "未经授权实施受保护权利的行为；是否成立须依权利范围与适用法判断"],
    ["affiliate", "关联方 / 附属公司", "公司法", "由定义条款确定控制关系的主体；直接或间接控制范围须按合同界定"],
    ["legal entity", "法律实体 / 法人", "公司法 / 国际法", "具有独立法律人格、可享有权利并承担义务的主体"],
    ["directly or indirectly", "直接或间接", "法律文书通用", "扩展控制、持股或行为归属的覆盖范围，具体穿透层级依条款而定"],
    ["arbitral body", "仲裁机构 / 仲裁庭", "国际商事仲裁", "依当事人约定裁决争议的组织或合议庭；与法院管辖界限须依仲裁协议确定"],
    ["antitrust law", "反垄断法 / 竞争法", "竞争法", "规制限制竞争行为的法律体系；在仲裁语境下常涉及争议可仲裁性问题"],
    ["national law", "国内法 / 本国法", "国际私法 / 国际仲裁", "与条约或国际规则相对的一国法律，具体指向仍需冲突规范或条款指定"],
    ["give rise to", "引起 / 产生（请求权或权利义务）", "法律文书通用", "描述事实或行为触发法律后果，须区分事实原因与法律上的归责依据"],
    ["in accord with", "依照 / 与……一致", "法律文书通用", "要求裁决或行为符合指定法律或标准，强度需结合上下文判断"],
    ["late payment fee", "逾期付款费用 / 滞纳金", "合同法", "付款迟延时按约定费率计收的费用；性质与上限受适用法约束"],
    ["fundamental breach", "根本违约", "合同法 / 国际货物买卖法", "实质剥夺相对方合同期待利益的违约，常为解除合同的法定门槛"],
    ["good grounds", "充分理由 / 正当依据", "合同法 / CISG", "足以使理性当事人得出特定结论的事实基础，不同于单纯推测"],
    ["unconscionable", "显失公平", "合同法 / 衡平法", "条款或交易因明显不对等、压迫性而可能被法院拒绝执行"],
    ["class action", "集体诉讼", "民事诉讼法", "代表多数同类请求人进行的诉讼程序，能否被仲裁条款排除须看协议解释"],
    ["arbitration provision", "仲裁条款", "仲裁法", "约定将争议交付仲裁的合同条款，其效力与范围须依准据法审查"],
    ["dividend equivalent rights", "股息等价权", "公司法 / 股权激励", "与标的股份分红挂钩的激励权益，是否随原授予归属须看计划条款"],
    ["tax-related items", "税务相关项目", "税法 / 股权激励", "与股权激励授予、归属或行权相关的扣缴与申报事项"],
    ["consent to be bound", "同意受拘束", "条约法 / 合同法", "表示接受法律约束的意思表示；错误、欺诈等可影响其效力"],
    ["essential basis", "必要根据 / 实质基础", "条约法", "构成同意受拘束不可或缺的基础事实，错误涉及该基础时方可援引"]
  ];

  var MODALS = [
    { re: /\bshall\s+not\b|\bmay\s+not\b|\bwill\s+not\s+be\s+liable\b/gi, kind: "prohibition", label: "禁止 / 排除", effect: "否定性规范：限制或排除某主体实施特定行为或承担责任" },
    { re: /\bshall\b/gi, kind: "obligation", label: "强制义务", effect: "规范性义务：在适用条件成就时要求义务主体为或不为特定行为（具体性质仍需结合上下文）" },
    { re: /\bmay\b|\bis\s+entitled\s+to\b|\bhas\s+the\s+right\s+to\b/gi, kind: "authorization", label: "授权 / 权利", effect: "赋予权利或裁量空间，通常不当然创设对应强制义务" },
    { re: /\bwill\b/gi, kind: "prospective", label: "将来效力 / 约定后果", effect: "表述约定后果或未来安排，是否构成可诉义务须结合全文" },
    { re: /\b(?:is|are|was|were|be|been|being)\s+deemed\s+to\b/gi, kind: "legal_fiction", label: "法律拟制", effect: "将特定事实状态在法律上视为另一状态，直接触发相应法律后果" },
    { re: /\b(?:shall|is|are)\s+liable\b|\bindemnify\b|\bhold\s+harmless\b|\bterminate\b|\bvoid\b|\bnull\s+and\s+void\b|\bapply\b/gi, kind: "consequence", label: "法律后果", effect: "规定条件满足时的责任、赔偿、终止、无效或适用等后果" }
  ];

  var SUBORDINATORS = /\b(?:if|unless|provided(?:\s*,?\s*however,)?\s+that|on\s+condition\s+that|in\s+the\s+event(?:\s+of|\s+that)?|where|when|whenever|notwithstanding(?:\s+that)?|although|whereas|because|since|as\s+result|to\s+the\s+extent\s+(?:that|permitted\s+by)|insofar\s+as|except\s+as|except\s+where|save\s+as|save\s+where|subject\s+to|without\s+prejudice\s+to)\b/i;
  var RELATIVE = /\b(?:which|that|who|whom|whose|whereby|wherein)\b/gi;
  var FINITE_VERB = /\b(?:shall|may|must|will|would|could|should|can|is|are|was|were|be|been|has|have|had|does|do|did|agree|agrees|agreed|acknowledge|acknowledges|acknowledged|represent|represents|represented|warrant|warrants|warranted|covenant|covenants|covenanted|declare|declares|declared|find|finds|found|hold|holds|held|order|orders|ordered|provide|provides|provided|require|requires|required|permit|permits|permitted|prohibit|prohibits|prohibited|terminate|terminates|terminated|indemnify|indemnifies|indemnified|apply|applies|applied|mean|means|meant|include|includes|included|exclude|excludes|excluded|deem|deems|deemed|entitle|entitles|entitled|remain|remains|remained|constitute|constitutes|constituted|govern|governs|governed|incur|incurs|incurred|satisfy|satisfies|satisfied|create|creates|created|extend|extends|extended|end|ends|ended|expire|expires|expired|cease|ceases|ceased|become|becomes|became|make|makes|made|give|gives|gave|given|deliver|delivers|delivered|pay|pays|paid|refund|refunds|refunded|notify|notifies|notified|send|sends|sent|receive|receives|received|execute|executes|executed|issue|issues|issued|grant|grants|granted|assign|assigns|assigned|transfer|transfers|transferred|waive|waives|waived|elect|elects|elected|undertake|undertakes|undertook|undertaken|exercise|exercises|exercised|settle|settles|settled|vote|votes|voted|own|owns|owned|perform|performs|performed|observe|observes|observed|comply|complies|complied|submit|submits|submitted|fail|fails|failed|accrue|accrues|accrued|vest|vests|vested|forfeit|forfeits|forfeited|withhold|withholds|withheld|reimburse|reimburses|reimbursed|limit|limits|limited|restrict|restricts|restricted|suspend|suspends|suspended|modify|modifies|modified|amend|amends|amended|supersede|supersedes|superseded|confirm|confirms|confirmed|guarantee|guarantees|guaranteed)\b/gi;

  function norm(s) {
    return String(s == null ? "" : s)
      .replace(/[\r\n\t]+/g, " ")
      .replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
      .replace(/\s+/g, " ").trim();
  }
  function esc(s) { return String(s == null ? "" : s); }

  var REPORTING_VERB = /\b(?:agrees?|acknowledges?|represents?|warrants?|covenants?|declares?|finds?|found|holds?|held|orders?|provides?|requires?|permits?|prohibits?|shows?|shown|concludes?|concluded|considers?|believes?|intends?|understands?|states?|certifies?|confirms?|determines?|decides?|demonstrates?|establishes?|means|mean)\s+(?:not\s+)?$/i;
  var RELATIVE_VERB_AFTER = /^\s+(?:is|are|was|were|has|have|had|will|would|shall|should|may|might|could|must|can|does|do|did|give|gives|includes?|requires?|incurred|paid|made|issued|granted|credited|exists?|relates?|arises?|governs?|covers?|constitutes?|remains?|applies?|provides?|permits?|prohibits?|terminates?|indemnifies?|extends?|satisfies?|creates?)\b/i;

  function collectMarkerHits(text) {
    var hits = [];
    MARKERS.forEach(function (m) {
      var re = new RegExp(m.re.source, "gi"), mt;
      while ((mt = re.exec(text)) !== null) {
        hits.push({ start: mt.index, end: mt.index + mt[0].length, phrase: mt[0], kind: m.kind, label: m.label, priority: m.kind === "exception" || m.kind === "condition" ? 3 : 2 });
      }
    });
    // that / when 需按真实上下文判别，不能一律视为关系词或条件连词
    hits = hits.filter(function (h) {
      if (h.kind === "relative" && h.phrase.toLowerCase() === "that") {
        var pre = text.slice(Math.max(0, h.start - 40), h.start);
        if (!/\bto\s+[a-z]+\s*$/i.test(pre) && REPORTING_VERB.test(pre)) {
          h.kind = "nominal";
          h.label = "宾语从句（主张 / 认定内容）";
          return true;
        }
        return RELATIVE_VERB_AFTER.test(text.slice(h.end, h.end + 30)); // 否则为指示限定词 that + 名词
      }
      if (h.kind === "condition" && /^when$/i.test(h.phrase)) {
        var preW = text.slice(Math.max(0, h.start - 24), h.start);
        if (/\b(?:time|date|day|period|moment|occasion)\s+$/i.test(preW)) {
          h.kind = "relative";
          h.label = "关系副词定语从句（when 修饰时间名词）";
        }
      }
      return true;
    });
    // 重叠时保留更长、更高优先级的标记
    hits.sort(function (a, b) { return a.start - b.start || (b.end - b.start) - (a.end - a.start) || b.priority - a.priority; });
    var out = [], lastEnd = -1;
    hits.forEach(function (h) {
      if (h.start >= lastEnd) { out.push(h); lastEnd = h.end; }
    });
    return out;
  }

  function mergeSpans(spans) {
    var sorted = spans.slice().sort(function (a, b) { return a.start - b.start || b.end - a.end; });
    var out = [];
    sorted.forEach(function (sp) {
      var last = out[out.length - 1];
      if (last && sp.start <= last.end) last.end = Math.max(last.end, sp.end);
      else out.push({ start: sp.start, end: sp.end });
    });
    return out;
  }

  function escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function getExtraLexicon(extra) {
    if (Array.isArray(extra)) return extra;
    var live = null;
    if (typeof window !== "undefined" && Array.isArray(window.LEGAL_TERMS_LEXICON)) live = window.LEGAL_TERMS_LEXICON;
    else if (typeof globalThis !== "undefined" && Array.isArray(globalThis.LEGAL_TERMS_LEXICON)) live = globalThis.LEGAL_TERMS_LEXICON;
    if (live) return live;
    try {
      if (typeof require === "function") {
        var m = require("./legal_terms_lexicon.js");
        if (Array.isArray(m)) return m;
        if (typeof globalThis !== "undefined" && Array.isArray(globalThis.LEGAL_TERMS_LEXICON)) return globalThis.LEGAL_TERMS_LEXICON;
      }
    } catch (e) {}
    return [];
  }

  function buildTermRegex(term, pattern) {
    var pat = "";
    if (pattern && typeof pattern === "string") {
      try { var test = new RegExp(pattern); if (!test.test("")) pat = pattern; } catch (e) { pat = ""; }
    }
    // 词表自带 pattern 已含 \b 边界与词形变化，直接作为完整匹配区间，保证 start/end 精确无偏移
    if (pat) {
      try { return new RegExp("(?:" + pat + ")", "gi"); } catch (e) { /* fall through */ }
    }
    var ws = String(term || "").trim().split(/\s+/).filter(Boolean);
    if (!ws.length) return null;
    pat = ws.map(escRe).join("(?:\\s+|-)");
    try { return new RegExp("\\b(?:" + pat + ")\\b", "gi"); } catch (e) { return null; }
  }

  function normTermKey(s) { return String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); }

  function findTermMatches(text, vocabList, extraLexicon) {
    var src = String(text || "");
    var vocab = Array.isArray(vocabList) ? vocabList : [];
    var lex = getExtraLexicon(extraLexicon);
    var entries = [], vocabByKey = {};
    PHRASE_LEX.forEach(function (row) {
      entries.push({ term: row[0], legalZh: row[1], category: row[2], note: row[3], priority: 66, pos: row[0].indexOf(" ") >= 0 ? "phr." : "term", source: "phrase_lex" });
    });
    lex.forEach(function (e) {
      if (!e || (!e.term && !e.pattern)) return;
      var tName = String(e.term || e.pattern).trim();
      if (tName.length < 3) return;
      var rawPrio = e.priority != null && isFinite(Number(e.priority)) ? Number(e.priority) : 5;
      // 外部词表 priority 常见为 1–10（或 0–100），统一映射到高于核心词表（32）的专业优先级区间
      var prio = rawPrio <= 20 ? (55 + rawPrio) : rawPrio;
      entries.push({ term: tName, pattern: e.pattern || "", legalZh: e.zh || e.legalZh || "", note: e.note || "",
        category: e.domain || e.category || "", diff: e.diff || "", priority: prio,
        pos: tName.indexOf(" ") >= 0 || tName.indexOf(" ") >= 0 ? "phr." : "term", source: "legal_lexicon" });
    });
    vocab.forEach(function (v) {
      if (!v || !v.term) return;
      var t = String(v.term).toLowerCase().trim();
      if (t.length < 4) return;
      vocabByKey[normTermKey(t)] = { zh: v.zh || "", category: v.category || "", pos: v.pos || "", collocations: v.collocations || [] };
      entries.push({ term: v.term, legalZh: v.zh || "", note: v.note || "", category: v.category || "", priority: 32,
        pos: v.pos || v.part_of_speech || (t.indexOf(" ") >= 0 ? "phr." : "term"), source: "vocab_core", collocations: v.collocations || [] });
    });

    var cands = [];
    entries.forEach(function (en) {
      var re = buildTermRegex(en.term, en.pattern);
      if (!re) return;
      var mt, cnt = 0;
      while ((mt = re.exec(src)) !== null && cnt < 50) {
        var matched = mt[0];
        if (!matched) { re.lastIndex++; continue; }
        var st = mt.index, ed = st + matched.length;
        var key = normTermKey(matched);
        var vz = vocabByKey[key];
        // 与 110 核心词重合时优先采用 110 核心词的详细中文释义
        var legalZh = (vz && vz.zh) ? vz.zh : (en.legalZh || "");
        cands.push({ start: st, end: ed, phrase: matched, legalZh: legalZh, category: en.category || (vz ? vz.category : "") || "",
          note: en.note || "", pos: en.pos || (vz ? vz.pos : "") || "term", source: en.source, priority: en.priority || 0,
          collocations: (vz && vz.collocations && vz.collocations.length ? vz.collocations : en.collocations) || [], plainVsLegal: en.diff || "" });
        cnt++;
        if (re.lastIndex === mt.index) re.lastIndex++;
      }
    });

    // 1) 优先级降序 → 区间长度降序贪心选不重叠区间，同时按小写规范化短语去重（同一句同一短语只展示 1 次）
    cands.sort(function (a, b) { return b.priority - a.priority || (b.end - b.start) - (a.end - a.start) || a.start - b.start; });
    var nonOverlap = [], usedPhrase = {};
    cands.forEach(function (c) {
      var key = normTermKey(c.phrase);
      if (usedPhrase[key]) return;
      var ov = nonOverlap.some(function (p) { return c.start < p.end && c.end > p.start; });
      if (ov) return;
      usedPhrase[key] = true;
      nonOverlap.push(c);
    });

    // 2) 最多展示核心 10 项，展示顺序按原文出现先后排列；命中总数通过不可枚举属性 _hitTotal 附带
    var hitTotal = nonOverlap.length;
    var top = nonOverlap.slice(0, 10);
    top.sort(function (a, b) { return a.start - b.start; });
    var out = top.map(function (t) {
      var o = { start: t.start, end: t.end, phrase: t.phrase, legalZh: t.legalZh, note: t.note, category: t.category, pos: t.pos, source: t.source };
      if (t.plainVsLegal) o.plainVsLegal = t.plainVsLegal;
      if (t.collocations && t.collocations.length) o.collocations = t.collocations;
      return o;
    });
    try { Object.defineProperty(out, "_hitTotal", { value: hitTotal, enumerable: false, configurable: true }); } catch (e) {}
    return out;
  }

  var LIST_CONT = /^\s*(?:and(?:\s*\/)?\s*or|and|or|but|nor|yet|as\s+well\s+as|such\s+as|including|excluding|either|which|who|that|where|when|provided|subject|notwithstanding|unless|if|whereas|however|in\s+no\s+event|to\s+the\s+extent|as\s+in)\b/i;
  var NEW_CLAUSE = /^\s*(?:[A-Z]|the\b|a\b|an\b|he\b|she\b|it\b|they\b|we\b|you\b|this\b|these\b|those\b|there\b|such\b|no\b|any\b|each\b|all\b|to\b)/;
  var EMBEDDED_BOUNDARY = /^(?:which|who|that|where|when|provided|unless|if|whereas|subject|notwithstanding|except|save)\b/i;

  function clauseEnd(text, start, maxChars, mode, minBreakPos) {
    mode = mode || "general";
    var limit = Math.min(text.length, start + (maxChars || 420));
    var depth = 0, i = start;
    for (; i < limit; i++) {
      var ch = text[i];
      if (ch === "(") depth++;
      else if (ch === ")") depth = Math.max(0, depth - 1);
      if (depth > 0) continue;
      if (ch === ";" || ((ch === "." || ch === "?" || ch === "!") && (i + 1 >= text.length || /\s/.test(text[i + 1])))) break;
      if (i - start > 24) {
        var tail = text.slice(i, i + 30);
        if (mode === "relative" && /^\s+(?:shall|may|must|will|would|should)\b/i.test(tail)) break;
        if (mode === "adverbial" && /^\s+(?:shall|will|must)\b/i.test(tail)) break;
        if (mode === "nominal" && /^\s+(?:because|although|whereas|provided\s+that|unless|if|when|where)\b/i.test(tail)) break;
      }
      if (ch === "," && i > start + 10 && (minBreakPos == null || i >= minBreakPos)) {
        var next = text.slice(i + 1, i + 46);
        var listCont = LIST_CONT.test(next);
        if (mode === "adverbial") {
          if (EMBEDDED_BOUNDARY.test(next.trim())) break;
          if (NEW_CLAUSE.test(next) && !listCont) break;
        } else if (mode === "relative") {
          if (EMBEDDED_BOUNDARY.test(next.trim())) break;
          if (/^(?:shall|will|would|could|should|can|may|might|must|is|are|was|were)\b/i.test(next.trim())) break;
          if (NEW_CLAUSE.test(next) && !listCont) break;
        } else if (!listCont) break;
      }
    }
    while (i < text.length && /[,;\s]/.test(text[i])) i++;
    return i;
  }
  function clauseSpan(text, start, maxChars, mode) {
    return text.slice(start, clauseEnd(text, start, maxChars, mode)).replace(/[,;:\s]+$/, "").trim();
  }

  function findAntecedent(text, relStart) {
    var before = text.slice(0, relStart).replace(/[,;:(]\s*$/, "");
    var words = [], re = /([A-Z][A-Za-z0-9-]+|[a-z][a-z0-9-]+)/g, mt;
    while ((mt = re.exec(before)) !== null) {
      var w = mt[1];
      if (/^(?:the|a|an|any|such|this|that|these|those|of|to|in|for|by|with|as|on|or|and|is|are|shall|may|will|not|which|who|where|when|if|unless|provided|subject|including|except|under|pursuant|solely|all|no)$/i.test(w)) continue;
      words.push({ word: w, start: mt.index, end: mt.index + w.length });
    }
    if (!words.length) return { text: "", uncertain: true };
    var last = words[words.length - 1];
    var prev = words.length > 1 ? words[words.length - 2] : null;
    // 大写专有名词或紧邻名词词组更可能是先行词
    var prefix = before.slice(0, last.start).replace(/\s+/g, " ");
    var np = (prefix.match(/([A-Za-z][A-Za-z0-9-]*\s+){0,2}$/) || [""])[0] + last.word;
    return { text: np.trim(), uncertain: !!(prev && /^[A-Z]/.test(prev.word) && /^[A-Z]/.test(last.word) && prev.word !== last.word) };
  }

  function mainTextFromSpans(text, spans) {
    var parts = [], cursor = 0;
    mergeSpans(spans).forEach(function (sp) {
      if (sp.start > cursor) parts.push(text.slice(cursor, sp.start));
      cursor = Math.max(cursor, sp.end);
    });
    if (cursor < text.length) parts.push(text.slice(cursor));
    return parts.join(" ").replace(/\s+/g, " ").replace(/^[\s,;:.]+|[\s,;:.]+$/g, "");
  }

  function findMainVerb(seg) {
    var vHits = [], vr, vre = new RegExp(FINITE_VERB.source, "gi");
    var MODAL_RE = /^(?:shall|may|must|will|would|could|should|can|might)$/i;
    var AUX_RE = /^(?:is|are|was|were|be|been|has|have|had|does|do|did)$/i;
    var PRED_AUX_PRE = /(?:\b(?:shall|may|must|will|would|could|should|can|might|is|are|was|were|be|been|being|has|have|had)\s+(?:not\s+|also\s+|\w+ly\s+)*$)/i;
    while ((vr = vre.exec(seg)) !== null) {
      var w = vr[0], lw = w.toLowerCase();
      var before = seg.slice(Math.max(0, vr.index - 28), vr.index);
      if (/\bto\s+(?:\w+ly\s+)?$/i.test(before)) continue; // 忽略不定式 to be / to pay 等
      var after = seg.slice(vr.index + w.length);
      var score = 50;
      if (MODAL_RE.test(w)) score = 100;
      else if (AUX_RE.test(w)) score = 88;
      else if (/ed$/i.test(lw) || /^(?:paid|made|given|sent|held|found|granted|issued|delivered)$/.test(lw)) {
        // 过去式/过去分词：若前面紧邻情态/助动词，属于复合谓语后半部（其限定词已得分更高）；若是裸过去分词定语（granted by / Restricted Stock），降权
        if (PRED_AUX_PRE.test(before)) continue;
        var nextWordM = after.match(/^\s+([A-Za-z]+)/);
        var nextW = nextWordM ? nextWordM[1].toLowerCase() : "";
        if (nextW === "by" || /^[A-Z]/.test(after.trim()) || (nextWordM && !/^(?:and|or|but|to|in|on|at|for|with|from|under|as|if|when|where|that|which|who|not)$/.test(nextW))) score = 12;
        else score = 36;
      } else {
        // 现在时（-s）或原形动词：若紧跟在情态/助动词后则属于其后半部（情态词本身已得分 100）
        if (PRED_AUX_PRE.test(before)) continue;
        score = 80;
      }
      vHits.push({ start: vr.index, end: vr.index + w.length, word: w, score: score });
    }
    if (vHits.length) {
      // 真限定动词（score>=70：情态、助动词/系动词、现在时/原形）中取原文最先出现者，避免跳过第一个并列谓语而误选后半句 are/been
      var strong = vHits.filter(function (h) { return h.score >= 70; });
      return (strong.length ? strong : vHits)[0];
    }
    // 兜底：常见原形动词
    var re2 = /\b(?:reside|resides|lie|lies|fall|falls|enure|inures|run|runs|arise|arises)\b/gi, m2 = re2.exec(seg);
    return m2 ? { start: m2.index, end: m2.index + m2[0].length, word: m2[0] } : null;
  }

  function parseStructure(text, hits, targetKind) {
    var isFrag = targetKind === "fragment";
    var layers = [{ depth: 0, kind: "main", typeZh: "主句", text: "", marker: "", role: "" }];
    var modifiers = [], uncertainties = [], used = [], layerRows = [];
    hits.forEach(function (h) {
      var isLayer = ["relative", "condition", "exception", "concession", "limitation", "cause", "contrast", "nominal"].indexOf(h.kind) >= 0;
      if (!isLayer) {
        if (h.kind === "scope" || h.kind === "reservation" || h.kind === "limitation") {
          var mp = clauseSpan(text, h.start, 220);
          if (mp.length >= 8) modifiers.push({ text: mp, kind: h.label, start: h.start });
        }
        return;
      }
      var start = h.start;
      if (h.kind === "relative") {
        var pre = text.slice(Math.max(0, start - 8), start);
        var pmPre = pre.match(/\b(?:to|in|by|of|for|with|under|as|from)\s+$/i);
        if (pmPre) start -= pmPre[0].length;
      }
      // 系动词后的 "subject to"（如 shall be subject to）是主句表语核心而非前置状语，不剥离出 mainClause
      if (h.kind === "limitation" && /\b(?:be|been|is|are|was|were|being)\s+(?:not\s+)?$/i.test(text.slice(Math.max(0, h.start - 24), h.start))) {
        var compEnd = clauseEnd(text, h.start, 420, "adverbial");
        var compTxt = text.slice(h.start, compEnd).replace(/[,;:\s]+$/, "").trim();
        if (compTxt.length >= 8) modifiers.push({ text: compTxt, kind: h.label + "（系动词后表语核心，保留在主句内）", role: "作系动词表语限定主句核心状态", start: h.start });
        return;
      }
      var mode = h.kind === "relative" ? "relative" : (h.kind === "nominal" ? "nominal" : "adverbial");
      var end = clauseEnd(text, start, 420, mode, start + (h.phrase ? String(h.phrase).length : 10));
      var body = text.slice(start, end).replace(/[,;:\s]+$/, "").trim();
      if (body.length < 10) return;
      var row = null;
      if (h.kind === "relative") {
        var ant = findAntecedent(text, start);
        row = { depth: 1, kind: h.kind, typeZh: "定语从句", text: body, marker: h.phrase,
          role: ant.text ? ("关系词 " + h.phrase + " 指向先行词「" + ant.text + "」" + (ant.uncertain ? "（先行词存在多种可能，请核对上下文）" : "")) : "先行词未能可靠识别，请核对上下文",
          antecedent: ant.text, uncertain: ant.uncertain, start: start, end: end };
        if (ant.uncertain) uncertainties.push("关系词 " + h.phrase + " 的先行词可能不止一个，已按就近名词提示，须结合上下文确认。");
      } else if (h.kind === "nominal") {
        row = { depth: 1, kind: h.kind, typeZh: "名词性从句（表述内容）", text: body, marker: h.phrase,
          role: "说明主句动词所表达的主张、认定或承诺内容，而非独立条件", start: start, end: end };
      } else {
        var typeZh = { condition: "条件 / 触发状语从句", exception: "例外 / 但书结构", concession: "让步 / 排除相反规定",
          limitation: "限定 / 比例范围", cause: "因果 / 理由结构", contrast: "对比 / 转折结构" }[h.kind] || "从属结构";
        row = { depth: 1, kind: h.kind, typeZh: typeZh, text: body, marker: h.phrase, role: h.label, start: start, end: end };
        used.push({ start: start, end: end });
        if (h.kind === "limitation" || h.kind === "scope" || h.kind === "reservation") modifiers.push({ text: body, kind: h.label, start: start });
      }
      if (row) layerRows.push(row);
    });
    // 主句谓语位置决定后置定语从句是否从核心命题中剥离；
    // 主语名词短语内（谓语之前）的定语从句、以及宾语从句内容应保留在主句内。
    var baseMain = mainTextFromSpans(text, used);
    var probe = findMainVerb(baseMain);
    var verbStart = probe ? probe.start : -1;
    layerRows.forEach(function (row) {
      if (row.kind !== "relative" || verbStart < 0 || row.start <= verbStart) return;
      // 若关系从句位于名词性从句（held that ... 等）内部，保留其内部修饰以免挖空从句主谓
      var insideNominal = layerRows.some(function (r2) { return r2 !== row && r2.kind === "nominal" && row.start >= r2.start && row.end <= r2.end; });
      if (!insideNominal) used.push({ start: row.start, end: row.end });
    });
    var parRe = /\([^)]{6,140}\)/g, pm;
    while ((pm = parRe.exec(text)) !== null) {
      modifiers.push({ text: pm[0], kind: "插入语 / 定义或限定说明", start: pm.index });
    }
    // 按原文精确区间剔除已从属片段，不拼接断词
    var mainText = mainTextFromSpans(text, used);
    var candVerb = mainText ? findMainVerb(mainText) : null;
    if (mainText.length < 6 || !candVerb) {
      if (mainText !== text) uncertainties.push("剥离从句后的剩余片段未形成含限定谓语的主句候选，已回退按完整句范围提取主谓框架，主句精确边界请结合上方分层结构核对。");
      mainText = text;
    } else if (!isFrag && mainText.length > 140) {
      // 长主句中的后置方式/送达/地点状语剥离至 modifiers，避免主谓宾主干被 40+ 词状语淹没（保留 in writing 等短表语核心）
      var adjM = mainText.match(/[,\s]+(?:by\s+(?:hand|prepaid|registered|certified|first[- ]class|courier|post|mail|electronic|facsimile|email)|in\s+accordance\s+with|pursuant\s+to|in\s+the\s+manner)[^.;]{24,}$/i);
      if (adjM && adjM.index > (candVerb.end + 12)) {
        var adjTxt = mainText.slice(adjM.index).replace(/^[\s,]+/, "").trim();
        var coreCand = mainText.slice(0, adjM.index).replace(/[,\s]+$/, "").trim();
        if (coreCand.length >= 25 && findMainVerb(coreCand) && !/(?:\band\s+)?(?:delivered|given|made|sent|paid|executed|performed|issued|granted|provided|deemed)$/i.test(coreCand)) {
          mainText = coreCand;
          modifiers.push({ text: adjTxt, kind: "后置方式 / 送达 / 依据修饰语", role: "说明主句动作的方式、途径或依据，不改变主句主谓核心" });
        }
      }
    }
    layerRows.forEach(function (row) {
      var copy = {};
      Object.keys(row).forEach(function (k) { if (k !== "start" && k !== "end") copy[k] = row[k]; });
      layers.push(copy);
    });
    layers[0].text = mainText;
    if (isFrag) { layers[0].typeZh = "片段核心部分"; layers[0].role = "所选片段的核心搭配与成分（非完整主句划分）"; }
    else layers[0].role = "剔除已标注的条件、例外、从属与插入成分后的核心命题";

    var mainVerb = findMainVerb(mainText);
    if (!mainVerb) {
      var are = new RegExp(FINITE_VERB.source, "gi"), vr0;
      while ((vr0 = are.exec(text)) !== null) { mainVerb = { word: vr0[0], start: vr0.index, end: vr0.index + vr0[0].length }; break; }
      if (!isFrag) uncertainties.push("未能在主句片段中可靠定位限定谓语动词，句子主干为启发式切分结果，请人工核对。");
      else uncertainties.push("所选内容为片段，未定位到完整句限定谓语，以下按片段成分与搭配说明，请结合所在主句核对。");
    }
    var skeleton = "";
    if (isFrag) {
      skeleton = mainVerb
        ? ("片段核心成分 / 搭配结构（含动词线索「" + mainVerb + "」，选区非完整句，不作完整主谓划分）")
        : "片段核心成分 / 搭配结构（未检出完整句限定谓语，主要由术语与介词/修饰搭配构成，须结合所在主句理解）";
    } else if (mainVerb) {
      var mvObj = findMainVerb(mainText);
      var mStart = mvObj ? mvObj.start : 0, mEnd = mvObj ? mvObj.end : mainVerb.length;
      var predEnd = mEnd, auxStep = 0, consumedBe = false;
      while (auxStep++ < 6) {
        var amStep = mainText.slice(predEnd).match(/^\s+(not|never|also|be|been|being|have|has|had|[A-Za-z]+ly)\b/i);
        if (!amStep) break;
        if (/^(?:be|been|being)$/i.test(amStep[1])) consumedBe = true;
        predEnd += amStep[0].length;
      }
      var firstPred = mainText.slice(mStart, predEnd).replace(/\s+/g, " ").trim();
      if (/^(?:shall|should|will|would|may|might|must|can|could)$/i.test(firstPred.split(/\s+/)[0]) && !consumedBe) {
        var lexM = mainText.slice(predEnd).match(/^\s+(?:not\s+)?[A-Za-z]{2,}/i);
        if (lexM && !/^\s+(?:the|a|an|this|that|these|those|any|all|each|no|in|on|at|by|for|to|of|with|from|under|and|or|but|if|when|as|subject)\b/i.test(lexM[0])) {
          predEnd += lexM[0].length;
          firstPred = mainText.slice(mStart, predEnd).replace(/\s+/g, " ").trim();
        }
      }
      var subjFull = mainText.slice(0, mStart).replace(/^[,;\s]+|[,;\s]+$/g, "").trim();
      var predCore = firstPred;
      var objFull = mainText.slice(predEnd).replace(/^[,;\s]+/, "").trim();
      var objCore = objFull;
      var commaIdx = objCore.indexOf(",");
      if (commaIdx >= 12) objCore = objCore.slice(0, commaIdx).trim();
      if (objCore.length > 60) {
        var prepCut = objCore.slice(0, 50).search(/\s+(?:by|under|in\s+accordance|pursuant|in|for|with|from)\s+[^]{0,30}$/i);
        if (prepCut >= 20) objCore = objCore.slice(0, prepCut).trim();
        if (objCore.length > 62) objCore = objCore.slice(0, 62).replace(/\s+\S*$/, "").replace(/[\s,;]+$/, "").replace(/\b(?:of|in|to|by|for|with|under|and|or)$/i, "") + "…";
      }
      var subjWords = subjFull.split(/\s+/).filter(Boolean);
      var subjCore = subjFull;
      var subjNoPrep = subjFull.replace(/\s+(?:under|in|of|for|to|by|with|from|as|pursuant)\s+.*$/i, "").trim();
      if (subjNoPrep && subjNoPrep.split(/\s+/).length < subjWords.length) subjCore = subjNoPrep;
      else if (subjWords.length > 6) subjCore = subjWords.slice(0, 3).join(" ") + "…";
      skeleton = "主语核心：" + (subjCore || "（主语未明确，可能为省略或被动结构）") +
        " ｜ 谓语：" + predCore +
        " ｜ 宾语/表语核心：" + (objCore || "（无单独宾语，谓语本身表达法律状态）");
    } else {
      skeleton = "未能可靠分离主语与限定谓语（原文可能为名词短语、被动省略句或插入语结构），不作虚构主谓划分；具体修饰边界请结合下方分层结构与原文核对。";
      if (uncertainties.indexOf("未能在完整句范围内定位明确的限定谓语动词，已按名词短语或成分结构呈现，未虚构主谓划分。") < 0) {
        uncertainties.push("未能在完整句范围内定位明确的限定谓语动词，已按名词短语或成分结构呈现，未虚构主谓划分。");
      }
    }
    if (layers.length > 3) uncertainties.push("本句含 " + (layers.length - 1) + " 处从属/限定结构，存在层级嵌套，建议开启「分层阅读」逐层核对修饰范围。");
    var relCount = hits.filter(function (h) { return h.kind === "relative"; }).length;
    if (relCount >= 2) uncertainties.push("检测到多个关系结构，定语从句的嵌套边界与先行词需结合上下文确认。");
    return { mainText: mainText, skeleton: skeleton, mainVerb: mainVerb ? mainVerb.word : "", layers: layers, modifiers: modifiers.slice(0, 8), uncertainties: uncertainties, used: used };
  }

  function detectGrammar(text, structure, hits, targetKind) {
    var notes = [], lower = text.toLowerCase();
    if (/\b(?:is|are|was|were|be|been)\s+(?:\w+ed|deemed|issued|satisfied|held|paid|granted|made|given|required|permitted)\b/.test(lower)) {
      notes.push({ title: "被动语态", phrase: (text.match(/\b(?:is|are|was|were|be|been)\s+(?:\w+ed|deemed|issued|satisfied|held|paid|granted)\b/i) || [""])[0],
        note: "被动结构将承受义务或法律拟制的对象置于主语位置；注意施动者（by ...）是否被省略，以及义务主体是否因此不够显明。" });
    }
    if (/\bdeemed\s+to\s+have\s+(?:been\s+)?\w+ed\b/.test(lower)) {
      notes.push({ title: "完成式被动 + 法律拟制", phrase: (text.match(/\bdeemed\s+to\s+have\s+(?:been\s+)?\w+ed\b/i) || [""])[0],
        note: "deemed to have been ... 表示法律上视为某种状态已经成就，属于拟制而非事实陈述，须注意其适用的特定目的（如 for tax purposes）。" });
    }
    if (/\bprovided,?\s*however,?\s*that\b/.test(lower)) {
      notes.push({ title: "插入式但书", phrase: "provided, however, that",
        note: "however 插入强调与前句转折，that 从句通常构成独立前提或例外；须判断它限定整个前句还是仅邻近分句。" });
    }
    if (/\bnotwithstanding\s+that\b/.test(lower)) {
      notes.push({ title: "让步从句（notwithstanding that）", phrase: "notwithstanding that",
        note: "比 although 更具法律文书排除效力：即使从句事实成立，也不推翻主句的法律认定或适用。" });
    }
    if (/\bto\s+the\s+extent\s+(?:that|permitted\s+by)\b/.test(lower)) {
      notes.push({ title: "比例限定结构", phrase: (text.match(/\bto\s+the\s+extent\s+(?:that|permitted\s+by)[^,;.]*/i) || [""])[0].slice(0, 80),
        note: "将主句效力限定在所指范围内，不是全有或全无的绝对规则，需核对限定的是权利、义务还是责任。" });
    }
    if (/\b(?:including|excluding)\b/.test(lower)) {
      notes.push({ title: "列举性非穷尽修饰", phrase: (text.match(/\b(?:including|excluding)\b[^,;.]*/i) || [""])[0].slice(0, 80),
        note: "including 通常表示非穷尽列举，excluding 表示排除；其修饰的母项须按就近与语义一致原则确定。" });
    }
    if (/\b(?:shall\s+not|may\s+not|in\s+no\s+event)\b/.test(lower)) {
      notes.push({ title: "否定性规范", phrase: (text.match(/\b(?:shall\s+not|may\s+not|in\s+no\s+event)\b[^,;.]*/i) || [""])[0].slice(0, 80),
        note: "否定词与情态动词或绝对排除语结合，构成禁止或责任排除；核对否定范围是全部责任还是特定损失类型。" });
    }
    if (/\b(?:whereby|wherein)\b/.test(lower)) {
      notes.push({ title: "关系副词结构", phrase: (text.match(/\b(?:whereby|wherein)\b[^,;.]*/i) || [""])[0].slice(0, 80),
        note: "whereby 多表示“借此/据此”的工具或机制，wherein 多表示“在其中”；先行词并非总是地点名词。" });
    }
    var relDepth = structure.layers.filter(function (l) { return l.kind === "relative"; }).length;
    if (relDepth >= 2) notes.push({ title: "多重嵌套定语从句", phrase: structure.layers.filter(function (l) { return l.kind === "relative"; }).map(function (l) { return l.marker; }).join(" / "),
      note: "多个关系词连续出现时需逐层确定先行词，避免把修饰后一名词的从句误挂到更前的名词上。" });
    if (!notes.length) {
      var words = countWords(text);
      if (targetKind === "fragment" || !structure.mainVerb) {
        notes.push({ title: "短语 / 片段结构", phrase: structure.mainVerb || "—",
          note: "所选内容为短语/非完整句片段，以下说明各成分搭配与法律功能，不作完整句主谓划分；须结合原文上下文确认其修饰对象。" });
      } else {
        notes.push({ title: words < 18 ? "句式概览" : "长句结构",
          phrase: structure.mainVerb,
          note: (words < 18 && structure.mainVerb) ? "本句为主谓结构清晰的简短句，未检出需特别讲解的特殊句式；重点核对模态词与法律术语的语境含义。"
            : "句子较长但未命中需特别讲解的特殊句式；建议按主句与后置修饰成分分段核对，避免把修饰语误读为独立义务。" });
      }
    }
    return notes.slice(0, 6);
  }

  function extractSubjectOf(text, start, end) {
    var seg = text.slice(Math.max(0, start - 120), end).trim();
    var m = seg.match(/\b(?:the|any|each|no|such|all|Executive|Participant|Company|Supplier|Purchaser|Buyer|Seller|Party|Parties|State|States|court|Court|tribunal|claimant|respondent|defendant|plaintiff|licensee|licensor)[A-Za-z0-9 ,'"-]{0,70}/i);
    if (m) return m[0].replace(/[,;:]\s*$/, "").slice(0, 70);
    return "主体需结合上下文确定";
  }

  var EFFECT_BY_KIND = {
    condition: "限定后述义务或法律效果的触发前提：前提未成就时，对应主句义务或权利原则上不当然发生或行使",
    exception: "把特定情形从一般规则中排除，构成一般义务的例外或但书，缩小规则的覆盖范围",
    concession: "排除相反事实或相反约定的干扰，使主句规则在存在其他不利约定时仍优先适用",
    limitation: "将权利、义务或责任的行使限制在特定条件、条款或比例范围之内，超出部分不受本句保障",
    reservation: "声明本句约定不影响既有权利或索赔主张，避免因本次约定而被解释为放弃权利",
    prohibition: "否定或排除特定行为的许可性或特定责任的发生，构成强约束边界",
    contrast: "引出与前文相对照的安排，提示读者区分两种不同主体、情形或法律后果的适用规则",
    cause: "给出主句法律判断或行为的事实/法律理由，说明主句结论成立的依据",
    obligation: "要求义务主体在适用范围内为特定行为，构成可主张履约或追究违约责任的规范基础",
    authorization: "赋予一方选择作为或不作为的权利或裁量空间，对方原则上不得强制要求行使",
    prospective: "约定将来发生效力或未来履行的安排，其是否构成强制义务须结合全文义务条款判断",
    legal_fiction: "在法律上直接视同某一事实成立，即使实际事实状态不同也按拟制结果适用本句规则",
    consequence: "规定特定事实或违约发生时直接产生的责任、赔偿、终止或无效等法律后果"
  };
  var SPECIFIC_EFFECT = {
    "subject to": "使后述义务或权利以特定文件、条件或条款的满足为前提；须先核对其指向的受限对象与所指向的具体条款",
    "provided that": "对前句一般规则追加附加条件或但书；若条件不成就，前句义务的适用范围或程度可能被缩减",
    "unless": "以否定条件设定例外门槛：除非后述情形发生，否则主句规则不适用（相当于 if ... not 的排除条件）",
    "notwithstanding": "赋予主句优先于其他相反规定或事实的效力，即使存在相反约定或情况仍按本句执行",
    "without prejudice to": "明确保留后述权利、救济或立场，声明本句安排不构成对该权利或主张的放弃",
    "in no event": "在任何情形下均排除所修饰的责任或请求，是强度很高的免责或禁止措辞",
    "in the event of": "将特定事件的发生设为后述权利或义务的触发开关，须核对该事件是否已实际发生",
    "deemed to": "按法律拟制规则把某事实视为成立，使其直接产生条文规定的后续效果",
    "shall not": "禁止义务主体实施特定行为，或明确排除某类责任的承担"
  };

  // 内联法律效果说明模板（正式代码内置常量，不依赖任何临时研究目录脚本）
  var EFFECT_TEMPLATES = {
    "obligation": [
      "「{phrase}」设定义务性规范：义务主体负有必须履行的作为义务；需核对义务主体、履行内容、期限及未履行的违约后果",
      "此处「{phrase}」将行为要求上升为合同义务而非任意选择；读者应确认义务是否以特定条件或书面通知为前提",
      "「{phrase}」标记强制履行要求，排除义务人自行决定是否履行的裁量空间；注意后文 whether/unless 等限制语是否收窄其范围"
    ],
    "prohibition": [
      "「{phrase}」构成禁止性约束：明确划定义务人不得实施的行为边界；需核对禁止是绝对禁止还是仅须事先取得同意",
      "此处「{phrase}」否定特定行为的合同容许性；应检查句末或后文 except、unless 是否设置了同意豁免或例外情形",
      "「{phrase}」设定消极不作为义务，违反时可能触发禁令救济或解除权；注意其修饰的动词范围是否及于关联方或代理人"
    ],
    "authorization": [
      "「{phrase}」授予一方权利或裁量权限而非设定义务：权利方可自行决定是否行使；需核对行使条件、期限与通知方式",
      "此处「{phrase}」表明法律效果取决于权利人的选择，另一方负有相应容忍或不阻碍义务；注意权限是否受 sole discretion 或合理限制",
      "「{phrase}」属于授权性表达，允许特定主体在约定范围内采取行动；应核对授权范围、前置通知及行使程序要求"
    ],
    "condition": [
      "设定主句权利义务发生的前提条件；若「{phrase}」引导的条件未满足，主句法律效果原则上不触发，需核对条件是否已成就或存在豁免",
      "「{phrase}」将主句请求权或义务的生效系于特定事实发生；读者应区分是生效先决条件还是解除条件，并核对举证责任归属",
      "此处由「{phrase}」引入条件状语，限定主句规范只在特定情形适用；注意条件是否成就存在不确定性及满足条件的最后期限"
    ],
    "exception": [
      "「{phrase}」从主句一般规则中划出例外范围：符合例外情形时主句规则不适用；需核对例外事由是否成立及是否涵盖本案事实",
      "此处「{phrase}」限缩前句规则的普遍适用性，将特定情形排除在外；注意例外条款通常从严解释，主张例外一方常负举证责任",
      "「{phrase}」引导但书或例外事由，修正了主句表面上的绝对表述；应检查例外列举是穷尽式（exclusive）还是非穷尽式（including）"
    ],
    "limitation": [
      "「{phrase}」对主句权利、责任或时间范围施加限制：即便主句效果成立，其规模或边界仍受此处约束；需核对上限金额、比例或期限",
      "此处「{phrase}」收窄前句规范的适用范围或强度，而非完全否定其效力；应核对限制条件与责任上限、除外责任如何叠加",
      "「{phrase}」属于限制性修饰，决定权利行使或责任承担的程度边界；注意“在……范围内限制”与“全部排除”在法律效果上的区别"
    ],
    "reservation": [
      "「{phrase}」为权利保留标记：表明一方作出本句约定或让步时并未放弃后接权利；需核对所保留权利的具体范围与行使条件",
      "此处「{phrase}」防止本句条款被解释为默示放弃权利或救济；读者应结合保留对象判断是否影响其他条款的适用",
      "「{phrase}」明确划出不受当前约定影响的既有权利或法律地位；注意保留条款能否对抗合同整体目的或后文相反约定"
    ],
    "consequence": [
      "「{phrase}」连接前提事实与法律后果：主句规定的救济、赔偿或解除效果因前因成立而发生；需核对后果范围是否受其他限责条款约束",
      "此处「{phrase}」引导结果分句，说明特定行为或事件触发何种责任或权利变动；注意后果是自动发生还是须经通知、催告或裁判",
      "「{phrase}」标示法律效果的承接关系，将前句事实转化为可主张的救济或责任；读者应核对救济类型是金钱赔偿还是合同解除"
    ],
    "cause": [
      "「{phrase}」引导原因依据：解释主句权利义务或裁判结论为何成立，而非设定独立条件；需核对原因事实是否已被证明或承认",
      "此处「{phrase}」说明因果或法律依据链条，支撑主句结论的说服力；注意原因陈述是否同时构成合同保证或独立义务",
      "「{phrase}」揭示主句规范或裁判主文的正当化基础，帮助定位义务来源；翻译时宜体现“由于/鉴于”而非误读为单纯时间先后"
    ],
    "contrast": [
      "「{phrase}」构成对比或转折关系：突出后接规则与前句原则的差异或优先地位；需核对前后两句适用范围是否冲突及哪一句优先适用",
      "此处「{phrase}」纠正或限制读者对前句的惯性预期，将法律重心移至转折后内容；判断合同权利义务时应重点分析后句限定",
      "「{phrase}」标示前后两句法律评价的对立或补充关系；注意转折是否引入例外、优先顺位，还是仅作客观事实比较"
    ],
    "concession": [
      "「{phrase}」为让步标记：承认某一不利或相反事实存在，但主张主句结论仍然成立；需核对让步是否构成事实自认及后句抗辩理由",
      "此处「{phrase}」先承认对方观点的局部合理性，再限定其对最终结论的影响；注意让步范围是否仅限于程序事项而非实体权利",
      "「{phrase}」引出“尽管……”结构，削弱被让步事实对主句结果的推翻力；翻译时应完整保留让步与主句之间的转折逻辑"
    ],
    "prospective": [
      "「{phrase}」标示面向将来的义务或法律效果：约束的是未来期间的履行行为而非既往事实；需核对生效时点、持续期限与提前终止条件",
      "此处「{phrase}」将权利义务指向未来发生的阶段或事件，常用于陈述未来承诺或预期安排；注意其与已发生违约责任的区分",
      "「{phrase}」指向未来履行或效力发生的时间维度；阅读时应核对生效条件、期间起算点及与违约救济条款的衔接"
    ],
    "legal_fiction": [
      "「{phrase}」构成法律拟制：要求将某一事实或状态视为法律上的真实来处理，不论实际是否如此；需核对拟制后果是否可被反证推翻",
      "此处「{phrase}」以“视为”方式确定法律效果，如视为收到通知或视为同意；注意拟制一旦发生即产生确定法律后果，不宜理解为推测",
      "「{phrase}」直接设定法律上的等同状态，使当事人按拟制后的状态承担权利义务；需核对其适用范围是否限于本条特定目的"
    ]
  };

  function buildEffectText(kind, phrase, seqIndex) {
    var list = EFFECT_TEMPLATES[kind];
    var p = (phrase && String(phrase).trim()) || "该标记";
    if (!list || !list.length) {
      return "此处标记「" + p + "」影响主句法律效果的适用范围或成立条件；请结合其引导的从句或修饰对象核对具体约束";
    }
    var idx = 0;
    if (typeof seqIndex === "number" && isFinite(seqIndex)) {
      idx = Math.abs(Math.floor(seqIndex)) % list.length;
    } else {
      var h = 0;
      for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) >>> 0;
      idx = h % list.length;
    }
    return list[idx].split("{phrase}").join(p);
  }

  function detectLogic(text, structure, hits, targetKind) {
    var explicit = [], cautions = [];
    var chainLabels = {
      condition: "前提条件", exception: "例外排除", concession: "优先或排除规则", limitation: "适用范围限定",
      reservation: "权利保留", prohibition: "禁止性要求", contrast: "对比限定", cause: "因果事由",
      obligation: "强制义务", authorization: "权利或裁量", prospective: "将来安排", legal_fiction: "法律拟制", consequence: "法律后果"
    };
    hits.forEach(function (h) {
      if (["condition", "exception", "concession", "limitation", "reservation", "prohibition", "contrast", "cause"].indexOf(h.kind) >= 0) {
        var clause = clauseSpan(text, h.start, 220, "adverbial");
        var subj = extractSubjectOf(text, h.start, Math.min(text.length, h.start + 100));
        var pk = h.phrase.toLowerCase().replace(/\s+/g, " ").trim();
        var eff = SPECIFIC_EFFECT[pk] || buildEffectText(h.kind, h.phrase, explicit.length);
        explicit.push({ kind: h.kind, label: h.label, phrase: h.phrase, evidence: clause.slice(0, 200),
          subject: subj, effect: eff, _pos: h.start });
      }
    });
    MODALS.forEach(function (m) {
      var mt = new RegExp(m.re.source, "gi"), first = mt.exec(text);
      if (!first) return;
      var seg = clauseSpan(text, first.index, 200);
      var pk = first[0].toLowerCase();
      var eff = SPECIFIC_EFFECT[pk] || buildEffectText(m.kind, first[0], explicit.length);
      explicit.push({ kind: m.kind, label: m.label, phrase: first[0], evidence: seg.slice(0, 200),
        subject: extractSubjectOf(text, first.index, Math.min(text.length, first.index + 110)), effect: eff, _pos: first.index });
    });
    var seen = {}, dedup = [];
    explicit.forEach(function (e) {
      var k = e.kind + "|" + e.phrase.toLowerCase();
      if (seen[k]) return;
      seen[k] = true; dedup.push(e);
    });
    dedup.sort(function (a, b) { return a._pos - b._pos; });

    var inferred = [];
    if (dedup.some(function (e) { return e.kind === "condition"; })) {
      inferred.push({ label: "条件未成就时的效果需结合上下文判断",
        note: "原文以条件连接词设定前提；通常条件不成就时主句对应义务或拟制不触发，但是否存在替代条件、豁免或例外须核对同条其他款项。" });
    }
    if (dedup.some(function (e) { return e.kind === "exception" || e.kind === "concession"; })) {
      inferred.push({ label: "例外/让步与一般规则的优先关系需结合上下文判断",
        note: "原文存在例外或排除相反规定的措辞；其与同文件其他条款的效力层级（优先适用还是仅特定目的适用）不能仅凭本句确定。" });
    }
    if (dedup.some(function (e) { return e.kind === "legal_fiction"; })) {
      inferred.push({ label: "法律拟制的适用范围需结合上下文判断",
        note: "deemed 产生的视同效果通常限于句中所指目的（如税务、股份数量），不可当然扩展到公司法或合同其他事项。" });
    }
    if (/\bshall\b/.test(text) && !/\bshall\s+not\b/i.test(text)) {
      cautions.push("shall 在合同中通常表示强制义务，但在条约或特定定义条款中可能仅表述将来安排；须结合文件类型与定义判断。");
    }
    if (/\bunless\b/.test(text)) cautions.push("unless 引导否定条件，语法上等价于 if ... not，但语义上常承担“例外/但书”功能，勿与 except 的排除对象混同。");
    if (/\bnotwithstanding\b/i.test(text)) cautions.push("notwithstanding 的排除范围可能覆盖整条或仅邻近主句，需结合上下文与条款编号核对。");
    if (/\bin\s+no\s+event\b/i.test(text)) cautions.push("in no event 属绝对排除措辞，但仍应核对后文是否对故意、欺诈或法定不可免责责任另有规定。");

    var steps = [], lastStep = "";
    dedup.slice(0, 10).forEach(function (e) {
      var st = chainLabels[e.kind] || e.label;
      if (st !== lastStep && steps.indexOf(st) < 0) { steps.push(st); lastStep = st; }
    });
    var chainZh = steps.length
      ? (targetKind === "fragment" ? "该片段按原文顺序涉及：" : "按原文顺序的作用链条：") + steps.join(" → ") + "（各环节对应的具体措辞见下方「文本明确表达」）"
      : (targetKind === "fragment" ? "该片段未含条件或情态连接标记，其作用取决于所修饰的主句动作" : "本句未检出条件或例外连接词，核心法律关系由主句谓语「" + (structure.mainVerb || "核心动作词") + "」直接表达");

    var outExp = dedup.slice(0, 10).map(function (e) {
      var o = {}; Object.keys(e).forEach(function (k) { if (k !== "_pos") o[k] = e[k]; });
      return o;
    });
    return { chainZh: chainZh, explicit: outExp, inferred: inferred, cautions: cautions };
  }

  function buildStudy(text, structure, logic, terms, targetKind) {
    var isFrag = targetKind === "fragment" || !structure.mainVerb;
    var paraphrase = [], questions = [], misreading = [];
    terms.slice(0, 4).forEach(function (t) {
      var rep = {
        "provided that": "on condition that", "notwithstanding": "despite / even if",
        "subject to": "conditional upon / governed by", "pursuant to": "in accordance with",
        "in no event": "under no circumstances", "for the purpose of": "for purposes of",
        "without prejudice to": "without affecting", "shall not be liable for": "is excluded from liability for"
      }[t.phrase.toLowerCase()];
      if (rep) paraphrase.push({ from: t.phrase, to: rep, note: "为同义或近义替换；在合同中替换前须人工核对效力与适用法差异。" });
    });
    var cond = logic.explicit.filter(function (e) { return e.kind === "condition" || e.kind === "exception"; })[0];
    if (cond) {
      questions.push({ q: "原文以「" + cond.phrase + "」设定" + cond.label + "，该标记修饰的是主句整体还是邻近分句？",
        hint: "对照「分层阅读」中的从句边界与主句谓语，确认条件成就前后的法律效果差异。" });
    }
    var obl = logic.explicit.filter(function (e) { return e.kind === "obligation" || e.kind === "prohibition" || e.kind === "authorization" || e.kind === "consequence"; })[0];
    if (obl) {
      questions.push({ q: "「" + obl.phrase + "」对应的义务主体与行为对象分别是什么？属于" + obl.label + "还是" + (obl.kind === "authorization" ? "强制义务" : "授权/裁量") + "？",
        hint: isFrag ? "结合原文上下文所在主句核对「" + (structure.mainVerb || "谓语") + "」附近的主体与对象，注意片段可能仅修饰主句的一部分。" : "回到主句主干「" + structure.mainVerb + "」附近，核对主语与宾语，避免把条件从句中的主体误当义务主体。" });
    }
    if (structure.layers.some(function (l) { return l.kind === "relative"; })) {
      var rel = structure.layers.filter(function (l) { return l.kind === "relative"; })[0];
      questions.push({ q: "关系词「" + rel.marker + "」引导的从句修饰哪个先行词？改变挂靠对象会如何改变权利义务范围？",
        hint: rel.antecedent ? ("就近提示为「" + rel.antecedent + "」；请结合语义核实。") : "需结合上下文与语义核实先行词。" });
    }
    if (!questions.length) {
      if (isFrag) questions.push({ q: "该片段的核心法律术语或动作词是什么？它与条款主句之间可能是什么修饰或条件关系？",
        hint: "需结合原文上下文确认该片段修饰或限定的主句成分；片段本身不构成完整主谓句。" });
      else questions.push({ q: "本句的主语与谓语分别是什么？核心法律效果由哪个词触发？",
        hint: "对照上方句子主干，先定位限定动词，再核对情态或结果表达。" });
    }
    if (/\bincluding\b/i.test(text)) misreading.push("including 通常为非穷尽列举：未列入该项不等于当然排除，须看是否另有 excluding 或排他措辞。");
    if (/\bshall\b/i.test(text)) misreading.push("勿将 shall 一律机械译作“必须”：需区分强制义务、约定后果与条约中的将来表述。");
    if (/\bsubject\s+to\b/i.test(text)) misreading.push("subject to 可能表示“受制于/以……为前提”，也可能作后置定语“以……为条件的”，修饰对象需核对。");
    if (/\bnotwithstanding\b/i.test(text)) misreading.push("notwithstanding 不只是让步连词，在合同中常起排除其他条款适用的优先效力。");
    if (!misreading.length) misreading.push("避免脱离上下文把单个连接词的含义绝对化；先确认修饰边界，再判断法律效果。");
    var migration = /treaty|convention|article|state|international/i.test(text)
      ? "条约条款常将定义、条件、例外与义务压缩于单句；迁移时可先圈出 shall / subject to / except，再定位义务主体与适用条件。"
      : /court|held|found|appeal|judgment|plaintiff|defendant/i.test(text)
        ? "判决长难句常把事实、理由与结论嵌套于主从结构；迁移时先分离 holding 所在主句，再把从句归入事实或理由。"
        : "合同长句常把义务与责任限制嵌套在同一句；迁移时先标出条件与例外，再定位主句的 shall / shall not 与责任主体。";
    return { paraphrase: paraphrase, questions: questions, misreading: misreading, migration: migration };
  }

  function complexityOf(text, structure) {
    var words = countWords(text);
    var subs = Math.max(0, structure.layers.length - 1);
    var score = Math.min(100, Math.round(words / 2.2 + subs * 11 + (/\b(?:notwithstanding|provided|subject\s+to|deemed)\b/i.test(text) ? 12 : 0)));
    return { words: words, subordinateCount: subs, score: score,
      level: score >= 58 ? "complex" : (score >= 28 ? "moderate" : "simple") };
  }

  var KIND_GIST = {
    prohibition: "排除或禁止特定行为、责任或主张",
    obligation: "设定强制义务或履约要求",
    authorization: "授予权利或裁量空间",
    prospective: "约定将来效力或预期后果",
    legal_fiction: "确立法律拟制效果（视为某状态成立）",
    consequence: "规定责任、赔偿、终止等法律后果",
    condition: "设定适用前提或触发条件",
    exception: "规定例外或排除适用范围",
    concession: "排除相反规定或弱化不利事实影响",
    limitation: "限定权利义务或责任的适用范围",
    reservation: "保留既有权利不因本约定受损",
    cause: "说明法律效果的事实原因"
  };

  function buildLocalGist(src, structure, logic, terms, targetKind) {
    var GIST_PHRASE = {
      prohibition: "排除或禁止特定行为与责任",
      obligation: "设定须履行的强制义务",
      authorization: "赋予权利或裁量空间",
      prospective: "约定将来发生效力或预期后果",
      legal_fiction: "以法律拟制方式确立特定法律状态",
      consequence: "明确违约或特定事件引发的法律后果",
      condition: "以特定前提条件的成就作为适用前提",
      exception: "规定一般规则的例外或排除情形",
      concession: "优先适用本句规则以排除相反约定的影响",
      limitation: "将权利义务的适用范围限定于特定条件之内",
      reservation: "保留既有权利不因本句约定而受到损害",
      cause: "说明产生特定法律后果的事实或法律依据"
    };
    var parts = [], seen = {};
    (logic.explicit || []).forEach(function (e) {
      var zh = GIST_PHRASE[e.kind];
      if (zh && !seen[zh] && parts.length < 2) { seen[zh] = true; parts.push(zh); }
    });
    var termLabels = [], tSeen = {};
    (terms || []).forEach(function (t) {
      var zh = String(t.legalZh || "").split("/")[0].split("（")[0].split(";")[0].replace(/；.*$/, "").trim();
      if (zh && t.category !== "法律文书通用" && !/[A-Za-z]/.test(zh) && zh.length <= 10 && !/…|\.\.\.|是$|^不|^但|^须/.test(zh) && !tSeen[zh] && termLabels.length < 2) {
        tSeen[zh] = true; termLabels.push(zh);
      }
    });
    if (!parts.length && !termLabels.length) {
      if (targetKind === "fragment") return "该选区为局部表达片段，其法律效果取决于所在完整句的主谓关系与条件标记。";
      return "本句以陈述或说明性表述为主，未附加特殊条件、例外或排除标记；具体权利义务指向以主句谓语与句内术语为准。";
    }
    var coreTxt = "";
    if (parts.length && termLabels.length) coreTxt = parts.join("，同时") + "，并围绕「" + termLabels.join("、") + "」界定具体内容";
    else if (parts.length) coreTxt = parts.join("，并") ;
    else coreTxt = "围绕「" + termLabels.join("、") + "」展开具体权利义务安排";
    if (targetKind === "fragment") return "该片段涉及" + coreTxt + "（为选区片段，完整效力结合所在主句判断）。";
    if (targetKind === "paragraph") return "本段主要规定：" + coreTxt + "。";
    return "本句主要规定：" + coreTxt + "。";
  }

  function buildLiteralVsLegal(src, logic, translationSource) {
    if (translationSource !== "none") {
      if (translationSource === "所在段落人工对照译文（非单句逐字译文）") {
        return "当前为所在段落的人工对照译文（非单句逐字译文），仅供段落大意参照；单句精确含义仍须结合原文措辞核对。";
      }
      return "以上译文来自平台既有人工对照语料；法律语境中的实际含义仍须结合定义条款与适用条款确定。";
    }
    var contrasts = [
      ["subject to", "subject to 字面近“使服从于”，法律语境中意为“以……为前提 / 受……约束”，限定其后义务的适用条件。"],
      ["without prejudice to", "without prejudice to 字面为“不损害”，法律上用于保留权利：声明本约定不妨碍另一方既有权利或主张。"],
      ["deemed", "deemed 字面近“被认为”，法律语境是“法律拟制”：即使事实状态不同，也在法律上视为成立并触发相应后果。"],
      ["notwithstanding", "notwithstanding 不仅是普通让步词“尽管”，在合同中常起优先效力：即使存在其他或相反规定，本句约定仍优先适用。"],
      ["provided", "provided that 字面近“被提供”，法律语境是条件/但书引导词，意为“但前提是 / 以……为条件”。"],
      ["liquidated damages", "liquidated damages 字面近“清算的损害赔偿”，法律语境特指“约定违约金”，与实际损害赔偿额的计算方式不同。"],
      ["consequential damages", "consequential damages 字面是“后果性损失”，法律上特指违约间接引发的损失（常含利润损失），区别于直接损失。"],
      ["specific performance", "specific performance 字面是“具体履行”，法律语境指“实际履行”救济（法院命令继续履行合同），而非泛指履行。"],
      ["force majeure", "force majeure 借自法语、字面“优越力量”，法律语境指不可抗力免责事由，具体范围取决于条款列举与适用法。"],
      ["indemnify", "indemnify 区别于普通 compensate：常同时包含赔偿损失与使免受第三方索赔两层义务，须核对后文范围。"],
      ["in no event", "in no event 是强排除措辞（“在任何情况下均不”），但仍须核对条款后文是否对故意、欺诈等法定不可免责情形另作保留。"],
      ["unless", "unless 语法上是 if ... not，法律阅读中常承担“例外/但书”功能；其排除对象需与主句谓语对应。"],
      ["shall", "shall 在合同与条约中通常标示强制义务或约定规范效力，不能简单按日常英语一律译为“将要”。"]
    ];
    for (var i = 0; i < contrasts.length; i++) {
      var kw = contrasts[i][0];
      var re = new RegExp(kw.replace(/\s+/g, "\\s+"), "i");
      if (re.test(src)) return contrasts[i][1];
    }
    return "";
  }

  function analyze(text, opts) {
    opts = opts || {};
    var targetKind = (opts.targetKind === "sentence" || opts.targetKind === "fragment" || opts.targetKind === "paragraph") ? opts.targetKind : "sentence";
    var contextLabel = typeof opts.contextLabel === "string" ? opts.contextLabel : "";
    var src = norm(text);
    if (!src || isBareLabelLocal(src)) return null;
    var hits = collectMarkerHits(src);
    var structure = parseStructure(src, hits, targetKind);
    var defaultVocab = (typeof global !== "undefined" && global.VOCAB_DATA && global.VOCAB_DATA.vocab) ||
      (typeof globalThis !== "undefined" && globalThis.VOCAB_DATA && globalThis.VOCAB_DATA.vocab) || [];
    var terms = findTermMatches(src, opts.vocabList || defaultVocab, opts.extraLexicon || null);
    var grammar = detectGrammar(src, structure, hits, targetKind);
    var logic = detectLogic(src, structure, hits, targetKind);
    var study = buildStudy(src, structure, logic, terms, targetKind);
    var translation = "", translationSource = "none";
    // 人工长难句译文仅在规范化后与原文严格相等时引用；仅子串/包含关系一律不得冒充本句译文
    if (opts.corpus && opts.corpus.translationZh && opts.corpus.sentenceEn && normLSLocal(opts.corpus.sentenceEn) === normLSLocal(src)) {
      translation = String(opts.corpus.translationZh);
      translationSource = opts.corpus.translationSource ? String(opts.corpus.translationSource) : "平台人工长难句对照译文";
    } else if (opts.paraTranslation) {
      translation = String(opts.paraTranslation);
      translationSource = "所在段落人工对照译文（非单句逐字译文）";
    }
    var gist = buildLocalGist(src, structure, logic, terms, targetKind);
    var literalVsLegal = buildLiteralVsLegal(src, logic, translationSource);
    return {
      source: "local_rule",
      input: src,
      targetKind: targetKind,
      contextLabel: contextLabel,
      complexity: complexityOf(src, structure),
      layers: {
        core: { translation: translation, translationSource: translationSource, gist: gist,
          literalVsLegal: literalVsLegal },
        structure: { mainClause: structure.mainText, skeleton: structure.skeleton, mainVerb: structure.mainVerb,
          layers: structure.layers, modifiers: structure.modifiers, uncertainties: structure.uncertainties },
        grammar: grammar,
        terms: terms,
        logic: logic,
        study: study
      }
    };
  }

  // 云端六层结构化返回 → 归一化为与本地一致的展示结构（不伪造缺失字段）
  function normalizeCloud(data, rawText) {
    if (!data || typeof data !== "object") return null;
    var c = data.core_meaning || {}, s = data.structure || {}, l = data.legal_logic || {}, st = data.study || {};
    function arr(x) { return Array.isArray(x) ? x : []; }
    var layers = arr(s.hierarchical_layers).map(function (x, i) {
      return { depth: Number(x.depth) || (i === 0 ? 0 : 1), kind: String(x.type || "layer"),
        typeZh: String(x.type_zh || x.type || "结构层"), text: String(x.text || ""),
        marker: String(x.marker || ""), role: String(x.role_zh || x.role || "") };
    });
    if (!layers.length && s.main_clause) layers = [{ depth: 0, kind: "main", typeZh: "主句", text: String(s.main_clause), role: "" }];
    return {
      source: "cloud_model", input: norm(rawText),
      complexity: { words: countWords(rawText), subordinateCount: Math.max(0, layers.length - 1), score: 0, level: "" },
      layers: {
        core: { translation: String(c.translation || ""), translationSource: "云端模型生成 · 请核对原文",
          gist: String(c.legal_gist || ""), literalVsLegal: String(c.literal_vs_legal || "") },
        structure: { mainClause: String(s.main_clause || ""), skeleton: String(s.skeleton || ""), mainVerb: "",
          layers: layers, modifiers: arr(s.modifiers).map(function (m) { return { text: String(m.text || ""), kind: String(m.kind_zh || m.kind || "") }; }),
          uncertainties: arr(s.uncertainties).map(function (u) { return String(u || ""); }) },
        grammar: arr(data.grammar_notes).map(function (g) { return { title: String(g.title || "语法难点"), phrase: String(g.phrase || ""), note: String(g.note_zh || g.note || "") }; }),
        terms: arr(data.terms).map(function (t) { return { phrase: String(t.term || t.phrase || ""), pos: String(t.pos || ""), legalZh: String(t.legal_zh || ""),
          category: String(t.category || ""), note: String(t.context_note_zh || t.note || ""), plainVsLegal: String(t.plain_vs_legal_zh || "") }; }),
        logic: { chainZh: String(l.chain_zh || ""),
          explicit: arr(l.explicit).map(function (e) { return { kind: String(e.kind || ""), label: String(e.label_zh || e.label || ""),
            phrase: String(e.phrase || ""), evidence: String(e.evidence || ""), subject: String(e.subject || ""), effect: String(e.effect_zh || e.effect || "") }; }),
          inferred: arr(l.inferred_requires_context).map(function (e) { return { label: String(e.label_zh || e.label || ""), note: String(e.note_zh || e.note || "") }; }),
          cautions: arr(l.cautions).map(function (x) { return String(x || ""); }) },
        study: { paraphrase: arr(st.paraphrase).map(function (p) { return { from: String(p.from || ""), to: String(p.to || ""), note: String(p.note_zh || "") }; }),
          questions: arr(st.questions).map(function (q) { return { q: String(q.question_zh || q.q || ""), hint: String(q.hint_zh || q.hint || "") }; }),
          misreading: arr(st.misreading).map(function (x) { return String(x || ""); }),
          migration: String(st.migration_zh || st.migration || "") }
      }
    };
  }

  global.LECloseReading = {
    analyze: analyze,
    normalizeCloud: normalizeCloud,
    collectMarkerHits: collectMarkerHits,
    findTermMatches: findTermMatches,
    buildEffectText: buildEffectText,
    EFFECT_TEMPLATES: EFFECT_TEMPLATES,
    PHRASE_LEX: PHRASE_LEX
  };
})(typeof window !== "undefined" ? window : globalThis);
