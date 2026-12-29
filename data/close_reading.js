/* LegalEase 法律英语智能精读引擎（本地规则层）
 * 依据真实输入句子做结构切分、修饰关系、术语识别、法律逻辑与迁移训练推导；
 * 不按句子查表输出固定答案，不虚构原文不存在的语法结构或法律效果。
 * 核心译文仅在有平台人工对照语料时原样引用；否则如实标注并提供结构直译辅助，不伪装机器译文。
 */
(function (global) {
  "use strict";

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
  var FINITE_VERB = /\b(?:shall|may|must|will|would|could|should|is|are|was|were|has|have|had|does|do|did|agrees|acknowledges|represents|warrants|covenants|declares|finds|holds|orders|provides|requires|permits|prohibits|terminates|indemnifies|applies|means|includes|excludes|deems|entitles|remains|constitutes|governs|incurs|satisfies|creates|extends)\b/gi;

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

  function findTermMatches(text, vocabList) {
    var found = [], lower = text.toLowerCase();
    PHRASE_LEX.forEach(function (row) {
      var phrase = row[0], idx = lower.indexOf(phrase);
      if (idx >= 0) found.push({ start: idx, end: idx + phrase.length, phrase: text.slice(idx, idx + phrase.length),
        legalZh: row[1], category: row[2], note: row[3], pos: phrase.indexOf(" ") >= 0 ? "phr." : "n./v.", source: "phrase_lex" });
    });
    (vocabList || []).forEach(function (v) {
      if (!v || !v.term) return;
      var t = String(v.term).toLowerCase().trim();
      if (t.length < 4) return;
      var re = new RegExp("\\b" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"), mt;
      while ((mt = re.exec(text)) !== null) {
        found.push({ start: mt.index, end: mt.index + mt[0].length, phrase: mt[0], legalZh: v.zh || "",
          category: v.category || "", pos: v.pos || v.part_of_speech || "", collocations: v.collocations || [], source: "vocab_core" });
      }
    });
    found.sort(function (a, b) { return a.start - b.start || (b.end - b.start) - (a.end - a.start); });
    var out = [], lastEnd = -1;
    found.forEach(function (f) {
      if (f.start >= lastEnd && out.length < 12) { out.push(f); lastEnd = f.end; }
    });
    return out;
  }

  var LIST_CONT = /^\s*(?:and(?:\s*\/)?\s*or|and|or|but|nor|yet|as\s+well\s+as|such\s+as|including|excluding|either|which|who|that|where|when|provided|subject|notwithstanding|unless|if|whereas|however|in\s+no\s+event|to\s+the\s+extent|as\s+in)\b/i;
  var NEW_CLAUSE = /^\s*(?:[A-Z]|the\b|a\b|an\b|he\b|she\b|it\b|they\b|we\b|this\b|these\b|those\b|there\b|such\b|no\b|any\b|each\b|all\b|to\b)/;
  var EMBEDDED_BOUNDARY = /^(?:which|who|that|where|when|provided|unless|if|whereas|subject|notwithstanding|except|save)\b/i;

  function clauseEnd(text, start, maxChars, mode) {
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
        if (mode === "nominal" && /^\s+(?:because|although|whereas|provided\s+that|unless|if|when|where)\b/i.test(tail)) break;
      }
      if (ch === "," && i > start + 10) {
        var next = text.slice(i + 1, i + 46);
        var listCont = LIST_CONT.test(next);
        if (mode === "adverbial") {
          if (EMBEDDED_BOUNDARY.test(next.trim())) break;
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
    while ((vr = vre.exec(seg)) !== null) {
      if (/\bto\s+$/i.test(seg.slice(Math.max(0, vr.index - 8), vr.index))) continue; // 忽略不定式中的 have/be
      vHits.push({ start: vr.index, end: vr.index + vr[0].length, word: vr[0] });
    }
    var modal = vHits.filter(function (v) { return /^(?:shall|may|must|will|would|could|should)$/i.test(v.word); })[0];
    return modal || vHits[0] || null;
  }

  function parseStructure(text, hits) {
    var layers = [{ depth: 0, kind: "main", typeZh: "主句", text: "", marker: "", role: "" }];
    var modifiers = [], uncertainties = [], used = [], layerRows = [];
    hits.forEach(function (h) {
      var isLayer = ["relative", "condition", "exception", "concession", "cause", "contrast", "nominal"].indexOf(h.kind) >= 0;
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
      var mode = h.kind === "relative" ? "relative" : (h.kind === "nominal" ? "nominal" : "adverbial");
      var end = clauseEnd(text, start, 420, mode);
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
      if (row.kind === "relative" && verbStart >= 0 && row.start > verbStart) used.push({ start: row.start, end: row.end });
    });
    var parRe = /\([^)]{6,140}\)/g, pm;
    while ((pm = parRe.exec(text)) !== null) {
      modifiers.push({ text: pm[0], kind: "插入语 / 定义或限定说明", start: pm.index });
    }
    // 按原文精确区间剔除已从属片段，不拼接断词
    var mainText = mainTextFromSpans(text, used);
    if (mainText.length < 16) mainText = text;
    layerRows.forEach(function (row) {
      var copy = {};
      Object.keys(row).forEach(function (k) { if (k !== "start" && k !== "end") copy[k] = row[k]; });
      layers.push(copy);
    });
    layers[0].text = mainText;
    layers[0].role = "剔除已标注的条件、例外、从属与插入成分后的核心命题";

    var mainVerb = findMainVerb(mainText);
    if (!mainVerb) {
      var are = new RegExp(FINITE_VERB.source, "gi"), vr0;
      while ((vr0 = are.exec(text)) !== null) { mainVerb = { word: vr0[0], start: vr0.index }; break; }
      uncertainties.push("未能在主句片段中可靠定位限定谓语动词，句子主干为启发式切分结果，请人工核对。");
    }
    var skeleton = "";
    if (mainVerb) {
      var subj = mainText.slice(0, mainVerb.start).replace(/^[^A-Za-z0-9]+/, "").trim();
      var pred = mainText.slice(mainVerb.start).trim();
      if (subj.length > 110) subj = subj.slice(-110).replace(/^\S+\s+/, "") + "…";
      if (pred.length > 160) pred = pred.slice(0, 160) + "…";
      skeleton = (subj ? "Subject「" + subj + "」" : "Subject（未清晰分离）") +
        " + Predicate「" + pred + "」";
    } else {
      skeleton = "未能可靠分离主谓；请对照原文逐段阅读。";
    }
    if (layers.length > 3) uncertainties.push("本句含 " + (layers.length - 1) + " 处从属/限定结构，存在层级嵌套，建议开启「分层阅读」逐层核对修饰范围。");
    var relCount = hits.filter(function (h) { return h.kind === "relative"; }).length;
    if (relCount >= 2) uncertainties.push("检测到多个关系结构，定语从句的嵌套边界与先行词需结合上下文确认。");
    return { mainText: mainText, skeleton: skeleton, mainVerb: mainVerb ? mainVerb.word : "", layers: layers, modifiers: modifiers.slice(0, 8), uncertainties: uncertainties, used: used };
  }

  function detectGrammar(text, structure, hits) {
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
      var words = text.split(/\s+/).length;
      notes.push({ title: words < 18 ? "句式概览" : "长句结构",
        phrase: structure.mainVerb || "—",
        note: words < 18 ? "本句为主谓结构清晰的简短句，未检出需特别讲解的特殊句式；重点核对模态词与法律术语的语境含义。"
          : "句子较长但未命中需特别讲解的特殊句式；建议按主句与后置修饰成分分段核对，避免把修饰语误读为独立义务。" });
    }
    return notes.slice(0, 6);
  }

  function extractSubjectOf(text, start, end) {
    var seg = text.slice(Math.max(0, start - 120), end).trim();
    var m = seg.match(/\b(?:the|any|each|no|such|all|Executive|Participant|Company|Supplier|Purchaser|Buyer|Seller|Party|Parties|State|States|court|Court|tribunal|claimant|respondent|defendant|plaintiff|licensee|licensor)[A-Za-z0-9 ,'"-]{0,70}/i);
    if (m) return m[0].replace(/[,;:]\s*$/, "").slice(0, 70);
    return "主体需结合上下文确定";
  }

  function detectLogic(text, structure, hits) {
    var explicit = [], cautions = [];
    var chainParts = [];
    hits.forEach(function (h) {
      if (["condition", "exception", "concession", "limitation", "reservation", "prohibition", "contrast", "cause"].indexOf(h.kind) >= 0) {
        var clause = clauseSpan(text, h.start, 220, "adverbial");
        var subj = extractSubjectOf(text, h.start, Math.min(text.length, h.start + 100));
        explicit.push({ kind: h.kind, label: h.label, phrase: h.phrase, evidence: clause.slice(0, 200),
          subject: subj, effect: h.label + "：以原文「" + h.phrase + "」为标记，限定主句适用边界或法律效果" });
        chainParts.push(h.label + "「" + h.phrase + "」");
      }
    });
    MODALS.forEach(function (m) {
      var mt = new RegExp(m.re.source, "gi"), first = mt.exec(text);
      if (!first) return;
      var seg = clauseSpan(text, first.index, 200);
      explicit.push({ kind: m.kind, label: m.label, phrase: first[0], evidence: seg.slice(0, 200),
        subject: extractSubjectOf(text, first.index, Math.min(text.length, first.index + 110)), effect: m.effect });
      chainParts.push(m.label + "「" + first[0] + "」");
    });
    // 去重：同一标记短语出现多次仅按类型保留前若干条
    var seen = {}, dedup = [];
    explicit.forEach(function (e) {
      var k = e.kind + "|" + e.phrase.toLowerCase();
      if (seen[k]) return;
      seen[k] = true; dedup.push(e);
    });
    // 明确文本 vs 需结合上下文判断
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
    if (!cautions.length) cautions.push("法律效果判断以本句明确措辞为限；涉及责任、期限或解除时仍须核对完整条款与适用法。");
    var chainZh = chainParts.length
      ? "原文先后出现：" + chainParts.slice(0, 8).join(" → ") + "；主句核心为「" + structure.mainText.slice(0, 90) + (structure.mainText.length > 90 ? "…" : "") + "」。"
      : "未检出典型条件、例外或情态标记；主句核心为「" + structure.mainText.slice(0, 110) + (structure.mainText.length > 110 ? "…" : "") + "」。";
    return { chainZh: chainZh, explicit: dedup.slice(0, 10), inferred: inferred, cautions: cautions };
  }

  function buildStudy(text, structure, logic, terms) {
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
        hint: "回到主句主干「" + structure.mainVerb + "」附近，核对主语与宾语，避免把条件从句中的主体误当义务主体。" });
    }
    if (structure.layers.some(function (l) { return l.kind === "relative"; })) {
      var rel = structure.layers.filter(function (l) { return l.kind === "relative"; })[0];
      questions.push({ q: "关系词「" + rel.marker + "」引导的从句修饰哪个先行词？改变挂靠对象会如何改变权利义务范围？",
        hint: rel.antecedent ? ("就近提示为「" + rel.antecedent + "」；请结合语义核实。") : "需结合上下文与语义核实先行词。" });
    }
    if (!questions.length) questions.push({ q: "本句的主语与谓语分别是什么？核心法律效果由哪个词触发？",
      hint: "对照上方句子主干，先定位限定动词，再核对情态或结果表达。" });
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
    var words = (text.match(/[A-Za-z0-9'’-]+/g) || []).length;
    var subs = Math.max(0, structure.layers.length - 1);
    var score = Math.min(100, Math.round(words / 2.2 + subs * 11 + (/\b(?:notwithstanding|provided|subject\s+to|deemed)\b/i.test(text) ? 12 : 0)));
    return { words: words, subordinateCount: subs, score: score,
      level: score >= 58 ? "complex" : (score >= 28 ? "moderate" : "simple") };
  }

  function analyze(text, opts) {
    opts = opts || {};
    var src = norm(text);
    if (!src) return null;
    var hits = collectMarkerHits(src);
    var structure = parseStructure(src, hits);
    var terms = findTermMatches(src, opts.vocabList || (global.VOCAB_DATA && global.VOCAB_DATA.vocab) || []);
    var grammar = detectGrammar(src, structure, hits);
    var logic = detectLogic(src, structure, hits);
    var study = buildStudy(src, structure, logic, terms);
    var translation = "", translationSource = "none";
    if (opts.corpus && opts.corpus.translationZh) {
      translation = String(opts.corpus.translationZh);
      translationSource = "平台人工长难句对照译文";
    } else if (opts.paraTranslation) {
      translation = String(opts.paraTranslation);
      translationSource = "所在段落人工对照译文（非单句逐字译文）";
    }
    var gist = "句子主干：" + structure.mainText.slice(0, 120) + (structure.mainText.length > 120 ? "…" : "") +
      (logic.explicit.length ? "；关键法律标记：" + logic.explicit.slice(0, 3).map(function (e) { return e.label + "「" + e.phrase + "」"; }).join("、") : "");
    return {
      source: "local_rule",
      input: src,
      complexity: complexityOf(src, structure),
      layers: {
        core: { translation: translation, translationSource: translationSource, gist: gist,
          literalVsLegal: translationSource === "none"
            ? "本地规则模式不生成未经核验的整句中文译文；以下按主干与法律标记提供结构直译辅助。开启云端模型并经本人确认后可生成完整参考译文。"
            : "以上译文来自平台既有人工对照语料；法律语境中的实际含义仍须结合定义条款与适用条款确定。" },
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
      complexity: { words: (norm(rawText).match(/[A-Za-z0-9'’-]+/g) || []).length, subordinateCount: Math.max(0, layers.length - 1), score: 0, level: "" },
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
    PHRASE_LEX: PHRASE_LEX
  };
})(typeof window !== "undefined" ? window : globalThis);
