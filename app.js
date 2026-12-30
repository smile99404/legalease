// ===== Phase 2 Lexi Local Legal Rules Engine (verbatim from .research/phase2_legal_rules.md) =====
window.LELegalEngines = (function () {
// ===== Block A: 通用工具 =====
var PELocalCommon = (function () {
  function norm(text) {
    return String(text == null ? "" : text)
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\u00a0/g, " ")
      .replace(/[ \t]+/g, " ");
  }
  function normFlat(text) {
    return norm(text).replace(/\s+/g, " ").trim();
  }
  function snip(text, max) {
    var s = normFlat(text);
    return s.length > max ? s.slice(0, max) + "…" : s;
  }
  function findAll(reStr, text, flags) {
    var f = flags || "gi";
    if (f.indexOf("g") < 0) f += "g"; // 强制全局，防止只传 "i" 时 lastIndex 不前进导致死循环
    var re = new RegExp(reStr, f);
    var out = [], m;
    while ((m = re.exec(text)) !== null) {
      out.push({ text: m[0], index: m.index, end: m.index + m[0].length, groups: m.slice(1) });
      if (m[0].length === 0) re.lastIndex = m.index + 1;
    }
    return out;
  }
  // 切分为句/分号级 segment（避免 lookbehind，兼容更多浏览器）；交叉引用的小数点如 Section 2.1 不切
  function segments(text) {
    var s = normFlat(text), parts = [], start = 0, re = /[.;]\s+(?=[A-Z"(\[])|;\s*/g, m;
    while ((m = re.exec(s)) !== null) {
      var piece = s.slice(start, m.index).trim();
      if (piece) parts.push({ text: piece, start: start });
      start = m.index + m[0].length;
    }
    var tail = s.slice(start).trim();
    if (tail) parts.push({ text: tail, start: start });
    return parts;
  }
  function matchAny(reStrs, text, flags) {
    var hits = [];
    (reStrs || []).forEach(function (r) {
      var m = new RegExp(r, flags || "i").exec(text);
      if (m) hits.push(m[0]);
    });
    return hits;
  }
  function test(reStr, text, flags) {
    return new RegExp(reStr, flags || "i").test(text);
  }
  var MONEY_RE = "(?:(?:USD|US\\$|EUR|GBP)\\s*|[$€£]\\s*)((?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?)(?:\\s*(million|billion|thousand))?";
  function moneyVals(segText) {
    var re = new RegExp(MONEY_RE, "gi"), m, out = [];
    while ((m = re.exec(segText)) !== null) {
      var n = parseFloat(m[1].replace(/,/g, ""));
      var mult = m[2] ? (m[2].toLowerCase() === "million" ? 1e6 : m[2].toLowerCase() === "billion" ? 1e9 : 1e3) : 1;
      var cur = m[0].slice(0, m[0].indexOf(m[1])).replace(/\s+/g, " ").trim();
      out.push({ raw: m[0], currency: cur, value: n * mult });
    }
    return out;
  }
  function daysVals(segText) {
    var re = /\b(\d+)\s*(calendar|business)?\s*days\b/gi, m, out = [];
    while ((m = re.exec(segText)) !== null) {
      out.push({ n: parseInt(m[1], 10), kind: m[2] ? m[2].toLowerCase() : "unspecified", raw: m[0] });
    }
    return out;
  }
  function durationDays(segText) {
    // 仅用于保修期等明确时长（month=30/year=365 近似折算并标 approx）
    var re = /\b(\d+)\s*(days?|months?|years?)\b/gi, m, out = [];
    while ((m = re.exec(segText)) !== null) {
      var n = parseInt(m[1], 10), u = m[2].toLowerCase();
      var factor = u.charAt(0) === "d" ? 1 : (u.charAt(0) === "m" ? 30 : 365);
      out.push({ raw: m[0], approxDays: n * factor, exactDays: factor === 1, unit: u });
    }
    return out;
  }
  function hasOverlap(a1, a2, b1, b2) { return a1 < b2 && b1 < a2; }
  return {
    norm: norm, normFlat: normFlat, snip: snip, findAll: findAll, segments: segments,
    matchAny: matchAny, test: test, moneyVals: moneyVals, daysVals: daysVals,
    durationDays: durationDays, hasOverlap: hasOverlap, MONEY_RE: MONEY_RE
  };
})();


// ===== Block B: Part 1 十个维度规则配置与比较引擎 =====
var PEClauseRules = [
  {
    id: "liability_cap", nameZh: "责任上限", enName: "Limitation of Liability / Aggregate Cap",
    relatedTopicIds: ["limitation-liability"],
    matchPatterns: [
      "\\blimitation of liability\\b",
      "\\b(?:aggregate|total|maximum|overall)\\s+(?:liability|liabilities)\\b",
      "\\bliability\\s+(?:shall\\s+not\\s+exceed|shall\\s+in\\s+no\\s+event\\s+exceed|is\\s+limited\\s+to|shall\\s+be\\s+limited\\s+to)\\b",
      "\\bin\\s+no\\s+event\\s+shall\\b[^.;]{0,120}?\\b(?:exceed|liable|liability)\\b"
    ],
    signals: {
      uncapped: "\\bunlimited\\b|\\bnot\\s+subject\\s+to\\s+any\\s+(?:limitation|cap|limitation\\s+of\\s+liability)",
      aggregate: "\\bin\\s+the\\s+aggregate\\b|\\baggregate\\s+liability\\b",
      perClaim: "\\bper\\s+(?:claim|occurrence|event)\\b",
      broadCarve: "\\bany\\s+(?:and\\s+all\\s+)?breach\\b[^.;]{0,40}\\bnot\\s+(?:subject|apply)|\\bnot\\s+subject\\s+to\\b[^.;]{0,40}\\bany\\s+(?:and\\s+all\\s+)?breach",
      carveCtx: "\\b(?:except|notwithstanding|subject\\s+to|shall\\s+not\\s+apply\\s+to|excluded\\s+from)\\b"
    },
    carveTerms: [
      ["fraud", "\\bfraud\\b"], ["gross_negligence", "\\bgross\\s+negligence\\b"],
      ["willful_misconduct", "\\b(?:willful|wilful)\\s+misconduct\\b"],
      ["confidentiality", "\\b(?:breach\\s+of\\s+)?confidentiality\\b"],
      ["ip", "\\b(?:intellectual\\s+property|IP)\\s+(?:infringement\\s+)?(?:claims?\\s+)?"],
      ["indemnity", "\\bindemnif(?:y|ication|ications|ied)\\s+obligations\\b|\\bindemnification\\b"],
      ["injury", "\\bdeath\\s+or\\s+personal\\s+injury\\b"]
    ],
    riskTemplateZh: "相较基准文本 A，对照文本 B 的责任上限{capChange}（{baseCap} → {targetCap}），{directionDesc}；请同步核对例外清单及赔偿义务是否被排除在上限之外。",
    suggestions: [
      { en: "Subject to the carve-outs set forth in Section [X], each party's total aggregate liability arising out of or relating to this Agreement shall not exceed the fees actually paid or payable to the Supplier under this Agreement during the [twelve (12)] months immediately preceding the event giving rise to liability.",
        zh: "把 cap 绑定明确基数（责任事件前 12 个月已付/应付费用）并双向适用，避免只写数字却未写费用期间口径。" },
      { en: "Nothing in this Section [X] shall limit or exclude either party's liability for fraud, fraudulent misrepresentation, gross negligence or willful misconduct, or for death or personal injury caused by its negligence.",
        zh: "用独立但书保留欺诈、重大过失、故意不当行为等底线例外，避免一切违约不封顶架空 cap；术语含义依准据法核对。" }
    ]
  },
  {
    id: "consequential_damages", nameZh: "间接损失排除", enName: "Consequential / Indirect Damages Waiver",
    relatedTopicIds: ["limitation-liability"],
    matchPatterns: [
      "\\bconsequential damages\\b",
      "\\b(?:indirect|special|incidental|punitive|exemplary) damages\\b",
      "\\b(?:lost profits|loss of profits|loss of revenue|loss of data|loss of goodwill)\\b",
      "\\b(?:waive[sd]?|disclaim(?:s|ed)?|exclude[sd]?|not\\s+be\\s+liable\\s+for|not\\s+liable\\s+for)\\b[^.;]{0,120}\\b(?:consequential|indirect|special|punitive)"
    ],
    signals: {
      exclusion: "\\b(?:waive[sd]?|disclaim(?:s|ed)?|exclude[sd]?|shall\\s+not\\s+be\\s+liable|not\\s+liable|under\\s+no\\s+circumstances[^.;]{0,20}liable)\\b",
      affirmativeLiability: "\\bshall\\s+be\\s+liable\\s+for\\b[^.;]{0,60}\\b(?:consequential|indirect|all\\s+damages)",
      mutual: "\\b(?:neither\\s+party|either\\s+party|both\\s+parties|each\\s+party|in\\s+no\\s+event\\s+shall\\s+either\\s+party)\\b",
      carveCtx: "\\b(?:except|provided\\s+that|not\\s+apply\\s+to|shall\\s+not\\s+apply)\\b"
    },
    lossTerms: [
      ["consequential", "\\bconsequential\\s+damages\\b"], ["indirect", "\\bindirect\\s+damages\\b"],
      ["special", "\\bspecial\\s+damages\\b"], ["punitive", "\\b(?:punitive|exemplary)\\s+damages\\b"],
      ["lost_profits", "\\b(?:lost\\s+profits|loss\\s+of\\s+(?:anticipated\\s+)?profits)\\b"],
      ["revenue", "\\bloss\\s+of\\s+revenue\\b"], ["data", "\\bloss\\s+of\\s+data\\b"], ["goodwill", "\\bloss\\s+of\\s+goodwill\\b"]
    ],
    carveTerms: [
      ["confidentiality", "\\bconfidentiality\\b"], ["indemnity", "\\bindemnif\\w+\\b"],
      ["ip", "\\bintellectual\\s+property\\b"], ["gross_negligence", "\\bgross\\s+negligence\\b"],
      ["fraud_or_willful", "\\b(?:fraud|willful|wilful)\\b"]
    ],
    riskTemplateZh: "相较基准文本 A，对照文本 B 的间接损失排除{exclChange}（相互性：{mutualDesc}；覆盖范围与例外：{scopeDesc}），{directionDesc}。",
    suggestions: [
      { en: "Subject to the exceptions expressly set out below, neither party shall be liable to the other for any indirect, incidental, special, punitive or consequential damages, or for loss of anticipated profits, goodwill or data, arising out of or relating to this Agreement.",
        zh: "用 neither party 明确双向排除并点名 lost profits 等具体损失，减少 consequential 外延分歧。" },
      { en: "The exclusions in Section [X] shall not apply to a party's indemnification obligations for third-party intellectual property claims or to losses caused by its gross negligence, fraud or willful misconduct.",
        zh: "明确第三方 IP 索赔赔偿或重大过失是否不受间接损失豁免限制；若保护义务方则应收窄例外。" }
    ]
  },
  {
    id: "indemnification", nameZh: "赔偿与抗辩", enName: "Indemnification / Hold Harmless / Defend",
    relatedTopicIds: ["indemnity"],
    matchPatterns: [
      "\\bindemnif(?:y|ies|ied|ication|ications)\\b",
      "\\bhold\\s+harmless\\b",
      "\\bdefend\\b[^.;]{0,30}\\b(?:against|from)\\b"
    ],
    weakPatterns: ["\\bthird[- ]party\\s+claims?\\b"],
    signals: {
      mutual: "\\beach\\s+party\\s+shall\\s+indemnify\\b|\\bmutual(?:ly)?\\s+indemnif\\w+",
      thirdPartyOnly: "\\bthird[- ]party\\s+claims\\b",
      broadClaims: "\\bany\\s+and\\s+all\\s+(?:claims|losses)\\b|\\ball\\s+claims\\b",
      fees: "\\battorneys'?\\s+fees\\b|\\blegal\\s+costs\\b",
      causBroad: "\\b(?:arising\\s+out\\s+of\\s+or\\s+relating\\s+to|in\\s+any\\s+way\\s+arising|in\\s+connection\\s+with)\\b",
      causNarrow: "\\b(?:solely|directly)\\s+(?:caused|resulting)\\s+(?:by|from)\\b|\\bto\\s+the\\s+extent\\s+(?:arising|caused|attributable)",
      notice: "\\b(?:prompt\\s+written\\s+notice|written\\s+notice\\s+within\\s+\\d+\\s+days|timely\\s+written\\s+notice)\\b",
      control: "\\b(?:control|conduct)\\s+of\\s+(?:the\\s+)?defen[cs]e\\b",
      consentReasonable: "\\bnot\\s+to\\s+be\\s+unreasonably\\s+withheld\\b",
      consentSole: "\\b(?:consent|approval)\\s+(?:in|at)\\s+its\\s+sole\\s+discretion\\b",
      outsideCap: "\\bindemnif\\w+[^.;]{0,80}\\bnot\\s+subject\\s+to\\b[^.;]{0,50}\\b(?:limit|cap|limitation)"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的赔偿条款{scopeChange}（范围：{claimScopeDesc}；因果限制：{causationDesc}；通知与和解：{procedureDesc}），{directionDesc}。",
    suggestions: [
      { en: "Indemnitor shall indemnify, defend and hold harmless Indemnitee from and against third-party claims, liabilities, damages and reasonable attorneys' fees to the extent arising out of [the specific cause], provided that Indemnitee gives Indemnitor prompt written notice of such claim.",
        zh: "用 to the extent 限定因果与比例，以 provided that 把及时书面通知设为触发条件；替换已定义当事人称谓。" },
      { en: "Indemnitor shall have the right to control the defense and settlement of a third-party claim, provided that it shall not settle or compromise any claim in a manner that imposes non-indemnified liability or non-monetary obligations on Indemnitee without Indemnitee's prior written consent, such consent not to be unreasonably withheld.",
        zh: "区分抗辩控制权与和解同意权，未获赔偿的责任或非金钱义务和解须被赔偿人同意且不得无理拒绝。" }
    ]
  },
  {
    id: "termination_suspension", nameZh: "单方终止/中止权", enName: "Unilateral Termination / Suspension",
    relatedTopicIds: ["termination"],
    matchPatterns: [
      "\\bterminate[sd]?\\b[^.;]{0,40}\\bfor\\s+(?:convenience|cause)",
      "\\btermination\\s+for\\s+(?:convenience|cause)",
      "\\b(?:may|shall\\s+have\\s+the\\s+right\\s+to|has\\s+the\\s+right\\s+to|can)\\s+(?:terminate|suspend)\\b",
      "\\bterminate\\s+(?:this\\s+Agreement\\s+)?(?:at\\s+any\\s+time|without\\s+(?:any\\s+)?cause|in\\s+its\\s+(?:sole\\s+)?discretion)\\b"
    ],
    signals: {
      convenience: "\\bfor\\s+convenience\\b|\\bwithout\\s+(?:any\\s+)?cause\\b",
      materialBreach: "\\bmaterial\\s+breach\\b",
      anyBreach: "\\bany\\s+breach\\b|\\bbreach\\s+of\\s+any\\b",
      soleDiscretion: "\\b(?:in\\s+its\\s+)?sole\\s+discretion\\b",
      reasonable: "\\b(?:acting\\s+)?reasonabl\\w+",
      mutual: "\\beither\\s+party\\b|\\bboth\\s+parties\\b",
      immediately: "\\bimmediately\\b|\\bwith\\s+immediate\\s+effect\\b",
      noNotice: "\\bwithout\\s+(?:prior\\s+)?(?:written\\s+)?notice\\b",
      suspend: "\\bsuspend(?:s|ed|sion)?\\b"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的终止/中止权{changeDesc}（触发：{triggerDesc}；通知：{noticeDesc}；主体：{holderDesc}），{directionDesc}。",
    suggestions: [
      { en: "Either party may terminate this Agreement for convenience upon not less than [thirty (30)] days' prior written notice to the other party, and such termination shall not relieve either party of payment obligations accrued prior to the effective date of termination.",
        zh: "任意终止权宜双向对等并设最短通知期，同时保留终止前已累积付款义务。" },
      { en: "A non-breaching party may terminate this Agreement for cause only if the other party commits a material breach of this Agreement and fails to cure such breach within [thirty (30)] days after receiving written notice describing the breach in reasonable detail.",
        zh: "把因故终止锁定在 material breach 并要求书面说明与充分补救期，联动修改维度 5。" }
    ]
  },
  {
    id: "cure_period_time", nameZh: "履行期限与补救宽限期", enName: "Cure Period / Time for Performance",
    relatedTopicIds: ["termination"],
    matchPatterns: [
      "\\bcure\\s+period\\b|\\bperiod\\s+to\\s+cure\\b|\\bto\\s+cure\\b",
      "\\b(?:cure|remedy|rectify)\\w*\\s+(?:a\\s+|an\\s+|such\\s+|the\\s+|any\\s+)?(?:breach|default|failure)",
      "\\bfail(?:s|ed|ure)?\\s+to\\s+cure\\b",
      "\\bwithin\\s+\\d+\\s+(?:calendar\\s+|business\\s+)?days\\b[^.;]{0,60}\\b(?:cure|remedy|perform|deliver|pay)"
    ],
    signals: {
      cureCtx: "\\bcure\\b|\\bremedy\\b[^.;]{0,30}\\bbreach\\b|\\brectif\\w+\\b",
      deadlineCtx: "\\b(?:deliver|pay|perform|complete)\\w*\\b",
      noCure: "\\bwithout\\s+(?:notice\\s+or\\s+)?(?:opportunity\\s+to\\s+)?cure\\b|\\bimmediate(?:ly)?\\s+terminat\\w+"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的{periodKind}为 {baseDays} → {targetDays}（口径：{unitDesc}），{directionDesc}。",
    suggestions: [
      { en: "The breaching party shall have [thirty (30)] calendar days after receipt of written notice specifying the breach to cure it, or, if such breach is not reasonably curable within that period, such additional period not exceeding [thirty (30)] additional calendar days as is necessary to cure it, provided that the breaching party diligently pursues such cure.",
        zh: "明确日历日口径、收到通知起算点及勤勉补救延展机制，防止复杂违约机械到期即解约。" },
      { en: "Time is of the essence only with respect to the delivery dates expressly set forth in Schedule [A], and any failure to meet a non-material milestone shall be subject to the cure procedure set forth in Section [X].",
        zh: "把 time is of the essence 限定到关键日期附件，一般节点回到普通补救程序；具体后果依准据法。" }
    ]
  },
  {
    id: "conditions_precedent", nameZh: "先决条件与前置通知", enName: "Conditions Precedent / Prior Consent & Notice",
    relatedTopicIds: ["conditions"],
    matchPatterns: [
      "\\bconditions?\\s+precedent\\b",
      "\\bunless\\s+and\\s+until\\b",
      "\\bprovided\\s+(?:always\\s+)?that\\b",
      "\\b(?:prior\\s+written\\s+consent|prior\\s+written\\s+approval|prior\\s+written\\s+notice|prior\\s+consent|prior\\s+approval)\\b",
      "\\bsubject\\s+to\\b[^.;]{0,80}\\b(?:prior\\s+(?:consent|approval)|satisfaction\\s+of|receipt\\s+of|completion\\s+of)"
    ],
    signals: {
      expressCp: "\\bconditions?\\s+precedent\\b",
      unlessUntil: "\\bunless\\s+and\\s+until\\b",
      soleConsent: "\\b(?:consent|approval)\\s+(?:in|at)\\s+its\\s+sole\\s+discretion\\b|\\bsole\\s+discretion\\b[^.;]{0,30}\\b(?:consent|approval)",
      reasonableConsent: "\\bnot\\s+to\\s+be\\s+unreasonably\\s+withheld",
      priorWritten: "\\bprior\\s+written\\s+(?:consent|approval|notice)",
      subsequent: "\\bconditions?\\s+subsequent\\b"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的先决条件/前置同意要求{cpChange}（具体表述：{cpDetail}），{directionDesc}。",
    suggestions: [
      { en: "The obligations of [Party A] under Section [X] are expressly subject to the satisfaction, on or before the Closing Date, of the conditions precedent set forth in Schedule [Y]; provided that such conditions may be waived only by express written instrument of the party entitled to their benefit.",
        zh: "用 expressly 加附件清单明确条件边界，放弃条件须受益方书面作出，减少默示放弃争议。" },
      { en: "Where any consent or approval of a party is required under this Agreement, such consent or approval shall not be unreasonably withheld, conditioned or delayed and shall be deemed given if not refused in writing with reasons within [ten (10)] business days.",
        zh: "合理性限制加逾期视为同意可防止同意权拖延交易；需评估商业可接受度与送达举证。" }
    ]
  },
  {
    id: "set_off", nameZh: "单方抵销与扣款", enName: "Set-off / Deduction / Withholding",
    relatedTopicIds: [],
    matchPatterns: [
      "\\bset[- ]off\\b|\\bsetoff\\b",
      "\\boffset\\s+against\\b",
      "\\b(?:withhold|deduct)\\b[^.;]{0,60}\\b(?:payment|payments|amounts?\\s+(?:due|owed|payable)|invoices?)"
    ],
    signals: {
      prohibit: "\\bwithout\\s+(?:any\\s+)?(?:set[- ]off|deduction|withholding)|\\bno\\s+(?:right\\s+(?:of|to)\\s+)?set[- ]off\\b|\\bnot\\s+(?:be\\s+)?entitled\\s+to\\s+(?:any\\s+)?set[- ]off\\b|\\bshall\\s+not\\s+(?:be\\s+entitled\\s+to\\s+)?(?:set[- ]off|deduct|withhold)|\\bmay\\s+not\\s+(?:set[- ]off|deduct|withhold)",
      permit: "\\b(?:may|shall\\s+have\\s+the\\s+right\\s+to|is\\s+entitled\\s+to|entitled\\s+to)\\b[^.;]{0,50}?\\b(?:set[- ]off|setoff|deduct|offset|withhold)",
      crossAgreement: "\\b(?:any\\s+other|other)\\s+(?:agreement|contract)\\b",
      restricted: "\\b(?:undisputed|finally\\s+(?:determined|adjudicated)|mutually\\s+agreed)\\b",
      tax: "\\btax(?:es|ation)?\\b"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的抵销安排由「{basePolarity}」变为「{targetPolarity}」（范围：{scopeDesc}），{directionDesc}；请区分合同抵销与税务预提。",
    suggestions: [
      { en: "Except as set forth in this Section [X], all payments under this Agreement shall be made without any deduction, withholding (other than as required by applicable tax law), counterclaim or set-off of any kind.",
        zh: "保护收款方时写全 deduction、counterclaim、set-off，并单列税务法定预提例外。" },
      { en: "A party may set off against amounts payable under this Agreement only those counterclaims that have been finally adjudicated by a court or arbitral tribunal of competent jurisdiction or expressly agreed to in writing by the other party.",
        zh: "把可抵债权限定在终局裁判确认或书面认可的债权，阻止凭单方争议主张扣款。" }
    ]
  },
  {
    id: "force_majeure", nameZh: "不可抗力", enName: "Force Majeure",
    relatedTopicIds: ["force-majeure"],
    matchPatterns: [
      "\\bforce\\s+majeure\\b",
      "\\bacts?\\s+of\\s+God\\b",
      "\\bbeyond\\s+(?:the\\s+)?reasonable\\s+control\\b",
      "\\bexcused\\s+(?:from\\s+)?(?:performance|liability)\\b"
    ],
    weakPatterns: ["\\b(?:epidemic|pandemic|earthquake|flood|fire|war|terrorism|strikes?|riots?|embargo)\\b"],
    signals: {
      nonExhaustive: "\\bincluding\\s+(?:but\\s+not\\s+limited\\s+to|without\\s+limitation)\\b|\\binter\\s+alia\\b",
      exhaustive: "\\blimited\\s+to\\b|\\bonly\\s+(?:the\\s+)?(?:following|events|circumstances)\\b",
      preventOnly: "\\bprevent(?:s|ed|ion)?\\b",
      delayHinder: "\\b(?:delay|delays|delayed|hinder|hinders|impede|impedes)\\b",
      hardship: "\\b(?:uneconomical|more\\s+costly|economic\\s+hardship|increased\\s+costs?)\\b",
      mitigation: "\\b(?:mitigat\\w+|reasonable\\s+(?:efforts|endeavours|endeavors))\\b",
      notice: "\\bnotice\\b",
      terminat: "\\bterminat\\w+\\b",
      payExcuse: "\\bpayment\\s+obligations\\b[^.;]{0,60}\\b(?:excused|suspend\\w*|reliev\\w+)"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的不可抗力范围/门槛{fmChange}（列举：{listDesc}；障碍标准：{thresholdDesc}；解约持续期：{termDaysDesc}），{directionDesc}。",
    suggestions: [
      { en: "Force Majeure Event means an event or circumstance beyond the reasonable control of the affected party that prevents, and not merely delays or renders more costly, the performance of its non-monetary obligations, including [list], provided that lack of funds or changes in market prices shall not constitute a Force Majeure Event.",
        zh: "区分不能履行与变慢/变贵并排除资金短缺；普通法下不可抗力主要依赖合同定义本身。" },
      { en: "The affected party shall give written notice of a Force Majeure Event within [five (5)] business days after becoming aware of it and shall use commercially reasonable efforts to mitigate its effects; if the event continues for more than [sixty (60)] consecutive days, either party may terminate this Agreement upon [ten (10)] days' written notice.",
        zh: "配套通知期限、减损义务与长期事件退出机制；持续期越短越早获得解约出口。" }
    ]
  },
  {
    id: "governing_dispute", nameZh: "法律适用与争议解决", enName: "Governing Law / Jurisdiction / Venue / Arbitration",
    relatedTopicIds: ["governing-law", "dispute-resolution", "jurisdiction-scope"],
    matchPatterns: [
      "\\b(?:governed\\s+by|construed\\s+(?:and\\s+interpreted\\s+)?in\\s+accordance\\s+with)\\b[^.;]{0,120}",
      "\\b(?:exclusive|non[- ]exclusive)\\s+jurisdiction\\b",
      "\\bsubmit\\s+to\\s+the\\s+(?:exclusive\\s+|non[- ]exclusive\\s+)?jurisdiction\\b",
      "\\barbitrat(?:e|es|ed|ion|or|ors|ing)?\\b|\\barbitral\\b",
      "\\bjurisdiction\\s+of\\s+the\\s+courts\\b"
    ],
    signals: {
      law: "\\b(?:governed\\s+by|construed\\s+in\\s+accordance\\s+with)\\s+(?:the\\s+)?laws?\\s+of\\s+(?:the\\s+)?([^,.;]{2,70})",
      noConflicts: "\\bwithout\\s+(?:giving\\s+effect\\s+to\\s+)?(?:any\\s+)?conflict[- ]of[- ]laws?\\s+(?:principles|rules)\\b",
      exclusive: "\\bexclusive\\s+jurisdiction\\b",
      nonExclusive: "\\bnon[- ]exclusive\\s+jurisdiction\\b",
      courtForum: "\\bcourts?\\s+(?:of|located\\s+in)\\s+([^,.;]{2,50})|\\bsubmit\\s+to\\s+the\\s+(?:exclusive\\s+)?jurisdiction\\s+of\\s+([^,.;]{2,50})",
      arb: "\\barbitrat(?:e|es|ed|ion|or|ors|ing)?\\b|\\barbitral\\b",
      arbSeat: "\\b(?:seat|place)\\s+of\\s+(?:the\\s+)?arbitration\\s+(?:shall\\s+be\\s+|is\\s+)?(?:in\\s+)?([^,.;]{2,40})|\\barbitration\\s+(?:shall\\s+take\\s+place|shall\\s+be\\s+held|takes\\s+place)\\s+in\\s+([^,.;]{2,40})",
      arbLang: "\\blanguage\\s+of\\s+(?:the\\s+)?arbitration\\s+(?:shall\\s+be\\s+)?([^,.;]{2,30})",
      juryWaiver: "\\bwaiv(?:e|es|ed|er)\\b[^.;]{0,50}\\bjury\\b|\\bjury\\s+trial\\s+(?:is\\s+)?waiv",
      injunctive: "\\b(?:injunctive|equitable)\\s+relief\\b"
    },
    instRe: "\\b(?:ICC|ICDR|AAA|LCIA|SIAC|HKIAC|CIETAC|UNCITRAL|ICSID)\\b",
    riskTemplateZh: "相较基准文本 A，对照文本 B：准据法「{baseLaw} → {targetLaw}」；解纷/论坛「{baseForum} → {targetForum}」（排他性：{exclDesc}；仲裁地/语言：{seatLangDesc}；陪审团：{juryDesc}）。准据法、管辖法院与仲裁地需分别判断。",
    suggestions: [
      { en: "This Agreement and any non-contractual obligations arising out of or in connection with it shall be governed by and construed in accordance with the laws of [jurisdiction], without regard to its conflict-of-laws principles.",
        zh: "准据法覆盖非合同义务并排除冲突规范转引，减少合同与侵权之诉准据法分裂。" },
      { en: "Any dispute arising out of or in connection with this Agreement shall be finally resolved by arbitration administered by [institution] in accordance with its rules then in effect; the seat of arbitration shall be [city/country], and the language of arbitration shall be [language]. Either party may apply to the competent courts in [court venue] for interim or conservatory measures without waiving arbitration.",
        zh: "分写机构、seat、语言与法院临时措施地点，不混淆 venue、seat 与 governing law。" }
    ]
  },
  {
    id: "warranties_disclaimer", nameZh: "保证与责任排除", enName: "Warranties / Disclaimer",
    relatedTopicIds: ["warranties"],
    matchPatterns: [
      "\\brepresentations?\\s+and\\s+warranties\\b",
      "\\bwarrant(?:s|ed)?\\s+(?:and\\s+represents?\\s+)?that\\b",
      "\\bwarrant(?:y|ies)\\b",
      "\\bdisclaim(?:s|ed|er)?\\b[^.;]{0,100}\\b(?:warrant\\w*|merchantability|fitness)"
    ],
    signals: {
      disclaim: "\\b(?:disclaim\\w*|exclud\\w*)\\b[^.;]{0,140}?\\b(?:warrant\\w*|merchantability|fitness|non[- ]infringement)\\b|\\bwithout\\s+(?:any\\s+)?warrant\\w*\\b|\\bno\\s+(?:other\\s+)?warrant(?:y|ies)\\b",
      asIs: "\\bas[ -]is\\b",
      affirm: "\\b(?:warrants?\\s+(?:and\\s+represents?\\s+)?that|represents?\\s+and\\s+warrants?\\s+that)\\b",
      knowledgeQual: "\\bto\\s+(?:the\\s+)?(?:best\\s+of\\s+\\w+\\s+)?knowledge\\b|\\bafter\\s+due\\s+inquiry\\b",
      materialQual: "\\bmaterial(?:ly)?\\s+(?:conform|comply|defect|breach)\\w*",
      merch: "\\bmerchantability\\b",
      fitness: "\\bfitness\\s+for\\s+(?:a\\s+)?particular\\s+purpose\\b",
      nonInfr: "\\bnon[- ]infringement\\b",
      soleRemedy: "\\bsole\\s+and\\s+exclusive\\s+remedy\\b",
      repairReplace: "\\brepair\\s+or\\s+replace\\w*\\b",
      refund: "\\brefund\\b",
      periodCtx: "\\bwarranty\\s+period\\b|\\bwarrant\\w*\\b"
    },
    riskTemplateZh: "相较基准文本 A，对照文本 B 的保证保护{warChange}（免责强度：{discDesc}；限定词：{qualDesc}；保证期：{periodDesc}；救济：{remedyDesc}），{directionDesc}。",
    suggestions: [
      { en: "Provider warrants that, for a period of [twelve (12)] months from delivery, the Deliverables shall materially conform to the specifications expressly set forth in Schedule [X]; Provider's sole obligation, and Customer's exclusive remedy, for breach of this warranty shall be, at Provider's option, repair, replacement or refund of the fees paid for the non-conforming Deliverables, except to the extent otherwise required by applicable law.",
        zh: "明确保修期起算点、客观规格基准与修/换/退阶梯救济；代表客户时可争取 Customer's option。" },
      { en: "EXCEPT FOR THE EXPRESS WARRANTIES SET FORTH IN SECTION [X], AND TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, EACH PARTY DISCLAIMS ALL OTHER WARRANTIES, WHETHER EXPRESS, IMPLIED OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT.",
        zh: "典型排除默示保证的大写显著句式；代表买方时建议删去 non-infringement 排除或另设知产保证，并核对 UCC 显著性要求。" }
    ]
  }
];


// ===== Block C: Part 1 比较引擎（输入 A/B 完整文本，返回逐维度法律效果差异） =====
function createClauseComparator(C, rules) {
  function relSegs(text, rule) {
    var segs = C.segments(text);
    return segs.filter(function (s) { return C.matchAny(rule.matchPatterns, s.text).length > 0; });
  }
  function sigOn(ruleRef, name, txt) {
    var r = typeof ruleRef === "string" ? rulesById[ruleRef] : ruleRef;
    return r && r.signals && r.signals[name] ? C.test(r.signals[name], txt) : false;
  }
  function hitTerms(terms, txt) {
    return (terms || []).filter(function (t) { return C.test(t[1], txt); }).map(function (t) { return t[0]; });
  }
  function diffArr(a, b) {
    return {
      added: b.filter(function (x) { return a.indexOf(x) < 0; }),
      removed: a.filter(function (x) { return b.indexOf(x) < 0; })
    };
  }
  function segQuote(txt) { return C.snip(txt, 150); }
  function daysInCtx(text, rule, ctxReStr) {
    var segs = C.segments(text), vals = [];
    segs.forEach(function (s) {
      if (C.test(ctxReStr, s.text)) {
        C.daysVals(s.text).forEach(function (d) { vals.push({ n: d.n, kind: d.kind, raw: d.raw, seg: segQuote(s.text) }); });
      }
    });
    return vals;
  }
  // 临近窗口提取天数：只抓与特定词（cure 或 notice）相邻的 N days，避免同句另一个期限混入
  function windowDays(text, reStr) {
    var flat = C.normFlat(text), out = [];
    C.findAll(reStr, flat, "gi").forEach(function (m) {
      var g = m.groups;
      // 形如两组分支 (N kind days ... keyword) | (keyword ... N kind days)，分别取非空组
      if (g[0] != null) out.push({ n: parseInt(g[0], 10), kind: g[1] ? g[1].toLowerCase() : "unspecified", raw: m.text, seg: segQuote(m.text) });
      else if (g[2] != null) out.push({ n: parseInt(g[2], 10), kind: g[3] ? g[3].toLowerCase() : "unspecified", raw: m.text, seg: segQuote(m.text) });
    });
    return out;
  }
  function cureDaysNear(text) {
    // 覆盖 "10 business days to cure" 与 "cure ... within 30 calendar days" 两种常见语序
    return windowDays(text, "(\\d+)\\s*(calendar|business)?\\s*days\\b[^.;]{0,30}?\\bto\\s+cure\\b|\\bcure\\s+(?:period\\s+of\\s+|within\\s+)?(\\d+)\\s*(calendar|business)?\\s*days\\b");
  }
  function termNoticeDaysNear(text) {
    // 在提到 terminat/convenience 的 segment 中，提取紧邻 notice 的 days
    var segs = C.segments(text), out = [];
    segs.forEach(function (s) {
      if (!/\b(?:terminat\w*|convenience)\b/i.test(s.text)) return;
      out = out.concat(windowDays(s.text, "(\\d+)\\s*(calendar|business)?\\s*days['’]?\\s*(?:prior\\s+)?(?:written\\s+)?notice\\b|\\bnotice\\s+of\\s+(\\d+)\\s*(calendar|business)?\\s*days\\b"));
    });
    return out;
  }
  function daysCompare(baseV, targetV) {
    if (!baseV.length || !targetV.length) return null;
    var b = baseV[0], t = targetV[0];
    var unitChanged = b.kind !== t.kind && b.kind !== "unspecified" && t.kind !== "unspecified";
    var ratio = b.n ? (t.n - b.n) / b.n : 0;
    return { b: b, t: t, unitChanged: unitChanged, ratio: ratio, shorter: t.n < b.n, longer: t.n > b.n };
  }

  var comparators = {
    liability_cap: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [], params: {} };
      var bMoney = [], tMoney = [], bLook = [], tLook = [];
      ra.forEach(function (s) { bMoney = bMoney.concat(C.moneyVals(s.text)); C.findAll("\\b(?:preceding|prior|last)\\s+(\\d+)\\s+(months?|years)", s.text).forEach(function (m) { bLook.push(m.groups[0] + " " + m.groups[1]); }); });
      rb.forEach(function (s) { tMoney = tMoney.concat(C.moneyVals(s.text)); C.findAll("\\b(?:preceding|prior|last)\\s+(\\d+)\\s+(months?|years)", s.text).forEach(function (m) { tLook.push(m.groups[0] + " " + m.groups[1]); }); });
      var bCarveTxt = ra.filter(function (s) { return sigOn("liability_cap", "carveCtx", s.text); }).map(function (s) { return s.text; }).join(" ");
      var tCarveTxt = rb.filter(function (s) { return sigOn("liability_cap", "carveCtx", s.text); }).map(function (s) { return s.text; }).join(" ");
      var bc = hitTerms(rulesById.liability_cap.carveTerms, bCarveTxt), tc = hitTerms(rulesById.liability_cap.carveTerms, tCarveTxt);
      var cd = diffArr(bc, tc);
      var bCap = bMoney.length ? bMoney.map(function (m) { return m.raw; }).join(" / ") : "未自动提取到金额";
      var tCap = tMoney.length ? tMoney.map(function (m) { return m.raw; }).join(" / ") : "未自动提取到金额";
      out.params = { baseCap: bCap, targetCap: tCap, addedCarveouts: cd.added, removedCarveouts: cd.removed, baseLookback: bLook, targetLookback: tLook };

      var bUncap = ra.some(function (s) { return sigOn("liability_cap", "uncapped", s.text); });
      var tUncap = rb.some(function (s) { return sigOn("liability_cap", "uncapped", s.text); });
      var tBroad = rb.some(function (s) { return C.test("\\bany\\s+(?:and\\s+all\\s+)?breach\\b", s.text) && C.test(ruleById("liability_cap").signals.carveCtx, s.text); });
      var bAgg = ra.some(function (s) { return sigOn("liability_cap", "aggregate", s.text); }), tAgg = rb.some(function (s) { return sigOn("liability_cap", "aggregate", s.text); });
      var bPc = ra.some(function (s) { return sigOn("liability_cap", "perClaim", s.text); }), tPc = rb.some(function (s) { return sigOn("liability_cap", "perClaim", s.text); });

      if (tUncap && !bUncap) { out.risk = "high"; out.direction = "对承担责任方不利（责任无上限风险）"; out.reasons.push("B 出现无限责任/不受上限约束表述"); }
      else if (tBroad) { out.risk = "high"; out.direction = "对承担责任方不利（宽泛违约例外架空上限）"; out.reasons.push("B 例外条款出现 any breach 类宽泛不封顶表述"); }
      else if (cd.added.length) { out.risk = "high"; out.direction = "对承担责任方不利（更多索赔不封顶）"; out.reasons.push("B 新增不封顶例外：" + cd.added.join("、")); }
      else if (cd.removed.length) { out.risk = "medium"; out.direction = "对承担责任方有利（不封顶例外减少）"; out.reasons.push("B 减少例外项：" + cd.removed.join("、")); }
      else if (bMoney.length && tMoney.length && bMoney[0].currency === tMoney[0].currency) {
        var bv = bMoney[0].value, tv = tMoney[0].value, chg = bv ? (tv - bv) / bv : 0;
        out.params.capChangePct = Math.round(chg * 1000) / 10;
        if (chg > 0) { out.risk = Math.abs(chg) >= 0.5 ? "high" : "medium"; out.direction = "对索赔方有利、对承担赔偿责任方不利（可赔上限提高）"; out.reasons.push("同币种上限金额由 " + bCap + " 变为 " + tCap); }
        else if (chg < 0) { out.risk = Math.abs(chg) >= 0.5 ? "high" : "medium"; out.direction = "对承担赔偿责任方有利（可赔上限降低），索赔方回收空间变小"; out.reasons.push("同币种上限金额由 " + bCap + " 变为 " + tCap); }
      } else if (bMoney.length && tMoney.length && bMoney[0].currency !== tMoney[0].currency) {
        out.risk = "medium"; out.direction = "币种与金额均变，未做汇率换算，需人工评估"; out.reasons.push("币种前缀不同（" + bMoney[0].currency + " vs " + tMoney[0].currency + "），不直接比较数值大小");
      } else if ((bAgg && !tAgg && tPc) || (!bPc && bAgg === false && tPc)) {
        out.risk = "high"; out.direction = "对承担赔偿责任方不利（累计封顶变为按单次索赔封顶或上限结构放宽）"; out.reasons.push("cap 结构由 aggregate 转向 per-claim/per-occurrence 或累计限定消失");
      } else if (tAgg && !bAgg && bPc) {
        out.risk = "medium"; out.direction = "对承担赔偿责任方有利（改为累计总额封顶）"; out.reasons.push("由按次限额转为 aggregate 累计限额");
      }
      if (bLook.length && tLook.length && bLook[0] !== tLook[0]) {
        out.reasons.push("费用回溯窗口由 " + bLook[0] + " 变为 " + tLook[0] + "（窗口缩短通常会压低以费用为基数的 cap）");
        if (out.risk === "low") out.risk = "medium";
      }
      if (!out.reasons.length) out.reasons.push("未检出金额、无限责任或 carve-out 清单的明确变化（标题或基数表述微调仍需人工复核）");
      out.capChange = out.risk === "low" ? "表述微调但未检出金额/例外变化" : (tUncap ? "变为无上限或新增无上限例外" : "调整");
      out.directionDesc = out.direction;
      return out;
    },

    consequential_damages: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      var R = ruleById("consequential_damages");
      var bEx = ra.filter(function (s) { return sigOn("consequential_damages", "exclusion", s.text); });
      var tEx = rb.filter(function (s) { return sigOn("consequential_damages", "exclusion", s.text); });
      var bMut = ra.some(function (s) { return sigOn("consequential_damages", "mutual", s.text); });
      var tMut = rb.some(function (s) { return sigOn("consequential_damages", "mutual", s.text); });
      var bLoss = hitTerms(R.lossTerms, bEx.map(function (s) { return s.text; }).join(" "));
      var tLoss = hitTerms(R.lossTerms, tEx.map(function (s) { return s.text; }).join(" "));
      var ld = diffArr(bLoss, tLoss);
      var bCt = ra.filter(function (s) { return sigOn("consequential_damages", "carveCtx", s.text); }).map(function (s) { return s.text; }).join(" ");
      var tCt = rb.filter(function (s) { return sigOn("consequential_damages", "carveCtx", s.text); }).map(function (s) { return s.text; }).join(" ");
      var bCarve = hitTerms(R.carveTerms, bCt), tCarve = hitTerms(R.carveTerms, tCt);
      var cd = diffArr(bCarve, tCarve);
      out.params = { baseLossTypes: bLoss, targetLossTypes: tLoss, addedCarveouts: cd.added };
      if (bEx.length && !tEx.length) {
        out.risk = "high"; out.direction = "对义务方不利（间接损失排除机制在 B 未检出，可能被扩大索赔范围）"; out.exclChange = "未检出同等排除条款";
      } else if (!bEx.length && tEx.length) {
        out.risk = "high"; out.direction = "对承担损害赔偿义务方有利（新增间接损失豁免）；对索赔方追偿范围不利"; out.exclChange = "新增排除保护";
      } else if (cd.added.length) {
        out.risk = "medium"; out.direction = "对索赔方有利、对义务方不利（豁免的例外增多，更多损失可索赔）"; out.exclChange = "新增豁免例外";
      } else if (cd.removed.length) {
        out.risk = "medium"; out.direction = "对义务方有利（豁免的例外减少，保护更完整）"; out.exclChange = "减少豁免例外";
      } else if (bMut !== tMut) {
        out.risk = "medium"; out.direction = tMut ? "由单向豁免转为双向豁免（保护对称化）" : "由双向豁免收窄为特定主体豁免（豁免向特定主体倾斜）"; out.exclChange = "调整适用主体";
      } else if (ld.added.length || ld.removed.length) {
        out.risk = "medium"; out.direction = ld.added.length ? "排除损失类型增多，偏向潜在被告/义务方" : "排除损失类型减少，索赔方可主张类型增多"; out.exclChange = "调整列举的损失类型";
      } else { out.exclChange = "未见明确范围变化"; out.direction = "双方均排除间接损失且未检出例外清单实质变化"; }
      if (out.reasons.length === 0) out.reasons.push("排除覆盖类型 A: " + (bLoss.join("/") || "未列明") + " vs B: " + (tLoss.join("/") || "未列明") + "；新增豁免例外: " + (cd.added.join("/") || "无"));
      out.mutualDesc = (bMut ? "A 双向" : "A 未明写双向") + " / " + (tMut ? "B 双向" : "B 未明写双向");
      out.scopeDesc = out.reasons[0];
      out.directionDesc = out.direction;
      return out;
    },

    indemnification: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      function profile(rs) {
        var all = rs.map(function (s) { return s.text; }).join(" ");
        var relie = C.findAll("(?:shall|will)\\s+(not\\s+)?be\\s+(?:relieved|excused)", all).map(function (m) { return m.groups[0] ? "未通知不免除义务" : "未通知可免除义务"; });
        return {
          mutual: rs.some(function (s) { return sigOn("indemnification", "mutual", s.text); }),
          broad: sigOn("indemnification", "broadClaims", all), third: sigOn("indemnification", "thirdPartyOnly", all),
          fees: sigOn("indemnification", "fees", all), broadCaus: sigOn("indemnification", "causBroad", all),
          narrowCaus: sigOn("indemnification", "causNarrow", all), notice: sigOn("indemnification", "notice", all),
          control: sigOn("indemnification", "control", all), cReason: sigOn("indemnification", "consentReasonable", all),
          cSole: sigOn("indemnification", "consentSole", all), outsideCap: sigOn("indemnification", "outsideCap", all),
          relie: relie.join("/")
        };
      }
      var bp = profile(ra), tp = profile(rb);
      out.params = { base: bp, target: tp };
      var scoreB = 0, scoreT = 0;
      function tick(cond, w, txt) { if (cond) { scoreT += w; if (txt) out.reasons.push(txt); } }
      if (tp.outsideCap && !bp.outsideCap) { out.risk = "high"; out.reasons.push("B 新增赔偿义务不受责任上限约束（outsideCap）"); scoreT += 5; }
      if (!bp.broad && tp.broad) { scoreT += 3; out.reasons.push("索赔范围从特定第三方索赔扩大到 any and all claims / all claims"); }
      if (bp.third && !tp.third && tp.broad) scoreT += 1;
      if (!bp.fees && tp.fees) { scoreT += 1; out.reasons.push("B 新增律师费/法律成本（attorneys' fees / legal costs）纳入赔偿"); }
      if (!bp.broadCaus && tp.broadCaus && (bp.narrowCaus || !tp.narrowCaus)) { scoreT += 2; out.reasons.push("因果连接词放宽（如新增 arising out of or relating to / in connection with）"); }
      if (bp.broadCaus && !tp.broadCaus && tp.narrowCaus) { scoreB += 2; out.reasons.push("B 改用窄因果连接（solely caused / to the extent），赔偿义务范围收窄"); }
      if (bp.cReason && !tp.cReason) { scoreT += 1; out.reasons.push("删除同意不得不合理拒绝（not to be unreasonably withheld）限制"); }
      if (tp.cSole && !bp.cSole) { scoreT += 1; out.reasons.push("新增 sole discretion 同意裁量"); }
      if (!bp.mutual && tp.mutual) { out.reasons.push("赔偿结构由单方赔偿转为相互赔偿（原非赔偿方现在也承担赔偿义务）"); }
      if (!bp.notice && tp.notice) out.reasons.push("B 新增及时书面通知要求（保护赔偿方抗辩程序）");
      if (scoreT >= 4) out.risk = "high"; else if (scoreT > 0 || scoreB > 0 || bp.mutual !== tp.mutual) out.risk = "medium";
      if (scoreT > scoreB) out.direction = "总体上加重赔偿义务人（indemnitor）责任、增强被赔偿人（indemnitee）保护";
      else if (scoreB > scoreT) out.direction = "总体上减轻赔偿义务人责任、限制被赔偿人索赔便利";
      else if (bp.mutual !== tp.mutual) { out.risk = "medium"; out.direction = "赔偿义务在双方之间重新分配（由单向改相互或反向），对原单方受益方风险上升"; }
      else { out.direction = "未检出明确的赔偿风险分配偏移（措辞差异仍需人工核对）"; }
      out.scopeChange = (bp.broad ? "宽泛索赔" : "限定索赔") + " → " + (tp.broad ? "宽泛索赔" : "限定索赔");
      out.claimScopeDesc = "A: " + (bp.broad ? "any/all claims" : bp.third ? "third-party claims" : "特定范围") + "；B: " + (tp.broad ? "any/all claims" : tp.third ? "third-party claims" : "特定范围") + "；律师费 B=" + (tp.fees ? "含" : "未检出");
      out.causationDesc = "宽因果 B=" + (tp.broadCaus ? "是" : "否") + "，窄/比例限制 B=" + (tp.narrowCaus ? "有" : "无");
      out.procedureDesc = "通知: " + (bp.notice ? "A有" : "A无") + "→" + (tp.notice ? "B有" : "B无") + "；和解同意限制: " + (bp.cReason ? "A有" : "A无") + "→" + (tp.cReason ? "B有" : "B无");
      out.directionDesc = out.direction;
      return out;
    },

    termination_suspension: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      var bd = termNoticeDaysNear(aTxt), td = termNoticeDaysNear(bTxt);
      var bConv = ra.some(function (s) { return sigOn("termination_suspension", "convenience", s.text); });
      var tConv = rb.some(function (s) { return sigOn("termination_suspension", "convenience", s.text); });
      var bMut = ra.some(function (s) { return sigOn("termination_suspension", "mutual", s.text); });
      var tMut = rb.some(function (s) { return sigOn("termination_suspension", "mutual", s.text); });
      var bMat = ra.some(function (s) { return sigOn("termination_suspension", "materialBreach", s.text); });
      var tAny = rb.some(function (s) { return sigOn("termination_suspension", "anyBreach", s.text); });
      var tImm = rb.some(function (s) { return (sigOn("termination_suspension", "immediately", s.text) || sigOn("termination_suspension", "noNotice", s.text)) && (sigOn("termination_suspension", "suspend", s.text) || C.test("\\bterminat\\w+", s.text)); });
      var dc = daysCompare(bd, td);
      out.params = { noticeDaysA: bd.map(function (x) { return x.raw; }), noticeDaysB: td.map(function (x) { return x.raw; }), convenienceA: bConv, convenienceB: tConv };
      if (tImm) { out.risk = "high"; out.direction = "对履约/被中止方不利（出现 immediately 或 without notice 的终止/中止表述）"; out.reasons.push("B 含即时或免通知终止/中止措辞"); }
      else if (!bConv && tConv) {
        out.risk = "high"; out.reasons.push("B 新增 for convenience / without cause 任意终止权");
        out.direction = tMut ? "新增双向任意退出权（退出自由度增加，长期确定性下降）" : "新增单方任意终止权，权利向持有该权的单方主体集中（需核对条款主语）";
      } else if (bMat && tAny) {
        out.risk = "high"; out.direction = "对可能被解约方不利、对终止权人有利（解除触发从 material breach 降为 any breach）"; out.reasons.push("违约触发门槛由 material breach 降为 any breach");
      } else if (dc && dc.shorter) {
        out.risk = dc.ratio <= -0.5 || dc.t.n <= 5 ? "high" : "medium";
        out.direction = "对终止权人有利（可更快退出），对被终止方准备时间缩短"; out.reasons.push("终止通知期由 " + dc.b.raw + " 缩至 " + dc.t.raw + "（" + dc.b.kind + "→" + dc.t.kind + "）");
      } else if (dc && dc.longer) {
        out.risk = "medium"; out.direction = "对被终止方有利（获得更多交接与准备时间）"; out.reasons.push("终止通知期由 " + dc.b.raw + " 延至 " + dc.t.raw);
      } else if (bConv && !tConv) {
        out.risk = "medium"; out.direction = "任意终止便利减少，合同关系稳定性增强（限制原退出权人）"; out.reasons.push("B 未检出原 convenience 任意终止表述");
      } else if (bMut !== tMut) {
        out.risk = "medium"; out.direction = tMut ? "终止/中止权扩展为双方均可行使" : "终止/中止权从双向收窄为特定主体行使"; out.reasons.push("权利行使主体范围（either party 等）变化");
      }
      if (!out.reasons.length) out.reasons.push("未检出 convenience、触发违约门槛或终止通知天数的明确变化");
      out.changeDesc = (bConv ? "有任意终止" : "未明写任意终止") + " → " + (tConv ? "有任意终止" : "未明写任意终止");
      out.triggerDesc = (bMat ? "A 见 material breach" : "A 未检 material breach") + " / B " + (tAny ? "见 any breach" : "未检 any breach");
      out.noticeDesc = out.params.noticeDaysA.join(",") + " → " + out.params.noticeDaysB.join(",");
      out.holderDesc = (bMut ? "A 双向" : "A 未明写双向") + " / " + (tMut ? "B 双向" : "B 未明写双向");
      out.directionDesc = out.direction;
      return out;
    },

    cure_period_time: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      var bc = cureDaysNear(aTxt), tc = cureDaysNear(bTxt);
      // 若 cure 窗口未取到天数，回退到含 cure 的 segment 中的天数；再否则比较履行期限天数
      if (!bc.length) bc = daysInCtx(aTxt, null, ruleById("cure_period_time").signals.cureCtx);
      if (!tc.length) tc = daysInCtx(bTxt, null, ruleById("cure_period_time").signals.cureCtx);
      var bDeadline = daysInCtx(aTxt, null, ruleById("cure_period_time").signals.deadlineCtx);
      var tDeadline = daysInCtx(bTxt, null, ruleById("cure_period_time").signals.deadlineCtx);
      var usingCure = bc.length && tc.length;
      var dc = daysCompare(usingCure ? bc : bDeadline, usingCure ? tc : tDeadline);
      var noCureB = rb.some(function (s) { return sigOn("cure_period_time", "noCure", s.text); });
      var noCureA = ra.some(function (s) { return sigOn("cure_period_time", "noCure", s.text); });
      out.params = { cureDaysA: bc.map(function (x) { return x.raw; }), cureDaysB: tc.map(function (x) { return x.raw; }) };
      out.periodKind = usingCure ? "补救宽限期（cure days）" : "履行/交付期限天数（deadline days）";
      if (noCureB && !noCureA) {
        out.risk = "high"; out.direction = "对违约/履约方不利（B 出现取消通知或补救机会即解除的表述）"; out.reasons.push("B 检出 without opportunity to cure / immediately terminate 信号");
      } else if (dc) {
        out.baseDays = dc.b.raw; out.targetDays = dc.t.raw; out.unitDesc = dc.b.kind + " → " + dc.t.kind;
        if (dc.shorter) {
          out.risk = dc.ratio <= -0.5 || dc.t.n <= 5 ? "high" : "medium";
          out.direction = usingCure ? "缩短违约方自救窗口，使守约方更早取得解约/追责条件" : "缩短履行方交付/履行时间，义务方履约压力增大";
          out.reasons.push(out.periodKind + "由 " + dc.b.raw + " 缩短至 " + dc.t.raw);
        } else if (dc.longer) {
          out.risk = "low"; out.direction = usingCure ? "延长违约方补救时间，对违约/义务方更有利" : "延长履行期限，对承担交付/履行义务方更有利";
          out.reasons.push(out.periodKind + "由 " + dc.b.raw + " 延长至 " + dc.t.raw + "（非违约方等待时间相应变长）");
        } else if (dc.unitChanged) {
          out.risk = "medium"; out.direction = "天数数值未变但 calendar/business 口径改变，实际时间跨度不同";
          out.reasons.push("期限口径由 " + dc.b.kind + " 变为 " + dc.t.kind + "（需按日历换算核对）");
        }
        if (dc.b.kind === "unspecified" || dc.t.kind === "unspecified") out.reasons.push("存在未注明 calendar/business 的 days，最终解释取决于定义条款与准据法");
      } else {
        out.baseDays = bc.length ? bc[0].raw : "未提取到"; out.targetDays = tc.length ? tc[0].raw : "未提取到"; out.unitDesc = "片段归属不足";
        out.reasons.push("A、B 未能在同一类型（cure 或履行期限）片段中同时提取到天数，请人工核对跨句期限");
      }
      out.directionDesc = out.direction;
      return out;
    },

    conditions_precedent: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      function prof(rs) {
        var all = rs.map(function (s) { return s.text; }).join(" ");
        return {
          cp: sigOn("conditions_precedent", "expressCp", all), uu: sigOn("conditions_precedent", "unlessUntil", all),
          sole: sigOn("conditions_precedent", "soleConsent", all), reasonable: sigOn("conditions_precedent", "reasonableConsent", all),
          written: sigOn("conditions_precedent", "priorWritten", all), subseq: sigOn("conditions_precedent", "subsequent", all)
        };
      }
      var bp = prof(ra), tp = prof(rb);
      if ((tp.sole && !bp.sole) || ((tp.cp || tp.uu) && !bp.cp && !bp.uu && tp.sole)) {
        out.risk = "high"; out.direction = "限制义务履行请求权人（义务变成需经对方自由裁量同意/前提满足后才产生）"; out.reasons.push("B 新增强自由裁量的同意前提或先决条件叠加 sole discretion");
      } else if ((tp.cp || tp.uu) && !(bp.cp || bp.uu)) {
        out.risk = "medium"; out.direction = "承担先决条件的一方获得履行缓冲/抗辩前提；对方的直接履行请求权被条件推迟"; out.reasons.push("B 新增明示 condition precedent 或 unless and until 前提");
      } else if (bp.reasonable && !tp.reasonable) {
        out.risk = "medium"; out.direction = "同意权人否决自由度增加，需取得同意的一方地位变弱"; out.reasons.push("B 删除 not to be unreasonably withheld 合理性限制");
      } else if (!bp.reasonable && tp.reasonable) {
        out.risk = "low"; out.direction = "需取得同意的一方受保护增强（同意不得不合理拒绝）"; out.reasons.push("B 新增 not to be unreasonably withheld");
      } else if (!bp.written && tp.written) {
        out.risk = "medium"; out.direction = "同意/通知程序形式要求提高（需 prior written 形式），偏向程序合规与举证清晰"; out.reasons.push("B 将前置同意/通知明确为事先书面形式");
      }
      if (tp.subseq) out.reasons.push("检出 condition subsequent（事后失效条件），请勿与 condition precedent（先决条件）混同");
      if (!out.reasons.length) out.reasons.push("未检出先决条件强度、同意裁量或书面形式要求的明确变化");
      out.cpChange = (bp.cp || bp.uu ? "有明示前提" : "未见明示前提") + " → " + (tp.cp || tp.uu ? "有明示前提" : "未见明示前提");
      out.cpDetail = out.reasons.join("；");
      out.directionDesc = out.direction;
      return out;
    },

    set_off: function (aTxt, bTxt, ra, rb) {
      var R = ruleById("set_off"), out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      function pol(rs) {
        var hasPro = false, hasPer = false, cross = false, restricted = false;
        rs.forEach(function (s) {
          if (sigOn("set_off", "tax", s.text) && !C.test("\\bset[- ]off\\b", s.text)) return; // 税务预提排除
          var pro = C.findAll(R.signals.prohibit, s.text, "i");
          var per = C.findAll(R.signals.permit, s.text, "i").filter(function (p) {
            return !pro.some(function (q) { return C.hasOverlap(p.index, p.end, q.index, q.end); });
          });
          if (pro.length) hasPro = true;
          if (per.length) hasPer = true;
          if (sigOn("set_off", "crossAgreement", s.text)) cross = true;
          if (sigOn("set_off", "restricted", s.text)) restricted = true;
        });
        var label = hasPer && hasPro ? "许可与限制并存（需看 but/except 范围）" : hasPer ? "允许抵销" : hasPro ? "禁止抵销" : "未判定";
        return { hasPro: hasPro, hasPer: hasPer, text: label, cross: cross, restricted: restricted };
      }
      var bp = pol(ra), tp = pol(rb);
      if (bp.hasPro && !bp.hasPer && tp.hasPer) {
        if (!tp.restricted || tp.cross) {
          out.risk = "high"; out.direction = "对享有抵销权的一方有利、对收款方资金回收不利（由禁止抵销转为可单方扣款）"; out.reasons.push("抵销极性由禁止转为允许");
        } else {
          out.risk = "medium"; out.direction = "由全面禁止抵销转为允许抵销（但限于无争议/终局确认债权），原抵销禁止保护部分放松"; out.reasons.push("抵销由完全禁止转为受限许可（undisputed/final 限定仍在）");
        }
      } else if (tp.cross && !bp.cross && tp.hasPer) {
        out.risk = "high"; out.direction = "对享有抵销权一方权利大幅扩张（跨合同债权可相互抵销），对收款方不利"; out.reasons.push("B 新增跨合同（other agreement）抵销范围");
      } else if (bp.restricted && !tp.restricted && tp.hasPer) {
        out.risk = "high"; out.direction = "允许抵销的范围不再限于无争议/终局确认债权，收款方面临被凭争议扣款风险"; out.reasons.push("B 删除 undisputed / finally adjudicated 限制");
      } else if (bp.hasPer && !bp.hasPro && tp.hasPro && !tp.hasPer) {
        out.risk = "medium"; out.direction = "抵销权被剥夺或收紧，保护收款方现金流、限制原抵销权人"; out.reasons.push("抵销由允许转为禁止");
      }
      if (!out.reasons.length) out.reasons.push("未检出抵销许可/禁止极性或可抵债权范围的明确变化");
      out.basePolarity = bp.text; out.targetPolarity = tp.text;
      out.scopeDesc = "跨合同: A=" + (bp.cross ? "是" : "否") + "/B=" + (tp.cross ? "是" : "否") + "；限无争议: A=" + (bp.restricted ? "是" : "否") + "/B=" + (tp.restricted ? "是" : "否");
      out.directionDesc = out.direction;
      return out;
    },

    force_majeure: function (aTxt, bTxt, ra, rb) {
      var out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      function prof(rs) {
        var all = rs.map(function (s) { return s.text; }).join(" ");
        var noticeSegs = rs.filter(function (s) { return sigOn("force_majeure", "notice", s.text); }).map(function (s) { return s.text; });
        var termSegs = rs.filter(function (s) { return sigOn("force_majeure", "terminat", s.text); }).map(function (s) { return s.text; });
        return {
          nonEx: sigOn("force_majeure", "nonExhaustive", all), ex: sigOn("force_majeure", "exhaustive", all),
          prev: sigOn("force_majeure", "preventOnly", all), dh: sigOn("force_majeure", "delayHinder", all),
          hard: sigOn("force_majeure", "hardship", all), mit: sigOn("force_majeure", "mitigation", all),
          payEx: sigOn("force_majeure", "payExcuse", all),
          noticeDays: noticeSegs.length ? C.daysVals(noticeSegs.join(" ")) : [],
          termDays: termSegs.length ? C.daysVals(termSegs.join(" ")) : []
        };
      }
      var bp = prof(ra), tp = prof(rb);
      if (tp.payEx && !bp.payEx) {
        out.risk = "high"; out.direction = "对收款方/交易相对方高关注（金钱付款义务被纳入不可抗力免责或中止）"; out.reasons.push("B 出现 payment obligations 与 excused/suspended 共现");
      } else if (!bp.hard && tp.hard) {
        out.risk = "high"; out.direction = "免责门槛放宽至不经济/成本增加，偏向受影响方（义务人），把商业成本风险部分转嫁相对方"; out.reasons.push("B 将 uneconomical / more costly / economic hardship 纳入 FM 触发标准");
      } else if (!bp.dh && tp.dh && bp.prev) {
        out.risk = "medium"; out.direction = "FM 触发从不能履行放宽到迟延/受阻也可援引（偏向受影响方）"; out.reasons.push("B 将 delay/hinder 纳入 FM 触发标准");
      } else if (bp.nonEx && tp.ex && !tp.nonEx) {
        out.risk = "medium"; out.direction = "FM 事件列举由非穷尽改为穷尽限定，免责抗辩空间收窄（偏向要求继续履行方）"; out.reasons.push("B 改为 limited to / only 穷尽列举");
      } else {
        if (tp.dh && !bp.dh) { out.risk = "medium"; out.direction = "新增迟延/受阻亦可援引 FM，偏向受影响义务方"; out.reasons.push("B 新增 delay/hinder 触发标准"); }
        var ndc = daysCompare(bp.noticeDays, tp.noticeDays);
        if (ndc && ndc.shorter) { out.risk = out.risk === "medium" ? "medium" : "low"; out.reasons.push("FM 通知天数缩短 " + ndc.b.raw + " → " + ndc.t.raw + "（对未及时通知的受影响方更严格）"); out.direction = "通知程序收紧，逾期通知可能使受影响方丧失或受限 FM 抗辩"; }
        var tdc = daysCompare(bp.termDays, tp.termDays);
        if (tdc && tdc.shorter) { out.risk = "medium"; out.reasons.push("FM 持续解约门槛缩短 " + tdc.b.raw + " → " + tdc.t.raw + "（更早触发退出权）"); out.direction = "长期不可抗力僵局更早获得解约出口（偏向希望退出的双方/一方）"; }
      }
      if (!out.reasons.length) out.reasons.push("未检出列举开放性、障碍门槛、通知或持续解约天数的明确变化");
      out.fmChange = out.reasons.length && out.risk !== "low" ? "调整" : "未见明确参数偏移";
      out.listDesc = (bp.nonEx ? "非穷尽" : bp.ex ? "穷尽" : "未明写") + " → " + (tp.nonEx ? "非穷尽" : tp.ex ? "穷尽" : "未明写");
      out.thresholdDesc = out.reasons.join("；");
      out.termDaysDesc = bp.termDays.map(function (d) { return d.raw; }).join(",") + " → " + tp.termDays.map(function (d) { return d.raw; }).join(",");
      out.directionDesc = out.direction;
      return out;
    },

    governing_dispute: function (aTxt, bTxt, ra, rb) {
      var R = ruleById("governing_dispute"), out = { risk: "low", direction: "方向取决于准据法与诉讼立场，需人工结合外部法律判断", reasons: [] };
      function firstCap(reStr, txt) { var m = new RegExp(reStr, "i").exec(txt); if (!m) return ""; return (m[1] || m[2] || "").trim().replace(/^(?:the)\s+/i, ""); }
      function prof(text, rs) {
        var all = rs.map(function (s) { return s.text; }).join(" ");
        var law = firstCap(R.signals.law, text) || firstCap(R.signals.law, all);
        var hasArb = C.test(R.signals.arb, all);
        var hasCourt = C.test(R.signals.courtForum, all) || C.test("\\bsubmit\\s+to\\b[^.;]{0,40}\\bjurisdiction\\b|\\bcourts?\\s+of\\b", all);
        var forum = hasArb && hasCourt ? "arbitration + court carve-out" : hasArb ? "arbitration" : hasCourt ? "court litigation" : "未明写论坛";
        var inst = C.findAll(R.instRe, text, "g").map(function (m) { return m.text; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; });
        var excl = sigOn("governing_dispute", "exclusive", all) ? "exclusive" : sigOn("governing_dispute", "nonExclusive", all) ? "non-exclusive" : "未明写";
        return {
          law: law || "未自动提取", noConf: sigOn("governing_dispute", "noConflicts", all), forum: forum, excl: excl,
          courtPlace: firstCap(R.signals.courtForum, all), inst: inst.join("/") || "未识别缩写",
          seat: firstCap(R.signals.arbSeat, all) || "未自动提取", lang: firstCap(R.signals.arbLang, all) || "未自动提取",
          jury: sigOn("governing_dispute", "juryWaiver", all), inj: sigOn("governing_dispute", "injunctive", all)
        };
      }
      var bp = prof(aTxt, ra), tp = prof(bTxt, rb);
      out.params = { base: bp, target: tp };
      if (bp.law !== tp.law && !(bp.law === "未自动提取" && tp.law === "未自动提取")) {
        out.risk = "high"; out.reasons.push("准据法表述变化：" + bp.law + " → " + tp.law + "（具体实体影响须查目标法域外部法律）"); out.direction = "实体裁判规则法域改变，优劣方向依具体法域法律与争议类型而定";
      }
      if (bp.forum !== tp.forum && (bp.forum !== "未明写论坛" || tp.forum !== "未明写论坛") && !(bp.forum.indexOf("未明写") >= 0)) {
        out.risk = "high"; out.reasons.push("解纷论坛类型变化：" + bp.forum + " → " + tp.forum + "（法院诉讼与仲裁的程序公开性、上诉/撤裁机制不同）");
      }
      if (!bp.jury && tp.jury) { out.risk = "high"; out.reasons.push("B 新增陪审团审判放弃（jury trial waiver），属于重大程序权利让渡"); out.direction = "放弃陪审团权利，偏向希望由职业法官裁判的一方"; }
      if (bp.excl !== tp.excl && bp.excl !== "未明写" && tp.excl !== "未明写") {
        out.risk = out.risk === "high" ? "high" : "medium"; out.reasons.push("管辖排他性由 " + bp.excl + " 变为 " + tp.excl + (tp.excl === "non-exclusive" ? "（原告保留更多法院选择空间）" : "（锁定排他法院）"));
      }
      if (bp.seat !== tp.seat || bp.inst !== tp.inst || bp.lang !== tp.lang) {
        if (bp.seat !== "未自动提取" || tp.seat !== "未自动提取") out.reasons.push("仲裁地(seat)候选: " + bp.seat + " → " + tp.seat + "（影响仲裁程序法与监督法院）");
        if (bp.inst !== tp.inst) out.reasons.push("仲裁机构缩写: " + bp.inst + " → " + tp.inst);
        if (bp.lang !== tp.lang) out.reasons.push("仲裁语言: " + bp.lang + " → " + tp.lang);
        if (out.risk === "low") out.risk = "medium";
      }
      if (bp.inj && !tp.inj) { out.risk = out.risk === "high" ? "high" : "medium"; out.reasons.push("B 未检出 injunction/equitable relief 表述，需核对是否保留紧急禁令救济通道"); }
      if (bp.noConf !== tp.noConf) { if (out.risk === "low") out.risk = "low"; out.reasons.push("排除冲突规范（conflict-of-laws）措辞有增删（低-中度影响，涉及转引与强制性规定）"); }
      if (!out.reasons.length) out.reasons.push("准据法、论坛类型、排他性、仲裁地/机构/语言与陪审团条款未检出明确变化");
      out.baseLaw = bp.law; out.targetLaw = tp.law; out.baseForum = bp.forum; out.targetForum = tp.forum;
      out.exclDesc = bp.excl + " → " + tp.excl; out.seatLangDesc = bp.seat + "/" + bp.lang + " → " + tp.seat + "/" + tp.lang;
      out.juryDesc = "A=" + (bp.jury ? "有放弃" : "未检出") + "/B=" + (tp.jury ? "有放弃" : "未检出");
      out.directionDesc = out.direction;
      return out;
    },

    warranties_disclaimer: function (aTxt, bTxt, ra, rb) {
      var R = ruleById("warranties_disclaimer"), out = { risk: "low", direction: "中性或方向不明", reasons: [] };
      function prof(text) {
        var segs = C.segments(text);
        var wSegs = segs.filter(function (s) { return sigOn("warranties_disclaimer", "affirm", s.text); });
        var dSegs = segs.filter(function (s) { return sigOn("warranties_disclaimer", "disclaim", s.text) || sigOn("warranties_disclaimer", "asIs", s.text); });
        var wTxt = wSegs.map(function (s) { return s.text; }).join(" "), dTxt = dSegs.map(function (s) { return s.text; }).join(" ");
        var pSegs = segs.filter(function (s) { return C.test("\\bwarranty\\s+period\\b", s.text) || (C.test("\\bwarrant", s.text) && C.test("\\b(?:months?|years?)\\b", s.text)); });
        var durs = pSegs.length ? C.durationDays(pSegs.map(function (s) { return s.text; }).join(" ")) : [];
        return {
          wN: wSegs.length, dN: dSegs.length,
          asIs: C.test(R.signals.asIs, text), kw: C.test(R.signals.knowledgeQual, wTxt), mat: C.test(R.signals.materialQual, wTxt),
          merch: C.test(R.signals.merch, dTxt), fit: C.test(R.signals.fitness, dTxt), nonInfr: C.test(R.signals.nonInfr, dTxt),
          soleFix: C.test(R.signals.soleRemedy, wTxt) && C.test(R.signals.repairReplace, wTxt), refund: C.test(R.signals.refund, wTxt),
          dur: durs[0] || null
        };
      }
      var bp = prof(aTxt), tp = prof(bTxt);
      out.params = { base: bp, target: tp };
      if (!bp.asIs && tp.asIs) { out.risk = "high"; out.direction = "按现状（AS IS）整体交付，买方/接受方保护大幅下降，偏向卖方/提供方"; out.reasons.push("B 新增 as is / as-is 按现状免责"); }
      else if (tp.dN > bp.dN && tp.dN > 0) { out.risk = "medium"; out.direction = "免责声明增多/强化，偏向卖方/保证人"; out.reasons.push("B 保证排除型表述片段增多（A=" + bp.dN + " → B=" + tp.dN + "）"); }
      if (!bp.kw && tp.kw) { out.risk = out.risk === "high" ? "high" : "medium"; out.direction = "新增知情限定（to knowledge / after due inquiry），保证人不知情即不承担保证责任，偏向保证人"; out.reasons.push("B 在保证句中新增 knowledge 限定词"); }
      if (!bp.mat && tp.mat) { out.risk = out.risk === "high" ? "high" : "medium"; out.reasons.push("B 在保证标准中加入 material/materially 限定（轻微不符不构成违约），偏向保证人"); }
      if ((!bp.merch && tp.merch) || (!bp.fit && tp.fit) || (!bp.nonInfr && tp.nonInfr)) { out.reasons.push("B 免责声明明确点名排除更多默示保证（merchantability/fitness/non-infringement）"); if (out.risk === "low") out.risk = "medium"; }
      if (bp.dur && tp.dur) {
        out.params.durA = bp.dur.raw; out.params.durB = tp.dur.raw;
        var ratio = bp.dur.approxDays ? (tp.dur.approxDays - bp.dur.approxDays) / bp.dur.approxDays : 0;
        if (ratio < 0) { out.risk = ratio <= -0.5 ? "high" : (out.risk === "high" ? "high" : "medium"); out.direction = "保修期缩短，买方在保证期内主张免费救济的时间窗口变小（偏向保证人）"; out.reasons.push("保修期由 " + bp.dur.raw + " 缩至 " + tp.dur.raw + "（按月30/年365近似折算）"); }
        else if (ratio > 0) { out.reasons.push("保修期延长 " + bp.dur.raw + " → " + tp.dur.raw + "（偏向买方保护）"); if (out.risk === "low") out.direction = "保修期延长对买方/被保证方更有利"; }
      }
      if (!bp.soleFix && tp.soleFix && !tp.refund) { out.risk = out.risk === "high" ? "high" : "medium"; out.reasons.push("B 限定 sole and exclusive remedy 为 repair or replace 且未见 refund，买方救济渠道收窄"); }
      if (!out.reasons.length) out.reasons.push("未检出 as-is、默示保证排除点名、知识/重大性限定词或保修期长度的明确变化");
      out.warChange = out.risk === "low" ? "未见实质变化" : "保护强度或范围调整";
      out.discDesc = "A 免责段 " + bp.dN + " 处(asIs=" + bp.asIs + ") → B " + tp.dN + " 处(asIs=" + tp.asIs + ")";
      out.qualDesc = "knowledge: " + (bp.kw ? "A有" : "A无") + "→" + (tp.kw ? "B有" : "B无") + "；material: " + (bp.mat ? "A有" : "A无") + "→" + (tp.mat ? "B有" : "B无");
      out.periodDesc = (bp.dur ? bp.dur.raw : "未提取") + " → " + (tp.dur ? tp.dur.raw : "未提取");
      out.remedyDesc = tp.soleFix ? "sole remedy 限修换(refund=" + tp.refund + ")" : "未检出 sole repair/replace 限定";
      out.directionDesc = out.direction;
      return out;
    }
  };

  var rulesById = {};
  rules.forEach(function (r) { rulesById[r.id] = r; });
  function ruleById(id) { return rulesById[id]; }

  // 预计算的风险级别微调与统一返回结构包装
  function normalizeRisk(rule, cmp, aPresent, bPresent, ra, rb) {
    var risk = cmp.risk || "low";
    var status = aPresent && bPresent ? "both" : (!aPresent && bPresent ? "added_in_b" : (aPresent && !bPresent ? "missing_in_b" : "none"));
    if (status === "added_in_b") {
      if (["liability_cap", "termination_suspension", "conditions_precedent"].indexOf(rule.id) < 0) {
        if (risk === "low") risk = "medium";
      }
      if (rule.id === "liability_cap" && risk === "low") risk = "medium";
    }
    if (status === "missing_in_b") {
      if (rule.id !== "consequential_damages" && rule.id !== "set_off") risk = rule.id === "warranties_disclaimer" ? risk : "high";
      // set_off 若 A 是许可而 B 未检出，也可能是转为默认禁止，风险提示已覆盖
      if (rule.id === "liability_cap" || rule.id === "termination_suspension" || rule.id === "indemnification" || rule.id === "warranties_disclaimer") {
        cmp.reasons.push("注意：B 未检出关键词不等于 B 全文必然无该机制（可能换用措辞或写入其他章节），须人工通读 B 确认");
      }
    }
    if (status === "none") risk = "none";
    return { status: status, risk: risk };
  }

  function compare(aText, bText, opts) {
    opts = opts || {};
    var A = String(aText == null ? "" : aText), B = String(bText == null ? "" : bText);
    var cards = [], highRiskConjunctionChange = false;
    rules.forEach(function (rule) {
      var ra = relSegs(A, rule), rb = relSegs(B, rule);
      var aPresent = ra.length > 0, bPresent = rb.length > 0;
      var weakA = rule.weakPatterns ? C.matchAny(rule.weakPatterns, A).length : 0;
      var weakB = rule.weakPatterns ? C.matchAny(rule.weakPatterns, B).length : 0;
      if (!aPresent && !bPresent) {
        cards.push({ id: rule.id, nameZh: rule.nameZh, status: "none", risk: "none", reasons: weakA || weakB ? ["仅命中弱上下文词（如灾害名词或 third-party claims），未形成完整机制匹配"] : [], weakOnly: true, messageZh: "A、B 均未检出该机制强匹配（如有异议请结合全文人工核对）。", suggestions: rule.suggestions, templateZh: rule.riskTemplateZh });
        return;
      }
      var cmp = comparators[rule.id](A, B, ra, rb) || { risk: "low", reasons: ["已命中机制关键词，需人工比较具体措辞"], direction: "需人工判断" };
      var nr = normalizeRisk(rule, cmp, aPresent, bPresent, ra, rb);
      var msg = cmp.messageZh || buildMessage(rule, cmp, nr.risk, nr.status);
      cards.push({
        id: rule.id, nameZh: rule.nameZh, enName: rule.enName, status: nr.status, risk: nr.risk,
        direction: cmp.direction, reasons: cmp.reasons, params: cmp.params || {},
        evidenceA: ra.slice(0, 2).map(function (s) { return segQuote(s.text); }),
        evidenceB: rb.slice(0, 2).map(function (s) { return segQuote(s.text); }),
        messageZh: msg, templateZh: rule.riskTemplateZh, suggestions: rule.suggestions
      });
    });

    // 全局人工复核提醒（与维度卡片并存展示，不与「未识别到特定法律机制变化」混为同一句话）
    var manualFlags = [];
    var rawFlatA = C.normFlat(A), rawFlatB = C.normFlat(B);
    var xRefs = [];
    if (rawFlatA !== rawFlatB) {
      var andA = C.findAll("\\band\\b", rawFlatA).length, andB = C.findAll("\\band\\b", rawFlatB).length;
      var orA = C.findAll("\\bor\\b", rawFlatA).length, orB = C.findAll("\\bor\\b", rawFlatB).length;
      // 仅在 and 与 or 呈反向一增一减时视为「and ↔ or 替换」，避免单纯新增列举项里的 or 误报
      if ((andA > andB && orB > orA) || (orA > orB && andB > andA)) {
        manualFlags.push("and 与 or 出现反向一增一减（and: " + andA + "→" + andB + "，or: " + orA + "→" + orB + "），可能存在并列条件改为选择条件（或反之）的法律逻辑变化，需人工核对");
      }
      var negA = C.findAll("\\b(?:not|no|never|neither|nothing)\\b", rawFlatA).length, negB = C.findAll("\\b(?:not|no|never|neither|nothing)\\b", rawFlatB).length;
      if (negA !== negB) manualFlags.push("否定词（not/no/never/neither/nothing）计数变化（A=" + negA + ", B=" + negB + "），请确认变化是否落在已展示维度的极性判断内，并排除双重否定歧义");
      ["notwithstanding", "subject to", "without prejudice to", "save for"].forEach(function (w) {
        var re = "\\b" + w.replace(" ", "\\s+") + "\\b";
        var n1 = C.findAll(re, rawFlatA).length, n2 = C.findAll(re, rawFlatB).length;
        if (n1 !== n2) manualFlags.push("连接/优先限定语 " + w + " 出现次数变化（A=" + n1 + " → B=" + n2 + "），需人工确认其修饰范围");
      });
      var secA = C.findAll("\\b(?:Sections?|Articles?|Schedules?|Exhibits?)\\s+[0-9A-Z]+(?:\\.\\d+)*[a-z]?", rawFlatA).map(function (m) { return m.text; });
      var secB = C.findAll("\\b(?:Sections?|Articles?|Schedules?|Exhibits?)\\s+[0-9A-Z]+(?:\\.\\d+)*[a-z]?", rawFlatB).map(function (m) { return m.text; });
      if (secA.join("|") !== secB.join("|")) {
        xRefs = secA.concat(secB.filter(function (x) { return secA.indexOf(x) < 0; }));
        manualFlags.push("交叉引用编号有变化（" + secA.join(", ") + " → " + secB.join(", ") + "），请人工核对新引用目标条款的内容");
      }
      if (C.test("\\b(?:incorporated\\s+(?:herein\\s+)?by\\s+reference|as\\s+set\\s+forth\\s+in\\s+(?:Exhibit|Schedule|Annex))", A + " " + B, "i")) {
        manualFlags.push("文本援引并入外部 Exhibit/Schedule/参考文件，外部文件内容未纳入比对");
      }
      if (A.length > 9000 || B.length > 9000) manualFlags.push("单条比对文本超过约 1500 词量级，请注意前端词级高亮是否发生截断（本规则匹配基于完整输入）");
    }

    var meaningful = cards.filter(function (c) { return c.risk !== "none"; });
    var needManualNotice = false, needReasons = [];
    if (meaningful.length === 0 && rawFlatA !== rawFlatB) {
      needManualNotice = true; needReasons.push("词面存在差异，但 10 个核心法律机制维度均未检出明确机制变化");
    } else if (meaningful.length > 0 && meaningful.every(function (c) { return c.risk === "low"; }) && rawFlatA !== rawFlatB) {
      needManualNotice = true; needReasons.push("虽有维度关键词命中，但所有命中维度均未确认参数、极性或触发门槛变化（仅低关注措辞/未明范围差异）");
    }

    // 跨维度联动提示
    var byId = {};
    cards.forEach(function (c) { byId[c.id] = c; });
    var crossNotes = [];
    if ((byId.liability_cap.risk !== "none") && (byId.indemnification.risk !== "none" || byId.consequential_damages.risk !== "none")) {
      crossNotes.push("联动提醒：责任上限、间接损失排除与赔偿义务必须合并阅读——若 indemnification 或特定保密/IP 违约被列为 cap 或 damages exclusion 的 carve-out，名义上的上限数字和豁免条款并不能限制该部分敞口。");
    }

    return {
      noticeLabel: "本地规则辅助分析，仅供参考，非法律意见；由关键词与正则即时匹配生成，不构成 AI 或律师结论。",
      directionConvention: "A 为基准文本、B 为对照文本；risk 表示需要人工复核的关注优先级，非对某一方‘绝对风险好坏’的裁决。",
      summary: {
        matchedDimensions: meaningful.length,
        highCount: cards.filter(function (c) { return c.risk === "high"; }).length,
        mediumCount: cards.filter(function (c) { return c.risk === "medium"; }).length,
        needManualReviewNotice: needManualNotice,
        manualNoticeText: needManualNotice ? "未识别到特定法律机制变化，需人工审阅完整条款" : "",
        manualReasons: needReasons,
        manualReviewCautions: manualFlags
      },
      crossMechanismNotes: crossNotes,
      manualReviewCautions: manualFlags,
      dimensions: cards
    };
  }

  function buildMessage(rule, cmp, risk, status) {
    var riskZh = { high: "高关注", medium: "中关注", low: "低关注", none: "未检出" }[risk] || risk;
    var stZh = { added_in_b: "B 相对 A 新增检出", missing_in_b: "A 命中但 B 未检出", both: "双方均命中" }[status] || status;
    var basePart = cmp.capChange ? cmp.capChange : (cmp.exclChange || cmp.changeDesc || cmp.periodKind || cmp.cpChange || cmp.fmChange || cmp.warChange || "");
    var msg = "【" + riskZh + "】" + rule.nameZh + "（" + stZh + "）：相较 A，B " + (cmp.direction || "变化方向需人工核对");
    if (basePart && typeof basePart === "string" && basePart.length < 30) {
      var ab = basePart.split("→");
      if (ab.length < 2 || ab[0].trim() !== ab[1].trim()) msg += "（" + basePart + "）";
    }
    var reasonStr = (cmp.reasons && cmp.reasons.length) ? cmp.reasons.slice(0, 2).join("；") : "详见下方参数与原文片段对比";
    msg += "。要点：" + reasonStr;
    return msg;
  }

  return { compare: compare, rulesById: rulesById };
}


// ===== Block D: Part 2 七类规则与逻辑链生成器 =====
var PELogicRules = [
  { id: "condition", labelZh: "前提条件", chainLabel: "前提条件", baseWeight: 3,
    re: "\\bWhere\\s+|\\bIf\\s+|\\bOnly\\s+if\\b\\s*|\\bProvided\\s+(?:always\\s+)?that\\b|\\bSubject\\s+to\\b|\\bIn\\s+the\\s+event\\s+that\\b|\\bUpon\\s+condition\\s+that\\b",
    explainTpl: "检测到前提引导语「{match}」：其后条件短语是主句权利义务生效的前提；注意后置条件可能仅修饰紧邻分句。" },
  { id: "obligation", labelZh: "义务表达", chainLabel: "承担义务", baseWeight: 2,
    re: "\\b(?:shall|must)(?:\\s+(?:not|hereby|duly|promptly|immediately|jointly|severally)){0,4}\\s+(?:be\\s+)?[a-z]{2,}\\b|\\b(?:be|is|are|was|were)\\s+(?:obliged|required|bound)\\s+to\\b|\\b(?:undertakes?|covenants?|agrees?)\\s+to\\b|\\b(?:undertake|covenant|agree)\\s+to\\b|\\bshall\\b(?=\\s*[,;])|\\bmust\\b(?=\\s*[,;])",
    explainTpl: "检测到义务表达「{match}」：合同语境下通常设定义务或承诺，需核对义务主体、否定词与被动结构。" },
  { id: "right", labelZh: "权利与裁量", chainLabel: "权利或裁量", baseWeight: 2,
    re: "\\b(?:may|can)\\s+(?:not\\s+)?(?:be\\s+)?[a-z]{2,}\\b|\\b(?:shall\\s+be|is|are|be)\\s+entitled\\s+to\\b|\\b(?:shall\\s+have|has|have)\\s+the\\s+(?:right|option|power)\\s+to\\b|\\b(?:at|in)\\s+(?:its|their)\\s+(?:sole\\s+)?discretion\\b|\\breserves?\\s+the\\s+right\\s+to\\b|\\bmay\\b(?=\\s*[,;])",
    explainTpl: "检测到权利/裁量信号「{match}」：通常授予特定主体选择权或行动权限（may 在结果语境也可能表示可能性）。" },
  { id: "exception", labelZh: "例外与限制", chainLabel: "例外或限制", baseWeight: 3,
    re: "\\b(?:unless|except(?:\\s+for|\\s+that|\\s+to\\s+the\\s+extent)?|save\\s+(?:for|that)|provided\\s+(?:always\\s+)?that|to\\s+the\\s+extent|subject\\s+to)\\b",
    explainTpl: "检测到限制/但书信号「{match}」：一般权利或义务在此受例外、比例范围（to the extent）或否定条件限制。" },
  { id: "breach_remedy", labelZh: "违约与救济", chainLabel: "违约或救济", baseWeight: 1,
    re: "\\b(?:material\\s+|substantial\\s+|fundamental\\s+)?breach(?:es)?\\b|\\b(?:fail|fails|failed|failure)\\s+to\\s+(?:perform|pay|deliver|cure|comply)\\b|\\bevents?\\s+of\\s+default\\b|\\bdamages\\b|\\bindemnif(?:y|ies|ied|ication)\\b|\\bspecific\\s+performance\\b|\\bterminat(?:e|es|ed)\\s+[^,.;]{0,40}?\\bfor\\s+cause\\b|\\btermination\\s+for\\s+cause\\b|\\bliquidated\\s+damages\\b|\\binjunctive\\s+relief\\b|\\bequitable\\s+relief\\b",
    explainTpl: "检测到违约/救济信号「{match}」：界定触发责任的不履行行为或救济后果，需核对多项救济是否可并用。" },
  { id: "priority_exemption", labelZh: "优先顺位与免责", chainLabel: "优先或免责", baseWeight: 4,
    re: "\\bnotwithstanding(?:\\s+anything\\s+to\\s+the\\s+contrary|\\s+the\\s+foregoing)?\\b|\\bin\\s+the\\s+event\\s+of\\s+(?:any\\s+)?conflict\\b|\\bconflict\\s+between\\b|\\bprevail(?:s|ing)?\\s+over\\b|\\blimitation\\s+of\\s+liability\\b|\\bconsequential\\s+damages\\b|\\bwaiv(?:e|es|ed|er)\\b|\\bwithout\\s+(?:any\\s+)?liability\\b|\\bshall\\s+not\\s+be\\s+liable\\b|\\bunder\\s+no\\s+circumstances\\s+(?:shall|will)\\b",
    explainTpl: "检测到优先/免责信号「{match}」：notwithstanding 表示优先适用；waive 表示放弃权利；liability 类表示免责或限责。" },
  { id: "deadline", labelZh: "期限与时点", chainLabel: "期限或时点", baseWeight: 3,
    re: "\\bwithin\\s+(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|thirty|sixty)\\s+(?:calendar\\s+|business\\s+)?(?:days?|months?|years?|hours?)\\b|\\bprior\\s+to\\b|\\bno\\s+(?:later|earlier)\\s+than\\b|\\bnot\\s+later\\s+than\\b|\\bupon\\b|\\buntil\\b|\\beffective\\s+as\\s+of\\b|\\bon\\s+or\\s+(?:before|after)\\b|\\bpromptly\\b|\\bas\\s+soon\\s+as\\s+(?:reasonably\\s+)?practicable\\b",
    explainTpl: "检测到时间/期限信号「{match}」：请核对起算事件（upon/after 后内容）及 calendar/business days 口径。" }
];

function analyzeLegalLogic(text, C) {
  C = C || PELocalCommon;
  var raw = String(text || "");
  var byId = {};
  PELogicRules.forEach(function (r) { byId[r.id] = r; });

  function clauseWindow(start, end, maxLen, cat, matchText) {
    var limit = maxLen || 95;
    if (cat !== "condition" && cat !== "exception") {
      // 普通短语直接展示精确命中词；只有裸情态动词（shall/may 后带插入语）向后多看 60 字符便于看到主动词
      if (/^(?:shall|must|may)$/i.test(String(matchText || "").trim())) return C.snip(raw.slice(start, start + 60), 60);
      return C.snip(raw.slice(start, end), 70);
    }
    var after = raw.slice(end, end + limit);
    var stop = after.search(/[,;]/);
    var ext = stop >= 0 ? after.slice(0, stop) : after;
    return C.snip(raw.slice(start, end) + ext, limit);
  }

  var candidates = [];
  PELogicRules.forEach(function (rule) {
    C.findAll(rule.re, raw, "gi").forEach(function (m) {
      var low = m.text.toLowerCase().replace(/\s+/g, " ").trim();
      var cat = rule.id;
      // 多义词分流
      if (low.indexOf("subject to") === 0) {
        var before = raw.slice(0, m.index);
        var sinceBreak = before.split(/[.;]/).pop().replace(/\s+/g, "");
        cat = sinceBreak.length === 0 ? "condition" : "exception";
      } else if (low.indexOf("provided") === 0) {
        var b2 = raw.slice(0, m.index).split(/[.;]/).pop().replace(/\s+/g, "");
        cat = b2.length === 0 ? "condition" : "exception";
      }
      // 排除定义性 shall mean 及授权性 shall be entitled（后者归 right）
      if (cat === "obligation" && (/^shall\s+mean\b/i.test(m.text) || /\bshall\s+be\s+entitled\b/i.test(m.text))) return;
      // 排除非时间 upon
      if (cat === "deadline" && /^upon\b/i.test(m.text)) {
        var pre = raw.slice(Math.max(0, m.index - 20), m.index);
        if (/\b(?:rely|relied|reliance|based)\s+$/i.test(pre)) return;
      }

      var weight = rule.baseWeight, shortLabel = byId[cat].chainLabel, extraNote = "";
      if (cat === "breach_remedy") {
        if (/\b(?:damages|indemnif\w*|specific performance|liquidated\w*|terminat\w*|injunctive relief|equitable relief)\b/i.test(m.text)) shortLabel = "救济或责任后果";
        else shortLabel = "违约或不履行触发";
        if (/specific performance|liquidated damages|terminat\w*\s+[^,.;]{0,40}?for\s+cause|injunctive relief|equitable relief/i.test(m.text)) weight = 4;
      } else if (cat === "priority_exemption") {
        shortLabel = /\b(?:notwithstanding|conflict|prevail)/i.test(m.text) ? "优先适用（排除冲突）" : "免责或责任限制";
      } else if (cat === "deadline") {
        if (/promptly|as\s+soon\s+as/i.test(m.text)) { shortLabel = "模糊期限（无固定天数）"; extraNote = "promptly / as soon as practicable 属合理期限标准，易生争议。"; }
        else if (/within/i.test(m.text) && !/calendar|business/i.test(m.text)) extraNote = "未注明 calendar/business days 口径。";
      } else if (cat === "right") {
        if (/^may\s+(?:result|cause|lead|occur|vary|differ)\b/i.test(m.text)) { shortLabel = "可能性表述（may）"; extraNote = "此处 may 后接 result/cause 等词，更可能表示可能性而非授权。"; weight = 1; }
        if (/sole\s+discretion/i.test(m.text)) { shortLabel = "单方自由裁量权"; weight = 3; }
      } else if (cat === "obligation") {
        if (/shall/i.test(m.text)) {
          if (/\bshall\s+(?:be\s+)?(?:paid|delivered|performed|made|given|provided|done)\b/i.test(m.text)) extraNote = "被动语态：义务承担主体可能未在该片段直接明示。";
          var subjRe = new RegExp("((?:Each|Either|Any|The)\\s+(?:Party|Buyer|Seller|Licensor|Licensee|Company|Contractor|Employer|Employee|Customer|Supplier|Indemnitor|Indemnitee|Lessor|Lessee|Borrower|Lender)\\b|The\\s+[A-Z][a-z]+(?:\\s+[A-Z][a-z]+){0,2})\\s+" + m.text.replace(/\s+/g, "\\s+"), "i");
          var sm = subjRe.exec(raw.slice(Math.max(0, m.index - 70), m.end));
          if (sm) shortLabel = "承担义务（主体：" + sm[1] + "）";
        }
      } else if (cat === "condition" || cat === "exception") {
        if (cat === "condition") weight = 3;
      }
      candidates.push({ cat: cat, start: m.index, end: m.end, text: m.text, snippet: clauseWindow(m.index, m.end, 95, cat, m.text), weight: weight, shortLabel: shortLabel, extraNote: extraNote });
    });
  });

  // 区间重叠消解：权重高者优先
  candidates.sort(function (x, y) {
    if (y.weight !== x.weight) return y.weight - x.weight;
    if (x.start !== y.start) return x.start - y.start;
    return (y.end - y.start) - (x.end - x.start);
  });
  var accepted = [];
  candidates.forEach(function (c) {
    var overlap = accepted.some(function (a) { return c.start < a.end && a.start < c.end; });
    if (!overlap) accepted.push(c);
  });
  accepted.sort(function (x, y) { return x.start - y.start; });

  // 细分标签（主被动/模糊期限等）在合并前保留到 orderedNodes 明细
  var orderedNodes = accepted.map(function (n) {
    var explain = byId[n.cat].explainTpl.replace("{match}", n.text);
    if (n.extraNote) explain += " " + n.extraNote;
    return {
      cat: n.cat, labelZh: byId[n.cat].labelZh, chainLabel: n.shortLabel, start: n.start, end: n.end,
      match: n.text, snippet: n.snippet, explainZh: explain
    };
  });

  // 判断后置条件提示
  var warnings = [];
  for (var i = 0; i < orderedNodes.length; i++) {
    var nd = orderedNodes[i];
    if ((nd.cat === "condition" || nd.cat === "exception") && i > 0 && nd.start - orderedNodes[i - 1].end > 0) {
      var between = raw.slice(orderedNodes[i - 1].end, nd.start);
      if (/^[\s,]+$/.test(between) && orderedNodes[i - 1].start < nd.start) {
        // 判断前面是否已经有 obligation / right / breach_remedy
        var hasEarlierMain = orderedNodes.slice(0, i).some(function (p) { return p.cat === "obligation" || p.cat === "right" || p.cat === "breach_remedy"; });
        if (hasEarlierMain && (nd.cat === "condition" || /^provided\s+that/i.test(nd.match))) {
          nd.chainLabel = nd.cat === "condition" ? "后置条件（常修饰紧邻前项）" : nd.chainLabel;
          warnings.push("末尾出现后置条件/但书「" + C.snip(nd.snippet, 60) + "」：很可能仅限定其紧邻的前项义务或权利，翻译时不宜机械整句前置。");
          break;
        }
      }
    }
  }
  if (/\b(?:promptly|as\s+soon\s+as\s+(?:reasonably\s+)?practicable)\b/i.test(raw)) warnings.push("句中含 promptly / as soon as practicable 模糊时间标准，未约定固定天数，履约及时性可能产生争议。");
  var passiveOnlyObl = orderedNodes.some(function (n) { return n.cat === "obligation" && /被动语态/.test(n.explainZh); }) && orderedNodes.filter(function (n) { return n.cat === "obligation" && !/被动语态/.test(n.explainZh); }).length === 0;
  if (passiveOnlyObl) warnings.push("本句义务表达均为被动语态（be + 过去分词），请重点确认动作执行者/付款义务人是谁。");
  if (!/\b(?:days?)\b/i.test(raw) && /\b(?:upon|prior to)\b/i.test(raw)) warnings.push("句中期限以事件触发（upon/prior to）而非固定天数表示，义务时点取决于触发事件何时完成及是否有前置通知。");

  // 视图 1：语序逻辑链（嵌套挂载例外，合并相邻同类）
  var chainTokens = [];
  orderedNodes.forEach(function (nd, idx) {
    var prev = orderedNodes[idx - 1];
    var label = nd.chainLabel;
    var shortSnip = C.snip(nd.snippet, 44);
    var isException = nd.cat === "exception";
    if (isException && prev && ["obligation", "right", "breach_remedy"].indexOf(prev.cat) >= 0 && nd.start - prev.end <= 160 && chainTokens.length) {
      // 挂载到前一个链 token 上
      chainTokens[chainTokens.length - 1].extraLimit = shortSnip;
      return;
    }
    chainTokens.push({ label: label, snip: shortSnip, snippets: [shortSnip], cat: nd.cat, count: 1 });
    // 合并相邻同 cat 节点
    var cur = chainTokens[chainTokens.length - 1];
    var before = chainTokens[chainTokens.length - 2];
    if (before && before.cat === cur.cat && !before.extraLimit && before.label === cur.label) {
      before.count++;
      if (before.snippets.length < 2) before.snippets.push(cur.snippets[0]);
      before.snip = before.snippets.join("；");
      chainTokens.pop();
    }
  });
  var truncatedChain = chainTokens.length > 14;
  var shownTokens = truncatedChain ? chainTokens.slice(0, 14) : chainTokens;
  var chainText = shownTokens.map(function (t) {
    var base = t.label + (t.count > 1 ? " ×" + t.count : "") + "（" + t.snip + "）";
    if (t.extraLimit) base += "【受例外/限制：" + t.extraLimit + "】";
    return base;
  }).join(" → ");
  if (truncatedChain) chainText += " → …（其余节点见下方明细）";

  // 视图 2：五槽功能摘要
  function nodesOf(cats) { return orderedNodes.filter(function (n) { return cats.indexOf(n.cat) >= 0; }); }
  function fmtSlot(arr) {
    if (!arr.length) return "";
    return arr.slice(0, 3).map(function (n) { return C.snip(n.snippet, 55); }).join("；") + (arr.length > 3 ? " 等（共 " + arr.length + " 处）" : "");
  }
  var slotDefs = [
    { key: "条件/前提", arr: nodesOf(["condition"]) },
    { key: "义务主体与行为", arr: nodesOf(["obligation"]) },
    { key: "权利/救济", arr: nodesOf(["right", "breach_remedy"]) },
    { key: "例外与优先/免责", arr: nodesOf(["exception", "priority_exemption"]) },
    { key: "期限/时点", arr: nodesOf(["deadline"]) }
  ];
  var presentSlots = [], missingSlots = [];
  slotDefs.forEach(function (s) {
    if (s.arr.length) presentSlots.push(s.key + "：" + fmtSlot(s.arr));
    else missingSlots.push(s.key);
  });
  var functionalSummary = presentSlots.length ? presentSlots.join(" → ") : "未检出常见逻辑连接标记，可能为简单陈述句、定义句或独立标题，建议按主谓宾直接阅读。";
  if (missingSlots.length && presentSlots.length) {
    functionalSummary += "。（未检出标记的槽位：" + missingSlots.join("、") + "——未检出关键词不等于原文无隐含要素）";
  }

  return {
    noticeLabel: "本地规则辅助分析，仅供参考，非法律意见；逻辑链为关键词定位拼接，嵌套从句修饰范围需人工判断。",
    chainZh: chainText,
    functionalSummaryZh: functionalSummary,
    missingSlots: missingSlots,
    warnings: warnings,
    nodes: orderedNodes
  };
}


// ===== Block E: Part 3 判例 Brief 五要素信号与锚点证据提取 =====
var PEBriefRules = [
  { key: "facts", anchorKeys: ["facts"], titleZh: "Facts 事实梳理",
    oneSentenceZh: "法院采信的、与法律适用相关的案件事实与程序经过（谁、何时、做了什么及下级法院如何处理），不是当事人的全部陈述或法律评价。",
    briefKey: "factsZh", stepIdx: 0,
    signals: [
      { re: "\\b(?:alleged(?:ly)?|factual\\s+background|statement\\s+of\\s+facts|procedural\\s+history)\\b", w: 3.5 },
      { re: "\\b(?:filed\\s+(?:a\\s+)?(?:suit|complaint|action)|entered\\s+into|executed|purchased|employed|hired|shipped|delivered|leased)\\b", w: 2 },
      { re: "\\b(?:on\\s+(?:or\\s+about\\s+)?)?(?:January|February|March|April|May|June|July|August|September|October|November|December)\\s+\\d{1,2},\\s+\\d{4}\\b", w: 2.5 },
      { re: "\\b(?:district\\s+court|trial\\s+court|court\\s+of\\s+appeals|lower\\s+court)\\b[^.;]{0,60}\\b(?:granted|denied|held|found|ruled|dismissed)\\b", w: 2.5 },
      { re: "\\b(?:plaintiff|defendant|appellant|appellee|petitioner|respondent)\\b", w: 0.8 }
    ] },
  { key: "issues", anchorKeys: ["issues"], titleZh: "Issues 争点提炼",
    oneSentenceZh: "法院必须给出答案的法律问题（常可改写为 whether 问句），它问的是法律上如何裁判，而不是案件发生了什么事实。",
    briefKey: "issuesZh", stepIdx: 1,
    signals: [
      { re: "\\b(?:the\\s+(?:central\\s+|principal\\s+|threshold\\s+|ultimate\\s+)?(?:issue|question)\\s+(?:is|presented|before)|question\\s+presented|questions\\s+presented)\\b", w: 4 },
      { re: "\\bwhether\\b", w: 3 },
      { re: "\\b(?:we\\s+must\\s+(?:decide|determine)|this\\s+court\\s+must\\s+(?:decide|determine)|we\\s+address\\s+whether)\\b", w: 3.5 },
      { re: "\\b(?:argues?|argued|contends?|contended|asserts?)\\s+that\\b", w: 1.2 }
    ] },
  { key: "rules", anchorKeys: ["rules", "rule"], titleZh: "Rules 法律规则",
    oneSentenceZh: "法院裁判依据或阐释的抽象法律规范、条文、先例原则或要件测试标准；Rule 是规范本身，套用到本案事实得出结果的过程属于 Reasoning。",
    briefKey: "ruleZh", stepIdx: 3,
    signals: [
      { re: "\\b(?:well[- ]settled\\s+(?:rule|principle)|established\\s+(?:rule|principle)|general\\s+rule|fundamental\\s+principle)\\b", w: 4 },
      { re: "\\b(?:elements?\\s+of|prima\\s+facie|standard\\s+of\\s+(?:review|proof)|precedent|binding\\s+authority)\\b", w: 3.5 },
      { re: "\\bpursuant\\s+to\\b", w: 2 },
      { re: "\\b(?:Section|Article|§)\\s*\\d+|\\b\\d+\\s+U\\.\\s?S\\.C\\.\\s*§?\\s*\\d+", w: 2 },
      { re: "\\b[A-Z][A-Za-z&.'-]*(?:\\s+[A-Z][A-Za-z&.'-]*){0,3}\\s+v\\.\\s+[A-Z][A-Za-z&.'-]+", w: 2.5 }
    ] },
  { key: "reasoning", anchorKeys: ["reasoning"], titleZh: "Reasoning 裁判说理",
    oneSentenceZh: "法院把规则适用于本案事实、回应双方论点及先例的推理过程（为什么这么判），区别于只给结论的 Holding。",
    briefKey: "reasoningZh", stepIdx: null,
    signals: [
      { re: "\\b(?:we\\s+(?:agree|disagree|reject|accept)|we\\s+are\\s+persuaded|unpersuasive|convincing)\\b", w: 3.5 },
      { re: "\\b(?:distinguish(?:ed|able|ing)?|analogous\\s+to|inapposite|contrary\\s+to\\s+(?:the\\s+)?holding)\\b", w: 3.5 },
      { re: "\\bbecause\\b", w: 2.5 },
      { re: "\\b(?:in\\s+light\\s+of|in\\s+view\\s+of|given\\s+that)\\b", w: 2 },
      { re: "\\b(?:moreover|furthermore|however|nevertheless|even\\s+if|even\\s+assuming)\\b", w: 2 },
      { re: "\\b(?:therefore|thus|accordingly)\\b", w: 1.5 }
    ] },
  { key: "holding", anchorKeys: ["holding"], titleZh: "Holding 裁判结果",
    oneSentenceZh: "法院对本案争点作出的决定性结论与判决主文处置（谁胜诉、affirmed/reversed/remanded），只给结论是什么而不展开理由。",
    briefKey: "holdingZh", stepIdx: 2,
    signals: [
      { re: "\\bwe\\s+(?:hold|conclude|affirm|reverse)\\b", w: 4.5 },
      { re: "\\b(?:the\\s+court\\s+holds|it\\s+is\\s+ordered|ordered,\\s+adjudged)\\b", w: 4.5 },
      { re: "\\b(?:held\\s+that|holding\\s+that)\\b", w: 4, priorCaseDiscount: true },
      { re: "\\b(?:reversed\\s+and\\s+remanded|reversed\\s+in\\s+part|affirmed\\s+in\\s+part|judgment\\s+(?:is|was|be)\\s+(?:affirmed|reversed|vacated|modified))\\b", w: 5 },
      { re: "\\b(?:affirmed|reversed|remanded|vacated)\\b", w: 3 },
      { re: "\\bfor\\s+the\\s+(?:foregoing|above)\\s+reasons\\b", w: 3 }
    ] }
];

// 用等长占位符屏蔽缩写与数字中的点，保证 slice 回原句时索引与逐字文本完全不变
function maskDotsForSentenceSplit(text) {
  var s = String(text || "");
  var re = /\b(?:e\.g|i\.e|etc|vs|v|No|Nos|Inc|Corp|Ltd|Co|Assn|Bros|Jr|Sr|St|Mt|Dr|Mr|Mrs|Ms|Prof|Hon|J|JJ|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.|\b[A-Z]\.|\b\d+\.\d+\b|\b(?:[A-Za-z]\.){2,}|S\.\s*Ct\.|F\.\s*Supp\.|\b[A-Za-z]\.\d+[a-z]*\.?/g;
  return s.replace(re, function (m) { return m.replace(/\./g, "\uE000"); });
}

function splitLegalSentences(text) {
  var orig = String(text || "");
  if (!orig.trim()) return [];
  var masked = maskDotsForSentenceSplit(orig);
  var re = /([.!?]+(?:["”')\]]+)?)\s+/g, m, start = 0, spans = [];
  while ((m = re.exec(masked)) !== null) {
    var end = m.index + m[1].length;
    spans.push({ start: start, end: end });
    start = m.index + m[0].length;
  }
  if (start < masked.length) spans.push({ start: start, end: masked.length });
  var out = [];
  spans.forEach(function (sp) {
    var seg = orig.slice(sp.start, sp.end);
    var leftTrim = seg.search(/\S/);
    if (leftTrim < 0) return;
    var trimmed = seg.replace(/^\s+|\s+$/g, "");
    var s0 = sp.start + leftTrim, s1 = s0 + trimmed.length;
    out.push({ text: orig.slice(s0, s1), start: s0, end: s1 });
  });
  return out;
}

function buildBriefEvidence(doc, opts) {
  opts = opts || {};
  var C = PELocalCommon;
  var cm = opts.caseMeta || ((window.V3_CASE_META || {})[doc && doc.id] || {});
  var bd = opts.briefData || null; // 在 app.js 内传入 getCaseBriefData(doc) 即可
  var cb = (bd && bd.raw) || {};
  var anchors = cm.briefAnchors || {};
  var sections = (doc && doc.sections) || [];
  var cautionRe = "\\b(?:dissenting|I\\s+dissent|dissent\\s+from\\s+the\\s+majority|concurring\\s+opinion|concurrence\\s+in\\s+part)\\b";

  function scoreSentence(sentText, rule, idx, total) {
    var score = 0, hits = [];
    rule.signals.forEach(function (sg) {
      var m = new RegExp(sg.re, "i").exec(sentText);
      if (!m) return;
      var w = sg.w;
      if (sg.priorCaseDiscount && /\bv\.\s+[A-Z]/.test(sentText)) w = Math.min(w, 1.5);
      score += w;
      hits.push(C.snip(m[0], 30) + "(+" + w + ")");
    });
    // 过短句（少于 6 个词，如 "We largely agree."）信号词虽中但信息量不足，打 6 折避免盖过完整论证句
    var wordCount = sentText.trim().split(/\s+/).length;
    if (wordCount < 6) score = score * 0.6;
    if (rule.key === "issues" && idx === 0) score += 0.8; // 轻微位置偏好
    if (rule.key === "holding" && idx === total - 1) score += 0.8;
    return { score: score, hits: hits };
  }

  function briefZhOf(rule) {
    if (rule.key === "reasoning") {
      var rZh = cm.reasoningZh || cb.reasoningZh;
      if (rZh) return { text: rZh, sourceLabel: "中文 Brief 说理整理（数据文件整理，非本地规则生成）" };
      return { text: "裁判说理中文精析整理中；请对照英文锚定段落原文阅读。", sourceLabel: "暂无人工整理中文精析（如实提示）" };
    }
    var v = cb[rule.briefKey];
    if (!v && bd && bd.steps && rule.stepIdx != null && bd.steps[rule.stepIdx]) v = bd.steps[rule.stepIdx][1];
    return v
      ? { text: v, sourceLabel: "中文 Brief 解释（概括，来自整理数据，非英文单句逐字译文）" }
      : { text: "该要素暂无结构化中文 Brief 摘要，请直接阅读英文原文段落。", sourceLabel: "未提供中文 Brief 摘要" };
  }

  var results = PEBriefRules.map(function (rule) {
    var bz = briefZhOf(rule);
    var list = null;
    (rule.anchorKeys || []).forEach(function (k) { if (!list && Array.isArray(anchors[k]) && anchors[k].length) list = anchors[k]; });
    var baseCard = {
      key: rule.key, titleZh: rule.titleZh, oneSentenceZh: rule.oneSentenceZh,
      briefZh: bz.text, briefZhLabel: bz.sourceLabel,
      quotes: [], skippedAnchors: [], unanchoredCandidates: [], warnings: []
    };

    if (!list || !list.length) {
      baseCard.status = "unanchored";
      baseCard.statusLabelZh = "暂未锚定原文段落";
      baseCard.statusNoteZh = "该要素在 briefAnchors 中暂无锚点数据（当前数据文件未提供 rule 锚点属预期情况）。中文 Brief 摘要如上方所示，但不将其冒充英文原句译文。";
      if (opts.includeCandidates) {
        // 显式开启才做全篇候选，且放在独立字段，不与 quotes 混淆
        var cands = [];
        sections.forEach(function (sec, si) {
          (sec.paragraphs || []).slice(0, 80).forEach(function (p, pi) {
            if (!p || !p.en) return;
            var ss = splitLegalSentences(p.en);
            ss.forEach(function (s, ii) {
              var sc = scoreSentence(s.text, rule, ii, ss.length);
              if (sc.score >= 4) cands.push({ textEn: s.text, secIndex: si, paraIndex: pi, score: sc.score, signalHits: sc.hits });
            });
          });
        });
        cands.sort(function (a, b) { return b.score - a.score; });
        baseCard.unanchoredCandidates = cands.slice(0, 3);
      }
      return baseCard;
    }

    list.forEach(function (a, ai) {
      var secIndex = a && a.secIndex != null ? Number(a.secIndex) : NaN;
      if (!isFinite(secIndex) || secIndex < 0 || secIndex >= sections.length || Math.floor(secIndex) !== secIndex) {
        baseCard.skippedAnchors.push({ anchorIndex: ai, raw: a, reason: "secIndex 无效或超出当前文档章节范围（" + (sections.length) + " 节）" });
        return;
      }
      var sec = sections[secIndex], paras = sec.paragraphs || [];
      var secTitle = sec.headingEn || (sec.num != null ? "Section " + sec.num : "Section index " + secIndex);
      var piRaw = a.paraIndex;
      if (piRaw == null) {
        // 整节锚点：在本节内扫描候选并明确标注非精确段落锚点
        var secCands = [];
        paras.slice(0, 30).forEach(function (p, pi) {
          if (!p || !p.en || !p.en.trim()) return;
          var ss = splitLegalSentences(p.en);
          ss.forEach(function (s, ii) {
            var sc = scoreSentence(s.text, rule, ii, ss.length);
            if (sc.score > 0) secCands.push({ textEn: s.text, secIndex: secIndex, paraIndex: pi, score: sc.score, signalHits: sc.hits, fullParaEn: p.en, fullParaZh: p.zh || null });
          });
        });
        secCands.sort(function (x, y) { return y.score - x.score; });
        baseCard.warnings.push("第 " + (ai + 1) + " 个锚点未指定 paraIndex（整节锚点）：已按本节信号词筛选候选句，需人工核对具体段落归属。");
        secCands.slice(0, 2).forEach(function (q) {
          q.anchorMode = "section_scan"; q.lowSignalInParagraph = false; q.locationLabel = secTitle + " · 第 " + (q.paraIndex + 1) + " 段（整节锚点内筛选）";
          q.caution = new RegExp(cautionRe, "i").test(q.fullParaEn);
          baseCard.quotes.push(q);
        });
        return;
      }
      var pi = Number(piRaw);
      if (!isFinite(pi) || Math.floor(pi) !== pi || pi < 0 || pi >= paras.length) {
        baseCard.skippedAnchors.push({ anchorIndex: ai, raw: a, reason: "paraIndex=" + piRaw + " 越界（该节共 " + paras.length + " 段），未做静默截断替换" });
        return;
      }
      var p = paras[pi], en = p && p.en ? String(p.en) : "";
      if (!en.trim()) {
        baseCard.skippedAnchors.push({ anchorIndex: ai, raw: a, reason: "锚点段落 p.en 为空或缺失" });
        return;
      }
      var sents = splitLegalSentences(en);
      var scored = sents.map(function (s, ii) {
        var r = scoreSentence(s.text, rule, ii, sents.length);
        return { textEn: s.text, score: r.score, signalHits: r.hits, sentIdx: ii };
      });
      scored.sort(function (x, y) { return y.score !== x.score ? y.score - x.score : x.sentIdx - y.sentIdx; });
      var best = scored[0], second = scored[1];
      var top = best && best.score > 0 ? [best] : (best ? [best] : []);
      if (second && best && second.score > 0 && second.score >= Math.max(2.5, best.score * 0.5)) top.push(second);
      // 锚点优先，保留原句但不伪造分数
      var isLowSig = top.length > 0 && top[0].score <= 0;
      top.forEach(function (q, qi) {
        baseCard.quotes.push({
          textEn: q.textEn, score: q.score, signalHits: q.signalHits,
          secIndex: secIndex, paraIndex: pi, secTitle: secTitle,
          locationLabel: secTitle + " · 第 " + (pi + 1) + " 段" + (qi > 0 ? "（备选原句）" : "（代表原句）"),
          anchorMode: "paragraph",
          lowSignalInParagraph: isLowSig,
          fullParaEn: en, fullParaZh: p.zh || null,
          caution: new RegExp(cautionRe, "i").test(en)
        });
      });
      if (isLowSig) baseCard.warnings.push("段落（secIndex=" + secIndex + ", paraIndex=" + pi + "）未命中本要素典型信号词；已按数据锚点忠实展示原段，请人工核对归属。");
    });

    if (!baseCard.quotes.length) {
      if (baseCard.skippedAnchors.length) {
        baseCard.status = "invalid_anchor";
        baseCard.statusLabelZh = "暂未锚定到有效原文段落";
        baseCard.statusNoteZh = "原数据存在锚点记录，但索引越界或段落英文缺失，可能因文本版本更新偏移。为避免展示无关段落，本卡不展示未核对原文。请通过左侧 Section 目录人工核对。";
      } else {
        baseCard.status = "unanchored";
        baseCard.statusLabelZh = "暂未锚定原文段落";
        baseCard.statusNoteZh = "未能解析出可展示的锚点段落。";
      }
    } else {
      baseCard.status = baseCard.skippedAnchors.length ? "anchored_partial" : "anchored";
      baseCard.statusLabelZh = baseCard.status === "anchored" ? "已锚定原文段落" : "部分锚点有效";
      baseCard.statusNoteZh = "英文引文均逐字截取自对应锚定段落；代表原句由本地信号词筛选，建议点击展开整段或跳转正文核对上下文。右侧中文为 Brief 概括解释，非单句逐字译文。";
    }
    return baseCard;
  });

  return {
    noticeLabel: "本地规则辅助定位与展示，仅供参考，非法律意见；英文原文逐字摘自原判决数据，中文 Brief 解释来自整理数据。",
    anchorKeysFound: Object.keys(anchors),
    elements: results
  };
}

return {
  makeComparator: function () { return createClauseComparator(PELocalCommon, PEClauseRules); },
  analyzeLogic: function (text) { return analyzeLegalLogic(text, PELocalCommon); },
  splitLegalSentences: splitLegalSentences,
  buildBriefEvidence: buildBriefEvidence
};
})();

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
  var account = {
    user: null, available: false, applying: false, syncTimer: null, es: null,
    baseVersion: 0, dirty: false, dirtySeq: 0, inflight: false,
    uploadChain: Promise.resolve()
  };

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
    logic: "条款逻辑与要件", synonym: "近义法律词辨析", collocation: "法律搭配填空",
    zh_to_en: "中译英", en_to_zh: "英译中"
  };
  var QTYPE_SHORT = {
    mixed: "混合实战", context_meaning: "语境词义", connector_cloze: "逻辑连接词",
    logic: "条款逻辑", synonym: "近义辨析", collocation: "搭配完形", zh_to_en: "中译英", en_to_zh: "英译中"
  };
  var QTYPE_SUB = {
    mixed: "五大实战题型混合抽题，错题与未做题优先",
    context_meaning: "多义词在法律文本中的精确义项，如 avoid 表「宣告无效」",
    connector_cloze: "完整功能短语：subject to / notwithstanding / provided that",
    logic: "条件、但书、例外、时间前提与义务主体的准确理解",
    synonym: "indemnify / compensate、warranty / representation 等辨析",
    collocation: "breach of / governing law / enter into force 等固定搭配",
    zh_to_en: "根据中文法律含义与语境选出准确英文术语", en_to_zh: "结合真实文书语境判断英文法律术语含义"
  };
  var QTYPE_TIP = {
    mixed: "按错题优先与未做优先从五大实战题型中抽题。先通读整句理解条款语境，再作答。",
    context_meaning: "不要凭日常第一词义作答。把选项代回原句，判断该词在合同、公约或判决上下文中的确切法律含义。",
    connector_cloze: "先分清主句义务与修饰条件的边界，再判断连接短语表达的是前提、让步、补充还是排除关系。",
    logic: "先找主句义务主体，再圈出 unless / provided that / subject to 等条件与例外的适用范围，注意必要条件和充分条件的区别。",
    synonym: "比较近义词在法律上的精确边界（如赔偿与补偿、保证与陈述），结合句中宾语、介词搭配与主体判断。",
    collocation: "法律搭配通常整体固定（如 enter into force、breach of），同时核对空格前后的介词与冠词。",
    zh_to_en: "先理解中文术语在民商事或国际法中的具体含义，再核对四个英文选项的词性与搭配边界。",
    en_to_zh: "把高亮英文术语放回整句上下文中理解，注意一词多义在合同、条约或判决中的特定法律义项。"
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

  // 英式发音与词库英式音标（如 /ˈkɒntrækt/）保持一致；优先选神经网络/标准英音语音，避免中文语音包读英文
  var ttsVoiceCache = [];
  function refreshTtsVoices() {
    try { ttsVoiceCache = window.speechSynthesis.getVoices() || []; } catch (e) { ttsVoiceCache = []; }
  }
  function pickBritishVoice() {
    var vs = ttsVoiceCache.length ? ttsVoiceCache : refreshTtsVoices() || [];
    if (!vs.length && window.speechSynthesis) { try { vs = window.speechSynthesis.getVoices() || []; ttsVoiceCache = vs; } catch (e) {} }
    function gbLang(v) { return String(v.lang || "").toLowerCase().replace("_", "-").indexOf("en-gb") === 0; }
    var gb = vs.filter(gbLang);
    if (!gb.length) return null;
    // 优先自然/在线神经英音，其次常见标准英音人声
    var prefer = ["sonia", "libby", "ryan", "hazel", "susan", "google uk english female", "google uk english male", "george", "kate", "serena", "daniel"];
    for (var i = 0; i < prefer.length; i++) {
      for (var j = 0; j < gb.length; j++) {
        if (gb[j].name && gb[j].name.toLowerCase().indexOf(prefer[i]) >= 0) return gb[j];
      }
    }
    for (var k = 0; k < gb.length; k++) {
      if (gb[k].name && /natural|neural|online|premium|enhanced/i.test(gb[k].name)) return gb[k];
    }
    return gb[0];
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    refreshTtsVoices();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", refreshTtsVoices);
    } else { window.speechSynthesis.onvoiceschanged = refreshTtsVoices; }
  }

  // ---------- 英式朗读引擎（三层链路：词典英音原声 / 后端神经英音整句整段 / 本机语音兜底） ----------
  var ttsAudio = null, ttsSeq = 0, ttsTimer = null, ttsActiveBtn = null;
  var ttsControllers = [], ttsUrlCache = {}, ttsUrlCacheKeys = [], lastTtsFallbackToast = 0;
  // 旧临时公网隧道已失效；静态版未配置有效 origin 时 ttsEndpoint 返回空串，直接走本机语音兜底
  var TTS_PAGES_ORIGIN = "";
  function ttsEndpoint(text) {
    var base = /\.github\.io$/i.test(location.hostname || "") ? TTS_PAGES_ORIGIN : location.origin;
    if (!base) return "";
    return base + "/api/tts?text=" + encodeURIComponent(text);
  }
  function setTtsBtn(btn, state) {
    if (!btn) return;
    try {
      if (!btn.getAttribute("data-tts-orig")) btn.setAttribute("data-tts-orig", btn.innerHTML);
      btn.classList.toggle("is-tts-loading", state === "loading");
      btn.classList.toggle("is-tts-playing", state === "playing");
      if (state === "loading") btn.innerHTML = "合成中…";
      else if (state === "playing") btn.innerHTML = "■ 停止朗读";
      else btn.innerHTML = btn.getAttribute("data-tts-orig");
    } catch (e) { /* 按钮已被重渲染移除 */ }
  }
  function resetActiveTtsBtn() {
    if (ttsActiveBtn) setTtsBtn(ttsActiveBtn, "idle");
    ttsActiveBtn = null;
  }
  function stopSpeakAll() {
    ttsSeq++;
    if (ttsTimer) { clearTimeout(ttsTimer); ttsTimer = null; }
    ttsControllers.forEach(function (c) { try { c.abort(); } catch (e) {} });
    ttsControllers = [];
    if (ttsAudio) { try { ttsAudio.pause(); ttsAudio.onended = null; ttsAudio.onerror = null; ttsAudio.removeAttribute("src"); } catch (e) {} }
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    resetActiveTtsBtn();
  }
  function speakWithWebSpeech(clean, btn) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      resetActiveTtsBtn();
      toast("当前浏览器不支持语音朗读"); return;
    }
    try {
      var seq = ttsSeq;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(clean);
      var v = pickBritishVoice();
      if (v) u.voice = v;
      u.lang = "en-GB";
      u.rate = (/[.!?;]/.test(clean) || clean.length > 55) ? 0.94 : 0.85;
      u.pitch = 1;
      u.onend = u.onerror = function () { if (seq === ttsSeq && ttsActiveBtn === btn) resetActiveTtsBtn(); };
      if (btn) { ttsActiveBtn = btn; setTtsBtn(btn, "playing"); }
      window.speechSynthesis.speak(u);
      if (btn) setTimeout(function () { if (seq === ttsSeq && ttsActiveBtn === btn) setTtsBtn(btn, "playing"); }, 0);
    } catch (e) { resetActiveTtsBtn(); }
  }
  function cacheTtsUrl(text, url) {
    if (!ttsUrlCache[text]) ttsUrlCacheKeys.push(text);
    ttsUrlCache[text] = url;
    while (ttsUrlCacheKeys.length > 50) {
      var k = ttsUrlCacheKeys.shift();
      if (k !== text && ttsUrlCache[k]) { try { URL.revokeObjectURL(ttsUrlCache[k]); } catch (e) {} delete ttsUrlCache[k]; }
    }
  }
  function fetchTtsBlobUrl(text) {
    var ep = ttsEndpoint(text);
    if (!ep) return Promise.reject(new Error("tts remote not configured"));
    if (ttsUrlCache[text]) return Promise.resolve(ttsUrlCache[text]);
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    if (ctrl) ttsControllers.push(ctrl);
    var timer = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} }, 25000);
    var opts = ctrl ? { signal: ctrl.signal } : {};
    return fetch(ep, opts).then(function (r) {
      if (!r.ok) throw new Error("tts http " + r.status);
      return r.blob();
    }).then(function (b) {
      clearTimeout(timer);
      if (!b || b.size < 200) throw new Error("tts tiny blob");
      var url = URL.createObjectURL(b);
      cacheTtsUrl(text, url);
      return url;
    }).then(function (u) { clearTimeout(timer); return u; }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }
  // 仅对超过 2800 字符的极长段落按完整句号边界分成多句大块，绝不拆成词或短语碎片
  function splitTtsSegments(clean) {
    if (clean.length <= 2800) return [clean];
    var parts = clean.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [clean];
    var segs = [], cur = "";
    parts.forEach(function (p) {
      if (cur && (cur.length + p.length) > 2800) { segs.push(cur.trim()); cur = p; }
      else cur += p;
      if (cur.length > 2800) { segs.push(cur.trim()); cur = ""; }
    });
    if (cur.trim()) segs.push(cur.trim());
    return segs.length ? segs : [clean];
  }
  function fallbackToDeviceSpeech(clean, btn) {
    resetActiveTtsBtn();
    if (Date.now() - lastTtsFallbackToast > 20000) {
      lastTtsFallbackToast = Date.now();
      toast("在线标准英音暂时连不上，已切换本机语音朗读");
    }
    speakWithWebSpeech(clean, btn);
  }
  function speakNeuralUk(clean, btn) {
    var seq = ttsSeq;
    if (btn) { ttsActiveBtn = btn; setTtsBtn(btn, "loading"); }
    var segs = splitTtsSegments(clean);
    function playSeg(i) {
      if (seq !== ttsSeq) return;
      fetchTtsBlobUrl(segs[i]).then(function (url) {
        if (seq !== ttsSeq) return;
        if (i + 1 < segs.length) fetchTtsBlobUrl(segs[i + 1]).catch(function () {});
        if (btn) { ttsActiveBtn = btn; setTtsBtn(btn, "playing"); }
        if (!ttsAudio) ttsAudio = new Audio();
        var a = ttsAudio;
        a.preload = "auto";
        a.onended = function () {
          if (seq !== ttsSeq) return;
          if (i + 1 < segs.length) playSeg(i + 1);
          else resetActiveTtsBtn();
        };
        a.onerror = function () { if (seq === ttsSeq) fallbackToDeviceSpeech(segs.slice(i).join(" "), btn); };
        a.src = url;
        var pr = a.play();
        if (pr && typeof pr.catch === "function") pr.catch(function () { if (seq === ttsSeq) fallbackToDeviceSpeech(segs.slice(i).join(" "), btn); });
      }).catch(function () {
        if (seq !== ttsSeq) return;
        fallbackToDeviceSpeech(segs.slice(i).join(" "), btn);
      });
    }
    playSeg(0);
  }
  function toggleSpeak(text, btn) {
    if (btn && ttsActiveBtn === btn) { stopSpeakAll(); return; }
    speakText(text, { btn: btn, forceNeural: true });
  }
  function speakText(text, opts) {
    opts = opts || {};
    var btn = opts.btn || null;
    var clean = String(text || "").replace(/_{3,}/g, " blank ").replace(/\s+/g, " ").trim();
    if (!clean) return;
    stopSpeakAll();
    var seq = ttsSeq;
    var plain = clean.replace(/[^A-Za-z\s'-]/g, "").trim();
    var isWordOrShortPhrase = /^[A-Za-z][A-Za-z\s'-]*$/.test(plain) && plain.length <= 50 && plain.split(/\s+/).length <= 6;
    if (opts.forceNeural || !isWordOrShortPhrase) { speakNeuralUk(clean, btn); return; }

    // 单词/短词组优先播放英式词典原声（type=1 英音），秒开；失败依次回退神经英音与设备语音
    var fellBack = false;
    function fallback() {
      if (fellBack || seq !== ttsSeq) return;
      fellBack = true;
      if (ttsTimer) { clearTimeout(ttsTimer); ttsTimer = null; }
      try { if (ttsAudio) ttsAudio.pause(); } catch (e) {}
      speakNeuralUk(clean, null);
    }
    try {
      if (!ttsAudio) ttsAudio = new Audio();
      var a = ttsAudio;
      a.preload = "auto";
      a.onended = null;
      a.src = "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(plain.toLowerCase()) + "&type=1";
      a.onerror = function () { if (seq === ttsSeq) fallback(); };
      ttsTimer = setTimeout(fallback, 4500);
      var pr = a.play();
      if (pr && typeof pr.catch === "function") pr.catch(function () { if (seq === ttsSeq) fallback(); });
    } catch (e) { fallback(); }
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
  function defaultState() {
    return {
      progress: {}, wrong: [], custom: [], drafts: {},
      wordbook: {}, quizWrong: {},
      savedWords: [], masteredWords: [], wrongLog: [],
      quizStats: {}, dictHover: false,
      wordHighlight: { enabled: true, hideMastered: true },
      readerPrefs: { mode: "bi", fontSize: 16, lineHeight: 1.85, tocOpen: false, asideOpen: false },
      aiPrefs: { mode: "local", preferredProvider: "auto" },
      lastDocId: "", lastDocView: "reading",
      masteredTerms: {}, docProgress: {}, bookmarkedDocs: {}, activity: {}, draftingDrafts: {}, researchBookmarks: {},
      paraNotes: {}, sentBookmarks: {},
      quizHistory: [], learningHistory: [],
      vocabLab: { records: {}, streak: { current: 0, lastDay: "" }, settings: { dailyNew: 8 }, session: {} },
      practiceLog: { clauseDrafts: {}, clauseCompleted: {}, briefClozeBest: {}, drafting: {}, vocabTests: 0 }
    };
  }
  function normalizeAiPrefs(p) {
    p = (p && typeof p === "object" && !Array.isArray(p)) ? p : {};
    var mode = p.mode === "cloud" ? "cloud" : "local";
    var prov = (p.preferredProvider === "doubao" || p.preferredProvider === "qwen" || p.preferredProvider === "deepseek") ? p.preferredProvider : "auto";
    return { mode: mode, preferredProvider: prov };
  }
  function loadState() {
    var base = defaultState();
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
    if (!Array.isArray(base.quizHistory)) base.quizHistory = [];
    if (!Array.isArray(base.learningHistory)) base.learningHistory = [];
    if (!base.wordHighlight) base.wordHighlight = { enabled: true, hideMastered: true };
    if (!base.readerPrefs) base.readerPrefs = { mode: "bi", fontSize: 16, lineHeight: 1.85, tocOpen: false, asideOpen: false };
    if (base.readerPrefs.mode === "parallel") base.readerPrefs.mode = "bi";
    if ([1.65, 1.85, 2.1].indexOf(Number(base.readerPrefs.lineHeight)) < 0) base.readerPrefs.lineHeight = 1.85;
    base.aiPrefs = normalizeAiPrefs(base.aiPrefs);
    ["masteredTerms", "docProgress", "bookmarkedDocs", "activity", "draftingDrafts", "researchBookmarks", "paraNotes", "sentBookmarks"].forEach(function (k) {
      if (!base[k] || typeof base[k] !== "object" || Array.isArray(base[k])) base[k] = {};
    });
    var plDef = { clauseDrafts: {}, clauseCompleted: {}, briefClozeBest: {}, drafting: {}, vocabTests: 0 };
    var pl = (base.practiceLog && typeof base.practiceLog === "object") ? base.practiceLog : {};
    Object.keys(plDef).forEach(function (k) {
      if (k === "vocabTests") pl[k] = Number(pl[k] || 0) || 0;
      else if (!pl[k] || typeof pl[k] !== "object" || Array.isArray(pl[k])) pl[k] = {};
    });
    base.practiceLog = pl;
    var vl = (base.vocabLab && typeof base.vocabLab === "object" && !Array.isArray(base.vocabLab)) ? base.vocabLab : {};
    if (!vl.records || typeof vl.records !== "object" || Array.isArray(vl.records)) vl.records = {};
    if (!vl.streak || typeof vl.streak !== "object") vl.streak = { current: 0, lastDay: "" };
    if (!vl.settings || typeof vl.settings !== "object") vl.settings = { dailyNew: 8 };
    vl.settings.dailyNew = Math.max(1, Math.min(30, Number(vl.settings.dailyNew) || 8));
    if (!vl.session || typeof vl.session !== "object") vl.session = {};
    base.vocabLab = vl;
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
    if (account.user && !account.applying) {
      account.dirty = true;
      account.dirtySeq++;
      scheduleAccountSync();
    }
  }
  function scheduleAccountSync() {
    clearTimeout(account.syncTimer);
    account.syncTimer = setTimeout(function () {
      uploadAccountState(false).catch(function () { /* 自动同步失败保持 dirty，稍后重试 */ });
    }, 600);
  }

  // ---------- 跨设备字段级安全合并（不静默丢弃本地未上传数据） ----------
  function _ts(o, keys) {
    if (!o || typeof o !== "object") return 0;
    for (var i = 0; i < keys.length; i++) { if (o[keys[i]]) return Number(o[keys[i]]) || 0; }
    return 0;
  }
  function _mergeByKey(a, b, tsKeys, preferHigherPct) {
    a = a && typeof a === "object" && !Array.isArray(a) ? a : {};
    b = b && typeof b === "object" && !Array.isArray(b) ? b : {};
    var out = {}, k;
    for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) out[k] = b[k];
    for (k in a) {
      if (!Object.prototype.hasOwnProperty.call(a, k)) continue;
      if (!(k in out)) { out[k] = a[k]; continue; }
      if (preferHigherPct) {
        var pa = Number((a[k] || {}).pct || 0), pb = Number((out[k] || {}).pct || 0);
        out[k] = pa > pb ? a[k] : (pa < pb ? out[k] : (_ts(a[k], tsKeys) >= _ts(out[k], tsKeys) ? a[k] : out[k]));
      } else {
        out[k] = _ts(a[k], tsKeys) >= _ts(out[k], tsKeys) ? a[k] : out[k];
      }
    }
    return out;
  }
  function mergeStates(local, remote) {
    local = local && typeof local === "object" ? local : {};
    remote = remote && typeof remote === "object" ? remote : {};
    var def = defaultState(), out = {};
    Object.keys(def).forEach(function (k) {
      out[k] = local[k] !== undefined ? local[k] : (remote[k] !== undefined ? remote[k] : def[k]);
    });
    out.wordbook = _mergeByKey(local.wordbook, remote.wordbook, ["updatedAt", "addedAt", "ts"]);
    out.quizWrong = _mergeByKey(local.quizWrong, remote.quizWrong, ["lastAt", "ts", "addedAt"]);
    out.docProgress = _mergeByKey(local.docProgress, remote.docProgress, ["updatedAt"]);
    out.paraNotes = _mergeByKey(local.paraNotes, remote.paraNotes, ["updatedAt"]);
    out.sentBookmarks = _mergeByKey(local.sentBookmarks, remote.sentBookmarks, ["updatedAt", "createdAt"]);
    // 记忆系统：记录按最近复习时间合并，数值计数取较大值，连续天数取较新且较大者
    var vlDef = { records: {}, streak: { current: 0, lastDay: "" }, settings: { dailyNew: 8 }, session: {} };
    var vlL = (local.vocabLab && typeof local.vocabLab === "object") ? local.vocabLab : vlDef;
    var vlR = (remote.vocabLab && typeof remote.vocabLab === "object") ? remote.vocabLab : vlDef;
    var recs = _mergeByKey(vlL.records || {}, vlR.records || {}, ["lastReviewAt", "firstSeenAt"]);
    Object.keys(recs).forEach(function (k) {
      var a = (vlL.records || {})[k] || {}, b = (vlR.records || {})[k] || {};
      var merged = recs[k], m = {};
      ["reviewCount", "correctCount", "wrongCount", "familiarity", "intervalDays"].forEach(function (f) {
        m[f] = Math.max(Number(a[f]) || 0, Number(b[f]) || 0);
      });
      m.ease = Math.min(Number(a.ease) || 2.5, Number(b.ease) || 2.5);
      m.distinctDates = Array.from(new Set((a.distinctDates || []).concat(b.distinctDates || []))).slice(-30);
      m.distinctContexts = Array.from(new Set((a.distinctContexts || []).concat(b.distinctContexts || []))).slice(-30);
      Object.keys(merged).forEach(function (f) { if (!(f in m)) m[f] = merged[f]; });
      m.skill = {
        meaning: Math.max(Number((a.skill || {}).meaning) || 0, Number((b.skill || {}).meaning) || 0),
        discriminate: Math.max(Number((a.skill || {}).discriminate) || 0, Number((b.skill || {}).discriminate) || 0),
        context: Math.max(Number((a.skill || {}).context) || 0, Number((b.skill || {}).context) || 0),
        output: Math.max(Number((a.skill || {}).output) || 0, Number((b.skill || {}).output) || 0)
      };
      recs[k] = m;
    });
    var sL = vlL.streak || {}, sR = vlR.streak || {};
    out.vocabLab = {
      records: recs,
      streak: String(sR.lastDay || "") > String(sL.lastDay || "")
        ? sR : (String(sL.lastDay || "") > String(sR.lastDay || "") ? sL
          : { current: Math.max(Number(sL.current) || 0, Number(sR.current) || 0), lastDay: sL.lastDay || sR.lastDay || "" }),
      settings: vlL.settings || vlR.settings || { dailyNew: 8 },
      session: {}
    };
    // 布尔型掌握/收藏集合取并集，避免一端已标记被另一端旧状态覆盖
    ["masteredTerms", "bookmarkedDocs", "researchBookmarks"].forEach(function (k) {
      var m = {}, la = local[k] || {}, ra = remote[k] || {}, key;
      for (key in ra) if (ra[key]) m[key] = ra[key];
      for (key in la) if (la[key]) m[key] = (m[key] && typeof m[key] === "number" && typeof la[key] === "number") ? Math.max(m[key], la[key]) : la[key];
      out[k] = m;
    });
    // 每日活动计数按字段取最大值（单调不减，避免两台设备重复累加）
    var act = {}, ad = {};
    [remote.activity || {}, local.activity || {}].forEach(function (src) {
      for (var d in src) {
        if (!src[d]) continue;
        ad[d] = ad[d] || {};
        for (var f in src[d]) {
          if (f === "date") { ad[d].date = src[d].date; continue; }
          var n = Number(src[d][f]) || 0;
          ad[d][f] = Math.max(Number(ad[d][f]) || 0, n);
        }
      }
    });
    out.activity = ad;
    // 历史记录按时间戳去重保留最近 20 轮
    var seen = {}, hist = [];
    (Array.isArray(local.quizHistory) ? local.quizHistory : []).concat(Array.isArray(remote.quizHistory) ? remote.quizHistory : [])
      .forEach(function (h) {
        if (!h) return;
        var key = String(h.at || 0) + "_" + (h.total || 0) + "_" + (h.correct || 0);
        if (!seen[key]) { seen[key] = true; hist.push(h); }
      });
    hist.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    out.quizHistory = hist.slice(0, 20);
    // 统一学习历史：两设备按事件指纹去重，保留最近 60 条真实操作
    var hseen = {}, lhist = [];
    (Array.isArray(local.learningHistory) ? local.learningHistory : []).concat(Array.isArray(remote.learningHistory) ? remote.learningHistory : [])
      .forEach(function (ev) {
        if (!ev || !ev.mod || !ev.action) return;
        var hk = String(ev.at || 0) + "|" + ev.mod + "|" + ev.action + "|" + String(ev.label || "") + "|" + JSON.stringify(ev.ref || null);
        if (!hseen[hk]) { hseen[hk] = true; lhist.push(ev); }
      });
    lhist.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    out.learningHistory = lhist.slice(0, 60);
    // 自定义导入词条按 id 合并
    var cmap = {}, clist = [];
    (Array.isArray(remote.custom) ? remote.custom : []).concat(Array.isArray(local.custom) ? local.custom : [])
      .forEach(function (it) { if (it && it.id && !cmap[it.id]) { cmap[it.id] = true; clist.push(it); } });
    out.custom = clist;
    // 其余对象型记录做键并集（本地子键优先，保留远端独有子键）
    ["progress", "quizStats", "drafts", "draftingDrafts"].forEach(function (k) {
      var la = local[k], ra = remote[k];
      out[k] = Object.assign({}, (ra && typeof ra === "object") ? ra : {}, (la && typeof la === "object") ? la : {});
    });
    // practiceLog 内层按任务 ID 合并，最佳分数取两侧较高值，避免一端写作记录被另一端覆盖
    var plr = remote.practiceLog || {}, pll = local.practiceLog || {}, plOut = {};
    ["clauseDrafts", "clauseCompleted", "briefClozeBest", "drafting"].forEach(function (sub) {
      var m = {}, ra = plr[sub] || {}, la = pll[sub] || {}, key;
      for (key in ra) m[key] = ra[key];
      for (key in la) {
        if (!(key in m)) { m[key] = la[key]; continue; }
        if (sub === "clauseDrafts") m[key] = la[key]; // 草稿文本保留本机当前编辑版本
        else if (typeof la[key] === "number" && typeof m[key] === "number") m[key] = Math.max(la[key], m[key]);
        else if (la[key] && typeof la[key] === "object" && m[key] && typeof m[key] === "object") {
          var mergedObj = Object.assign({}, m[key], la[key]);
          if (typeof m[key].bestScore === "number") mergedObj.bestScore = Math.max(m[key].bestScore, Number(la[key].bestScore) || 0);
          m[key] = mergedObj;
        }
      }
      plOut[sub] = m;
    });
    plOut.vocabTests = Math.max(Number(plr.vocabTests) || 0, Number(pll.vocabTests) || 0);
    out.practiceLog = plOut;
    // 设备相关阅读偏好优先使用当前设备的本地设置
    out.readerPrefs = Object.assign({}, def.readerPrefs, remote.readerPrefs || {}, local.readerPrefs || {});
    out.aiPrefs = normalizeAiPrefs(Object.assign({}, def.aiPrefs, (remote.aiPrefs && typeof remote.aiPrefs === "object") ? remote.aiPrefs : {}, (local.aiPrefs && typeof local.aiPrefs === "object") ? local.aiPrefs : {}));
    out.wordHighlight = Object.assign({}, def.wordHighlight, remote.wordHighlight || {}, local.wordHighlight || {});
    syncDerivedFor(out);
    return out;
  }
  function syncDerivedFor(obj) {
    obj.savedWords = Object.keys(obj.wordbook || {});
    obj.masteredWords = Object.keys(obj.wordbook || {}).filter(function (k) { return obj.wordbook[k] && obj.wordbook[k].mastered; });
    obj.wrongLog = Object.keys(obj.quizWrong || {}).map(function (k) {
      var w = obj.quizWrong[k] || {};
      return { q: wrongItemToQ(w), chosen: w.chosen, ts: w.lastAt };
    }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
  }

  function uploadAccountState(manual) {
    if (!account.user) return Promise.reject(new Error("尚未登录账号"));
    var userAtStart = account.user;
    var run = function () {
      if (!account.user || account.user !== userAtStart) return Promise.reject(new Error("登录状态已变更"));
      return _putStateWithRetry(userAtStart, 0);
    };
    var p = account.uploadChain.then(run, run);
    account.uploadChain = p.catch(function () {});
    return p;
  }
  function _putStateWithRetry(userAtStart, attempt) {
    var bodyStr = JSON.stringify({ state: state, baseVersion: account.baseVersion });
    var seqAtStart = account.dirtySeq;
    account.inflight = true;
    return fetch("/api/account/state", {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: bodyStr
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { status: r.status, ok: r.ok, d: d }; });
    }).then(function (res) {
      account.inflight = false;
      if (!account.user || account.user !== userAtStart) throw new Error("登录状态已变更");
      var d = res.d || {};
      if (res.status === 409 && d.conflict) {
        if (attempt >= 3) throw new Error("多端数据持续冲突，请点击「立即同步」重试");
        // 云端版本领先：本地与云端做并集合并后，用最新版本号重试
        applyMergedState(mergeStates(state, d.state || {}));
        account.baseVersion = Number(d.stateVersion || 0);
        account.dirty = true;
        return _putStateWithRetry(userAtStart, attempt + 1);
      }
      if (!res.ok || !d.ok) {
        if (res.status === 401) { account.user = null; updateAccountUI(); }
        throw new Error(d.error || ("HTTP " + res.status));
      }
      account.baseVersion = Number(d.stateVersion || 0);
      account.dirty = account.dirtySeq !== seqAtStart;
      account.lastSyncAt = Date.now();
      return d;
    }, function (err) {
      account.inflight = false;
      throw err instanceof Error ? err : new Error("网络连接失败，未能同步到服务端");
    });
  }

  function applyMergedState(merged) {
    account.applying = true;
    try {
      Object.keys(state).forEach(function (k) { if (merged[k] !== undefined) state[k] = merged[k]; });
      syncDerivedState();
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
      vocab = ALL.concat(state.custom || []);
      vocab.forEach(function (v) { if (v.term) VOCAB_ALL_MAP[v.term.toLowerCase().trim()] = v; });
      updateBadges();
      if (currentView === "wordbook") renderWordbook();
      else if (currentView === "wrongbook") renderWrongbook();
      else if (currentView === "dashboard") renderDashboard();
      else if (currentView === "terms") renderTerms();
      else if (currentView === "train") renderTrainSetup();
      else if ((currentView === "reading" || currentView === "cases") && reader && reader.rootEl && reader.doc) {
        refreshParaNoteMarkers();
        if (!reader.asideClosed && !reader.rootEl.querySelector(".lr-pnote-ta:focus")) renderReaderAside(true);
      }
    } catch (e) {} finally { account.applying = false; }
  }
  function todayStr() {
    var d = new Date();
    function p2(x) { return x < 10 ? "0" + x : String(x); }
    return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
  }
  function ensureTodayActivity() {
    var key = todayStr();
    state.activity = state.activity || {};
    var cur = state.activity[key] || {};
    var def = { date: key, wordsAdded: 0, termsMastered: 0, docsRead: 0, pagesOrSecs: 0, quizDone: 0, quizCorrect: 0, practiceDone: 0 };
    Object.keys(def).forEach(function (k) { if (cur[k] == null) cur[k] = def[k]; });
    state.activity[key] = cur;
    return cur;
  }
  function recordActivity(field, n) {
    var e = ensureTodayActivity();
    e[field] = (Number(e[field]) || 0) + (n == null ? 1 : n);
    saveState();
  }
  // 真实学习事件时间线：只记录用户实际发生的动作，供学习中心待办与统一历史使用
  function pushLearningEvent(mod, action, label, ref) {
    var ev = {
      at: Date.now(), mod: mod, action: action,
      label: String(label || "").slice(0, 120),
      ref: ref || null
    };
    state.learningHistory = Array.isArray(state.learningHistory) ? state.learningHistory : [];
    var last = state.learningHistory[0];
    if (last && last.mod === mod && last.action === action && last.label === ev.label &&
        JSON.stringify(last.ref || null) === JSON.stringify(ev.ref || null) &&
        ev.at - (Number(last.at) || 0) < 1500) return;
    state.learningHistory.unshift(ev);
    if (state.learningHistory.length > 60) state.learningHistory.length = 60;
  }

  function isTermMastered(low) {
    low = String(low || "").toLowerCase();
    if (state.masteredTerms && state.masteredTerms[low]) return true;
    var ks = Object.keys(state.wordbook || {});
    for (var i = 0; i < ks.length; i++) {
      var e = state.wordbook[ks[i]];
      if (e && e.mastered && (ks[i] === low || String(e.surface || "").toLowerCase() === low || String(e.lemma || "").toLowerCase() === low)) return true;
    }
    return false;
  }
  function setTermMastered(low, flag) {
    low = String(low || "").toLowerCase(); if (!low) return;
    state.masteredTerms = state.masteredTerms || {};
    var was = isTermMastered(low);
    if (flag) state.masteredTerms[low] = true; else delete state.masteredTerms[low];
    Object.keys(state.wordbook || {}).forEach(function (k) {
      var e = state.wordbook[k];
      if (e && (k === low || String(e.surface || "").toLowerCase() === low || String(e.lemma || "").toLowerCase() === low)) e.mastered = !!flag;
    });
    if (flag && !was) {
      pushLearningEvent("terms", "master", "标记掌握术语：" + low, null);
      recordActivity("termsMastered", 1);
    }
    saveState();
    $$("[data-master-term]").forEach(function (b) {
      if (b.getAttribute("data-master-term").toLowerCase() === low) {
        b.classList.toggle("is-mastered", !!flag);
        b.textContent = flag ? "✓ 已掌握（点击取消）" : "☆ 标记已掌握";
        b.setAttribute("aria-pressed", flag ? "true" : "false");
      }
    });
    afterWordbookChange();
    if (currentView === "terms" && termsTab === "list" && typeof renderTerms === "function") renderTerms();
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
  function tokenizeHTML(text, ordSet, ordCls) {
    var raw = String(text == null ? "" : text);
    var re = /[A-Za-z]+(?:[-'’][A-Za-z]+)*/g;
    var out = "", last = 0, m, ord = 0;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += esc(raw.slice(last, m.index));
      var w = m[0], low = cleanWord(w);
      var exCls = (ordSet && ordSet[ord]) ? " " + (ordCls || "") : "";
      ord++;
      if (low) out += '<span class="w' + exCls + '" data-w="' + esc(low) + '">' + esc(w) + "</span>";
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
      pushLearningEvent("wordbook", "remove", "移出生词本：" + key, null);
      saveState(); afterWordbookChange();
      toast("已移出生词本");
      syncTermActionButtons(surface);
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
      addedAt: Date.now(), updatedAt: Date.now(), mastered: false, reviewCount: 0
    };
    pushLearningEvent("wordbook", "add", "加入生词本：" + key,
      cInfo.docId ? { docId: cInfo.docId, secIndex: cInfo.secIndex, paraIndex: cInfo.paraIndex } : null);
    recordActivity("wordsAdded", 1);
    vocabLabEnroll(key, cInfo.docId ? ("doc:" + cInfo.docId + ":" + cInfo.paraIndex) : "wordbook");
    saveState(); afterWordbookChange();
    toast("已加入生词本：" + key);
    syncTermActionButtons(surface);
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
    refreshLegalHighlight();
  }

  // 文献正文核心法律词汇标记：仅加 w-legal 外观类，不改 data-w 与点击逻辑；仅命中词库（含词形还原）的词才标，与气泡内「法律术语」标签一一对应
  var legalHlMemo = {};
  function isCoreLegalToken(low) {
    if (!low) return false;
    if (Object.prototype.hasOwnProperty.call(legalHlMemo, low)) return legalHlMemo[low];
    var set = {};
    for (var k in VOCAB_ALL_MAP) if (k.indexOf(" ") < 0) set[k] = true;
    var hit = !!set[low];
    if (!hit) {
      var cands = lemmaCandidates(low);
      for (var i = 1; i < cands.length; i++) if (set[cands[i]]) { hit = true; break; }
    }
    legalHlMemo[low] = hit;
    return hit;
  }
  function refreshLegalHighlight() {
    if (!reader || !reader.rootEl) return;
    var body = reader.rootEl.querySelector("[data-r='body']");
    if (!body) return;
    var onFlag = !(state.readerPrefs && state.readerPrefs.hlLegal === false);
    var ws = body.querySelectorAll(".w");
    for (var i = 0; i < ws.length; i++) {
      var el = ws[i];
      el.classList.toggle("w-legal", onFlag && isCoreLegalToken(el.getAttribute("data-w") || ""));
    }
  }

  // ---------- 词典气泡（单实例 #dictPop） ----------
  var popOpen = false, popType = "word", popData = null, popCtx = null, popRect = null;
  var popExpanded = false, popKey = "", popTrigger = "click", lastPopAt = 0;
  var hoverTimer = null, popCloseTimer = null, bridgeTimer = null, activeWordSpan = null;
  var ABBRS = ["Art.", "Arts.", "Sec.", "No.", "Nos.", "Inc.", "Ltd.", "Corp.", "Co.", "U.S.", "U.K.", "e.g.", "i.e.", "v.", "Mr.", "Ms.", "Dr.", "cl.", "para.", "Fig.", "Eq."];
  var SPEAKER_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>';

  function splitSentencesObj(text) {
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
    var sentences = splitSentencesObj(en);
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
    if (typeof examDictLocked === "function" && examDictLocked()) return;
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
    if (typeof examDictLocked === "function" && examDictLocked()) return;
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
      '<button type="button" class="dict-pop__speak" data-dp="speak" title="英式发音（优先词典英音原声）" aria-label="朗读 ' + esc(r.word) + '">' + SPEAKER_SVG + '<span>发音</span></button>' +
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
    cover: "封面", dashboard: "个人学习中心", terms: "术语学习", reading: "法律文献阅览室",
    clauses: "合同条款比较台", cases: "判例研读", wordbook: "生词本", wrongbook: "错题本",
    train: "实战训练", writing: "写作实验室", research: "涉外法律检索", data: "数据与维护", about: "关于项目"
  };
  var currentView = "cover";

  function parseLocation() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var qIdx = raw.indexOf("?");
    var pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    var queryStr = qIdx >= 0 ? raw.slice(qIdx + 1) : "";
    var parts = pathPart.split("/").filter(Boolean);
    var v = parts[0] || "cover";
    if (v === "drafting") v = "writing";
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
    if (view === "drafting") view = "writing";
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
  window.__mergeStates = mergeStates;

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

  function setSidebarOpen(open) {
    var sb = $("#sidebar"), bd = $("#sidebarBackdrop");
    if (sb) sb.classList.toggle("open", !!open);
    if (bd) bd.classList.toggle("show", !!open);
  }
  window.__setSidebarOpen = setSidebarOpen;

  function applyRoute(view, opts) {
    opts = opts || {};
    if (!opts.docId && opts.doc) opts.docId = opts.doc;
    if (view === "drafting") view = "writing";
    hideSelToolbar();
    closeDictPop();
    closeGlobalSearch();
    closeContentDrawer();
    if (view !== "clauses") closeCmpRiskDrawer();
    var prevView = currentView;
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
    setSidebarOpen(false);

    if (view === "cover") renderCover();
    else if (view === "dashboard") renderDashboard();
    else if (view === "terms") {
      var tw0 = $("#termWorkbench"); if (tw0) tw0.classList.remove("detail-open");
      var tlp0 = $("#termsListPanel"); if (tlp0) tlp0.classList.remove("detail-open");
      renderTerms();
      if (typeof labUi !== "undefined" && labUi.entry === "lab") renderVocabLab();
    }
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
      if (opts.topic) { cmpFilter.topicId = opts.topic; cmpFilter.scope = "current"; cmpFilter.cmpMode = "topic"; }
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
    } else if (view === "writing") {
      renderWritingLab();
      window.scrollTo(0, 0);
    } else if (view === "research") {
      renderResearch();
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

    // 页面切换动效：切换板块时播放完整入场，并带顶部细进度线
    var bar = $("#routeProgress");
    if (bar) {
      bar.classList.remove("run");
      void bar.offsetWidth;
      bar.classList.add("run");
    }
    if (target) {
      target.classList.remove("le-enter");
      void target.offsetWidth;
      target.classList.add("le-enter");
    }
    if (crumb && prevView !== view) {
      crumb.classList.remove("le-crumb");
      void crumb.offsetWidth;
      crumb.classList.add("le-crumb");
    }
  }

  // ---------- 封面与工作台 ----------
  function moduleList() {
    var di = docsIndex(), ct = window.CLAUSE_TOPICS || [];
    var nc = di.filter(function (d) { return d.kind === "case"; }).length;
    return [
      { idx: "01", zh: "术语学习", en: "Legal Terminology", desc: vocab.length + " 条核心法律术语检索、法律义项、搭配与来源例句学习。", live: vocab.length > 0, nav: "terms" },
      { idx: "02", zh: "法律文献阅览室", en: "Library & Reader", desc: "完整英文合同与官方条约全文对照阅读，点词查义与旁注解析。", live: di.length > 0, nav: "reading" },
      { idx: "03", zh: "合同条款比较台", en: "Clause Comparison", desc: "同一法律问题下横向对比不同真实合同的完整条款与起草差异。", live: ct.length > 0, nav: "clauses" },
      { idx: "04", zh: "判例研读", en: "Case Law Reading", desc: "判决长文与五步 Brief 导读结合，通读法院裁判论证原文。", live: nc > 0, nav: "cases" },
      { idx: "05", zh: "写作实验室", en: "Legal Drafting Lab", desc: "合同条款、法律邮件与 Legal Memo 起草练习，配结构化模板、参考范文与本地四维量规评分。", live: true, nav: "writing" },
      { idx: "06", zh: "涉外法律检索", en: "Legal Research Catalog", desc: "按法域与类型检索 " + ((window.RESEARCH_CATALOG || []).length) + " 项真实法规、判例与国际条约规则，附官方摘录、术语查词与原文联动。", live: true, nav: "research" },
      { idx: "07", zh: "实战训练与生词错题", en: "Practice & Review", desc: "取自真实原句的语境词义、逻辑连接词与条款逻辑题库训练。", live: true, nav: "train" }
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
    var csEl = $("#contentScaleNote");
    if (csEl) csEl.innerHTML = '词库术语 <b id="noteTotal">' + vocab.length + '</b> 条；当前阅览室收录 ' + docsIndex().length + ' 篇全文文献，跨合同对比主题 ' +
      (window.CLAUSE_TOPICS || []).length + ' 个，实战题库 ' + (window.QUIZ_BANK || []).length + ' 题，另含词汇专项测试题 ' + (window.V3_VOCAB_QUIZ || []).length + ' 题。';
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
    renderDashKpis();
    renderDashWeekChart();
    renderDashWeakBlocks();
    renderDashReviewActions();
    renderDashTodos();
    renderDashDocLinks();
    renderDashHistory();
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

  // ---------- 第二阶段：个人学习中心统计与复习入口（100% 来自 state 真实记录） ----------
  function localDateKey(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }
  function dashLast7Days() {
    var out = [], now = new Date(), wd = ["日", "一", "二", "三", "四", "五", "六"];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      d.setDate(d.getDate() - i);
      out.push({
        key: localDateKey(d), label: (d.getMonth() + 1) + "/" + d.getDate(),
        weekLabel: i === 0 ? "今天" : "周" + wd[d.getDay()], isToday: i === 0
      });
    }
    return out;
  }
  function dashActSum(field, keysFilter) {
    var sum = 0, act = state.activity || {};
    Object.keys(act).forEach(function (k) {
      if (keysFilter && keysFilter.indexOf(k) < 0) return;
      var a = act[k]; if (a) sum += Number(a[field]) || 0;
    });
    return sum;
  }
  function dashWrongCatStats() {
    var cats = ["词汇", "句法", "法律概念", "逻辑推理"], counts = { "词汇": 0, "句法": 0, "法律概念": 0, "逻辑推理": 0 }, total = 0;
    var qw = state.quizWrong || {};
    Object.keys(qw).forEach(function (k) {
      var w = qw[k]; if (!w) return;
      var c = errorCatFor(w); if (cats.indexOf(c) < 0) c = "法律概念";
      counts[c]++; total++;
    });
    return { cats: cats, counts: counts, total: total };
  }
  function dashMasteredCount() {
    var mt = state.masteredTerms || {}, n = 0;
    Object.keys(mt).forEach(function (k) { if (mt[k]) n++; });
    return n;
  }
  function renderDashKpis() {
    var box = $("#dashKpis"); if (!box) return;
    var readDocs = Object.keys(state.docProgress || {}).filter(function (k) { var p = state.docProgress[k]; return p && Number(p.pct) > 0; }).length;
    var items = [
      { key: "words", n: Object.keys(state.wordbook || {}).length, label: "生词本词汇数", note: "已收藏进生词本的词与短语（条）" },
      { key: "mastered", n: dashMasteredCount(), label: "已标记掌握词汇", note: "在词条详情中标记为已掌握的词数" },
      { key: "docs", n: readDocs, label: "已读文献数", note: "记录过阅读进度（pct>0）的文献篇数" },
      { key: "quiz", n: dashActSum("quizDone"), label: "累计答题题次", note: "各日期 activity 中 quizDone 累计（题次）" },
      { key: "practice", n: dashActSum("practiceDone"), label: "专项练习次数", note: "条款修改、Brief 练习、写作评分等累计次数" }
    ];
    box.innerHTML = items.map(function (it) {
      return '<div class="dash-kpi" data-kpi="' + it.key + '" data-val="' + it.n + '"><div class="dash-kpi-num">' + it.n + '</div>' +
        '<div class="dash-kpi-label">' + esc(it.label) + '</div><div class="dash-kpi-note">' + esc(it.note) + '</div></div>';
    }).join("");
  }
  function renderDashWeekChart() {
    var box = $("#dashWeekChart"); if (!box) return;
    var days = dashLast7Days(), keys = days.map(function (d) { return d.key; }), act = state.activity || {};
    var rows = days.map(function (d) {
      var a = act[d.key] || {};
      var q = Number(a.quizDone) || 0, p = Number(a.practiceDone) || 0, w = Number(a.wordsAdded) || 0, m = Number(a.termsMastered) || 0;
      return { key: d.key, label: d.label, weekLabel: d.weekLabel, isToday: d.isToday, total: q + p + w + m };
    });
    var maxV = 0;
    rows.forEach(function (r) { if (r.total > maxV) maxV = r.total; });
    var html = '<div class="dash-week-bars">' + rows.map(function (r) {
      var h = r.total > 0 ? Math.max(8, Math.round(r.total / maxV * 120)) : 0;
      return '<div class="dash-day-col" data-date="' + r.key + '" data-val="' + r.total + '">' +
        '<span class="dash-bar-num">' + r.total + '</span>' +
        '<div class="dash-bar-track"><div class="dash-bar-fill" style="height:' + h + 'px" data-val="' + r.total + '"></div></div>' +
        '<div class="dash-day-date">' + esc(r.label) + '</div>' +
        '<div class="dash-day-wd' + (r.isToday ? " is-today" : "") + '">' + esc(r.weekLabel) + '</div></div>';
    }).join("") + '</div>' +
      '<div class="dash-week-summary" id="dashWeekSummary">近 7 天汇总：答题 <b>' + dashActSum("quizDone", keys) + '</b> 题次、新增生词 <b>' + dashActSum("wordsAdded", keys) + '</b>、掌握术语 <b>' + dashActSum("termsMastered", keys) + '</b>、专项练习 <b>' + dashActSum("practiceDone", keys) + '</b> 次。</div>' +
      '<p class="dash-real-note">数据来自本机真实学习记录；当天未发生的指标按 0 如实显示，不补造历史日期数据。</p>';
    box.innerHTML = html;
  }
  function renderDashWeakBlocks() {
    var catBox = $("#dashWrongCats"), wordBox = $("#dashWeakWords");
    var st = dashWrongCatStats();
    if (catBox) {
      var html = '<h3 class="dash-sub-h">错题四类分布</h3>';
      if (st.total === 0) html += '<p class="dash-empty-note">当前暂无错题，完成实战训练后此处自动统计四类错题分布。</p>';
      html += '<div class="dash-cat-rows">' + st.cats.map(function (c) {
        var n = st.counts[c], pct = st.total ? Math.round(n / st.total * 1000) / 10 : 0;
        return '<div class="dash-cat-row" data-cat="' + esc(c) + '" data-count="' + n + '" data-pct="' + pct + '">' +
          '<div class="dash-cat-top"><span>' + esc(c) + '</span><span><b>' + n + '</b> 题（' + pct.toFixed(1) + '%）</span></div>' +
          '<div class="dash-cat-track"><div class="dash-cat-fill" style="width:' + pct + '%"></div></div></div>';
      }).join("") + '</div><p class="dash-real-note">当前错题本合计 ' + st.total + ' 题，分类计数之和等于错题总数。</p>';
      catBox.innerHTML = html;
    }
    if (wordBox) {
      var wbItems = wordbookEntries().filter(function (e) {
        var k = String(e.key || "").toLowerCase();
        return !e.mastered && !(state.masteredTerms && state.masteredTerms[k]);
      });
      wbItems.sort(function (a, b) { return (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0); });
      var wHtml = '<h3 class="dash-sub-h">薄弱词汇优先复习</h3>', listHtml = "", noteTxt = "";
      if (wbItems.length) {
        noteTxt = "以下来自你的生词本，按加入时间优先展示尚未标记掌握的词（前 10 个）：";
        listHtml = wbItems.slice(0, 10).map(function (e) {
          var k = String(e.key || e.lemma || e.surface);
          var zh = e.zh || e.zhMeaning || (Array.isArray(e.zhLines) ? e.zhLines.slice(0, 2).join("；") : "") || "";
          if (!zh) { try { var r = lookupWord(k); zh = (r.zhLines || []).slice(0, 2).join("；"); } catch (_) {} }
          return '<div class="dash-weak-item" data-word-key="' + esc(k) + '"><div class="dash-weak-main"><b class="dash-weak-en lr-en">' + esc(e.surface || e.lemma || k) + '</b>' +
            '<span class="dash-weak-zh">' + esc(String(zh || "点击查看释义").slice(0, 70)) + '</span></div>' +
            '<button type="button" class="btn-outline btn-sm" data-dash-review-word="' + esc(k) + '">复习查词</button></div>';
        }).join("");
      } else {
        var freq = {}, qw2 = state.quizWrong || {};
        Object.keys(qw2).forEach(function (k) {
          var t = qw2[k] && qw2[k].target ? String(qw2[k].target).trim() : "";
          if (t && /^[A-Za-z][A-Za-z \-']*$/.test(t)) freq[t] = (freq[t] || 0) + 1;
        });
        var tops = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a] || a.localeCompare(b); }).slice(0, 8);
        if (tops.length) {
          noteTxt = "生词本暂无未掌握词，以下列出当前错题中出现频率较高的考点词（Top " + tops.length + "），可点击查词复习：";
          listHtml = tops.map(function (t) {
            return '<div class="dash-weak-item" data-word-key="' + esc(t) + '"><div class="dash-weak-main"><b class="dash-weak-en lr-en">' + esc(t) + '</b>' +
              '<span class="dash-weak-zh">错题中出现 ' + freq[t] + ' 次</span></div>' +
              '<button type="button" class="btn-outline btn-sm" data-dash-review-word="' + esc(t) + '">复习查词</button></div>';
          }).join("");
        } else {
          noteTxt = "目前生词本和错题本都还没有记录。建议先去阅览室阅读真实条款，单击英文单词查义并加入生词本。";
          listHtml = '<button type="button" class="btn-solid btn-sm" data-goto="reading">前往法律文献阅览室 →</button>';
        }
      }
      wordBox.innerHTML = wHtml + '<p class="dash-weak-src">' + esc(noteTxt) + '</p>' + listHtml;
      bindGoto(wordBox);
    }
  }
  function renderDashReviewActions() {
    var box = $("#dashReviewActions"); if (!box) return;
    var st = dashWrongCatStats(), topCat = "词汇", maxN = -1;
    st.cats.forEach(function (c) { if (st.counts[c] > maxN) { maxN = st.counts[c]; topCat = c; } });
    var labelWrong = st.total > 0 ? "重练当前最多错题类型（" + topCat + " · " + maxN + " 题）" : "重练当前最多错题类型（暂无错题）";
    box.innerHTML =
      '<button type="button" class="dash-act-card" data-dash-act="review-words"><b>生词本薄弱词复习</b><span>生词本现有 ' + Object.keys(state.wordbook || {}).length + ' 词，跳转生词本集中复习</span></button>' +
      '<button type="button" class="dash-act-card" data-dash-act="retrain-wrong"><b>' + esc(labelWrong) + '</b><span>按「' + (st.total > 0 ? topCat : "—") + '」类别直接启动错题重练</span></button>' +
      '<button type="button" class="dash-act-card" data-dash-act="vocab-quiz"><b>词汇三题型专项测试</b><span>跳转 01 术语学习「词汇测试」页签（24/24/24 题）</span></button>' +
      '<button type="button" class="dash-act-card" data-dash-act="resume-doc"><b>继续未读完的文献</b><span>打开最近有阅读进度且未读完（pct 1–94）的文献位置</span></button>';
  }
  // ---------- Phase 2 Task 5：学习进度待办、文献收藏联动、统一学习历史 ----------
  var DASH_MOD_ZH = { reading: "文献", wordbook: "生词本", terms: "术语", train: "实战", clauses: "合同", cases: "判例" };
  function dashFmtTime(ts) {
    var d = new Date(Number(ts) || 0);
    if (isNaN(d.getTime())) return "—";
    function p2(x) { return x < 10 ? "0" + x : String(x); }
    return (d.getMonth() + 1) + "/" + d.getDate() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  function renderDashTodos() {
    var box = $("#dashTodos"); if (!box) return;
    var dp = state.docProgress || {}, unread = [], caseRead = 0;
    Object.keys(dp).forEach(function (k) {
      var p = dp[k]; if (!p) return;
      var pct = Number(p.pct) || 0;
      if (pct > 0 && pct < 95) unread.push({ docId: k, pct: pct, updatedAt: Number(p.updatedAt) || 0 });
      if (/^K\d+/.test(k) && pct > 0) caseRead++;
    });
    unread.sort(function (a, b) { return b.updatedAt - a.updatedAt; });
    var drafts = state.practiceLog && state.practiceLog.clauseDrafts ? state.practiceLog.clauseDrafts : {};
    var done = state.practiceLog && state.practiceLog.clauseCompleted ? state.practiceLog.clauseCompleted : {};
    var pendingDrafts = Object.keys(drafts).filter(function (k) { return String(drafts[k] || "").trim() && !done[k]; });
    var rows = [];
    if (unread.length) {
      rows.push({ title: "继续未读完的文献", desc: "共 " + unread.length + " 篇 · 最近：" + (activeDocTitleFor(unread[0].docId) || unread[0].docId).slice(0, 28) + "（" + unread[0].pct + "%）", act: "resume-doc", btn: "继续" });
    }
    if (pendingDrafts.length) {
      rows.push({ title: "合同条款改写待自检", desc: "已保存草稿但尚未完成自检：" + pendingDrafts.slice(0, 3).join("、") + (pendingDrafts.length > 3 ? " 等" : ""), act: "goto-clauses", btn: "前往" });
    }
    if (caseRead) {
      rows.push({ title: "判例研读进度", desc: "已开始阅读 " + caseRead + " 篇英文判决，可继续对照 Brief 五要素", act: "goto-cases", btn: "查看" });
    }
    var bms = Object.keys(state.bookmarkedDocs || {}).filter(function (k) { return !!state.bookmarkedDocs[k]; });
    var linked = bms.filter(function (id) { return wordbookEntries().some(function (e) { return e.docId === id; }) || activeParaNotesForDoc(id).length > 0; });
    if (bms.length > linked.length) {
      rows.push({ title: "收藏文献待关联词汇或笔记", desc: "已收藏 " + bms.length + " 篇，其中 " + (bms.length - linked.length) + " 篇尚未在该文献中收藏生词或写笔记", act: "goto-reading", btn: "去阅读" });
    }
    if (!rows.length) {
      rows.push({ title: "暂无待办", desc: "阅读一篇真实法律文献后，未读完进度、收藏生词与笔记会自动汇总到这里", act: "goto-reading", btn: "去阅览室" });
    }
    box.innerHTML = rows.map(function (r) {
      return '<div class="dash-todo-row" data-todo="' + esc(r.act) + '"><div class="dash-todo-main"><b>' + esc(r.title) + '</b><span>' + esc(r.desc) + '</span></div>' +
        '<button type="button" class="btn-outline btn-sm" data-dash-act="' + esc(r.act) + '">' + esc(r.btn) + ' →</button></div>';
    }).join("");
  }
  function renderDashDocLinks() {
    var box = $("#dashDocLinks"); if (!box) return;
    var bm = state.bookmarkedDocs || {}, ids = Object.keys(bm).filter(function (k) { return !!bm[k]; });
    ids.sort(function (a, b) { return (Number(bm[b]) || 0) - (Number(bm[a]) || 0); });
    if (!ids.length) {
      box.innerHTML = '<p class="dash-empty-note">尚未收藏文献。在文献阅览室点「收藏」后，这里会汇总该文献的生词与段落笔记，点击可直接跳转原文。</p>';
      return;
    }
    var wb = wordbookEntries();
    box.innerHTML = ids.slice(0, 8).map(function (id) {
      var di = docIndexById(id);
      var title = (di && (di.titleZh || di.title)) || activeDocTitleFor(id) || id;
      var words = wb.filter(function (e) { return e.docId === id; });
      var notes = activeParaNotesForDoc(id);
      var pct = Number((state.docProgress[id] || {}).pct) || 0;
      return '<div class="dash-doc-row" data-doc-id="' + esc(id) + '">' +
        '<div class="dash-doc-main"><b>' + esc(title) + '</b>' +
        '<span>' + esc(id) + ' · 阅读进度 ' + pct + '% · 关联生词 ' + words.length + ' · 段落笔记 ' + notes.length + '</span></div>' +
        '<div class="dash-doc-ops">' +
        '<button type="button" class="btn-outline btn-sm" data-dash-open-doc="' + esc(id) + '">打开原文</button>' +
        (words.length ? '<button type="button" class="btn-outline btn-sm" data-dash-doc-words="' + esc(id) + '">关联生词 ' + words.length + '</button>' : '') +
        (notes.length ? '<button type="button" class="btn-outline btn-sm" data-dash-doc-note="' + esc(id) + '">首条笔记 ↗</button>' : '') +
        '</div></div>';
    }).join("") + (ids.length > 8 ? '<p class="dash-real-note">仅显示最近收藏的 8 篇，共 ' + ids.length + ' 篇。</p>' : '');
  }
  function renderDashHistory() {
    var box = $("#dashHistoryList"); if (!box) return;
    var list = Array.isArray(state.learningHistory) ? state.learningHistory.slice(0, 8) : [];
    if (!list.length) {
      box.innerHTML = '<p class="dash-empty-note">暂无学习记录。收藏文献、加入生词本、写段落笔记、完成练习后，这里会按真实时间形成统一历史。</p>';
      return;
    }
    box.innerHTML = list.map(function (ev, i) {
      var ref = ev.ref || {}, canLocate = !!(ref.docId || ref.topic || ev.mod === "train");
      return '<div class="dash-hist-row" data-hist-idx="' + i + '">' +
        '<span class="dash-hist-time">' + esc(dashFmtTime(ev.at)) + '</span>' +
        '<span class="dash-hist-mod">' + esc(DASH_MOD_ZH[ev.mod] || ev.mod) + '</span>' +
        '<span class="dash-hist-label">' + esc(ev.label || ev.action) + '</span>' +
        (canLocate ? '<button type="button" class="lr-link-btn" data-dash-hist="' + i + '">定位 →</button>' : '') +
        '</div>';
    }).join("");
  }
  function onDashActionClick(e) {
    if (!e.target || !e.target.closest) return;
    var od = e.target.closest("[data-dash-open-doc]");
    if (od) { openDocAt(od.getAttribute("data-dash-open-doc"), null, null, null, "reading"); return; }
    var dw = e.target.closest("[data-dash-doc-words]");
    if (dw) {
      wbFilter.docId = dw.getAttribute("data-dash-doc-words") || "all";
      wbFilter.status = "all"; wbFilter.q = "";
      go("wordbook");
      return;
    }
    var dn = e.target.closest("[data-dash-doc-note]");
    if (dn) {
      var did = dn.getAttribute("data-dash-doc-note"), notes = activeParaNotesForDoc(did);
      if (notes.length) openDocAt(did, notes[0].si, notes[0].pi, null, "reading");
      return;
    }
    var hi = e.target.closest("[data-dash-hist]");
    if (hi) {
      var idx = Number(hi.getAttribute("data-dash-hist"));
      var ev = (state.learningHistory || [])[idx], ref = ev && ev.ref ? ev.ref : {};
      if (!ev) return;
      if (ref.docId) {
        var origin = /^K\d+/.test(ref.docId) ? "cases" : "reading";
        openDocAt(ref.docId, ref.secIndex != null ? ref.secIndex : 0, ref.paraIndex != null ? ref.paraIndex : 0, null, origin);
      } else if (ref.topic) { go("clauses"); }
      else if (ref.modeSource === "wordbook") { go("wordbook"); }
      else if (ev.mod === "train") { go("train"); }
      else if (ev.mod === "clauses") { go("clauses"); }
      else if (ev.mod === "cases") { go("cases"); }
      return;
    }
    var rw = e.target.closest("[data-dash-review-word]");
    if (rw) {
      var key = rw.getAttribute("data-dash-review-word") || "";
      if (!key) return;
      var eObj = (state.wordbook || {})[key] || {};
      var ctxO = { contextEn: eObj.contextEn || "", contextZh: eObj.contextZh || "", text: eObj.contextEn || "", docId: eObj.docId, secIndex: eObj.secIndex, paraIndex: eObj.paraIndex, docTitle: eObj.docTitle, el: rw };
      if (key.indexOf(" ") >= 0 || eObj.type === "phrase") openPhrasePop(key, rw.getBoundingClientRect(), ctxO, "click");
      else openWordPop(eObj.lemma || key, rw.getBoundingClientRect(), ctxO, "click");
      return;
    }
    var b = e.target.closest("[data-dash-act]");
    if (!b) return;
    var act = b.getAttribute("data-dash-act");
    if (act === "review-words") {
      if (Object.keys(state.wordbook || {}).length) {
        wbFilter.q = ""; wbFilter.status = "all";
        go("wordbook");
        setTimeout(function () {
          var first = document.querySelector("#wbTbody .wb-term-btn") || $("#wbTbody");
          if (first) { first.scrollIntoView({ block: "start", behavior: "smooth" }); try { first.focus({ preventScroll: true }); } catch (_) {} }
        }, 120);
      } else { toast("生词本还是空的，已为你打开术语学习"); go("terms"); }
    } else if (act === "retrain-wrong") {
      var st = dashWrongCatStats();
      if (st.total > 0) {
        var topCat = st.cats[0], maxN = st.counts[topCat];
        st.cats.forEach(function (c) { if (st.counts[c] > maxN) { maxN = st.counts[c]; topCat = c; } });
        go("train");
        startWrongRetrain(null, topCat);
      } else { toast("当前暂无错题，请先进行实战训练"); go("train"); }
    } else if (act === "vocab-quiz") {
      termsTab = "quiz";
      go("terms");
      renderTerms();
      renderTermsQuizPanel();
      applyTermsTabVisibility();
    } else if (act === "resume-doc") {
      var dp = state.docProgress || {}, cands = [];
      Object.keys(dp).forEach(function (k) { var p = dp[k]; if (p && Number(p.pct) > 0 && Number(p.pct) < 95) cands.push({ docId: k, p: p }); });
      cands.sort(function (a, b) { return (Number(b.p.updatedAt) || 0) - (Number(a.p.updatedAt) || 0); });
      if (cands.length) {
        var c = cands[0], sec = c.p.lastSec != null ? Number(c.p.lastSec) : 0;
        openDocAt(c.docId, isNaN(sec) ? 0 : sec, 0, null, null);
      } else { toast("暂无未读完的文献进度，已为你打开阅览室书目"); go("reading"); }
    } else if (act === "goto-clauses") { go("clauses"); }
    else if (act === "goto-cases") { go("cases"); }
    else if (act === "goto-reading") { go("reading"); }
  }

  // ---------- 第二阶段：法律英语写作实验室（Legal Drafting Lab） ----------
  var DTRACK_LABELS = { all: "全部", clause: "合同条款起草", email: "法律邮件", memo: "Legal Memo" };
  var DDIM_ORDER = ["legal", "grammar", "register", "logic"];
  var LOGIC_LINK_WORDS = ["notwithstanding", "however", "therefore", "accordingly", "provided that", "subject to", "in the event", "whereas", "consequently", "furthermore", "first", "second", "finally", "question presented", "brief answer", "discussion", "conclusion"];
  var draftLab = { track: "all", taskId: "", dtab: "template", lastResult: null };

  function draftingTasks() {
    return Object.prototype.toString.call(window.V3_DRAFTING_TASKS) === "[object Array]" ? window.V3_DRAFTING_TASKS : [];
  }
  function draftTaskById(id) {
    var list = draftingTasks();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function currentDraftTask() { return draftTaskById(draftLab.taskId); }
  function draftFilteredTasks() {
    var all = draftingTasks();
    return draftLab.track === "all" ? all.slice() : all.filter(function (t) { return (t.track || t.type) === draftLab.track; });
  }
  function taskTrackZh(t) { return DTRACK_LABELS[t.track] || DTRACK_LABELS[t.type] || "写作任务"; }

  // 纯函数：不访问网络、不用随机数、不写状态；词数 < 20 返回 null
  function scoreDraftText(task, text) {
    text = String(text == null ? "" : text);
    var trimmed = text.trim();
    var words = trimmed ? trimmed.split(/\s+/).length : 0;
    if (words < 20) return null;
    var lower = text.toLowerCase();
    var sentences = text.split(/[.!?]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var sentWordsSum = sentences.reduce(function (acc, s) { return acc + (s ? s.split(/\s+/).length : 0); }, 0);
    var avgLen = sentences.length ? sentWordsSum / sentences.length : 0;
    var capCount = sentences.filter(function (s) { return /^[A-Z]/.test(s); }).length;
    var capRatio = sentences.length ? capCount / sentences.length : 0;
    var paragraphs = text.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);

    function countMatches(re) { var m = text.match(re); return m ? m.length : 0; }
    var kcByDim = { legal: [], grammar: [], register: [], logic: [] };
    (task.keyChecks || []).forEach(function (kc) { if (kcByDim[kc.dim]) kcByDim[kc.dim].push(kc); });

    function hitKc(kc) {
      try { return new RegExp(kc.pattern, "i").test(text); }
      catch (_) { return lower.indexOf(String(kc.pattern || "").toLowerCase()) >= 0; }
    }

    var dims = {}, totalScore = 0, informalCount = 0, logicDistinct = 0;
    DDIM_ORDER.forEach(function (dim) {
      var rb = (task.rubric && task.rubric[dim]) || { titleZh: dim, weight: 0, criteriaZh: "" };
      var weight = Number(rb.weight) || 0;
      var list = kcByDim[dim] || [];
      var hits = list.filter(hitKc).length;
      var checkRatio = list.length ? hits / list.length : 0;
      var ruleSignal = 0, ratio = 0;
      if (dim === "legal") {
        ruleSignal = Math.min(1, countMatches(/(\bshall\b|\bshall not\b|\bmay\b|\bentitled to\b|\bobligated to\b)/gi) / 3);
        ratio = checkRatio * 0.7 + ruleSignal * 0.3;
      } else if (dim === "grammar") {
        ruleSignal = (avgLen >= 8 && avgLen <= 55 ? 0.6 : 0) + Math.min(0.4, capRatio >= 0.8 ? 0.4 : capRatio / 0.8 * 0.4);
        ratio = 0.7 * checkRatio + 0.3 * ruleSignal;
      } else if (dim === "register") {
        informalCount = countMatches(/(\betc\.|\band so on\b|\bi think\b|\bi feel\b|\ba lot of\b|\blots of\b|\bokay\b|\bso basically\b|\byou know\b)/gi);
        ruleSignal = informalCount === 0 ? 1 : (informalCount === 1 ? 0.5 : 0);
        ratio = 0.7 * checkRatio + 0.3 * ruleSignal;
      } else if (dim === "logic") {
        logicDistinct = LOGIC_LINK_WORDS.filter(function (w) {
          try { return new RegExp("\\b" + w.replace(/ /g, "\\s+") + "\\b", "i").test(text); }
          catch (_) { return lower.indexOf(w) >= 0; }
        }).length;
        ruleSignal = Math.min(1, logicDistinct / 4);
        ratio = 0.3 * ruleSignal + 0.7 * checkRatio;
      }
      var score = Math.max(0, Math.min(weight, Math.round(weight * ratio)));
      totalScore += score;
      dims[dim] = { titleZh: rb.titleZh || dim, weight: weight, score: score, ratio: ratio, checkRatio: checkRatio, ruleSignal: ruleSignal, hits: hits, checkTotal: list.length, criteriaZh: rb.criteriaZh || "" };
    });

    var checks = (task.keyChecks || []).map(function (kc) {
      return { pattern: kc.pattern, labelZh: kc.labelZh || kc.pattern, tipZh: kc.tipZh || "", dim: kc.dim || "", hit: hitKc(kc) };
    });
    return {
      words: words, sentenceCount: sentences.length, avgLen: Math.round(avgLen * 10) / 10,
      capRatio: Math.round(capRatio * 100) / 100, paragraphCount: paragraphs.length,
      logicDistinct: logicDistinct, informalCount: informalCount,
      total: totalScore, dims: dims, checks: checks
    };
  }

  function renderDraftTrackTabs() {
    var box = $("#draftTrackTabs"); if (!box) return;
    var all = draftingTasks();
    box.innerHTML = ["all", "clause", "email", "memo"].map(function (k) {
      var n = k === "all" ? all.length : all.filter(function (t) { return (t.track || t.type) === k; }).length;
      return '<button type="button" class="dtrack-btn' + (draftLab.track === k ? " is-active" : "") + '" data-dtrack="' + k + '" role="tab" aria-selected="' + (draftLab.track === k) + '">' + esc(DTRACK_LABELS[k]) + ' <em class="dtrack-n">' + n + '</em></button>';
    }).join("");
  }

  function renderDraftTaskList() {
    var box = $("#draftTaskList"); if (!box) return;
    var list = draftFilteredTasks(), pl = (state.practiceLog && state.practiceLog.drafting) || {};
    if (!list.length) { box.innerHTML = '<p class="dtask-empty">该赛道暂无写作任务。</p>'; return; }
    box.innerHTML = list.map(function (t) {
      var rec = pl[t.id], done = rec && typeof rec.bestScore === "number";
      return '<button type="button" class="dtask-item' + (draftLab.taskId === t.id ? " is-active" : "") + '" data-dtask-id="' + esc(t.id) + '">' +
        '<span class="dtask-item-top"><span class="dtask-track-tag">' + esc(taskTrackZh(t)) + '</span><span class="dtask-id">' + esc(t.id) + '</span></span>' +
        '<span class="dtask-item-title">' + esc(t.titleZh) + '</span>' +
        '<span class="dtask-best' + (done ? " is-done" : " is-todo") + '">' + (done ? "最佳 " + rec.bestScore + " 分" : "未练习") + '</span></button>';
    }).join("");
  }

  function renderWritingLab() {
    var tasks = draftingTasks(), ws = $("#draftWorkspace");
    if (!tasks.length) {
      if (ws) ws.innerHTML = '<div class="panel dlab-empty">写作任务数据（data/v3_drafting.js）暂未加载，请确认数据文件已正确引入后刷新页面。</div>';
      setHTML("#draftTrackTabs", ""); setHTML("#draftTaskList", "");
      return;
    }
    if (["all", "clause", "email", "memo"].indexOf(draftLab.track) < 0) draftLab.track = "all";
    var list = draftFilteredTasks();
    if (!list.some(function (t) { return t.id === draftLab.taskId; })) draftLab.taskId = list.length ? list[0].id : tasks[0].id;
    renderDraftTrackTabs();
    renderDraftTaskList();
    renderDraftWorkspace();
  }

  function renderDraftWorkspace() {
    var ws = $("#draftWorkspace"), t = currentDraftTask(); if (!ws || !t) return;
    var re = t.refExample || {};
    var goals = (t.learningGoalsZh || []).map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("");
    var savedTxt = (state.draftingDrafts && typeof state.draftingDrafts[t.id] === "string") ? state.draftingDrafts[t.id] : "";
    ws.innerHTML =
      '<div class="dtask-top panel">' +
        '<div class="dtask-top-main">' +
          '<div class="dtask-meta-row"><span class="kt-chip dtask-kind">' + esc(taskTrackZh(t)) + '</span><span class="dtask-id-text">' + esc(t.id) + '</span></div>' +
          '<h2 class="dtask-title">' + esc(t.titleZh) + '</h2>' +
          '<p class="dtask-title-en lr-en">' + esc(t.titleEn || "") + '</p>' +
          '<p class="dtask-scenario">' + esc(t.scenarioZh || "") + '</p>' +
          '<div class="dtask-goals"><h3>学习目标</h3><ul>' + goals + '</ul></div>' +
        '</div>' +
        '<div class="dtask-ref">' +
          '<h3>真实合同参照条款</h3>' +
          '<p class="dtask-ref-label">' + esc(re.labelZh || "") + '</p>' +
          '<p class="dtask-ref-en lr-en" data-dict-scope="1">' + tokenizeHTML(re.quoteEn || "") + '</p>' +
          '<button type="button" class="btn-outline btn-sm" data-dref-locate="1">在阅览室打开完整条款 →</button>' +
        '</div>' +
      '</div>' +
      '<div class="dwrite-grid">' +
        '<div class="dwrite-main panel">' +
          '<div class="dwrite-toolbar">' +
            '<button type="button" class="btn-outline btn-sm" data-dact="load-template">载入模板骨架</button>' +
            '<button type="button" class="btn-outline btn-sm" data-dact="load-model">以参考范文自检量规</button>' +
            '<button type="button" class="btn-outline btn-sm" data-dact="clear-draft">清空草稿</button>' +
          '</div>' +
          '<textarea class="dwrite-textarea lr-en" id="draftLabArea" data-dlab-input rows="11" placeholder="请根据情境与右侧写作模板，在此撰写英文法律文书草稿（建议不少于 60 词）…">' + esc(savedTxt) + '</textarea>' +
          '<div class="dwrite-statusbar"><span id="draftLabWc">词数：0</span><span id="draftLabBestNote"></span></div>' +
          '<div class="dwrite-statusbar is-sub"><span id="draftLabSaveState">草稿自动保存在本机浏览器，不上传</span></div>' +
          '<div class="dwrite-actions">' +
            '<button type="button" class="btn-solid" id="draftScoreBtn" data-dscore>检查并评分（本地规则量规）</button>' +
          '</div>' +
        '</div>' +
        '<aside class="dwrite-side panel">' +
          '<div class="dtab-btns" role="tablist">' +
            '<button type="button" class="dtab-btn" data-dtab="template">写作模板</button>' +
            '<button type="button" class="dtab-btn" data-dtab="model">参考范文与精讲</button>' +
            '<button type="button" class="dtab-btn" data-dtab="tips">自查修改建议</button>' +
          '</div>' +
          '<div class="dside-body" id="draftSideBody"></div>' +
        '</aside>' +
      '</div>' +
      '<div id="draftResultBox" hidden></div>';
    var ta = $("#draftLabArea"); if (ta) ta.value = savedTxt;
    renderDraftSidePanel(t);
    updateDraftLabWc();
    updateDraftLabBestNote(t);
    var box = $("#draftResultBox");
    if (box && draftLab.lastResult && draftLab.lastResult.taskId === t.id && draftLab.lastResult.res) {
      box.innerHTML = buildDraftResultHTML(draftLab.lastResult.res);
      box.hidden = false;
    }
  }

  function renderDraftSidePanel(t) {
    $$(".dtab-btn", $("#view-writing")).forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-dtab") === draftLab.dtab); });
    var body = $("#draftSideBody"); if (!body) return;
    if (draftLab.dtab === "template") {
      var parts = t.templateParts || [];
      body.innerHTML = '<p class="dside-hint">点击「插入到光标处」可将对应英文句块放入编辑器当前光标位置，方括号内容请替换为你的条款细节。</p>' +
        parts.map(function (p, i) {
          return '<div class="dplan-part"><h4>' + esc(p.labelZh || ("句块 " + (i + 1))) + '</h4>' +
            '<p class="dplan-hint">' + esc(p.hintZh || "") + '</p>' +
            '<p class="dplan-en lr-en">' + tokenizeHTML(p.placeholderEn || "") + '</p>' +
            '<button type="button" class="btn-outline btn-sm" data-dinsert-part="' + i + '">插入到光标处</button></div>';
        }).join("");
    } else if (draftLab.dtab === "model") {
      var mWords = String(t.modelEn || "").trim() ? String(t.modelEn).trim().split(/\s+/).length : 0;
      var notes = (t.modelNotesZh || []).map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("");
      body.innerHTML = '<div class="dmodel-box"><span class="dmodel-label">' + esc(t.modelLabel || "教学参考范文（团队编写，非真实法律文书）") + '</span>' +
        '<p class="dmodel-wc">范文词数：' + mWords + ' 词 · 可单击英文单词查词义</p>' +
        '<p class="dmodel-en lr-en" data-dict-scope="1">' + tokenizeHTML(t.modelEn || "") + '</p>' +
        '<div class="dmodel-notes"><h4>范文精讲与写作要点</h4><ul>' + notes + '</ul></div>' +
        '<button type="button" class="btn-outline btn-sm" data-dact="load-model">把参考范文填入编辑器自检</button></div>';
    } else {
      var tips = (t.revisionTipsZh || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      var rb = t.rubric || {};
      var rHtml = DDIM_ORDER.map(function (k) {
        var r = rb[k] || { titleZh: k, weight: 0, criteriaZh: "" };
        return '<div class="drubric-item"><h4>' + esc(r.titleZh) + ' <span>（权重 ' + r.weight + ' 分）</span></h4><p>' + esc(r.criteriaZh) + '</p></div>';
      }).join("");
      body.innerHTML = '<div class="dtips-box"><h4>自查修改建议</h4><ul class="dtips-list">' + tips + '</ul>' +
        '<h4>四维评分标准（量规权重合计 100 分）</h4>' + rHtml + '</div>';
    }
  }

  function updateDraftLabWc() {
    var ta = $("#draftLabArea"), val = ta ? ta.value : "";
    var wc = val.trim() ? val.trim().split(/\s+/).length : 0;
    setText("#draftLabWc", "词数：" + wc);
  }
  function updateDraftLabBestNote(t) {
    var rec = t && state.practiceLog && state.practiceLog.drafting ? state.practiceLog.drafting[t.id] : null;
    setText("#draftLabBestNote", rec && typeof rec.bestScore === "number" ? "最佳成绩 " + rec.bestScore + " 分 · 累计评分 " + (rec.attempts || 0) + " 次" : "尚未评分");
  }
  function saveDraftLabValue(val, statusMsg) {
    var t = currentDraftTask(); if (!t) return;
    state.draftingDrafts = state.draftingDrafts || {};
    state.draftingDrafts[t.id] = String(val == null ? "" : val);
    saveState();
    updateDraftLabWc();
    if (statusMsg) setText("#draftLabSaveState", statusMsg);
  }
  function timeShort() {
    var d = new Date(); return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes() + ":" + (d.getSeconds() < 10 ? "0" : "") + d.getSeconds();
  }

  function insertDraftPartAtCursor(partIdx) {
    var t = currentDraftTask(), ta = $("#draftLabArea"); if (!t || !ta) return;
    var p = (t.templateParts || [])[partIdx]; if (!p) return;
    var snippet = String(p.placeholderEn || ""), val = ta.value;
    var s = typeof ta.selectionStart === "number" ? ta.selectionStart : val.length;
    var e = typeof ta.selectionEnd === "number" ? ta.selectionEnd : s;
    if (s > e) { var tmp = s; s = e; e = tmp; }
    s = Math.max(0, Math.min(val.length, s)); e = Math.max(0, Math.min(val.length, e));
    var pre = (s > 0 && !/\s/.test(val.charAt(s - 1))) ? " " : "";
    var post = (e < val.length && !/\s/.test(val.charAt(e))) ? " " : "";
    ta.value = val.slice(0, s) + pre + snippet + post + val.slice(e);
    var caret = s + pre.length + snippet.length;
    saveDraftLabValue(ta.value, "已插入模板句块并自动保存 · " + timeShort());
    try { ta.focus(); ta.setSelectionRange(caret, caret); } catch (_) {}
  }

  function buildDraftResultHTML(res) {
    var dimsHtml = DDIM_ORDER.map(function (k) {
      var d = res.dims[k], pct = d.weight ? Math.round(d.score / d.weight * 100) : 0;
      return '<div class="dscore-dim" data-dim="' + k + '" data-score="' + d.score + '" data-weight="' + d.weight + '">' +
        '<div class="dscore-dim-top"><span>' + esc(d.titleZh) + '（' + d.hits + '/' + d.checkTotal + ' 项命中）</span><b>' + d.score + ' / ' + d.weight + '</b></div>' +
        '<div class="dscore-bar-track"><div class="dscore-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<p class="dscore-criteria">' + esc(d.criteriaZh) + '</p></div>';
    }).join("");
    var checksHtml = res.checks.map(function (c) {
      if (c.hit) return '<div class="dcheck-item is-hit"><div class="dcheck-line">✓ 已体现 · ' + esc(c.labelZh) + '</div></div>';
      return '<div class="dcheck-item is-miss"><div class="dcheck-line">△ 建议补充 · ' + esc(c.labelZh) + '</div>' + (c.tipZh ? '<p class="dcheck-tip">' + esc(c.tipZh) + '</p>' : "") + '</div>';
    }).join("");
    var formulaHtml = '<details class="dscore-formula"><summary>查看本地评分公式与段落衔接说明（完全透明，非 AI 批改）</summary>' +
      '<div class="dscore-formula-body">' +
      '<p>1. 各维度先用正则（忽略大小写）逐条匹配 keyChecks，得到命中率 checkRatio = 命中条数 / 该维度总条数。</p>' +
      '<p>2. 法律准确性（权重按上方分母）：维度得分 = weight × (0.7×checkRatio + 0.3×min(1, shall/shall not/may/entitled to/obligated to 出现次数 / 3))。</p>' +
      '<p>3. 语法：句子按 [.!?]+ 切分；ruleSignal =（平均句长 8–55 词得 0.6，否则 0）+（大写开头句比例 ≥0.8 得 0.4，否则按 capRatio/0.8×0.4 计）；得分 = weight × (0.7×checkRatio + 0.3×ruleSignal)。</p>' +
      '<p>4. 专业表达：检出 etc.、and so on、i think、i feel、a lot of、lots of、okay、so basically、you know 共 ' + res.informalCount + ' 处；0 处 ruleSignal=1，1 处 0.5，≥2 处 0；得分 = weight × (0.7×checkRatio + 0.3×ruleSignal)。</p>' +
      '<p>5. 逻辑结构：17 个逻辑衔接/结构词表中去重命中 ' + res.logicDistinct + ' 个，logicRatio=min(1, 命中数/4)；得分 = weight × (0.3×logicRatio + 0.7×checkRatio)。</p>' +
      '<p>6. 段落衔接说明：本次草稿共 <b>' + res.paragraphCount + '</b> 个非空自然段、' + res.sentenceCount + ' 个句子、' + res.words + ' 词（平均句长 ' + res.avgLen + ' 词，大写开头句比例 ' + Math.round(res.capRatio * 100) + '%）。建议按功能分段（如条款按「优先适用→上限→排除→例外」、备忘录按「问题→简答→论证→结论」组织），每段首句点明主旨，并用 notwithstanding / provided that / accordingly 等显式衔接词连接段内层次。</p>' +
      '</div></details>';
    return '<div class="dscore-panel panel">' +
      '<div class="dscore-head"><div class="dscore-total-wrap"><span id="dscoreTotal">' + res.total + '</span><span class="dscore-outof"> / 100</span></div>' +
      '<div class="dscore-head-meta"><span class="dscore-badge">本地规则量规评分（非 AI 批改，仅供参考）</span>' +
      '<p class="dscore-para-note">草稿 ' + res.words + ' 词 · ' + res.paragraphCount + ' 个自然段 · 平均句长 ' + res.avgLen + ' 词；段落层次与衔接词表现见逻辑维度及公式说明。</p></div></div>' +
      '<div class="dscore-dims">' + dimsHtml + '</div>' + formulaHtml +
      '<div class="dcheck-sec"><h3>逐项检查与修改建议（共 ' + res.checks.length + ' 项，命中 ' + res.checks.filter(function (c) { return c.hit; }).length + ' 项）</h3><div class="dcheck-list">' + checksHtml + '</div></div>' +
      '</div>';
  }

  function runDraftScore() {
    var t = currentDraftTask(), ta = $("#draftLabArea"); if (!t || !ta) return;
    var res = scoreDraftText(t, ta.value);
    if (!res) { toast("请先输入至少 20 个英文单词的草稿再进行评分"); return null; }
    saveDraftLabValue(ta.value, "草稿已随评分自动保存 · " + timeShort());
    state.practiceLog.drafting = state.practiceLog.drafting || {};
    var rec = state.practiceLog.drafting[t.id] || { lastScore: 0, bestScore: 0, attempts: 0, updatedAt: 0 };
    rec.lastScore = res.total;
    rec.bestScore = Math.max(Number(rec.bestScore) || 0, res.total);
    rec.attempts = (Number(rec.attempts) || 0) + 1;
    rec.updatedAt = Date.now();
    state.practiceLog.drafting[t.id] = rec;
    recordActivity("practiceDone", 1);
    var act = ensureTodayActivity();
    act.draftingDone = (Number(act.draftingDone) || 0) + 1;
    saveState();
    draftLab.lastResult = { taskId: t.id, res: res };
    renderDraftTaskList();
    updateDraftLabBestNote(t);
    var box = $("#draftResultBox");
    if (box) { box.innerHTML = buildDraftResultHTML(res); box.hidden = false; }
    return res;
  }

  function onDraftLabInput(e) {
    if (e.target && e.target.id === "draftLabArea") {
      saveDraftLabValue(e.target.value, "已自动保存 · " + timeShort());
    }
  }
  function onDraftLabClick(e) {
    var target = e.target; if (!target || !target.closest) return;
    var tb = target.closest("[data-dtrack]");
    if (tb) {
      draftLab.track = tb.getAttribute("data-dtrack");
      var list = draftFilteredTasks();
      draftLab.taskId = list.length ? list[0].id : "";
      draftLab.lastResult = null;
      renderDraftTrackTabs(); renderDraftTaskList(); renderDraftWorkspace();
      return;
    }
    var ib = target.closest("[data-dtask-id]");
    if (ib) {
      draftLab.taskId = ib.getAttribute("data-dtask-id");
      draftLab.lastResult = null;
      renderDraftTaskList(); renderDraftWorkspace();
      return;
    }
    var dt = target.closest("[data-dtab]");
    if (dt) {
      draftLab.dtab = dt.getAttribute("data-dtab");
      var t0 = currentDraftTask(); if (t0) renderDraftSidePanel(t0);
      return;
    }
    var ip = target.closest("[data-dinsert-part]");
    if (ip) { insertDraftPartAtCursor(Number(ip.getAttribute("data-dinsert-part"))); return; }
    var refBtn = target.closest("[data-dref-locate]");
    if (refBtn) {
      var t1 = currentDraftTask(), re = t1 && t1.refExample;
      if (re && re.docId) openDocAt(re.docId, re.secIndex, re.paraIndex, null, null);
      return;
    }
    var actBtn = target.closest("[data-dact]");
    if (actBtn) {
      var t2 = currentDraftTask(), ta = $("#draftLabArea"); if (!t2 || !ta) return;
      var act = actBtn.getAttribute("data-dact");
      if (act === "load-template") {
        ta.value = String(t2.templateStarter || "");
        saveDraftLabValue(ta.value, "已覆盖为模板骨架并自动保存 · " + timeShort());
        toast("已载入模板骨架并保存到草稿");
      } else if (act === "load-model") {
        ta.value = String(t2.modelEn || "");
        saveDraftLabValue(ta.value, "已填入参考范文并自动保存 · " + timeShort());
        toast("已填入教学参考范文，可点击「检查并评分」自检量规");
      } else if (act === "clear-draft") {
        ta.value = "";
        saveDraftLabValue("", "草稿已清空并保存 · " + timeShort());
        draftLab.lastResult = null;
        var box = $("#draftResultBox"); if (box) { box.hidden = true; box.innerHTML = ""; }
      }
      return;
    }
    if (target.closest("[data-dscore]")) { runDraftScore(); return; }
  }

  // ---------- 第三阶段：涉外法律检索（真实核验目录 RESEARCH_CATALOG，共 42 条） ----------
  var rsState = { jur: "all", type: "all", q: "", localOnly: false, onlyBm: false };

  function researchCatalog() {
    return Object.prototype.toString.call(window.RESEARCH_CATALOG) === "[object Array]" ? window.RESEARCH_CATALOG : [];
  }
  function researchMeta() { return window.RESEARCH_META || {}; }
  function researchById(id) {
    var list = researchCatalog();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function researchBmCount() {
    var bm = state.researchBookmarks || {}, n = 0;
    Object.keys(bm).forEach(function (k) { if (bm[k]) n++; });
    return n;
  }
  function researchFilteredItems() {
    var list = researchCatalog(), bm = state.researchBookmarks || {};
    var q = String(rsState.q || "").trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return list.filter(function (it) {
      if (rsState.jur !== "all" && it.jurisdiction !== rsState.jur) return false;
      if (rsState.type !== "all" && it.docType !== rsState.type) return false;
      if (rsState.localOnly && !it.localDocId) return false;
      if (rsState.onlyBm && !bm[it.id]) return false;
      if (tokens.length) {
        var hay = [it.titleZh || "", it.titleEn || "", it.excerptOriginal || "", it.editorNoteZh || "", it.sourceOrg || "",
          (it.keywords || []).join(" "),
          (it.keyTerms || []).map(function (k) { return (k.en || "") + " " + (k.zh || ""); }).join(" ")
        ].join(" ").toLowerCase();
        for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) < 0) return false;
      }
      return true;
    });
  }

  function renderResearchFilters() {
    var meta = researchMeta(), list = researchCatalog();
    var jurs = meta.jurisdictions || [], types = meta.docTypes || [];
    setHTML("#rsJurFilters", jurs.map(function (j) {
      var n = j.id === "all" ? list.length : list.filter(function (it) { return it.jurisdiction === j.id; }).length;
      var on = rsState.jur === j.id;
      return '<button type="button" class="rs-filter-btn' + (on ? " is-active active" : "") + '" data-rs-jur="' + esc(j.id) + '" aria-pressed="' + on + '">' + esc(j.label) + ' <em class="rs-filter-n">' + n + '</em></button>';
    }).join(""));
    setHTML("#rsTypeFilters", types.map(function (tp) {
      var n = tp.id === "all" ? list.length : list.filter(function (it) { return it.docType === tp.id; }).length;
      var on = rsState.type === tp.id;
      return '<button type="button" class="rs-filter-btn' + (on ? " is-active active" : "") + '" data-rs-type="' + esc(tp.id) + '" aria-pressed="' + on + '">' + esc(tp.label) + ' <em class="rs-filter-n">' + n + '</em></button>';
    }).join(""));
  }

  function renderResearchFilterActive() {
    $$("#rsJurFilters [data-rs-jur]").forEach(function (b) {
      var on = b.getAttribute("data-rs-jur") === rsState.jur;
      b.classList.toggle("is-active", on); b.classList.toggle("active", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("#rsTypeFilters [data-rs-type]").forEach(function (b) {
      var on = b.getAttribute("data-rs-type") === rsState.type;
      b.classList.toggle("is-active", on); b.classList.toggle("active", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function researchCardHTML(it) {
    var bm = !!(state.researchBookmarks && state.researchBookmarks[it.id]);
    var isZh = it.excerptLang === "zh";
    var exInner = isZh ? esc(it.excerptOriginal || "") : tokenizeHTML(it.excerptOriginal || "");
    var exCls = isZh ? "rs-ex-text" : "rs-ex-text lr-en";
    var transHtml = (it.translationZh && String(it.translationZh).trim())
      ? '<div class="rs-trans-box"><div class="rs-trans-label">' + esc(it.translationLabel || "官方中文文本") + '</div><p class="rs-trans-text">' + esc(it.translationZh) + '</p></div>'
      : "";
    var termsHtml = (it.keyTerms || []).map(function (kt) {
      var en = kt.en || "", zh = kt.zh || "";
      return '<button type="button" class="rs-kt-btn" data-rs-term="' + esc(en) + '" data-rs-term-zh="' + esc(zh) + '">' + esc(en) + '<span class="rs-kt-zh">（' + esc(zh) + '）</span></button>';
    }).join("");
    var offLbl = String(it.officialUrlLabel || "打开官方来源");
    var offText = offLbl.indexOf("↗") >= 0 ? offLbl : offLbl + " ↗";
    var linksHtml = '<a class="btn-solid btn-sm rs-link" href="' + esc(it.officialUrl || "") + '" target="_blank" rel="noopener noreferrer">' + esc(offText) + '</a>';
    if (it.extraUrl) {
      var exLbl = String(it.extraUrlLabel || "备用官方文本");
      var exTxt = exLbl.indexOf("↗") >= 0 ? exLbl : exLbl + " ↗";
      linksHtml += '<a class="btn-outline btn-sm rs-extra-link" href="' + esc(it.extraUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(exTxt) + '</a>';
    }
    if (it.localDocId) {
      if (it.localSecIndex != null) {
        linksHtml += '<button type="button" class="btn-outline btn-sm rs-local-btn" data-rs-open-local="1">在阅览室打开原文对应段落 →</button>';
      } else {
        linksHtml += '<button type="button" class="btn-outline btn-sm rs-local-btn" data-rs-open-local="whole">在阅览室打开相关文献全文（非逐句定位）→</button>';
      }
    }
    linksHtml += '<button type="button" class="btn-outline btn-sm rs-bm-btn' + (bm ? " is-saved" : "") + '" data-rs-bm="1" data-rs-bm-id="' + esc(it.id) + '">' + (bm ? "★ 已收藏" : "☆ 收藏资料") + '</button>';

    return '<article class="rs-card panel" data-rs-id="' + esc(it.id) + '">' +
      '<div class="rs-tag-row">' +
        '<span class="rs-jur-tag">' + esc(it.jurisdictionLabel || it.jurisdiction || "") + '</span>' +
        '<span class="rs-type-tag">' + esc(it.docTypeLabel || it.docType || "") + '</span>' +
        '<span class="rs-year">' + esc(String(it.year || "")) + '</span>' +
        '<span class="rs-status-pill">' + esc(it.statusLabel || "") + '</span>' +
        '<span class="rs-verified-tag">' + esc(it.urlStatusLabel || "") + '</span>' +
      '</div>' +
      '<h3 class="rs-title">' + esc(it.titleZh || "") + '</h3>' +
      '<p class="rs-title-en lr-en">' + esc(it.titleEn || "") + '</p>' +
      '<div class="rs-src-meta"><span>官方发布来源：' + esc(it.sourceOrg || "") + '</span><span>位置/范围：' + esc(it.excerptLocZh || "") + '</span></div>' +
      '<div class="rs-excerpt-box">' +
        '<div class="rs-ex-label-row"><span class="rs-ex-label">' + esc(it.excerptLabel || "") + '</span><span class="rs-lang-badge' + (isZh ? " is-zh" : "") + '">' + (isZh ? "中文原文" : "English") + '</span></div>' +
        '<blockquote class="' + exCls + '">' + exInner + '</blockquote>' +
      '</div>' +
      transHtml +
      '<div class="rs-editor-note"><span class="rs-editor-label">编辑检索提要（非法律原文）</span><p class="rs-editor-text">' + esc(it.editorNoteZh || "") + '</p></div>' +
      '<div class="rs-terms-row"><span class="rs-terms-label">核心法律术语</span><div class="rs-terms-btns">' + termsHtml + '</div></div>' +
      '<div class="rs-links-row">' + linksHtml + '</div>' +
      (it.urlNote ? '<p class="rs-url-note">' + esc(it.urlNote) + '</p>' : '') +
      '</article>';
  }

  function renderResearchResults() {
    var list = researchFilteredItems(), all = researchCatalog();
    setText("#rsResultCount", "显示 " + list.length + " / " + all.length + " 条资料");
    setText("#rsBmCount", "已收藏 " + researchBmCount() + " 条");
    var box = $("#rsResultList"); if (!box) return;
    if (!list.length) {
      box.innerHTML = '<div class="rs-empty panel"><h3>未找到符合当前筛选条件的资料</h3>' +
        '<p>当前关键词或法域/类型/收藏条件组合下没有匹配条目。可尝试缩短关键词、切换法域，或点击下方按钮重置全部筛选。</p>' +
        '<button type="button" class="btn-solid btn-sm" data-rs-reset-empty>重置筛选并显示全部资料</button></div>';
      return;
    }
    box.innerHTML = list.map(researchCardHTML).join("");
  }

  function renderResearch() {
    var meta = researchMeta();
    var hb = $("#rsHonestyBanner");
    if (hb) hb.innerHTML = '<p class="rs-honesty-text">' + esc(meta.disclaimerZh || "") + '</p>' +
      '<div class="rs-honesty-foot">资料核验日期：' + esc(meta.checkedAt || "2026-12-26") + ' · 点击“官方来源”在新窗口打开原站</div>';
    var inp = $("#rsSearchInput"); if (inp && inp.value !== rsState.q) inp.value = rsState.q;
    var lo = $("#rsLocalOnly"); if (lo) lo.checked = !!rsState.localOnly;
    var ob = $("#rsOnlyBookmarked"); if (ob) ob.checked = !!rsState.onlyBm;
    renderResearchFilters();
    renderResearchResults();
  }

  function resetResearchFilters() {
    rsState = { jur: "all", type: "all", q: "", localOnly: false, onlyBm: false };
    renderResearch();
  }

  function onResearchInput(e) {
    if (e.target && e.target.id === "rsSearchInput") {
      rsState.q = e.target.value || "";
      renderResearchResults();
    }
  }
  function onResearchChange(e) {
    if (!e.target) return;
    if (e.target.id === "rsLocalOnly") { rsState.localOnly = !!e.target.checked; renderResearchResults(); }
    else if (e.target.id === "rsOnlyBookmarked") { rsState.onlyBm = !!e.target.checked; renderResearchResults(); }
  }
  function onResearchClick(e) {
    if (!e.target || !e.target.closest) return;
    var jb = e.target.closest("[data-rs-jur]");
    if (jb) { rsState.jur = jb.getAttribute("data-rs-jur"); renderResearchFilterActive(); renderResearchResults(); return; }
    var tb = e.target.closest("[data-rs-type]");
    if (tb) { rsState.type = tb.getAttribute("data-rs-type"); renderResearchFilterActive(); renderResearchResults(); return; }
    if (e.target.closest("#rsResetFilters") || e.target.closest("[data-rs-reset-empty]")) { resetResearchFilters(); return; }

    var op = e.target.closest("[data-rs-open-local]");
    if (op) {
      var card = op.closest(".rs-card"), id = card && card.getAttribute("data-rs-id");
      var it = researchById(id); if (!it || !it.localDocId) return;
      if (it.localSecIndex != null) openDocAt(it.localDocId, it.localSecIndex, it.localParaIndex != null ? it.localParaIndex : 0, null, null);
      else openDocAt(it.localDocId, 0, 0, null, null);
      return;
    }
    var bmBtn = e.target.closest("[data-rs-bm]");
    if (bmBtn) {
      var cardB = bmBtn.closest(".rs-card"), bid = bmBtn.getAttribute("data-rs-bm-id") || (cardB && cardB.getAttribute("data-rs-id"));
      if (!bid) return;
      state.researchBookmarks = state.researchBookmarks || {};
      var nowOn = !state.researchBookmarks[bid];
      if (nowOn) state.researchBookmarks[bid] = true; else delete state.researchBookmarks[bid];
      saveState();
      bmBtn.classList.toggle("is-saved", nowOn);
      bmBtn.textContent = nowOn ? "★ 已收藏" : "☆ 收藏资料";
      setText("#rsBmCount", "已收藏 " + researchBmCount() + " 条");
      if (rsState.onlyBm) renderResearchResults();
      return;
    }
    var ktBtn = e.target.closest("[data-rs-term]");
    if (ktBtn) {
      var term = ktBtn.getAttribute("data-rs-term") || "";
      if (!term) return;
      var ctx = contextForElement(ktBtn, term.split(/\s+/)[0]);
      if (term.indexOf(" ") >= 0) openPhrasePop(term, ktBtn.getBoundingClientRect(), ctx, "click");
      else openWordPop(term, ktBtn.getBoundingClientRect(), ctx, "click");
      return;
    }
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
    var mastered = isTermMastered(v.term || "");
    return '<button class="term-item' + (selectedId === v.id ? " active" : "") + (mastered ? " is-mastered" : "") + '" data-id="' + esc(v.id) + '">' +
      '<div class="ti-term">' + esc(v.term) + '</div><div class="ti-zh">' + esc(v.zh) + '</div>' +
      '<div class="ti-meta"><span class="ti-cat">' + esc(v.category || catName((v.id || "").slice(0, 2))) + '</span>' +
      (mastered ? '<span class="ti-mastered">✓ 已掌握</span>' : "") + '</div></button>';
  }
  function renderTerms() {
    applyTermsTabVisibility();
    renderTermCats();
    var list = filteredVocab();
    setText("#termResultCount", "显示 " + list.length + " / " + vocab.length + " 条术语");
    setHTML("#termList", list.map(termItemHTML).join(""));
    var em = $("#termEmpty"); if (em) em.hidden = list.length > 0;
    $$("#termList .term-item").forEach(function (b) { b.addEventListener("click", function () { selectTerm(b.getAttribute("data-id")); }); });
    if (selectedId) showDetail(selectedId);
  }
  function selectTerm(id) {
    if (termsTab !== "list") { termsTab = "list"; applyTermsTabVisibility(); }
    selectedId = id;
    $$("#termList .term-item").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-id") === id); });
    showDetail(id);
    var tw = $("#termWorkbench"); if (tw && window.innerWidth <= 980) tw.classList.add("detail-open");
    var tlp = $("#termsListPanel"); if (tlp && window.innerWidth <= 980) tlp.classList.add("detail-open");
  }
  function detailInnerHTML(v, inDrawer) {
    var low = String(v.term || "").toLowerCase();
    var wRes = lookupWord(v.term || low);
    var wkey = wRes.lemma || low;
    var saved = !!(state.wordbook[wkey] || state.wordbook[low]);
    var mastered = isTermMastered(low);
    var vl = (window.V3_VOCAB_LINKS || {})[low] || null;

    var collocs = [], seenC = {};
    arr(v.collocations).concat(vl && vl.collocationsExtra ? arr(vl.collocationsExtra) : []).forEach(function (c) {
      var k = String(c || "").trim(); if (!k || seenC[k.toLowerCase()]) return; seenC[k.toLowerCase()] = true; collocs.push(k);
    });

    var html = '<div class="detail-inner">' +
      (inDrawer ? "" : '<button class="detail-back" id="detailBack">← 返回列表</button>') +
      '<div class="di-cat">' + esc(v.category || catName((v.id || "").slice(0, 2))) + " · " + esc(v.id) + '</div>' +
      '<div class="di-term">' + esc(v.term) + '</div><div class="di-ipa">' + esc(v.ipa || "") + " <em>" + esc(v.pos || "") + "</em></div>" +
      '<div class="di-zh">' + esc(v.zh) + '</div>' +
      '<div class="di-actions di-actions-top">' +
        '<button class="btn-outline btn-sm' + (saved ? " is-saved" : "") + '" data-save-term="' + esc(low) + '">' + (saved ? "★ 已在生词本（点击移除）" : "☆ 加入生词本") + '</button>' +
        '<button class="btn-outline btn-sm master-term-btn' + (mastered ? " is-mastered" : "") + '" data-master-term="' + esc(low) + '" aria-pressed="' + (mastered ? "true" : "false") + '">' + (mastered ? "✓ 已掌握（点击取消）" : "☆ 标记已掌握") + '</button>' +
      '</div>';

    // 法律语境
    html += '<div class="di-sec"><h4>法律语境</h4>';
    if (vl && vl.contextZh) html += '<p class="di-context-zh">' + esc(vl.contextZh) + '</p>';
    html += '<div class="di-meta-line"><span>法律体系：<b>' + esc(v.legalSystem || "—") + '</b></span></div>' +
      '<div class="cd-text lr-en" data-dict-scope="1">' + tokenizeHTML(v.en) + '</div></div>';

    // 常见搭配
    if (collocs.length) {
      html += '<div class="di-sec"><h4>常见搭配（点击查词或短语）</h4><div class="di-coll">' + collocs.map(function (c) {
        return '<button type="button" class="kt-chip" data-kt="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("") + '</div></div>';
    }

    // 真实原句（合同 / 条约 / 判决）
    var exs = vl && Array.isArray(vl.examples) ? vl.examples.slice(0, 2) : [];
    if (exs.length) {
      html += '<div class="di-sec"><h4>真实原句（合同 / 条约 / 判决）</h4>' + exs.map(function (ex) {
        var kindTag = ex.sourceKind === "case" ? "真实判决原句" : ex.sourceKind === "treaty" ? "条约官方文本" : ex.sourceKind === "contract" ? "真实合同原句" : "真实文书原句";
        var kCls = ex.sourceKind === "case" ? "k-case" : ex.sourceKind === "treaty" ? "k-treaty" : "k-contract";
        return '<div class="di-real-ex"><div class="di-real-tags"><span class="lr-kind-tag ' + kCls + '">' + kindTag + '</span>' +
          (ex.sourceLabel ? '<span class="di-real-src">' + esc(ex.sourceLabel) + '</span>' : "") + '</div>' +
          '<div class="en lr-en di-real-en" data-dict-scope="1" data-doc-id="' + esc(ex.docId || "") + '">' + tokenizeHTML(ex.en) + '</div>' +
          (ex.zh ? '<div class="di-real-zh">' + esc(ex.zh) + '</div>' : "") +
          '<div class="di-real-foot">' + (ex.zhLabel ? '<span class="di-zhlabel">' + esc(ex.zhLabel) + '</span>' : "") +
          (ex.docId ? '<button type="button" class="lr-link-btn" data-locate-real="1" data-doc="' + esc(ex.docId) + '" data-sec="' + (ex.secIndex != null ? ex.secIndex : 0) + '" data-para="' + (ex.paraIndex != null ? ex.paraIndex : 0) + '">定位文献原文 →</button>' : "") + '</div></div>';
      }).join("") + '</div>';
    } else if (vl && vl.contextZh) {
      html += '<div class="di-sec di-no-real-sec"><h4>真实原句（合同 / 条约 / 判决）</h4><p class="di-no-real-note">本词为专业领域术语，在当前 21 篇合同 / 条约 / 判例语料中未逐字命中，故不虚配原句。请参考上方法律语境与常见搭配，或查看下方如实标注类型的词库例句。</p></div>';
    }

    // 原词库例句如实标注（折叠保留）
    if (v.example) {
      var origLabel = v.example_provenance_label || (v.exampleType === "Source Quote" ? "词库原始引用例句" : "教学示例句（词库编写，非文书原句）");
      html += '<details class="di-orig-ex"><summary>' + origLabel + ' · 点击查看</summary>' +
        '<div class="di-example"><div class="en lr-en" data-dict-scope="1">' + tokenizeHTML(v.example) + '</div>' +
        (v.exampleZh ? '<div class="zh">' + esc(v.exampleZh) + '</div>' : "") + '</div></details>';
    }

    html += '<div class="di-meta"><div>词库来源说明：<b>' + esc(String(v.source || "—").slice(0, 300)) + '</b></div></div></div>';
    return html;
  }
  function syncTermActionButtons(keyHint) {
    var low = String(keyHint || "").toLowerCase();
    var lemma = lookupWord(low).lemma || low;
    $$("[data-save-term]").forEach(function (b) {
      var bk = b.getAttribute("data-save-term").toLowerCase();
      if (bk !== low && bk !== lemma) return;
      var isS = !!(state.wordbook[bk] || state.wordbook[lemma]);
      b.textContent = isS ? "★ 已在生词本（点击移除）" : "☆ 加入生词本";
      b.classList.toggle("is-saved", isS);
    });
    $$("[data-syn-save]").forEach(function (b) {
      var sk = b.getAttribute("data-syn-save").toLowerCase();
      if (sk !== low && sk !== lemma) return;
      var sS = !!(state.wordbook[sk] || state.wordbook[lemma]);
      b.textContent = sS ? "★ 移出生词本" : "☆ 加入生词本";
    });
  }

  function showDetail(id) {
    var v = vocab.filter(function (x) { return x.id === id; })[0]; if (!v) return;
    setHTML("#termDetail", detailInnerHTML(v, false));
    on("#detailBack", "click", function () {
      var tw = $("#termWorkbench"); if (tw) tw.classList.remove("detail-open");
      var tlp = $("#termsListPanel"); if (tlp) tlp.classList.remove("detail-open");
    });
  }
  function openDrawer(id) {
    var v = vocab.filter(function (x) { return x.id === id; })[0]; if (!v) return;
    setHTML("#drawerBody", detailInnerHTML(v, true));
    var p = $("#wordDrawer .drawer-panel"); if (p) p.classList.remove("is-content");
    var wd = $("#wordDrawer"); if (wd) wd.hidden = false;
  }
  function reviewStateZh(st) {
    return st === "verified" ? "已核验" : (st === "update_required" ? "需要更新" : "待核验");
  }
  function docVerifyText(doc) {
    if (!doc || !doc.review_state) return "";
    var en = doc.english_review_state || doc.review_state;
    var zh = doc.translation_review_state;
    var txt = (doc.kind === "case" ? "判决原文" : doc.kind === "contract" ? "合同原文" : "原文文本") + reviewStateZh(en);
    if (zh === "pending_review") txt += " · 中文译文待审校";
    return txt + (doc.last_verified_at ? "（核验日期 " + String(doc.last_verified_at).slice(0, 10) + "）" : "");
  }
  function openLegacyCaseDrawer(id) {
    var c = LEGACY_CASES.filter(function (x) { return String(x.id) === String(id); })[0]; if (!c) return;
    var tpl = c.analysisTemplate || {};
    var steps = STEP_LABELS.filter(function (s) { return tpl[s[0]]; }).map(function (s) {
      var val = tpl[s[0]];
      return '<div class="di-sec"><h4>' + s[1] + '</h4>' + (Array.isArray(val) ? '<ul class="detail-list">' + val.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p class='cd-text'>" + esc(val) + "</p>") + "</div>";
    }).join("");
    var drawerLabel = (c.kind || "case") === "case" ? "历史案例研读摘要（团队教学摘要，非判决全文）" : "法律文件研读摘要（非判决全文）";
    var verifyHtml = c.verification_note ? '<p class="cd-src">' + esc(reviewStateZh(c.review_state)) + ' · ' + esc(c.verification_note) + '</p>' : "";
    var decHtml = (c.official_decision_url && safeUrl(c.official_decision_url)) ? ' ' + urlHTML(c.official_decision_url, "rm-url", "查看裁决报告原件 ↗") : "";
    setHTML("#drawerBody", '<div class="detail-inner content-detail"><div class="di-cat">' + esc(drawerLabel) + '</div>' +
      '<div class="cd-title">' + esc(c.nameZh || "") + '</div><div class="cd-title-en">' + esc(c.name || "") + '</div>' +
      '<p class="cd-text">' + esc(c.factsZh || c.facts || "") + '</p><h4>裁判要旨</h4><p class="cd-text">' + esc(c.holdingZh || c.holding || "") + '</p>' +
      steps + '<div class="di-sec"><h4>来源</h4><p class="cd-src">' + esc(c.source || "") + '</p>' + verifyHtml + urlHTML(c.sourceUrl, "rm-url", "查看来源 ↗") + decHtml + "</div></div>");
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
  var shelf = { kind: "all", cat: "", q: "", sort: "default", onlyBm: false };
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
      if (shelf.onlyBm && !state.bookmarkedDocs[d.id]) return false;
      if (!q) return true;
      return [d.id, d.title, d.titleZh, d.subtitle, d.introZh, d.source, d.category, d.jurisdiction, arr(d.keyTerms).join(" ")].join(" ").toLowerCase().indexOf(q) >= 0;
    });
    if (shelf.sort === "words-desc") list.sort(function (a, b) { return (b.wordCount || 0) - (a.wordCount || 0); });
    else if (shelf.sort === "words-asc") list.sort(function (a, b) { return (a.wordCount || 0) - (b.wordCount || 0); });
    else if (shelf.sort === "year-desc") list.sort(function (a, b) { return (Number(b.year) || 0) - (Number(a.year) || 0); });

    setText("#shelfCount", "显示 " + list.length + " / " + di.length + " 篇");
    var bmChk = $("#shelfOnlyBookmarked"); if (bmChk) bmChk.checked = !!shelf.onlyBm;
    $$("#shelfKindTabs .seg").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-kind") === shelf.kind); });
    var cb = $("#shelfSearchClear"); if (cb) cb.classList.toggle("show", !!shelf.q);

    var html = list.map(function (d) {
      var intro = d.introZh || ""; if (intro.length > 110) intro = intro.slice(0, 110) + "…";
      var prog = (state.docProgress || {})[d.id] || {};
      var pct = Math.min(100, Math.max(0, Number(prog.pct) || 0));
      var bm = !!(state.bookmarkedDocs && state.bookmarkedDocs[d.id]);
      var lastSec = prog.lastSec != null ? Number(prog.lastSec) : 0;
      var hasProg = !!state.docProgress[d.id];
      return '<tr class="lr-cat-row" data-doc-id="' + esc(d.id) + '" tabindex="0">' +
        '<td><div class="lr-cat-title-zh"><button type="button" class="shelf-bm-star' + (bm ? " is-bm" : "") + '" data-bm-doc="' + esc(d.id) + '" title="' + (bm ? "取消收藏" : "收藏文献") + '" aria-label="收藏该文献">' + (bm ? "★" : "☆") + '</button> ' + esc(d.titleZh || d.title) + '</div><div class="lr-cat-title-en">' + esc(d.title) + '</div>' +
        (d.subtitle ? '<div class="lr-cat-sub">' + esc(d.subtitle) + '</div>' : "") + '</td>' +
        '<td><span class="lr-kind-tag k-' + esc(d.kind) + '">' + esc(KIND_ZH[d.kind] || d.kind || "文献") + '</span><div class="lr-cat-cat">' + esc(d.category || "") + '</div></td>' +
        '<td class="lr-cat-meta">' + esc([d.jurisdiction, d.year].filter(Boolean).join(" · ")) + '</td>' +
        '<td class="lr-cat-nums">' + fmtNum(d.wordCount) + ' 词<br>' + (d.secCount != null ? d.secCount : "—") + ' Sections</td>' +
        '<td><div class="lr-cat-intro">' + esc(intro) + '</div><div class="shelf-prog"><div class="shelf-prog-track"><div class="shelf-prog-fill" style="width:' + pct + '%"></div></div><span class="shelf-prog-txt">' + (hasProg ? "已读 " + pct + "%" : "未开始") + '</span></div></td>' +
        '<td class="lr-cat-go-cell"><span class="lr-cat-go">' + (hasProg ? "打开全文 →" : "开始阅读 →") + '</span>' +
          (hasProg && lastSec > 0 ? '<button type="button" class="lr-tool-btn shelf-cont-btn" data-cont-doc="' + esc(d.id) + '" data-sec="' + lastSec + '">继续阅读（Sec.' + esc(lastSec + 1) + '）</button>' : "") + '</td></tr>';
    }).join("");
    setHTML("#shelfTbody", html);
    var se = $("#shelfEmpty");
    if (se) {
      se.hidden = list.length > 0;
      if (!di.length && !list.length) se.querySelector("span").textContent = "文献索引正在整理发布中，稍后刷新即可浏览完整合同、条约与判例。";
      else se.querySelector("span").textContent = shelf.onlyBm ? "尚未收藏任何文献（可点击书目左侧 ☆ 或阅读器工具栏「收藏」按钮添加）。" : "没有匹配的文献，请调整分类或搜索词。";
    }
    $$("#shelfTbody .lr-cat-row").forEach(function (tr) {
      tr.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("button, a, label, input")) return;
        var id = tr.getAttribute("data-doc-id");
        var pr = (state.docProgress || {})[id];
        openDocAt(id, pr && pr.lastSec != null && pr.pct > 0 ? pr.lastSec : null, null, null, "reading");
      });
      tr.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); var id = tr.getAttribute("data-doc-id"); openDocAt(id, null, null, null, "reading"); }
      });
    });
  }

  // ---------- Phase 2 Task 1：段落笔记 / 句子收藏 / 本地逻辑拆解 / 划词工具条 ----------
  function paraNoteKey(docId, si, pi) { return docId + ":" + si + ":" + pi; }
  function getParaNote(docId, si, pi) {
    var n = state.paraNotes && state.paraNotes[paraNoteKey(docId, si, pi)];
    return n && !n.deleted ? n : null;
  }
  function hasActiveParaNote(docId, si, pi) {
    var n = getParaNote(docId, si, pi);
    return !!(n && String(n.text || "").trim());
  }
  function saveParaNote(docId, si, pi, text) {
    if (!docId) return;
    var now = Date.now(), obj = { text: String(text || ""), updatedAt: now };
    if (!obj.text.trim()) obj.deleted = true;
    state.paraNotes = state.paraNotes || {};
    state.paraNotes[paraNoteKey(docId, si, pi)] = obj;
    if (obj.text.trim()) pushLearningEvent("reading", "note", "段落笔记：" + activeDocTitleFor(docId), { docId: docId, secIndex: si, paraIndex: pi });
    saveState();
    refreshParaNoteMarkers();
  }
  function deleteParaNote(docId, si, pi) {
    state.paraNotes = state.paraNotes || {};
    state.paraNotes[paraNoteKey(docId, si, pi)] = { text: "", deleted: true, updatedAt: Date.now() };
    saveState();
    refreshParaNoteMarkers();
  }
  function activeParaNotesForDoc(docId) {
    var out = [], pn = state.paraNotes || {}, prefix = docId + ":";
    Object.keys(pn).forEach(function (k) {
      if (k.indexOf(prefix) !== 0) return;
      var n = pn[k];
      if (!n || n.deleted || !String(n.text || "").trim()) return;
      var parts = k.slice(prefix.length).split(":");
      out.push({ key: k, si: Number(parts[0]) || 0, pi: Number(parts[1]) || 0, note: n });
    });
    out.sort(function (a, b) { return a.si - b.si || a.pi - b.pi; });
    return out;
  }
  function refreshParaNoteMarkers() {
    if (!reader || !reader.rootEl || !reader.doc) return;
    var docId = reader.doc.id;
    $$(".lr-pair", reader.rootEl).forEach(function (pair) {
      var si = Number(pair.getAttribute("data-sec-index")) || 0;
      var pi = Number(pair.getAttribute("data-para-index")) || 0;
      var has = hasActiveParaNote(docId, si, pi);
      pair.classList.toggle("has-pnote", has);
      var mk = pair.querySelector("[data-note-mark]");
      if (mk) mk.hidden = !has;
      var nb = pair.querySelector('[data-pact="note"]');
      if (nb) nb.classList.toggle("is-has-note", has);
    });
  }

  function hashStr36(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function sentBookmarkId(docId, si, pi, text) {
    return "sb_" + docId + "_" + si + "_" + pi + "_" + hashStr36(normPhrase(text));
  }
  function activeSentBookmarks(docIdFilter) {
    var sb = state.sentBookmarks || {}, out = [];
    Object.keys(sb).forEach(function (k) {
      var b = sb[k];
      if (!b || b.deleted || !b.text) return;
      if (docIdFilter && b.docId !== docIdFilter) return;
      out.push(b);
    });
    out.sort(function (a, b) { return (b.createdAt || b.updatedAt || 0) - (a.createdAt || a.updatedAt || 0); });
    return out;
  }
  function updateSentBmBadges() {
    setText("#wbSentN", activeSentBookmarks().length);
    if (typeof refreshSentBmCardButtons === "function") refreshSentBmCardButtons();
  }
  function saveSentBookmark(docId, si, pi, text, zh) {
    text = String(text || "").replace(/\s+/g, " ").trim();
    if (!docId || !text) return "";
    var now = Date.now(), id = sentBookmarkId(docId, si, pi, text);
    state.sentBookmarks = state.sentBookmarks || {};
    var prev = state.sentBookmarks[id] || {};
    state.sentBookmarks[id] = {
      id: id, text: text, zh: String(zh || prev.zh || ""), docId: docId,
      secIndex: si != null ? Number(si) : 0, paraIndex: pi != null ? Number(pi) : 0,
      docTitle: prev.docTitle || activeDocTitleFor(docId) || docId,
      createdAt: prev.createdAt || now, updatedAt: now
    };
    if (!prev.createdAt) pushLearningEvent("reading", "sent_save", "收藏句子：" + activeDocTitleFor(docId), { docId: docId, secIndex: si, paraIndex: pi });
    saveState();
    updateSentBmBadges();
    if (currentView === "wordbook" && wbFilter.status === "sentences") renderWordbook();
    return id;
  }
  function toggleSentBookmark(docId, si, pi, text, zh) {
    var id = sentBookmarkId(docId, si, pi, text);
    var prev = state.sentBookmarks && state.sentBookmarks[id];
    if (prev && !prev.deleted) {
      state.sentBookmarks[id] = { id: id, deleted: true, updatedAt: Date.now() };
      saveState(); updateSentBmBadges();
      if (currentView === "wordbook" && wbFilter.status === "sentences") renderWordbook();
      return false;
    }
    return !!saveSentBookmark(docId, si, pi, text, zh);
  }
  function deleteSentBookmark(id) {
    if (!id || !state.sentBookmarks || !state.sentBookmarks[id]) return;
    state.sentBookmarks[id] = Object.assign({}, state.sentBookmarks[id], { deleted: true, updatedAt: Date.now() });
    saveState();
    updateSentBmBadges();
    if (currentView === "wordbook" && wbFilter.status === "sentences") renderWordbook();
  }
  function refreshSentBmCardButtons() {
    if (!reader || !reader.rootEl) return;
    $$("[data-sent-bm-i]", reader.rootEl).forEach(function (btn) {
      var p = (reader.doc && reader.doc.sections[Number(reader.sentSecIdx)]) && reader.doc.sections[Number(reader.sentSecIdx)].paragraphs[Number(reader.sentParaIdx)];
      var txt = "", zh = "";
      if (Number(btn.getAttribute("data-sent-bm-i")) === -1 && reader.customSent) {
        txt = reader.customSent.text; zh = reader.customSent.zh || "";
      } else if (p) {
        var enS = splitSentencesPlain(p.en), idx = Number(btn.getAttribute("data-sent-bm-i")) || 0;
        txt = enS[idx] || "";
        var zhS = splitZhSentences(p.zh);
        zh = enS.length === zhS.length ? zhS[idx] : (p.zh || "");
      }
      if (!txt) return;
      var id = sentBookmarkId(reader.doc.id, Number(reader.sentSecIdx) || 0, Number(reader.sentParaIdx) || 0, txt);
      var saved = !!(state.sentBookmarks && state.sentBookmarks[id] && !state.sentBookmarks[id].deleted);
      btn.textContent = saved ? "★ 已收藏这句" : "☆ 收藏这句";
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", saved ? "true" : "false");
    });
  }

  // 本地规则识别法律要件（条件/义务/权利裁量/例外限制/违约救济/期限时点/通知程序），按原文顺序排序
  var LOGIC_RULES = [
    { key: "cond", label: "条件前提", re: /\b(?:provided that|providing that|in the event that|on condition that|subject to|so long as|if|unless|where)\b/gi, note: "触发或限制后续权利义务的前提" },
    { key: "oblig", label: "义务承担", re: /\b(?:shall not|must not|shall|must|is obligated to|is required to|undertakes to|agrees to)\b/gi, note: "强制性作为或不作为义务" },
    { key: "right", label: "权利裁量", re: /\b(?:in its sole discretion|at its discretion|is entitled to|has the right to|reserves the right to|may)\b/gi, note: "一方享有的权利或选择权" },
    { key: "except", label: "例外限制", re: /\b(?:provided,?\s*however,?\s*that|with the exception of|save as|other than|except|notwithstanding|however)\b/gi, note: "对一般规则的除外或优先限制" },
    { key: "time", label: "期限时点", re: /\b(?:no later than|within \d+|within \w+ days|prior to|upon receipt|upon the|until|before|after|promptly|immediately)\b/gi, note: "履行时点或期限窗口" },
    { key: "remedy", label: "违约救济", re: /\b(?:liquidated damages|specific performance|breach|default|termination|terminate|indemnif\w+|damages|remedies|compensat\w+|reimburse)\b/gi, note: "违约后果、赔偿或救济手段" },
    { key: "notice", label: "通知程序", re: /\b(?:written notice|written notification|in writing|notify|notification)\b/gi, note: "形式与送达程序要求" }
  ];
  function analyzeLegalLogic(sen) {
    var s = String(sen || ""), items = [];
    LOGIC_RULES.forEach(function (rule) {
      rule.re.lastIndex = 0;
      var m;
      while ((m = rule.re.exec(s)) !== null) {
        if (!m[0]) { rule.re.lastIndex++; continue; }
        var st = m.index, en = st + m[0].length;
        var overlap = items.some(function (x) { return st < x.end && en > x.start; });
        if (!overlap) {
          var phrase = s.slice(st, en).trim();
          items.push({ type: rule.key, label: rule.label, phrase: phrase, start: st, end: en, note: rule.note });
        }
        if (m.index === rule.re.lastIndex) rule.re.lastIndex++;
      }
    });
    items.sort(function (a, b) { return a.start - b.start; });
    // 合并过近的同类型重复标签链，控制摘要长度
    var chainLabels = [], seenSeq = {};
    items.forEach(function (it) {
      var prev = chainLabels.length ? chainLabels[chainLabels.length - 1] : null;
      if (prev !== it.label) chainLabels.push(it.label);
      seenSeq[it.label] = true;
    });
    var summary = chainLabels.length
      ? "该句要件按原文先后顺序构成：" + chainLabels.join(" → ") + "。"
      : "未检出典型条件、义务或例外连接词；可结合上方「结构分析」核对主谓与修饰边界。";
    return { items: items, summary: summary };
  }
  // ==================== Phase 2 Task 7：法律英语智能精读（六层分析 + 分层交互） ====================
  var CR_EMPTY_NOTES = {
    structure: "本句未检出可逐字定位的条件、例外或从属从句，按主句主干阅读即可。",
    grammar: "本句未检出需特别讲解的特殊句式；重点核对情态词与术语的语境含义。",
    terms: "本句未检出可逐字定位的法律术语或固定表达，请结合上下文与定义条款核对。",
    logic: "本句未检出可逐字定位的条件、义务或例外标记，法律效果须结合完整条款判断。",
    study: "本句结构较简洁，建议以主句主干与关键词为起点做口头复述与语境迁移。"
  };
  function crLayerHTML(sectionKey, title, bodyHtml, open) {
    var html = bodyHtml || '<p class="cr-sub">' + esc(CR_EMPTY_NOTES[sectionKey] || "本层暂无可核实的分析内容。") + '</p>';
    return '<details class="cr-layer" data-cr-section="' + sectionKey + '"' + (open ? " open" : "") + '>' +
      '<summary>' + esc(title) + '</summary><div class="cr-layer-body">' + html + '</div></details>';
  }
  function closeReadingBodyHTML(res, meta) {
    meta = meta || {};
    if (!res || !res.layers) return "";
    var L = res.layers, core = L.core || {}, st = L.structure || {}, gr = L.grammar || [],
        terms = L.terms || [], lg = L.logic || {}, study = L.study || {};
    var badge = meta.cloud
      ? ("云端模型六层精读 · " + (meta.providerLabel || "所选模型") + " · 请核对原文")
      : ((core.translationSource === "平台人工长难句对照译文" ? "平台人工对照语料 + 本地规则精读" : "本地规则精读 · 未调用云端模型"));
    var transHtml = core.translation
      ? '<p class="cr-trans">' + esc(core.translation) + '</p><div class="cr-src-note">' + esc(core.translationSource || "参考译文") + '</div>'
      : '<p class="cr-trans cr-no-trans">本地模式不生成未经核验的完整译文；以下按原文结构与法律标记提供逐层精读辅助。</p>';
    var keyLogic = (lg.explicit || []).slice(0, 3).map(function (e) {
      return '<li><b>' + esc(e.label || e.kind || "法律标记") + '</b>「' + esc(e.phrase || "") + '」：' + esc(e.effect || e.evidence || "") + '</li>';
    }).join("");
    if (!keyLogic) {
      keyLogic = '<li><b>核心表述</b>' +
        (st.mainVerb ? '「' + esc(st.mainVerb) + '」为主句限定谓语' : '以主句谓语为中心') +
        '：本句未检出可逐字定位的条件、例外或情态标记，具体权利义务须结合上下文与完整条款核对。</li>';
    }
    var defHtml =
      '<div class="cr-badge">' + esc(badge) + '</div>' +
      '<div class="cr-default">' +
        '<div class="cr-orig"><span class="cr-lab">原句</span><span>' + esc(res.input || "") + '</span></div>' +
        '<div class="cr-sec"><span class="cr-lab">核心句意</span>' + transHtml +
          (core.gist ? '<p class="cr-gist">' + esc(core.gist) + '</p>' : '') +
          (core.literalVsLegal ? '<p class="cr-sub">' + esc(core.literalVsLegal) + '</p>' : '') + '</div>' +
        '<div class="cr-sec"><span class="cr-lab">句子主干</span>' +
          (st.mainClause ? '<p class="cr-main">' + esc(st.mainClause) + '</p>' : '') +
          (st.skeleton ? '<p class="cr-sub">' + esc(st.skeleton) + '</p>' : '') + '</div>' +
        '<div class="cr-sec"><span class="cr-lab">关键法律逻辑</span>' +
          (keyLogic ? '<ul class="cr-list">' + keyLogic + '</ul>' : '<p class="cr-sub">未检出典型条件、义务或例外连接词，请核对本句谓语与上下文。</p>') + '</div>' +
      '</div>';

    // 1. 句子结构：分层阅读 + 修饰关系 + 不确定说明
    var layerRows = (st.layers || []).map(function (l, i) {
      var depth = Number(l.depth) || 0;
      return '<div class="cr-hier-row" data-depth="' + depth + '">' +
        '<span class="cr-hier-tag">' + esc(l.typeZh || l.type || (i === 0 ? "主句" : "结构层")) + '</span>' +
        '<span class="cr-hier-text">' + esc(l.text || "") + '</span>' +
        (l.role ? '<span class="cr-hier-role">' + esc(l.role) + '</span>' : '') + '</div>';
    }).join("");
    var modRows = (st.modifiers || []).map(function (m) {
      return '<li><b>' + esc(m.kind || "修饰语") + '</b>：' + esc(m.text || "") + '</li>';
    }).join("");
    var uncertRows = (st.uncertainties || []).map(function (u) { return '<li>' + esc(u) + '</li>'; }).join("");
    var structureHtml = '<button type="button" class="lr-link-btn cr-layered-toggle" data-cr-layered="1">分层阅读</button>' +
      '<div class="cr-layered" hidden>' + layerRows + '</div>' +
      (st.skeleton ? '<p class="cr-sub"><b>主干：</b>' + esc(st.skeleton) + '</p>' : '') +
      (modRows ? '<div class="cr-sub-h">修饰关系与指代</div><ul class="cr-list">' + modRows + '</ul>' : '') +
      (uncertRows ? '<div class="cr-sub-h">不确定之处（如实说明）</div><ul class="cr-list cr-uncertain">' + uncertRows + '</ul>' : '');

    // 2. 语法难点
    var grammarHtml = (gr || []).map(function (g) {
      return '<div class="cr-item"><b>' + esc(g.title || "语法难点") + '</b>' +
        (g.phrase ? ' <code>' + esc(g.phrase) + '</code>' : '') +
        '<p>' + esc(g.note || g.note_zh || "") + '</p></div>';
    }).join("");

    // 3. 法律术语与表达
    var termsHtml = (terms || []).map(function (t) {
      return '<div class="cr-item"><b>' + esc(t.phrase || t.term || "") + '</b>' +
        (t.pos ? ' <span class="cr-pos">' + esc(t.pos) + '</span>' : '') +
        ' <span class="cr-zh">' + esc(t.legalZh || "") + '</span>' +
        (t.category ? ' <span class="cr-cat">' + esc(t.category) + '</span>' : '') +
        '<p>' + esc(t.note || t.context_note_zh || "") + '</p>' +
        (t.plainVsLegal || t.plain_vs_legal_zh ? '<p class="cr-sub">普通义 / 语境义：' + esc(t.plainVsLegal || t.plain_vs_legal_zh) + '</p>' : '') +
        (t.collocation && t.collocation.length ? '<p class="cr-sub">常见搭配：' + esc(t.collocation.slice(0, 3).join("；")) + '</p>' : '') +
        '</div>';
    }).join("");

    // 4. 完整法律逻辑与法律效果
    var explicitHtml = (lg.explicit || []).map(function (e) {
      return '<div class="cr-item"><b>' + esc(e.label || e.kind || "法律标记") + '</b> <code>' + esc(e.phrase || "") + '</code>' +
        '<p>' + esc(e.effect || "") + '</p>' +
        (e.subject ? '<p class="cr-sub">主体提示：' + esc(e.subject) + '</p>' : '') +
        (e.evidence ? '<p class="cr-sub">原文依据：' + esc(e.evidence) + '</p>' : '') + '</div>';
    }).join("");
    var inferredHtml = (lg.inferred || []).map(function (e) {
      return '<div class="cr-item cr-inferred"><b>需结合上下文判断：' + esc(e.label || "") + '</b><p>' + esc(e.note || "") + '</p></div>';
    }).join("");
    var cautionsHtml = (lg.cautions || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("");
    var logicHtml = (lg.chainZh ? '<p class="cr-chain">' + esc(lg.chainZh) + '</p>' : '') +
      '<div class="cr-sub-h">文本明确表达</div>' + (explicitHtml || '<p class="cr-sub">本句未检出可逐字定位的条件、义务或例外标记。</p>') +
      '<div class="cr-sub-h">需结合上下文判断（非文本明示）</div>' + (inferredHtml || '<p class="cr-sub">暂无需另行推断的适用条件；仍应核对完整条款。</p>') +
      (cautionsHtml ? '<div class="cr-sub-h">误读与适用提示</div><ul class="cr-list">' + cautionsHtml + '</ul>' : '');

    // 5. 精读与迁移训练
    var paraHtml = (study.paraphrase || []).map(function (p) {
      return '<li><code>' + esc(p.from || "") + '</code> → <code>' + esc(p.to || "") + '</code>' +
        (p.note ? '<span class="cr-sub">（' + esc(p.note) + '）</span>' : '') + '</li>';
    }).join("");
    var qHtml = (study.questions || []).map(function (q, i) {
      return '<li><b>' + (i + 1) + '. ' + esc(q.q || q.question_zh || "") + '</b>' +
        (q.hint ? '<div class="cr-sub">提示：' + esc(q.hint || q.hint_zh || "") + '</div>' : '') + '</li>';
    }).join("");
    var misHtml = (study.misreading || []).map(function (m) { return '<li>' + esc(typeof m === "string" ? m : (m.text || "")) + '</li>'; }).join("");
    var studyHtml = (paraHtml ? '<div class="cr-sub-h">关键表达替换与改写</div><ul class="cr-list">' + paraHtml + '</ul>' : '') +
      (qHtml ? '<div class="cr-sub-h">理解与迁移题</div><ol class="cr-list">' + qHtml + '</ol>' : '') +
      (misHtml ? '<div class="cr-sub-h">易误译辨析</div><ul class="cr-list">' + misHtml + '</ul>' : '') +
      (study.migration ? '<div class="cr-sub-h">迁移到合同 / 条约 / 判决阅读</div><p class="cr-sub">' + esc(study.migration) + '</p>' : '');

    return defHtml +
      crLayerHTML("structure", "句子结构 · 分层阅读", structureHtml, false) +
      crLayerHTML("grammar", "语法难点", grammarHtml, false) +
      crLayerHTML("terms", "法律术语与表达（" + (terms || []).length + "）", termsHtml, false) +
      crLayerHTML("logic", "法律逻辑与法律效果（完整）", logicHtml, false) +
      crLayerHTML("study", "精读与迁移训练", studyHtml, false) +
      '<div class="lg-ai-ops"><button type="button" class="lr-link-btn ai-entry-btn" data-ai-run="close_reading">云端模型六层精读</button>' +
      '<button type="button" class="lr-link-btn" data-ai-run="legal_logic">云端逻辑补充</button>' +
      '<button type="button" class="lr-link-btn ai-set-link" data-ai-open-settings="1">AI 设置</button></div>';
  }
  function legalLogicHTML(sen, defaultOpen, slotKey, corpus) {
    var txt = String(sen || "");
    var res = null;
    try {
      if (window.LECloseReading && typeof window.LECloseReading.analyze === "function") {
        res = window.LECloseReading.analyze(txt, { corpus: corpus || null });
      }
    } catch (e) { res = null; }
    if (!res) {
      // 引擎不可用时诚实回退到原有本地逻辑规则，不伪装六层精读
      var rLex = null;
      try {
        if (window.LELegalEngines && typeof window.LELegalEngines.analyzeLogic === "function") {
          var cand = window.LELegalEngines.analyzeLogic(txt);
          if (cand && typeof cand.chainZh === "string" && Array.isArray(cand.nodes)) rLex = cand;
        }
      } catch (e2) { rLex = null; }
      var sum = rLex ? (rLex.chainZh || "") : analyzeLegalLogic(txt).summary;
      res = { input: txt, layers: {
        core: { translation: "", translationSource: "none", gist: "本地规则引擎降级：" + sum, literalVsLegal: "完整精读引擎未加载，请刷新页面。" },
        structure: { mainClause: "", skeleton: "", layers: [], modifiers: [], uncertainties: [] },
        grammar: [], terms: [], logic: { chainZh: sum, explicit: [], inferred: [], cautions: [] },
        study: { paraphrase: [], questions: [], misreading: [], migration: "" }
      } };
    }
    return '<details class="sent-logic-fold" data-logic-text="' + esc(txt.slice(0, 4000)) + '" data-ai-slot-key="' + esc(slotKey || "") + '"' + (defaultOpen ? " open" : "") + '>' +
      '<summary>智能精读（六层）</summary><div class="lg-box">' +
      closeReadingBodyHTML(res) +
      '<div class="lg-ai-slot" data-lg-ai-slot="1"></div>' +
      '</div></details>';
  }
  function maybeRunLogicAiHook(detailsEl) {
    if (!detailsEl || !detailsEl.open || detailsEl._aiTried) return;
    if (typeof window.LE_AI_HOOK !== "function") return;
    detailsEl._aiTried = true;
    var slot = detailsEl.querySelector("[data-lg-ai-slot]");
    var txt = detailsEl.getAttribute("data-logic-text") || "";
    try {
      var res = window.LE_AI_HOOK({ task: "legal_logic", text: txt, slotEl: slot });
      function renderAi(out) {
        if (!slot || !document.contains(slot) || !out) return;
        var html = typeof out === "string" ? '<p>' + esc(out) + '</p>' : (out.html ? String(out.html) : (out.text ? '<p>' + esc(out.text) + '</p>' : ""));
        if (html) slot.innerHTML = '<div class="lg-ai-extra">' + html + '</div>';
      }
      if (res && typeof res.then === "function") res.then(renderAi, function () { /* 钩子失败不影响本地规则 */ });
      else renderAi(res);
    } catch (e) { /* 外部钩子异常不破坏本地分析 */ }
  }

  // ==================== Phase 2 Task 4：统一 AI 入口（本地默认 / 云端按需确认） ====================
  var AI_TASK_LABELS_UI = { legal_logic: "句段法律逻辑", clause_risk: "合同条款差异", case_brief: "判例 Brief 要素", translate_sentence: "法律句段翻译", close_reading: "法律英语六层精读" };
  var AI_PROVIDER_LABELS_UI = { auto: "自动分配", doubao: "豆包", qwen: "千问", deepseek: "DeepSeek" };
  var aiSettingsInited = false, aiPendingConfirm = null;

  function aiIsGithubPages() {
    var h = String(location.hostname || "").toLowerCase();
    return h === "github.io" || /\.github\.io$/.test(h);
  }
  function aiResolveSlot(slotEl, fallbackSelector) {
    if (slotEl && slotEl.nodeType === 1) return slotEl;
    if (typeof slotEl === "string" && slotEl) return document.querySelector(slotEl);
    return fallbackSelector ? document.querySelector(fallbackSelector) : null;
  }
  function aiRenderLocalToSlot(slotEl, task, text) {
    if (!slotEl) return;
    var head = '<div class="ai-res-meta">本地规则分析（免费） · 未调用云端模型</div>';
    var bodyHtml = "";
    if (task === "close_reading" && window.LECloseReading && typeof window.LECloseReading.analyze === "function") {
      var cr = window.LECloseReading.analyze(text);
      slotEl.innerHTML = '<div class="ai-result-box ai-local-result">' + (cr ? closeReadingBodyHTML(cr) : '<p class="ai-res-p">本地精读引擎未加载，请刷新页面。</p>') + '</div>';
      return;
    }
    if (task === "legal_logic") {
      var chain = "", lis = [];
      try {
        if (window.LELegalEngines && typeof window.LELegalEngines.analyzeLogic === "function") {
          var r = window.LELegalEngines.analyzeLogic(text);
          chain = (r && r.chainZh) || "";
          lis = ((r && r.nodes) || []).slice(0, 6).map(function (n) { return '<li><b>' + esc(n.labelZh || "要点") + '</b>：' + esc(n.match || n.snippet || "") + ' — ' + esc(n.explainZh || "") + '</li>'; });
        } else {
          var r2 = analyzeLegalLogic(text);
          chain = r2.summary || "";
          lis = (r2.items || []).slice(0, 6).map(function (it) { return '<li><b>' + esc(it.label) + '</b>：' + esc(it.phrase) + ' — ' + esc(it.note) + '</li>'; });
        }
      } catch (e) { chain = ""; }
      bodyHtml = '<p class="ai-res-p"><b>语序逻辑链：</b>' + esc(chain || "未检出典型连接词结构，可切换云端模型辅助。") + '</p>' + (lis.length ? '<ul class="ai-local-list">' + lis.join("") + '</ul>' : "");
    } else {
      var tips = {
        clause_risk: "当前为本地规则模式（免费）。上方抽屉已展示本地规则对比出的差异维度与风险等级，未向外部发送任何合同文本。",
        case_brief: "当前为本地规则模式（免费）。上方五要素中文 Brief 与逐字锚定引句已可阅读，未向外部发送任何内容。",
        translate_sentence: "当前为本地规则模式（免费）。可使用正文中英对照与右侧句译功能阅读参考译文。"
      };
      bodyHtml = '<p class="ai-res-p">' + esc(tips[task] || "当前为本地规则分析模式（免费），未调用外部模型。") + '</p>';
    }
    bodyHtml += '<div class="ai-res-foot">如需模型辅助解释，可<button type="button" class="lr-link-btn" data-ai-open-settings="1">打开 AI 设置</button>切换为「云端模型辅助」。</div>';
    slotEl.innerHTML = '<div class="ai-result-box ai-local-result">' + head + bodyHtml + '</div>';
  }

  function aiRenderCloudResult(slotEl, d) {
    if (!slotEl) return;
    var text = String((d && d.text) || "");
    var origInput = String(slotEl.getAttribute("data-ai-input-text") || (d && d.input) || "");
    var u = (d && d.usage) || {};
    var provLabel = (d && (d.providerLabel || AI_PROVIDER_LABELS_UI[d.provider])) || "所选模型";
    var modelName = (d && d.model) ? (" · " + d.model) : "";
    var costTxt = (d && typeof d.estimatedCostYuan === "number") ? (" · 估算费用约 ¥" + d.estimatedCostYuan) : "";
    var tokensHtml = '<div class="ai-res-tokens">tokens：提示 ' + esc(String(u.promptTokens || 0)) + ' / 生成 ' + esc(String(u.completionTokens || 0)) + esc(costTxt) + ' · 本地规则兜底免费可用</div>';
    if (d && d.structured && window.LECloseReading && typeof window.LECloseReading.normalizeCloud === "function") {
      var norm = window.LECloseReading.normalizeCloud(d.structured, origInput || d.text);
      if (norm) {
        slotEl.innerHTML = '<div class="ai-result-box ai-cloud-result ai-cr-cloud">' +
          '<div class="ai-res-meta">' + esc("由 " + provLabel + modelName + " 模型辅助生成，请核对原文") + '</div>' +
          closeReadingBodyHTML(norm, { cloud: true, providerLabel: provLabel }) + tokensHtml + '</div>';
        return;
      }
    }
    var paras = text.split(/\r?\n+/).map(function (line) { return line.trim(); }).filter(Boolean).map(function (line) {
      return '<p class="ai-res-p">' + esc(line) + '</p>';
    }).join("");
    if (!paras) paras = '<p class="ai-res-p">' + esc(text || "（模型返回空内容）") + '</p>';
    slotEl.innerHTML = '<div class="ai-result-box ai-cloud-result">' +
      '<div class="ai-res-meta">' + esc("由 " + provLabel + modelName + " 模型辅助生成，请核对原文") + '</div>' +
      paras + tokensHtml +
    '</div>';
  }

  function aiRenderErrorToSlot(slotEl, msg, code) {
    if (!slotEl) { toast(msg); return; }
    var actions = '<div class="ai-res-foot"><button type="button" class="lr-link-btn" data-ai-open-settings="1">打开 AI 设置</button>';
    if (code === "login_required" || code === 401) actions += ' <button type="button" class="lr-link-btn" data-ai-go-login="1">去登录</button>';
    actions += '</div>';
    slotEl.innerHTML = '<div class="ai-result-box ai-err-result"><div class="ai-res-meta">未执行云端调用</div><p class="ai-res-p">' + esc(msg) + '</p>' + actions + '</div>';
  }

  function ensureAiModals() {
    var setMask = document.getElementById("aiSettingsModal");
    if (!setMask) {
      setMask = document.createElement("div");
      setMask.id = "aiSettingsModal";
      setMask.className = "ai-modal-mask";
      setMask.hidden = true;
      document.body.appendChild(setMask);
    }
    var cfMask = document.getElementById("aiConfirmModal");
    if (!cfMask) {
      cfMask = document.createElement("div");
      cfMask.id = "aiConfirmModal";
      cfMask.className = "ai-modal-mask";
      cfMask.hidden = true;
      document.body.appendChild(cfMask);
    }
    return { settings: setMask, confirm: cfMask };
  }

  function closeAiSettingsModal() {
    var m = document.getElementById("aiSettingsModal");
    if (m) m.hidden = true;
  }

  function openAiSettingsModal() {
    var masks = ensureAiModals();
    var m = masks.settings, prefs = normalizeAiPrefs(state.aiPrefs);
    function provOption(v, label) {
      return '<option value="' + v + '"' + (prefs.preferredProvider === v ? " selected" : "") + '>' + label + '</option>';
    }
    m.innerHTML = '<div class="ai-modal" role="dialog" aria-modal="true" aria-labelledby="aiSettingsTitle">' +
      '<div class="ai-modal-head"><h3 id="aiSettingsTitle">AI 分析设置</h3><button type="button" class="ai-modal-x" data-ai-settings-close="1" aria-label="关闭">×</button></div>' +
      '<div class="ai-modal-body">' +
        '<div class="ai-set-sec"><div class="ai-set-title">分析方式</div>' +
          '<label class="ai-set-opt"><input type="radio" name="aiSetMode" value="local"' + (prefs.mode !== "cloud" ? " checked" : "") + '> <span><b>本地规则分析（免费、无需密钥）</b><small>默认推荐：完全在浏览器本地运行，不联网、不发送文本。</small></span></label>' +
          '<label class="ai-set-opt"><input type="radio" name="aiSetMode" value="cloud"' + (prefs.mode === "cloud" ? " checked" : "") + '> <span><b>云端模型辅助</b><small>按需调用外部大模型解释片段，每次调用前都会先弹窗征得你确认。</small></span></label>' +
        '</div>' +
        '<div class="ai-set-sec"><div class="ai-set-title">偏好模型</div>' +
          '<select class="select-field ai-set-provider-sel" id="aiSetPreferredProvider">' +
            provOption("auto", "自动分配") + provOption("doubao", "豆包") + provOption("qwen", "千问") + provOption("deepseek", "DeepSeek") +
          '</select>' +
          '<p class="ai-set-hint">「自动分配」由后台按任务选择已配置的模型；也可固定偏好豆包、千问或 DeepSeek。</p>' +
        '</div>' +
        '<div class="ai-set-sec" id="aiSetStatusLine"><p class="ai-set-hint">云端模型需管理员已配置密钥并开启总开关；每次调用前都会征得你确认。可能产生少量费用，请勿发送个人隐私或未公开敏感文件。</p></div>' +
      '</div>' +
      '<div class="ai-modal-foot"><span class="ai-foot-note">设置自动保存在本机，不同步 API Key</span><div><button type="button" class="btn-outline btn-sm" data-ai-settings-close="1">取消</button> <button type="button" class="btn-solid btn-sm" data-ai-settings-save="1">保存设置</button></div></div>' +
    '</div>';
    m.hidden = false;
    m.onclick = function (e) { if (e.target === m) closeAiSettingsModal(); };
    // 若已登录账号，拉取一次只读可用性提示（无 Key）；未登录不请求避免 401 噪音
    try {
      if (typeof account !== "undefined" && account.user) {
        fetch("/api/ai/config", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (cfg) {
          if (!cfg || !document.contains(m) || m.hidden) return;
          var el = document.getElementById("aiSetStatusLine");
          if (!el) return;
          var hp = Object.keys(cfg.availableProviders || {}).filter(function (k) { return cfg.availableProviders[k].hasKey; }).map(function (k) { return cfg.availableProviders[k].label; });
          el.innerHTML = '<p class="ai-set-hint">' +
            (cfg.externalEnabled ? ("管理员已开启云端调用（已配置密钥模型：" + esc(hp.join("、") || "暂无可识别模型") + "），每次仍需你本人确认。") : "管理员尚未开启云端模型总开关（默认关闭），当前使用本地规则分析更顺畅。") +
            ' 云端调用可能产生少量费用，请勿包含个人隐私与未公开敏感文件。</p>';
        }).catch(function () {});
      } else {
        var el0 = document.getElementById("aiSetStatusLine");
        if (el0) el0.innerHTML = '<p class="ai-set-hint">当前未登录同步账号；如切换云端模型辅助，调用前需先点右上角「登录同步」登录账号。</p><p class="ai-set-hint">云端模型需管理员已配置密钥并开启总开关；每次调用前都会征得你确认，可能产生少量费用。</p>';
      }
    } catch (e) {}
  }

  function finishAiConfirm(ok) {
    var m = document.getElementById("aiConfirmModal");
    if (m) m.hidden = true;
    var fn = aiPendingConfirm;
    aiPendingConfirm = null;
    if (typeof fn === "function") fn(!!ok);
  }

  function showAiConfirmDialog(task, providerKey, charCount, previewText) {
    var masks = ensureAiModals();
    var m = masks.confirm;
    if (aiPendingConfirm) finishAiConfirm(false);
    var provLabel = AI_PROVIDER_LABELS_UI[providerKey || "auto"] || "自动分配";
    m.innerHTML = '<div class="ai-modal" role="dialog" aria-modal="true" aria-labelledby="aiConfirmTitle">' +
      '<div class="ai-modal-head"><h3 id="aiConfirmTitle">确认调用云端模型？</h3><button type="button" class="ai-modal-x" data-ai-confirm="no" aria-label="取消">×</button></div>' +
      '<div class="ai-modal-body">' +
        '<dl class="ai-cf-dl">' +
          '<dt>任务</dt><dd>' + esc(AI_TASK_LABELS_UI[task] || task) + '</dd>' +
          '<dt>供应商</dt><dd>' + esc(provLabel) + '</dd>' +
          '<dt>将发送文本</dt><dd>约 ' + esc(String(charCount)) + ' 字</dd>' +
        '</dl>' +
        '<div class="ai-cf-preview">' + esc(String(previewText || "").slice(0, 120)) + (charCount > 120 ? '…' : '') + '</div>' +
        '<p class="ai-cf-note"><b>隐私说明：</b>仅发送当前选中句子或条款片段，请勿包含个人隐私与未公开敏感文件；不会附带你的个人笔记或账号信息。</p>' +
        '<p class="ai-cf-note"><b>费用提示：</b>调用外部模型可能产生少量费用，取消则不发送任何请求。</p>' +
      '</div>' +
      '<div class="ai-modal-foot ai-cf-foot"><button type="button" class="btn-outline btn-sm" data-ai-confirm="no">取消</button><button type="button" class="btn-solid btn-sm" data-ai-confirm="yes">本次确认调用</button></div>' +
    '</div>';
    m.hidden = false;
    m.onclick = function (e) { if (e.target === m) finishAiConfirm(false); };
    return new Promise(function (resolve) { aiPendingConfirm = resolve; });
  }

  function requestAiAssist(opts) {
    opts = opts || {};
    var task = opts.task || "legal_logic";
    var slotEl = aiResolveSlot(opts.slotEl, null);
    var text = String(opts.text || "").trim();
    var btn = opts.button || null;
    var prefs = normalizeAiPrefs(state.aiPrefs);
    state.aiPrefs = prefs;
    function restoreBtn(oldTxt) {
      if (btn && document.contains(btn)) { btn.disabled = false; if (oldTxt != null) btn.textContent = oldTxt; }
    }
    if (!text) {
      aiRenderErrorToSlot(slotEl, "当前暂无可发送的文本片段，请先打开或选中内容后再试。", "empty_text");
      return Promise.resolve({ ok: false, error: "empty_text" });
    }
    if (slotEl && slotEl.setAttribute) slotEl.setAttribute("data-ai-input-text", text.slice(0, 6000));
    if (prefs.mode !== "cloud") {
      if (task === "close_reading" && typeof opts.onResult === "function") {
        if (slotEl) slotEl.innerHTML = '<p class="la-ai-note">当前为本地规则模式（免费），未调用云端模型。如需云端模型辅助精读，请点下方「AI 设置」切换为云端模型辅助。</p>';
        return Promise.resolve({ ok: false, source: "local", code: "local_mode" });
      }
      aiRenderLocalToSlot(slotEl, task, text);
      return Promise.resolve({ ok: true, source: "local", text: "本地规则分析（免费）" });
    }
    if (aiIsGithubPages()) {
      var pagesMsg = "云端 AI 仅在完整主站（TryCloudflare）可用；GitHub Pages 静态版使用本地规则分析";
      toast(pagesMsg);
      aiRenderErrorToSlot(slotEl, pagesMsg, "pages_static");
      return Promise.resolve({ ok: false, code: "pages_static", error: pagesMsg });
    }
    var providerKey = prefs.preferredProvider || "auto";
    var sendText = text.slice(0, 6000);
    return showAiConfirmDialog(task, providerKey, sendText.length, sendText).then(function (confirmed) {
      if (!confirmed) {
        // 用户取消：绝不发送 /api/ai/chat，mock 收到请求数保持 0
        if (typeof opts.onResult === "function") {
          if (slotEl) slotEl.innerHTML = '<p class="la-ai-note">已取消本次云端调用，未发送任何请求。</p>';
        } else aiRenderLocalOrCancelNote(slotEl);
        return { ok: false, cancelled: true };
      }
      var oldTxt = btn && document.contains(btn) ? btn.textContent : null;
      if (btn && document.contains(btn)) { btn.disabled = true; btn.textContent = "模型分析中…"; }
      var payload = { task: task, text: sendText, confirmPaid: true };
      if (providerKey !== "auto") payload.provider = providerKey;
      if (opts.instruction) payload.instruction = String(opts.instruction).slice(0, 500);
      if (opts.targetKind === "sentence" || opts.targetKind === "fragment" || opts.targetKind === "paragraph") payload.targetKind = opts.targetKind;
      return fetch("/api/ai/chat", {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) { return { status: r.status, ok: r.ok, d: d || {} }; });
      }).then(function (res) {
        restoreBtn(oldTxt);
        var d = res.d || {};
        if (res.status === 401 || d.code === 401) {
          var m401 = "请先点右上角登录同步账号后再使用云端 AI";
          aiRenderErrorToSlot(slotEl, m401, "login_required");
          toast(m401);
          return { ok: false, status: 401, error: m401 };
        }
        if (!res.ok || !d.ok) {
          var em = d.error || "云端模型暂不可用，请稍后重试或使用本地规则分析";
          aiRenderErrorToSlot(slotEl, em, d.code || res.status);
          toast(em);
          return { ok: false, status: res.status, code: d.code || "", error: em };
        }
        if (typeof opts.onResult === "function") {
          if (slotEl) slotEl.innerHTML = "";
          try { opts.onResult(d); } catch (cbErr) { aiRenderErrorToSlot(slotEl, "云端结果解析异常，已保留本地精读结果。", "callback_error"); }
        } else aiRenderCloudResult(slotEl, d);
        return { ok: true, source: "llm", text: d.text, data: d };
      }, function () {
        restoreBtn(oldTxt);
        var nm = "网络连接失败，未能调用云端模型（未重复发送）；可改用本地规则分析";
        aiRenderErrorToSlot(slotEl, nm, "network_error");
        toast(nm);
        return { ok: false, error: nm };
      });
    });
  }
  function aiRenderLocalOrCancelNote(slotEl) {
    if (!slotEl || !document.contains(slotEl)) return;
    slotEl.innerHTML = '<div class="ai-cancel-note">已取消本次云端调用，未发送任何请求。<button type="button" class="lr-link-btn" data-ai-open-settings="1">打开 AI 设置</button></div>';
  }
  window.requestAiAssist = requestAiAssist;
  // 展开句译逻辑面板时，仅在本地免费模式自动补一条本地规则结果；云端模式绝不自动弹确认框
  window.LE_AI_HOOK = function (opts) {
    if (normalizeAiPrefs(state.aiPrefs).mode !== "local") return null;
    requestAiAssist(opts);
    // 结果已由 requestAiAssist 写入 slotEl，返回空对象避免上层钩子重复渲染
    return { ok: true, source: "local" };
  };

  function aiCollectClauseRiskText() {
    var ctx = null;
    try { if (typeof getCurrentCmpRiskContext === "function") ctx = getCurrentCmpRiskContext(); } catch (e) { ctx = null; }
    var a = ctx && ctx.textA ? String(ctx.textA) : String((typeof cmpCustomState !== "undefined" && cmpCustomState.textA) || "");
    var b = ctx && ctx.textB ? String(ctx.textB) : String((typeof cmpCustomState !== "undefined" && cmpCustomState.textB) || "");
    var combined = "【合同文本 A】\n" + a.slice(0, 1450) + "\n\n【合同文本 B】\n" + b.slice(0, 1450);
    return combined.slice(0, 3000);
  }
  function aiCollectCaseBriefText() {
    if (!reader || !reader.doc) return "";
    var lines = ["案件：" + (reader.doc.titleZh || reader.doc.title || reader.doc.id)];
    try {
      if (lastBriefEvidence && lastBriefEvidence.docId === reader.doc.id) {
        arr(lastBriefEvidence.res.elements).forEach(function (el) {
          if (!el) return;
          var zh = typeof el.briefZh === "string" ? el.briefZh : (Array.isArray(el.briefZh) ? el.briefZh.join("；") : "");
          if (zh) lines.push((el.titleZh || el.key) + "：" + zh);
        });
      }
    } catch (e) {}
    return lines.join("\n").slice(0, 4500);
  }

  function initAiFrontend() {
    if (aiSettingsInited) return;
    aiSettingsInited = true;
    ensureAiModals();
    document.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var setBtn = e.target.closest("[data-ai-open-settings]");
      if (setBtn) {
        e.preventDefault(); e.stopPropagation();
        var pm = document.querySelector("[data-r='pref-menu']");
        if (pm) pm.hidden = true;
        openAiSettingsModal();
        return;
      }
      var closeSet = e.target.closest("[data-ai-settings-close]");
      if (closeSet) { closeAiSettingsModal(); return; }
      var saveSet = e.target.closest("[data-ai-settings-save]");
      if (saveSet) {
        var modeEl = document.querySelector('input[name="aiSetMode"]:checked');
        var provEl = document.getElementById("aiSetPreferredProvider");
        state.aiPrefs = normalizeAiPrefs({ mode: modeEl ? modeEl.value : "local", preferredProvider: provEl ? provEl.value : "auto" });
        saveState();
        closeAiSettingsModal();
        toast("AI 设置已保存：" + (state.aiPrefs.mode === "cloud" ? "云端模型辅助（每次仍需确认）" : "本地规则分析（免费）"));
        return;
      }
      var cfBtn = e.target.closest("[data-ai-confirm]");
      if (cfBtn) { finishAiConfirm(cfBtn.getAttribute("data-ai-confirm") === "yes"); return; }
      var goLogin = e.target.closest("[data-ai-go-login]");
      if (goLogin) {
        closeAiSettingsModal();
        var ab = document.getElementById("accountBtn");
        if (ab) ab.click();
        return;
      }
      var layeredBtn = e.target.closest("[data-cr-layered]");
      if (layeredBtn) {
        var box = layeredBtn.closest(".cr-layer-body");
        var lv = box ? box.querySelector(".cr-layered") : null;
        if (lv) {
          lv.hidden = !lv.hidden;
          layeredBtn.textContent = lv.hidden ? "分层阅读" : "收起分层阅读";
          layeredBtn.setAttribute("aria-expanded", lv.hidden ? "false" : "true");
        }
        return;
      }
      var runBtn = e.target.closest("[data-ai-run]");
      if (runBtn) {
        e.preventDefault();
        var task = runBtn.getAttribute("data-ai-run");
        if (task === "close_reading" && runBtn.closest(".la-ai-zone")) {
          handleWorkspaceCloudRun(runBtn);
          return;
        }
        var text = "", slotEl = null, instr = "";
        if (task === "legal_logic" || task === "close_reading") {
          var fold = runBtn.closest(".sent-logic-fold");
          text = fold ? (fold.getAttribute("data-logic-text") || "") : "";
          slotEl = fold ? fold.querySelector("[data-lg-ai-slot]") : null;
        } else if (task === "clause_risk") {
          var dr = runBtn.closest("#cmpRiskDrawer") || document.getElementById("cmpRiskDrawer");
          text = aiCollectClauseRiskText();
          slotEl = dr ? dr.querySelector("[data-cmp-ai-slot]") : document.querySelector("[data-cmp-ai-slot]");
          instr = "请对比上述 A/B 条款片段的关键差异与风险点（片段如截断请说明）";
        } else if (task === "case_brief") {
          var bs = runBtn.closest(".brief-v3-wrap") || document.querySelector("#caseReaderHost .brief-v3-wrap");
          text = aiCollectCaseBriefText();
          slotEl = bs ? bs.querySelector("[data-case-ai-slot]") : document.querySelector("[data-case-ai-slot]");
          instr = "请用简明中文解释这组 Brief 要素要点及相互关系，并提示需核对原文哪些位置";
        }
        requestAiAssist({ task: task, text: text, instruction: instr, slotEl: slotEl, button: runBtn });
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var cf = document.getElementById("aiConfirmModal");
      if (cf && !cf.hidden) { finishAiConfirm(false); return; }
      var sm = document.getElementById("aiSettingsModal");
      if (sm && !sm.hidden) closeAiSettingsModal();
    });
  }
  document.addEventListener("toggle", function (e) {
    if (e.target && e.target.matches && e.target.matches("details.la-crosscheck")) handleLaCrosscheck(e.target);
  }, true);
  initAiFrontend();

  // ---------- 划词选区工具条 ----------
  var selTlTimer = null, selTlData = null;
  function ensureSelToolbar() {
    var bar = document.getElementById("selToolbar");
    if (bar) {
      var ab = bar.querySelector('[data-sel-act="analyze"]');
      if (ab && ab.textContent !== "学习分析") ab.textContent = "学习分析";
      return bar;
    }
    bar = document.createElement("div");
    bar.id = "selToolbar"; bar.className = "sel-toolbar"; bar.hidden = true;
    bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "划词工具");
    bar.innerHTML = '<button type="button" data-sel-act="lookup">查词/搭配</button>' +
      '<button type="button" data-sel-act="analyze">学习分析</button>' +
      '<button type="button" data-sel-act="save">☆ 收藏句子</button>';
    document.body.appendChild(bar);
    bar.addEventListener("mousedown", function (e) { e.preventDefault(); }); // 保持选区不坍缩
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-sel-act]");
      if (b && !b.disabled) onSelToolbarAction(b.getAttribute("data-sel-act"), b);
    });
    return bar;
  }
  function hideSelToolbar() {
    var bar = document.getElementById("selToolbar");
    if (bar) bar.hidden = true;
  }
  // 将 DOM 文本位置映射回原 p.en 字符偏移（跳过 .lr-p-tag-en 标签与按钮文字）
  function enOffsetInPara(enEl, targetNode, targetOffset) {
    if (!enEl || !targetNode) return 0;
    var tw = document.createTreeWalker(enEl, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var pe = node.parentElement;
        if (pe && pe.closest(".lr-p-tag-en, button")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], tn;
    while ((tn = tw.nextNode())) nodes.push(tn);
    var accum = 0, i, len, nd = nodes[i];
    if (targetNode.nodeType === 3) {
      for (i = 0; i < nodes.length; i++) {
        nd = nodes[i]; len = nd.nodeValue.length;
        if (nd === targetNode) return accum + Math.max(0, Math.min(targetOffset, len));
        if (nd.compareDocumentPosition(targetNode) & Node.DOCUMENT_POSITION_FOLLOWING) accum += len;
        else break;
      }
      return accum;
    }
    var ref = targetNode.childNodes && targetNode.childNodes[targetOffset] ? targetNode.childNodes[targetOffset] : null;
    if (ref) {
      for (i = 0; i < nodes.length; i++) {
        nd = nodes[i]; len = nd.nodeValue.length;
        if (nd === ref) break;
        if (nd.compareDocumentPosition(ref) & Node.DOCUMENT_POSITION_FOLLOWING) accum += len;
        else break;
      }
      return accum;
    }
    for (i = 0; i < nodes.length; i++) {
      nd = nodes[i]; len = nd.nodeValue.length;
      if (targetNode.contains(nd) || (nd.compareDocumentPosition(targetNode) & Node.DOCUMENT_POSITION_FOLLOWING)) accum += len;
    }
    return accum;
  }
  function normZhLoose(s) { return String(s || "").replace(/\s+/g, "").replace(/[，。！？；：、“”‘’（）《》〈〉—…·.,!?;:'"()\-]/g, ""); }
  function computeSelPayload() {
    if (!reader || !reader.rootEl || !reader.doc || !document.contains(reader.rootEl)) return null;
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    var range = sel.getRangeAt(0);
    var a = range.startContainer, b = range.endContainer;
    var elA = a && (a.nodeType === 1 ? a : a.parentElement), elB = b && (b.nodeType === 1 ? b : b.parentElement);
    var body = reader.rootEl.querySelector("[data-r='body']");
    if (!body || !elA || !elB || !body.contains(elA) || !body.contains(elB)) return null;
    var pairA = elA.closest(".lr-pair"), pairB = elB && elB.closest(".lr-pair");
    if (!pairA || !pairB) return null;
    var si = Number(pairA.getAttribute("data-sec-index")), pi = Number(pairA.getAttribute("data-para-index"));
    var p = reader.doc.sections[si] && reader.doc.sections[si].paragraphs[pi];
    if (!p) return null;
    var raw = sel.toString().replace(/\s+/g, " ").trim();
    var rects = range.getClientRects();
    var rect = rects && rects.length ? rects[rects.length - 1] : range.getBoundingClientRect();
    var base = { raw: raw, docId: reader.doc.id, si: si, pi: pi, rect: rect, pairEl: pairA, paraZh: p.zh || "" };

    if (pairB !== pairA) {
      return Object.assign({}, base, { crossPara: true, en: "", zh: "", targetKind: "fragment", invalidReason: "cross_para",
        words: raw.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || [], start: -1, end: -1, matchedUnitIndex: -1 });
    }
    if (!raw) return null;
    var enA = elA.closest(".lr-en"), enB = elB.closest(".lr-en");
    var SE = window.LESentenceExtract || null;

    if (enA && enB && enA.closest(".lr-pair") === pairA && enB.closest(".lr-pair") === pairA) {
      var s0 = enOffsetInPara(enA, range.startContainer, range.startOffset);
      var e0 = enOffsetInPara(enB, range.endContainer, range.endOffset);
      if (s0 > e0) { var tmp = s0; s0 = e0; e0 = tmp; }
      s0 = Math.max(0, Math.min(p.en.length, s0)); e0 = Math.max(0, Math.min(p.en.length, e0));
      var en = p.en.slice(s0, e0);
      var lead = en.length - en.replace(/^\s+/, "").length;
      var trailTrimmed = en.replace(/\s+$/, "");
      s0 += lead; e0 = s0 + trailTrimmed.length;
      en = p.en.slice(s0, e0);
      if (!en) return null;
      var units = sentUnitsOf(si, pi), mIdx = -1, ne = normLS(en);
      units.forEach(function (u, i) { if (mIdx < 0 && normLS(u.text) === ne) mIdx = i; });
      if (mIdx >= 0) {
        return Object.assign({}, base, { crossPara: false, en: en, zh: units[mIdx].paired ? (units[mIdx].zh || "") : "",
          targetKind: "sentence", invalidReason: "", matchedUnitIndex: mIdx, start: s0, end: e0,
          words: en.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || [] });
      }
      var okFrag = SE ? SE.isValidAnalysisTarget(en, "fragment") : en.length >= 3;
      return Object.assign({}, base, { crossPara: false, en: en, zh: "", targetKind: "fragment",
        invalidReason: okFrag ? "" : "bare_label", matchedUnitIndex: -1, start: s0, end: e0,
        words: en.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || [] });
    }

    // 涉及中文侧：仅当中文片段唯一对应某条精确配对中文句时才回收对应英文句，绝不回退整段 p.en
    if (/[\u4e00-\u9fff]/.test(raw)) {
      var zhSents = splitZhSentences(p.zh), nRaw = normZhLoose(raw), zHits = [];
      zhSents.forEach(function (zs, zi) {
        if (nRaw && (normZhLoose(zs) === nRaw || (nRaw.length >= 4 && normZhLoose(zs).indexOf(nRaw) >= 0))) zHits.push(zi);
      });
      if (zHits.length === 1) {
        var units2 = sentUnitsOf(si, pi), zIdx = zHits[0];
        if (units2[zIdx] && units2[zIdx].paired && normZhLoose(units2[zIdx].zh) === normZhLoose(zhSents[zIdx])) {
          var u = units2[zIdx];
          return Object.assign({}, base, { crossPara: false, en: u.text, zh: u.zh || zhSents[zIdx], targetKind: "sentence",
            invalidReason: "", matchedUnitIndex: zIdx, start: u.start, end: u.end, words: u.text.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || [] });
        }
      }
    }
    return Object.assign({}, base, { zhOnly: true, crossPara: false, en: "", zh: raw, targetKind: "fragment",
      invalidReason: "zh_unmatched", matchedUnitIndex: -1, start: -1, end: -1, words: [] });
  }
  function scheduleSelToolbar(delay) {
    clearTimeout(selTlTimer);
    selTlTimer = setTimeout(updateSelToolbar, delay == null ? 15 : delay);
  }
  function updateSelToolbar() {
    var p = computeSelPayload();
    if (!p) { hideSelToolbar(); return; }
    var bar = ensureSelToolbar();
    selTlData = p;
    var lookupBtn = bar.querySelector('[data-sel-act="lookup"]');
    var saveBtn = bar.querySelector('[data-sel-act="save"]');
    var analyzeBtn = bar.querySelector('[data-sel-act="analyze"]');
    var badSel = !!(p.invalidReason || p.zhOnly || p.crossPara);
    var okLookup = !badSel && !!p.en && p.words.length >= 1 && p.words.length <= 8 && p.en.length < 120;
    lookupBtn.disabled = !okLookup;
    lookupBtn.title = okLookup ? "查询所选词或固定搭配释义" : "请划选 1–8 个词（120 字符内）使用查词/搭配";
    if (saveBtn) {
      saveBtn.disabled = badSel || !p.en;
      saveBtn.title = saveBtn.disabled ? "完整英文句或片段才可收藏（跨段/编号/未配对中文不支持）" : "收藏该英文句子或片段";
    }
    if (analyzeBtn) analyzeBtn.title = p.crossPara ? "查看跨段选择说明并分析当前段" : (badSel ? "查看选区说明" : "在学习分析工作区中精读所选内容");
    bar.hidden = false;
    var w = bar.offsetWidth || 260, h = bar.offsetHeight || 36;
    var vw = window.innerWidth || document.documentElement.clientWidth || 1200;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var left = (p.rect.left || 0) - (w - (p.rect.width || 0)) / 2;
    left = Math.max(8, Math.min(Math.max(8, vw - w - 8), left));
    var top = (p.rect.top || 0) - h - 8;
    if (top < 64) top = (p.rect.bottom || 0) + 8;
    top = Math.max(64, Math.min(Math.max(64, vh - h - 8), top));
    bar.style.left = Math.round(left) + "px";
    bar.style.top = Math.round(top) + "px";
  }
  function onSelToolbarAction(act, btn) {
    if (!selTlData) return;
    var d = selTlData;
    if (act === "lookup") {
      if (d.invalidReason || d.zhOnly || d.crossPara || !d.en) return;
      var rect = d.rect;
      rect._srcEl = d.pairEl ? d.pairEl.querySelector(".lr-en") : null;
      var ctx = { contextEn: d.en, contextZh: d.zh, text: d.en, docId: d.docId, secIndex: d.si, paraIndex: d.pi, docTitle: activeDocTitleFor(d.docId) || d.docId, el: d.pairEl };
      hideSelToolbar();
      if (window.getSelection()) window.getSelection().removeAllRanges();
      if (d.words.length === 1) openWordPop(d.words[0], rect, ctx, "click");
      else openPhrasePop(d.en, rect, ctx, "phrase");
      return;
    }
    if (act === "analyze" && reader && reader.doc) {
      hideSelToolbar();
      if (window.getSelection()) window.getSelection().removeAllRanges();
      if (d.invalidReason || d.crossPara || d.zhOnly) {
        openStudyWorkspace({ mode: "invalid", reason: d.crossPara ? "cross_para" : (d.zhOnly ? "zh_unmatched" : (d.invalidReason || "bare_label")), si: d.si, pi: d.pi });
      } else if (d.targetKind === "sentence" && d.matchedUnitIndex >= 0) {
        openStudyWorkspace({ mode: "sentence", si: d.si, pi: d.pi, unitIndex: d.matchedUnitIndex });
      } else {
        openStudyWorkspace({ mode: "fragment", text: d.en, zh: d.zh || "", si: d.si, pi: d.pi, start: d.start, end: d.end });
      }
      return;
    }
    if (act === "save") {
      if (d.invalidReason || d.zhOnly || d.crossPara || !d.en) return;
      saveSentBookmark(d.docId, d.si, d.pi, d.en, d.zh || "");
      btn.textContent = "✓ 已收藏";
      toast("已收藏该句子，可在生词本「句子」中查看");
      setTimeout(function () {
        hideSelToolbar();
        if (window.getSelection()) window.getSelection().removeAllRanges();
        if (btn) btn.textContent = "☆ 收藏句子";
      }, 450);
    }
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
      findMarks: [], findIdx: -1, findQ: "", tocClosed: true, asideClosed: true,
      hlMap: {}, loadFailed: false,
      sentSecIdx: null, sentParaIdx: null, sentOpenMap: {}, lsHlMap: {}, bqState: null,
      noteFocusKey: "", customSent: null, logicOpenKey: "", lastPara: null, _restoredProgress: false, _noteTimers: {},
      wsView: "sentence", studyTarget: null, laAiSource: "local", cloudStudyCache: {},
      _sentListSi: null, _sentListPi: null, _paraExtractCache: {}, _studyTargetKey: ""
    };
    state.readerPrefs.tocOpen = false; state.readerPrefs.asideOpen = false;
    setText("#crumbCurrent", "法律文献阅览室 / " + docId);
    try { sessionStorage.setItem(origin === "cases" ? "legalease_last_case_doc" : "legalease_last_read_doc", docId); } catch (e) {}
    state.lastDocId = docId; state.lastDocView = origin; saveState();
    hideSelToolbar();
    var backLabel = origin === "cases" ? "判例索引" : "书目";
    host.innerHTML = '<div class="lr-reader is-toc-closed is-aside-closed lr-mode-bi">' +
      '<aside class="lr-toc"><div class="lr-toc-top"><span class="lr-toc-title">文献目录</span><div class="lr-toc-top-btns"><button type="button" class="lr-tool-btn" data-ract="toc-close" aria-label="收起目录">«</button></div></div>' +
      '<select class="lr-doc-select select-field" data-r="doc-select" aria-label="切换文献"></select>' +
      '<div data-r="brief-btn-wrap"></div>' +
      '<input type="text" class="lr-toc-filter" data-r="toc-filter" placeholder="筛选条款号或标题…">' +
      '<div class="lr-toc-list" data-r="toc-list"></div></aside>' +
      '<section class="lr-main"><div class="lr-toolbar">' +
        '<button type="button" class="lr-tool-btn lr-back-btn" data-ract="back" title="返回' + backLabel + '"><span class="lb-l">‹ ' + backLabel + '</span><span class="lb-s">‹</span></button>' +
        '<div class="lr-mode-switch" role="group" aria-label="阅读模式">' +
          '<button type="button" class="lr-mode-btn lr-mode-bi" data-mode="parallel" data-rmode="bi"><span class="lb-l">中英对照</span><span class="lb-s">中英</span></button>' +
          '<button type="button" class="lr-mode-btn lr-mode-en" data-mode="en" data-rmode="en"><span class="lb-l">纯英文</span><span class="lb-s">纯英</span></button>' +
          '<button type="button" class="lr-mode-btn lr-mode-zh" data-mode="zh" data-rmode="zh"><span class="lb-l">纯中文</span><span class="lb-s">纯中</span></button>' +
        '</div>' +
        '<button type="button" class="lr-tool-btn lr-toc-top-btn" data-ract="toc-toggle" title="目录" aria-label="目录"><span class="lb-l">目录</span><span class="lb-s">☰</span></button>' +
        '<div class="lr-find" data-r="find-box"><span class="lf-ico">⌕</span><input type="text" class="lr-find-input" placeholder="在本文查找…" aria-label="在本文查找" autocomplete="off"><span class="lr-find-count" data-r="find-count" hidden></span><button type="button" data-ract="find-prev" title="上一处" disabled>↑</button><button type="button" data-ract="find-next" title="下一处" disabled>↓</button><button type="button" data-ract="find-clear" title="清除" class="lr-find-clear">×</button></div>' +
        '<div class="lr-toolbar-right">' +
          '<button type="button" class="lr-tool-btn lr-search-toggle" data-ract="search-toggle" title="搜索本文" aria-label="搜索本文">⌕</button>' +
          '<button type="button" class="lr-tool-btn lr-aside-top-btn" data-ract="aside-toggle" title="学习分析"><span class="lb-l">学习分析</span><span class="lb-s">分析</span></button>' +
          '<div class="lr-pref-wrap"><button type="button" class="lr-tool-btn lr-pref-btn" data-ract="pref-menu" aria-expanded="false"><span class="lb-l">设置 ▾</span><span class="lb-s">Aa</span></button>' +
            '<div class="lr-pref-menu" data-r="pref-menu" hidden>' +
              '<div class="lr-pref-row"><span class="lr-pref-label">字号</span><div class="lr-font-ctrl"><button type="button" data-ract="font-minus" title="减小字号">A-</button><span class="lf-val" data-r="font-val">16</span><button type="button" data-ract="font-plus" title="增大字号">A+</button></div></div>' +
              '<div class="lr-pref-row lr-pref-lh-row"><div class="lr-pref-label">行距</div><div class="lr-lh-group">' +
                '<button type="button" class="lr-lh-btn" data-lh="1.65">紧凑 1.65</button>' +
                '<button type="button" class="lr-lh-btn" data-lh="1.85">标准 1.85</button>' +
                '<button type="button" class="lr-lh-btn" data-lh="2.1">宽松 2.1</button>' +
              '</div></div>' +
              '<label class="lr-pref-chk"><input type="checkbox" data-r="hl-legal-chk"> 法律词点线标记</label>' +
              '<label class="lr-pref-chk"><input type="checkbox" data-r="hl-saved-chk"> 生词高亮</label>' +
              '<label class="lr-pref-chk"><input type="checkbox" data-r="pref-hover"> 悬停查词（450ms）</label>' +
              '<div class="lr-pref-row lr-pref-ai-row"><span class="lr-pref-label">AI 分析</span><button type="button" class="lr-link-btn" data-ai-open-settings="1">AI 分析设置…</button></div>' +
            '</div></div>' +
        '</div>' +
      '</div><div class="lr-scroll" data-r="scroll"><div class="lr-doc-head-wrap" data-r="doc-head"><p class="lr-aside-pad">正在载入全文…</p></div><div class="lr-body" data-r="body"></div></div></section>' +
      '<aside class="lr-aside" data-la-view="sentence"><div class="lr-tabs" data-r="tabs"></div><div class="lr-aside-body" data-r="aside-body"><div class="la-workspace">' +
        '<div class="la-pane" data-la-pane="sentence"></div>' +
        '<div class="la-pane" data-la-pane="sents" hidden></div>' +
        '<div class="la-pane" data-la-pane="materials" hidden><div class="la-material-bar"><label class="la-material-label" for="laMaterialSelect">资料视图</label><select class="lr-aside-select la-material-select" id="laMaterialSelect" data-r="aside-tab-select" aria-label="资料与笔记视图"></select></div><div class="la-material-body" data-la-material-body></div></div>' +
      '</div></div></aside>' +
      '</div><div class="lr-backdrop" data-r="backdrop" hidden></div>' +
      '<button type="button" class="lr-return-bar" data-r="return-bar" hidden></button>';

    var rootEl = host.querySelector(".lr-reader");
    reader.rootEl = rootEl;
    bindReaderInnerEvents(host, rootEl);
    syncPrefCheckboxes();
    fillDocSelect();
    applyFontPref();
    applyReaderMode(readerPrefsMode(), false);

    // 目录与右侧解析面板默认收起，按需展开
    setTocClosed(true, true);
    setAsideClosed(true, true);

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
      reader.asideTab = (doc.kind === "case") ? "brief" : (reader.asideTab === "brief" ? "notes" : reader.asideTab);
      renderReaderDocHead();
      renderReaderToc();
      renderReaderBody();
      renderReaderTabs();
      renderReaderAside();
      applyReaderMode(readerPrefsMode(), false);
      applyFontPref();
      syncPrefCheckboxes();
      refreshParaNoteMarkers();
      updateSentBmBadges();
      updateReturnBar();
      fillDocSelect();
      refreshSavedHighlight();
      syncReaderBookmarkBtn();
      var handledLoc = consumePendingLoc(docId);
      if (!handledLoc) {
        if (opts.sec != null || opts.para != null) {
          setTimeout(function () { if (reader && reader.docId === docId) scrollReaderToPara(opts.sec, opts.para, true); }, 50);
          reader._restoredProgress = true;
        } else {
          restoreDocProgress(docId);
        }
      }
      setTimeout(function () { updateDocProgress(); }, 650);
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
      hideSelToolbar();
      if (scroller.__tick) return; scroller.__tick = true;
      scheduleDocProgress();
      requestAnimationFrame(function () {
        scroller.__tick = false;
        updateReaderScrollSpy();
      });
    }, { passive: true });

    // 本地逻辑拆解 <details> 展开时尝试外部 AI 钩子（未接入则静默走本地规则）
    rootEl.addEventListener("toggle", function (e) {
      if (e.target && e.target.classList && e.target.classList.contains("sent-logic-fold")) maybeRunLogicAiHook(e.target);
    }, true);

    // 全局外部点击收起「⋯」菜单：即使点击落在阅读器根节点之外（如顶部导航）也能正确收起
    if (!window.__lrParaMenuDocCloseBound) {
      window.__lrParaMenuDocCloseBound = true;
      document.addEventListener("click", function (e) {
        if (!reader || !reader.rootEl || !document.contains(reader.rootEl)) return;
        if (e.target && e.target.closest && (e.target.closest(".lr-p-ops") || e.target.closest(".lr-p-more") || e.target.closest(".lr-p-menu"))) return;
        collapseParaOps();
      }, true);
    }

    // 内部按钮点击委托
    on(rootEl, "click", function (e) {
      // 点击非「⋯」区域时收起触屏展开的段落操作条
      if (!e.target.closest(".lr-p-ops") && !e.target.closest(".lr-p-more") && !e.target.closest(".lr-p-menu")) collapseParaOps();
      if (handleWorkspaceClick(e)) return;
      var noteMk = e.target.closest("[data-note-mark]");
      if (noteMk && reader && reader.doc) {
        var npair = noteMk.closest(".lr-pair");
        if (npair) { openParaNoteEditor(Number(npair.getAttribute("data-sec-index")), Number(npair.getAttribute("data-para-index"))); return; }
      }

      var lhBtn = e.target.closest("[data-lh]");
      if (lhBtn) {
        var lhv = Number(lhBtn.getAttribute("data-lh"));
        if ([1.65, 1.85, 2.1].indexOf(lhv) >= 0) { state.readerPrefs.lineHeight = lhv; saveState(); applyFontPref(); }
        return;
      }

      // 我的笔记面板内按钮
      var pnLoc = e.target.closest("[data-pnote-loc]");
      if (pnLoc) { scrollReaderToPara(Number(pnLoc.getAttribute("data-pnote-loc")), Number(pnLoc.getAttribute("data-pnote-pi")), true); return; }
      var pnDel = e.target.closest("[data-pnote-del]");
      if (pnDel) {
        var pnKey = pnDel.getAttribute("data-pnote-del") || "";
        var segs = pnKey.split(":");
        if (segs.length >= 3) deleteParaNote(segs[0], Number(segs[1]), Number(segs[2]));
        if (reader.noteFocusKey === pnKey) reader.noteFocusKey = "";
        renderReaderTabs(); renderReaderAside(true);
        toast("已删除该段笔记");
        return;
      }

      var b = e.target.closest("[data-ract]");
      if (b) {
        var act = b.getAttribute("data-ract");
        if (act === "back") {
          if (reader.origin === "cases") go("cases");
          else go("reading");
        } else if (act === "toc-close") { if (window.innerWidth <= 1099) closeMobileReaderDrawers(); else setTocClosed(true); }
        else if (act === "aside-close") { if (window.innerWidth <= 1099) closeMobileReaderDrawers(); else setAsideClosed(true); }
        else if (act === "toc-toggle") { collapseParaOps(); toggleTocPanel(); }
        else if (act === "aside-toggle") {
          var isMob = window.innerWidth <= 1099;
          var asEl = rootEl.querySelector(".lr-aside");
          var isOpenNow = isMob ? !!(asEl && asEl.classList.contains("is-drawer-open")) : !reader.asideClosed;
          if (isOpenNow && reader.wsView === "sentence" && reader.studyTarget && !reader.studyTarget.invalidReason) {
            if (isMob) closeMobileReaderDrawers(); else setAsideClosed(true);
          } else openStudyWorkspace({ autoDefault: true });
        }
        else if (act === "search-toggle") {
          var tb = rootEl.querySelector(".lr-toolbar"), finp = rootEl.querySelector(".lr-find-input");
          if (tb) {
            var willOpen = !tb.classList.contains("is-mfind-open");
            tb.classList.toggle("is-mfind-open", willOpen);
            if (willOpen && finp) setTimeout(function () { finp.focus(); }, 20);
            else if (!willOpen && finp && !finp.value) runReaderSearch("", {});
          }
        }
        else if (act === "font-minus") stepFont(-1);
        else if (act === "font-plus") stepFont(1);
        else if (act === "open-pdf") { openPdfModal(); return; }
        else if (act === "toggle-bm") { toggleBookmarkDoc(reader.docId); return; }
        else if (act === "pref-menu") {
          var menu = rootEl.querySelector("[data-r='pref-menu']");
          if (menu) { menu.hidden = !menu.hidden; b.setAttribute("aria-expanded", menu.hidden ? "false" : "true"); }
        } else if (act === "find-prev") stepReaderFind(-1);
        else if (act === "find-next") stepReaderFind(1);
        else if (act === "find-clear") {
          var inp = rootEl.querySelector(".lr-find-input"); if (inp) inp.value = "";
          var fbox = rootEl.querySelector(".lr-find"); if (fbox) fbox.classList.remove("has-q");
          runReaderSearch("", {});
          if (inp) inp.focus();
        }
        else if (act === "retry-load") {
          var id = reader.docId; reader.docId = null; mountReader(host, id, reader.origin, {});
        }
        return;
      }
      // 旁注角标 / 旁注跳转
      var badge = e.target.closest("[data-hl-idx]");
      if (badge) { focusHighlightCard(Number(badge.getAttribute("data-hl-idx"))); return; }
      var locBtn = e.target.closest("[data-note-goto]");
      if (locBtn && reader.doc) {
        var hi = (reader.doc.highlights || [])[Number(locBtn.getAttribute("data-note-goto"))];
        if (hi) { scrollReaderToPara(hi.secIndex, hi.paraIndex, true); if (window.innerWidth <= 1099) closeMobileReaderDrawers(); }
        return;
      }
      // TOC 项
      var ti = e.target.closest(".lr-toc-item");
      if (ti) {
        var si = Number(ti.getAttribute("data-sec-index"));
        scrollReaderToSec(si, true);
        if (window.innerWidth <= 1099) closeMobileReaderDrawers();
        return;
      }
      // 段落操作条
      var pact = e.target.closest("[data-pact]");
      if (pact && reader.doc) {
        var pair = pact.closest(".lr-pair");
        if (!pair) return;
        var sIdx = Number(pair.getAttribute("data-sec-index")), pIdx = Number(pair.getAttribute("data-para-index"));
        var p = reader.doc.sections[sIdx].paragraphs[pIdx];
        var kind = pact.getAttribute("data-pact");
        if (kind === "more") {
          var willOpen = !pair.classList.contains("is-ops-open");
          collapseParaOps();
          pair.classList.toggle("is-ops-open", willOpen);
          var pmMenu = pair.querySelector(".lr-p-menu");
          if (pmMenu) pmMenu.hidden = !willOpen;
          pact.setAttribute("aria-expanded", willOpen ? "true" : "false");
          e.stopPropagation();
        }
        else if (kind === "speak") { toggleSpeak(p.en, pact); return; }
        else if (kind === "copy" || kind === "copy-en") { collapseParaOps(); copyText(p.en, pact); }
        else if (kind === "copy-zh") { collapseParaOps(); copyText(p.zh, pact); }
        else if (kind === "analyze" || kind === "sent") {
          collapseParaOps();
          openStudyWorkspace({ mode: "sentence", si: sIdx, pi: pIdx, unitIndex: defaultUnitIndexFor(sIdx, pIdx) });
          flashPair(pair);
        }
        else if (kind === "note") {
          openParaNoteEditor(sIdx, pIdx);
        }
        return;
      }
      // 右栏 Tab（兼容遗留 .lr-tab 与下拉 select）
      var tab = e.target.closest(".lr-tab");
      if (tab) { reader.wsView = "materials"; reader.asideTab = tab.getAttribute("data-atab"); renderReaderTabs(); renderReaderAside(); return; }
      var asAct = e.target.closest("[data-ra]");
      if (asAct) {
        var a = asAct.getAttribute("data-ra");
        if (a === "toggle-only-cur") { reader.notesOnlyCur = !reader.notesOnlyCur; renderReaderAside(); }
        else if (a === "show-all-notes") { reader.notesOnlyCur = false; renderReaderAside(); }
        else if (a === "open-brief") { reader.wsView = "materials"; reader.asideTab = (reader.doc && reader.doc.kind === "case") ? "brief" : "intro"; renderReaderTabs(); renderReaderAside(); toggleAsidePanel(true); return; }
        else if (a === "switch-intro") { reader.wsView = "materials"; reader.asideTab = "intro"; renderReaderTabs(); renderReaderAside(); }
        else if (a === "switch-notes") { reader.wsView = "materials"; reader.asideTab = "notes"; renderReaderTabs(); renderReaderAside(); }
        else if (a === "switch-mnotes") { openParaNoteEditor(null, null); }
        else if (a === "add-cur-pnote") {
          var cp = currentTopParaPos();
          openParaNoteEditor(cp.si, cp.pi);
        }
        else if (a === "open-all-terms") { reader.wsView = "materials"; reader.asideTab = "terms"; renderReaderTabs(); renderReaderAside(); toggleAsidePanel(true); }
        else if (a === "term-find") {
          var t = asAct.getAttribute("data-term") || "";
          var inp2 = rootEl.querySelector(".lr-find-input"); if (inp2) inp2.value = t;
          var fb2 = rootEl.querySelector(".lr-find"); if (fb2) fb2.classList.add("has-q");
          runReaderSearch(t, { wholeWord: t.indexOf(" ") < 0, jump: true });
        }
      }
    });

    // 右栏下拉切换（事件委托避免 innerHTML 重绘失效）
    on(rootEl, "change", function (e) {
      var sel = e.target && e.target.closest ? e.target.closest('[data-r="aside-tab-select"]') : null;
      if (sel) { reader.wsView = "materials"; reader.asideTab = sel.value; renderReaderTabs(); renderReaderAside(); }
    });

    // 段落笔记输入：即时写 state + 本地存储（saveState 内部对云端 PUT 做 600ms 防抖），不整栏重绘避免光标跳动
    on(rootEl, "input", function (e) {
      var ta = e.target && e.target.closest ? e.target.closest("textarea[data-pnote-key]") : null;
      if (!ta || !reader || !reader.doc) return;
      var parts = (ta.getAttribute("data-pnote-key") || "").split(":");
      if (parts.length < 3) return;
      var docId2 = parts[0], si2 = Number(parts[1]), pi2 = Number(parts[2]);
      saveParaNote(docId2, si2, pi2, ta.value);
      var card = ta.closest(".lr-pnote-card"), st = card && card.querySelector(".lr-pnote-status");
      if (st) { st.textContent = "已自动保存 · " + new Date().toLocaleTimeString("zh-CN", { hour12: false }); }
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
    on(rootEl.querySelector("[data-r='hl-legal-chk']"), "change", function () {
      state.readerPrefs.hlLegal = !!this.checked; saveState(); syncPrefCheckboxes(); refreshLegalHighlight();
    });
    on(rootEl.querySelector("[data-r='pref-hl-legal']"), "change", function () {
      state.readerPrefs.hlLegal = !!this.checked; saveState(); syncPrefCheckboxes(); refreshLegalHighlight();
    });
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
      var fbox = rootEl.querySelector(".lr-find"); if (fbox) fbox.classList.toggle("has-q", !!val);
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
          if (rt.cmpMode === "custom" || rt.cmpMode === "topic") cmpFilter.cmpMode = rt.cmpMode;
          if (rt.view === "clauses" && rt.topicId && rt.cmpMode !== "custom") { cmpFilter.topicId = rt.topicId; cmpFilter.scope = "current"; cmpFilter.cmpMode = "topic"; go("clauses", { topic: rt.topicId }); return; }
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
  function collapseParaOps() {
    if (!reader || !reader.rootEl) return;
    $$(".lr-pair.is-ops-open", reader.rootEl).forEach(function (p) { p.classList.remove("is-ops-open"); });
    $$(".lr-p-menu", reader.rootEl).forEach(function (m) { m.hidden = true; });
    $$(".lr-p-more", reader.rootEl).forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }
  function currentTopParaPos() {
    if (!reader || !reader.rootEl) return { si: reader && reader.secCur || 0, pi: 0 };
    var sc = reader.rootEl.querySelector("[data-r='scroll']");
    var sTop = sc ? sc.getBoundingClientRect().top : 0, best = { si: reader.secCur || 0, pi: 0 };
    var pairs = $$(".lr-pair", reader.rootEl);
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i].getBoundingClientRect().top - sTop <= 90) {
        best = { si: Number(pairs[i].getAttribute("data-sec-index")) || 0, pi: Number(pairs[i].getAttribute("data-para-index")) || 0 };
      } else break;
    }
    return best;
  }
  function openParaNoteEditor(si, pi) {
    if (!reader || !reader.doc) return;
    if (si == null || pi == null) { var cp = currentTopParaPos(); si = cp.si; pi = cp.pi; }
    si = Number(si) || 0; pi = Number(pi) || 0;
    reader.noteFocusKey = paraNoteKey(reader.doc.id, si, pi);
    reader.wsView = "materials";
    reader.asideTab = "mnotes";
    renderReaderTabs();
    renderReaderAside();
    toggleAsidePanel(true);
    setTimeout(function () {
      if (!reader || !reader.rootEl) return;
      var ta = reader.rootEl.querySelector('textarea[data-pnote-key="' + reader.noteFocusKey + '"]');
      if (ta) {
        ta.focus();
        try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) {}
        var card = ta.closest(".lr-pnote-card");
        if (card && card.scrollIntoView) card.scrollIntoView({ block: "nearest" });
      }
    }, 40);
  }
  function updateReaderBackdrop(open) {
    if (!reader || !reader.host) return;
    var bd = reader.host.querySelector("[data-r='backdrop']"); if (bd) bd.hidden = !open;
  }

  function applyFontPref() {
    if (!reader || !reader.rootEl) return;
    var size = state.readerPrefs.fontSize || 16;
    var idx = FONT_STEPS.indexOf(size); if (idx < 0) { size = 16; idx = 2; }
    var lh = Number(state.readerPrefs.lineHeight) || 1.85;
    if ([1.65, 1.85, 2.1].indexOf(lh) < 0) lh = 1.85;
    reader.rootEl.style.setProperty("--lr-en-size", size + "px");
    reader.rootEl.style.setProperty("--lr-zh-size", Math.max(13, Math.round(size * 0.88)) + "px");
    reader.rootEl.style.setProperty("--lr-en-lh", String(lh));
    reader.rootEl.style.setProperty("--lr-zh-lh", String(lh));
    var val = reader.rootEl.querySelector("[data-r='font-val']"); if (val) val.textContent = size;
    $$(".lr-lh-btn", reader.rootEl).forEach(function (b) {
      var onNow = Number(b.getAttribute("data-lh")) === lh;
      b.classList.toggle("active", onNow);
      b.setAttribute("aria-pressed", onNow ? "true" : "false");
    });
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
    if (r("hl-legal-chk")) r("hl-legal-chk").checked = !(state.readerPrefs && state.readerPrefs.hlLegal === false);
    if (r("pref-hl-legal")) r("pref-hl-legal").checked = !(state.readerPrefs && state.readerPrefs.hlLegal === false);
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
    var allKts = arr(doc.keyTerms).map(function (t) { return typeof t === "string" ? t : (t && t.term); }).filter(Boolean);
    var kts = allKts.slice(0, 10);
    var srcLabel = docVerifyText(doc) || String(doc.source || "官方来源").slice(0, 36);
    var srcHtml = safeUrl(doc.sourceUrl)
      ? '<a class="lr-url" href="' + esc(safeUrl(doc.sourceUrl)) + '" target="_blank" rel="noopener noreferrer" title="' + esc(srcLabel) + '">' + esc(srcLabel) + ' ↗</a>'
      : '<span>' + esc(srcLabel) + '</span>';
    var metaLine = '<div class="lrh-meta-line">' + srcHtml +
      (doc.kind === "case" && doc.subtitle ? '<span class="lrh-sep">·</span><span class="lrh-case-court" title="' + esc(doc.subtitle) + '">' + esc(doc.subtitle) + '</span>' : '') +
      '<span class="lrh-sep">·</span><span>' + esc(doc.jurisdiction || "—") + '</span>' +
      '<span class="lrh-sep">·</span><span>' + esc(KIND_ZH[doc.kind] || doc.kind || "文献") + '</span>' +
      '<span class="lrh-sep">·</span><span>' + esc(doc.year || "—") + '</span>' +
      (doc.wordCount ? '<span class="lrh-sep">·</span><span>约 ' + fmtNum(doc.wordCount) + ' 词</span>' : '') +
      '<span class="lrh-head-links">' +
        '<button type="button" class="lr-meta-link lr-bm-link" data-ract="toggle-bm" data-r="bm-btn" aria-pressed="false">☆ 收藏</button>' +
        '<button type="button" class="lr-meta-link" data-ract="open-pdf">PDF 原件</button>' +
      '</span></div>';
    var html = metaLine +
      '<h1 class="lr-title-en">' + esc(doc.title) + '</h1>' +
      (doc.titleZh ? '<div class="lr-title-zh">' + esc(doc.titleZh) + '</div>' : '');
    if (doc.introZh || kts.length) {
      html += '<details class="lrh-intro-fold"><summary>导读与核心术语' + (kts.length ? '（' + allKts.length + '）' : '') + '</summary><div class="lrh-intro-body">' +
        (doc.introZh ? '<p class="lrh-intro-p">' + esc(doc.introZh) + '</p>' : '') +
        (doc.zhSource ? '<p class="lr-zhsource-line">中文文本说明：' + esc(doc.zhSource) + '</p>' : '') +
        (kts.length ? '<div class="kt-cloud lrh-kt-box">' +
          kts.map(function (s) { return '<button type="button" class="kt-chip" data-kt="' + esc(s) + '">' + esc(s) + '</button>'; }).join("") +
          (allKts.length > 10 ? '<button type="button" class="lr-link-btn lrh-more-kt" data-ra="open-all-terms">全部 ' + allKts.length + ' 个术语 →</button>' : "") +
          '</div>' : '') +
        '</div></details>';
    }
    setHTML("[data-r='doc-head']", html, reader.rootEl);
    syncReaderBookmarkBtn();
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
      reader.wsView = "materials";
      reader.asideTab = (doc.kind === "case") ? "brief" : "intro";
      renderReaderTabs(); renderReaderAside();
      toggleAsidePanel(true);
      var ab = reader.rootEl.querySelector("[data-r='aside-body']"); if (ab) ab.scrollTop = 0;
    });
  }

  function renderReaderBody() {
    stopSpeakAll();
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
        html += '<div class="lr-pair' + (hIdxs.length ? " has-hl" : "") + (hasActiveParaNote(doc.id, si, pi) ? " has-pnote" : "") + '" id="lr-p-' + si + '-' + pi + '" data-doc-id="' + esc(doc.id) + '" data-sec-index="' + si + '" data-para-index="' + pi + '" data-sec="' + si + '" data-para="' + pi + '">' +
          '<div class="lr-p-ops"><button type="button" data-pact="speak" title="英式人声朗读本段（播放中再点一次停止）">▶ 朗读</button><button type="button" data-pact="note"' + (hasActiveParaNote(doc.id, si, pi) ? ' class="is-has-note"' : '') + ' title="记录/查看本段笔记">✎ 笔记</button><button type="button" data-pact="analyze" class="la-pact-link" title="在学习分析工作区中分析本段">学习分析</button><button type="button" class="lr-p-more" data-pact="more" aria-expanded="false" aria-controls="pm-' + si + '-' + pi + '" aria-label="更多段落操作">⋯</button></div>' +
          '<div class="lr-p-menu" data-r="p-menu" id="pm-' + si + '-' + pi + '" hidden><button type="button" data-pact="copy" data-fallback-pact="copy-en" title="复制本段英文原文">复制原文</button><button type="button" data-pact="copy-zh" title="复制本段中文译文">复制译文</button></div>' +
          '<div class="lr-en" data-doc-id="' + esc(doc.id) + '" data-sec-index="' + si + '" data-para-index="' + pi + '"><span class="lr-p-tag-en">第 ' + (pi + 1) + ' 段 EN</span>' + tokenizeHTML(p.en) + badges + '<button type="button" class="lr-pnote-mark" data-note-mark="1"' + (hasActiveParaNote(doc.id, si, pi) ? '' : ' hidden') + ' title="本段有我的笔记，点击查看/编辑">✎ 笔记</button></div>' +
          '<div class="lr-zh"><span class="lr-p-tag-zh">译文 · 第 ' + (pi + 1) + ' 段</span>' + esc(p.zh || "") + '</div></div>';
      });
      html += '</section>';
    });
    setHTML("[data-r='body']", html, reader.rootEl);
    refreshLegalHighlight();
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
      scheduleDocProgress();
      if (reader.wsView === "materials" && reader.asideTab === "notes" && (reader.notesOnlyCur || !document.contains(document.activeElement))) {
        // 仅更新列表（保持右栏滚动若用户未主动切节）
        renderReaderAside(true);
      }
    }
  }

  function scrollReaderToSec(si, flash) {
    if (!reader || !reader.rootEl) return false;
    var sc = reader.rootEl.querySelector("[data-r='scroll']"), sec = $("#lr-sec-" + si, reader.rootEl);
    if (!sc || !sec) return false;
    var y = sec.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 12;
    sc.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
    reader.secCur = si;
    reader.lastPara = { si: si, pi: 0 };
    $$(".lr-toc-item", reader.rootEl).forEach(function (t) { t.classList.toggle("is-active", Number(t.getAttribute("data-sec-index")) === si); });
    if (flash) { var h = sec.querySelector(".lr-sec-head"); if (h) flashPair(h); }
    if (reader.wsView === "materials" && reader.asideTab === "notes") renderReaderAside(true);
    scheduleDocProgress();
    return true;
  }
  function scrollReaderToPara(si, pi, flash, instant) {
    if (!reader || !reader.rootEl) return false;
    si = Number(si) || 0; pi = pi != null ? Number(pi) : null;
    var sc = reader.rootEl.querySelector("[data-r='scroll']");
    var target = (pi != null && si != null) ? $("#lr-p-" + si + "-" + pi, reader.rootEl) : null;
    if (!target && si != null) target = $("#lr-sec-" + si, reader.rootEl);
    if (!target || !sc) { if (!instant) toast("未找到对应段落位置"); return false; }
    var y = target.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 20;
    if (instant) sc.scrollTop = Math.max(0, y);
    else sc.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
    if (pi != null && target.classList.contains("lr-pair")) {
      $$(".lr-pair.is-current-p", reader.rootEl).forEach(function (el) { el.classList.remove("is-current-p"); });
      target.classList.add("is-current-p");
      reader.lastPara = { si: si, pi: pi };
    }
    reader.secCur = si;
    $$(".lr-toc-item", reader.rootEl).forEach(function (t) { t.classList.toggle("is-active", Number(t.getAttribute("data-sec-index")) === si); });
    if (flash) flashPair(target);
    scheduleDocProgress();
    return true;
  }
  function flashPair(el) {
    el.classList.remove("is-flash"); void el.offsetWidth; el.classList.add("is-flash");
    setTimeout(function () { el.classList.remove("is-flash"); }, 1850);
  }
  function consumePendingLoc(docId) {
    try {
      var raw = sessionStorage.getItem("legalease_pending_loc");
      if (!raw) return false;
      var loc = JSON.parse(raw);
      if (!loc || loc.docId !== docId) return false;
      sessionStorage.removeItem("legalease_pending_loc");
      if (reader) reader._restoredProgress = true;
      setTimeout(function () {
        if (reader && reader.docId === docId) {
          if (loc.secIndex != null) scrollReaderToPara(loc.secIndex, loc.paraIndex, true, true);
          else scrollReaderToSec(0, true);
        }
      }, 40);
      return true;
    } catch (e) { return false; }
  }
  function restoreDocProgress(docId) {
    if (!reader || reader._restoredProgress || !state.docProgress) return false;
    var prog = state.docProgress[docId];
    if (!prog) return false;
    reader._restoredProgress = true;
    var sc = reader.rootEl && reader.rootEl.querySelector("[data-r='scroll']");
    if (!sc) return false;
    var done = false;
    if (prog.lastPara && prog.lastPara.si != null) {
      done = scrollReaderToPara(Number(prog.lastPara.si) || 0, Number(prog.lastPara.pi) || 0, false, true);
    }
    if (!done) {
      var ratio = prog.scrollRatio != null ? Number(prog.scrollRatio) : (Number(prog.pct || 0) / 100);
      if (ratio > 0.01 && ratio <= 1) {
        var maxTop = Math.max(0, sc.scrollHeight - sc.clientHeight);
        sc.scrollTop = Math.min(maxTop, ratio * maxTop);
        done = true;
      }
    }
    if (done) updateReaderScrollSpy();
    return done;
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

  function materialTabsForDoc(doc) {
    var base = [["notes", "本节解析"], ["mnotes", "我的笔记"], ["intro", "导读"], ["terms", "核心术语"], ["sents", "句子收藏"], ["saved", "生词"]];
    if (doc && doc.kind === "case") return [["brief", "Brief 五要素分析"], ["judicial", "司法表达与术语"], ["briefquiz", "Brief 填空练习"]].concat(base);
    return base;
  }
  function normalizeMaterialTab(doc) {
    var tabs = materialTabsForDoc(doc), ok = tabs.some(function (t) { return t[0] === reader.asideTab; });
    if (!ok) reader.asideTab = tabs[0][0];
    return tabs;
  }

  function renderReaderTabs() {
    if (!reader || !reader.rootEl) return;
    var tabs = normalizeMaterialTab(reader.doc);
    if (!reader.wsView || ["sentence", "sents", "materials"].indexOf(reader.wsView) < 0) reader.wsView = "sentence";
    var as = reader.rootEl.querySelector(".lr-aside");
    if (as) { as.setAttribute("data-la-view", reader.wsView); if (as.hasAttribute("data-la-tab")) as.removeAttribute("data-la-tab"); }
    setHTML("[data-r='tabs']", '<div class="la-tabs-row"><div class="la-seg" role="tablist" aria-label="学习分析面板">' +
      '<button type="button" class="la-seg-btn" role="tab" data-la-tab="sentence">句子精读</button>' +
      '<button type="button" class="la-seg-btn" role="tab" data-la-tab="sents">本段句子</button>' +
      '<button type="button" class="la-seg-btn" role="tab" data-la-tab="materials">资料与笔记</button>' +
      '</div><button type="button" class="lr-aside-close" data-ract="aside-close" title="收起面板" aria-label="收起面板">×</button></div>', reader.rootEl);
    $$(".la-seg-btn[data-la-tab]", reader.rootEl).forEach(function (b) {
      var on = b.getAttribute("data-la-tab") === reader.wsView;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var sel = reader.rootEl.querySelector('select[data-r="aside-tab-select"]');
    if (sel) {
      sel.innerHTML = tabs.map(function (t) {
        return '<option value="' + esc(t[0]) + '"' + (reader.asideTab === t[0] ? " selected" : "") + '>' + esc(t[1]) + '</option>';
      }).join("");
      sel.value = reader.asideTab;
    }
  }

  function materialBodyHTML(doc) {
    var html = "";
    if (reader.asideTab === "judicial") {
      html += renderJudicialHTML(doc);
    } else if (reader.asideTab === "briefquiz") {
      html += briefClozeHTML(doc);
    } else if (reader.asideTab === "brief") {
      if (doc.kind === "case") { return renderBriefV3HTML(doc); }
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
        '<dl class="lr-meta-dl"><dt>法域/准据法</dt><dd>' + esc(doc.jurisdiction || "—") + '</dd><dt>年份</dt><dd>' + esc(doc.year || "—") + '</dd><dt>当事人/机构</dt><dd>' + esc(doc.subtitle || "—") + '</dd><dt>难度</dt><dd>' + esc(doc.level || "—") + '</dd><dt>篇幅</dt><dd>' + fmtNum(doc.wordCount) + ' 词 · ' + (doc.sections || []).length + ' 节</dd><dt>中文文本</dt><dd>' + esc(doc.zhSource || "—") + '</dd>' + (docVerifyText(doc) ? '<dt>核验状态</dt><dd>' + esc(docVerifyText(doc)) + '</dd>' : "") + '<dt>来源</dt><dd>' + esc(doc.source || "—") + ' ' + (safeUrl(doc.sourceUrl) ? urlHTML(doc.sourceUrl, "lr-url", "官方原文 ↗") : "") + '</dd></dl>' +
        '</div>';

      html += '<div class="lr-aside-pad" style="padding-top:0" data-topics-mount="1"></div>';
    } else if (reader.asideTab === "mnotes") {
      var myNotes = activeParaNotesForDoc(doc.id);
      // 刚点「✎ 笔记」的段落若尚无笔记，先渲染一个可输入的新笔记编辑框并聚焦
      if (reader.noteFocusKey && reader.noteFocusKey.indexOf(doc.id + ":") === 0 &&
          !myNotes.some(function (x) { return x.key === reader.noteFocusKey; })) {
        var nfParts = reader.noteFocusKey.slice(doc.id.length + 1).split(":");
        myNotes.push({ key: reader.noteFocusKey, si: Number(nfParts[0]) || 0, pi: Number(nfParts[1]) || 0, note: { text: "", updatedAt: Date.now() } });
        myNotes.sort(function (a, b) { return a.si - b.si || a.pi - b.pi; });
      }
      html += '<div class="lr-aside-sec-head"><span>本篇我的笔记 (' + activeParaNotesForDoc(doc.id).length + ')</span><button type="button" class="lr-link-btn" data-ra="add-cur-pnote">+ 当前段笔记</button></div>';
      if (myNotes.length) {
        html += '<div class="lr-pnote-list">' + myNotes.map(function (it) {
          var s3 = (doc.sections || [])[it.si] || {}, p3 = (s3.paragraphs || [])[it.pi] || {};
          var snip = String(p3.en || ""); if (snip.length > 80) snip = snip.slice(0, 80) + "…";
          var focus = it.key === reader.noteFocusKey;
          var ts = it.note.updatedAt ? new Date(it.note.updatedAt).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }) : "";
          return '<div class="lr-pnote-card' + (focus ? " is-focus" : "") + '" data-pnote-card="' + esc(it.key) + '">' +
            '<div class="lr-pnote-head"><span>Sec. ' + esc(s3.num || (it.si + 1)) + ' · 第 ' + (it.pi + 1) + ' 段</span><span class="lr-pnote-ts">' + esc(ts) + '</span></div>' +
            (snip ? '<div class="lr-pnote-quote">' + esc(snip) + '</div>' : "") +
            '<textarea class="lr-pnote-ta" rows="3" data-pnote-key="' + esc(it.key) + '" placeholder="记录这一段的法律含义、翻译要点或疑问…">' + esc(it.note.text) + '</textarea>' +
            '<div class="lr-pnote-foot"><span class="lr-pnote-status">自动保存并同步</span><span class="lr-pnote-ops"><button type="button" class="lr-link-btn" data-pnote-loc="' + it.si + '" data-pnote-pi="' + it.pi + '">定位</button><button type="button" class="lr-link-btn danger" data-pnote-del="' + esc(it.key) + '">删除</button></span></div>' +
            '</div>';
        }).join("") + '</div>';
      } else {
        html += '<div class="lr-aside-pad"><p>还没有本篇段落笔记。将鼠标移到正文段落右上角点「✎ 笔记」，或点下方按钮为当前段写笔记；输入后自动保存并随账号云同步。</p>' +
          '<button type="button" class="btn-outline btn-sm" data-ra="add-cur-pnote">为当前段写第一条笔记</button></div>';
      }
    } else if (reader.asideTab === "sents") {
      var sbList = activeSentBookmarks();
      html += '<div class="lr-aside-sec-head"><span>句子收藏 (' + sbList.length + ')</span><span style="font-size:11px">同步至生词本「句子」</span></div>';
      if (sbList.length) {
        html += sbList.map(function (b) {
          return '<div class="lr-sb-card" data-sb-card="' + esc(b.id) + '">' +
            '<div class="lr-sb-en lr-en" data-dict-scope="1">' + tokenizeHTML(b.text) + '</div>' +
            (b.zh ? '<div class="lr-sb-zh">' + esc(b.zh) + '</div>' : "") +
            '<div class="lr-sb-src">' + esc(b.docId) + (b.docTitle ? ' · ' + esc(String(b.docTitle).slice(0, 24)) : '') + ' · Sec.' + esc(b.secIndex) + ' 第' + (Number(b.paraIndex) + 1) + '段</div>' +
            '<div class="lr-sb-ops"><button type="button" class="lr-link-btn" data-sb-goto="' + esc(b.id) + '">定位原文 →</button><button type="button" class="lr-link-btn" data-sb-speak="' + esc(b.id) + '">朗读</button><button type="button" class="lr-link-btn danger" data-sb-del="' + esc(b.id) + '">删除</button></div>' +
          '</div>';
        }).join("");
      } else {
        html += '<div class="lr-aside-pad"><p>还没有收藏的句子。在「学习分析」顶部目标卡上点「☆ 收藏」，或划选正文文字后点浮动工具条的「收藏句子」。</p></div>';
      }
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
          '<div class="lr-note-top"><div><div class="lr-note-loc">' + esc(s2.num ? "Sec. " + s2.num : "Section " + (Number(h.secIndex) + 1)) + '</div><button type="button" class="lr-note-label lr-note-label-btn" data-note-goto="' + o.i + '" title="点击定位到原文对应段落">' + esc(h.label || "") + (tZh ? ' <em>' + esc(tZh) + '</em>' : "") + '</button></div></div>' +
          (quote ? '<div class="lr-note-quote">' + esc(quote) + '</div>' : "") +
          '<p class="lr-note-point">' + esc(h.pointZh || "") + '</p></div>';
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


    return html;
  }

  function bindMaterialAsideExtras(mb) {
    var doc = reader.doc;
    refreshSentBmCardButtons();
    var tm = mb.querySelector("[data-topics-mount]");
    if (tm) {
      if (arr(doc.topics).length) {
        tm.innerHTML = '<div class="dict-pop__label">涉及法律主题（点击到比较台核对）</div>' +
          arr(doc.topics).map(function (tid) {
            return '<button type="button" class="lr-topic-link" data-topic-goto="' + esc(tid) + '">' + esc(TOPIC_ZH[tid] || tid) + ' · 在条款比较台查看 →</button>';
          }).join("");
      } else tm.remove();
    }
    $$("[data-topic-goto]", mb).forEach(function (b) {
      b.addEventListener("click", function () {
        var tid = b.getAttribute("data-topic-goto");
        cmpFilter.topicId = tid; cmpFilter.scope = "current"; cmpFilter.q = "";
        go("clauses", { topic: tid });
      });
    });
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
    var ab = reader.rootEl.querySelector("[data-r='aside-body']"); if (!ab) return;
    var prevTop = ab.scrollTop;
    if (!reader.wsView || ["sentence", "sents", "materials"].indexOf(reader.wsView) < 0) reader.wsView = "sentence";
    var as = reader.rootEl.querySelector(".lr-aside");
    if (as) as.setAttribute("data-la-view", reader.wsView);
    $$(".la-seg-btn[data-la-tab]", reader.rootEl).forEach(function (b) {
      var on = b.getAttribute("data-la-tab") === reader.wsView;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var map = { sentence: "sentence", sents: "sents", materials: "materials" };
    Object.keys(map).forEach(function (k) {
      var pane = reader.rootEl.querySelector('.la-pane[data-la-pane="' + k + '"]');
      if (pane) pane.hidden = reader.wsView !== map[k];
    });

    var mb = reader.rootEl.querySelector("[data-la-material-body]");
    if (mb) {
      if (reader.wsView === "materials") {
        normalizeMaterialTab(reader.doc);
        var sig = reader.doc.id + "|" + reader.asideTab + "|" + reader.secCur + "|" + (reader.notesOnlyCur ? "1" : "0") + "|" + (reader.noteFocusKey || "");
        if (mb.dataset.renderedFor !== sig || !fromScroll) {
          mb.innerHTML = materialBodyHTML(reader.doc);
          mb.dataset.renderedFor = sig;
          bindMaterialAsideExtras(mb);
        }
      } else if (mb.dataset.renderedFor) {
        // 离开资料视图时清空其内部旧按钮（如 Brief 的 AI 按钮），确保 .lr-aside 内 AI 选择器唯一；笔记已实时入 state 不丢
        mb.innerHTML = "";
        mb.dataset.renderedFor = "";
      }
    }

    renderLaSentencePane(fromScroll);
    if (reader.wsView === "sents") renderLaSentsPane();
    if (fromScroll) ab.scrollTop = prevTop;
  }

  function renderReaderTermsIfOpen() {
    if (reader && reader.rootEl && reader.wsView === "materials" && reader.asideTab === "terms") renderReaderAside(true);
  }

  // ==================== Phase 3 Task 1：统一学习分析工作区（内存态，不进 state/localStorage） ====================
  var LA_PANE1_SKELETON =
    '<section class="la-target" data-la-target hidden>' +
      '<div class="la-target-top"><span class="la-target-loc"></span><span class="la-target-type">完整句</span></div>' +
      '<p class="la-target-text lr-en" data-la-target-text data-dict-scope="1"></p>' +
      '<div class="la-target-foot"><div class="la-target-actions">' +
        '<button type="button" class="la-link" data-la-act="locate">定位原文</button>' +
        '<button type="button" class="la-link" data-la-act="bookmark">☆ 收藏</button>' +
        '<button type="button" class="la-link" data-la-act="expand-target" hidden>展开全文</button>' +
        '<button type="button" class="la-link" data-la-speak-target="1">朗读</button>' +
      '</div><div class="la-sent-step" aria-label="同段句子步进">' +
        '<button type="button" class="la-step-btn" data-la-step="-1" aria-label="上一句">‹</button>' +
        '<span class="la-step-count"></span>' +
        '<button type="button" class="la-step-btn" data-la-step="1" aria-label="下一句">›</button>' +
      '</div></div>' +
    '</section>' +
    '<div class="la-empty" data-la-empty>' +
      '<p class="la-empty-title">请先选择完整的英文句子或片段</p>' +
      '<p class="la-empty-desc">可点段落右上角「学习分析」，或直接划选英文句子与片段开始精读。</p>' +
      '<div class="la-empty-ops"><button type="button" class="btn-solid la-empty-btn" data-la-act="analyze-current-para">分析当前段</button><button type="button" class="la-link" data-la-act="next-valid-sentence">查看最近完整句 →</button></div>' +
    '</div>' +
    '<div class="la-six-dim" data-la-six-dim data-la-source-view="local" hidden></div>' +
    '<footer class="la-ai-zone" data-la-ai="1" hidden>' +
      '<p class="la-ai-status" data-la-ai-status>本地规则精读 · 未调用云端模型</p>' +
      '<div class="la-ai-actions"><button type="button" class="btn-solid la-ai-primary" data-ai-run="close_reading">云端模型辅助精读</button><button type="button" class="la-link la-ai-settings" data-ai-open-settings="1">AI 设置</button></div>' +
      '<div class="la-ai-source" data-la-ai-source hidden><button type="button" class="la-source-btn" data-la-source="cloud">云端结果</button><button type="button" class="la-source-btn is-active" data-la-source="local">本地规则</button></div>' +
      '<div class="la-ai-feedback" data-la-ai-feedback></div>' +
    '</footer>';

  function secMetaFor(doc, si) {
    var sec = (doc && doc.sections && doc.sections[si]) || {};
    return { num: sec.num != null && sec.num !== "" ? String(sec.num) : "", headingEn: sec.headingEn || "" };
  }
  function paraExtract(si, pi) {
    si = Number(si) || 0; pi = Number(pi) || 0;
    if (!reader._paraExtractCache) reader._paraExtractCache = {};
    var ck = si + ":" + pi;
    if (reader._paraExtractCache[ck]) return reader._paraExtractCache[ck];
    var p = (reader.doc.sections[si] && reader.doc.sections[si].paragraphs || [])[pi] || {};
    var res = null;
    if (window.LESentenceExtract && typeof window.LESentenceExtract.extractParagraph === "function") {
      try { res = window.LESentenceExtract.extractParagraph(p, secMetaFor(reader.doc, si)); } catch (e) { res = null; }
    }
    if (!res) {
      var list = splitSentencesPlain(p.en || "").map(function (s, i) {
        var pos = p.en.indexOf(s);
        return { text: s, zh: "", start: pos, end: pos >= 0 ? pos + s.length : -1, paired: false, kind: "sentence", contextLabel: "" };
      });
      res = { contextLabel: "", strippedPrefix: "", bodyText: String(p.en || ""), paraZh: p.zh || "", nonSentenceReason: "", units: list };
    }
    reader._paraExtractCache[ck] = res;
    return res;
  }
  function sentUnitsOf(si, pi) {
    return paraExtract(si, pi).units.filter(function (u) { return u.kind === "sentence"; });
  }
  function studyTargetKey(t) {
    if (!t || !t.text) return "";
    return (t.docId || (reader && reader.doc ? reader.doc.id : "")) + "|" + normLS(t.text) + "|" + (t.targetKind || "sentence");
  }
  function targetRenderKey(t) {
    if (!t) return "EMPTY";
    if (t.invalidReason) return "INVALID|" + t.invalidReason + "|" + t.si + "|" + t.pi;
    return studyTargetKey(t);
  }
  function laHlKeyFor(t) {
    return t.docId + ":" + t.si + ":" + t.pi + ":" + (t.start >= 0 ? t.start : String(t.text || "").slice(0, 30));
  }
  function laWordCount(s) {
    if (window.LESentenceExtract && window.LESentenceExtract.countEnglishWords) return window.LESentenceExtract.countEnglishWords(s);
    return (String(s || "").match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || []).length;
  }
  function makeEmptyTarget(si, pi, reason) {
    if (si == null || pi == null || isNaN(Number(si)) || isNaN(Number(pi))) {
      var cp = currentTopParaPos(); si = cp.si; pi = cp.pi;
    }
    si = Number(si) || 0; pi = Number(pi) || 0;
    var p = (reader.doc.sections[si] && reader.doc.sections[si].paragraphs || [])[pi] || {};
    var list = sentUnitsOf(si, pi);
    var ext = paraExtract(si, pi);
    return { docId: reader.doc.id, si: si, pi: pi, text: "", contextLabel: ext.contextLabel || "", zh: "", paraZh: p.zh || "",
      targetKind: "sentence", start: -1, end: -1, unitIndex: -1, totalSentences: list.length, invalidReason: reason || "empty" };
  }
  function makeSentenceTarget(si, pi, unitIdx) {
    si = Number(si) || 0; pi = Number(pi) || 0;
    var list = sentUnitsOf(si, pi);
    if (!list.length) return makeEmptyTarget(si, pi, "non_sentence");
    var idx = Math.max(0, Math.min(list.length - 1, Number(unitIdx) || 0));
    var u = list[idx], ext = paraExtract(si, pi);
    var p = reader.doc.sections[si].paragraphs[pi];
    return { docId: reader.doc.id, si: si, pi: pi, text: u.text, contextLabel: u.contextLabel || ext.contextLabel || "",
      zh: u.paired ? (u.zh || "") : "", paraZh: (p && p.zh) || "", targetKind: "sentence", start: u.start, end: u.end,
      unitIndex: idx, totalSentences: list.length, invalidReason: "" };
  }
  function defaultUnitIndexFor(si, pi) {
    var t = reader && reader.studyTarget;
    if (t && !t.invalidReason && Number(t.si) === Number(si) && Number(t.pi) === Number(pi) && t.unitIndex >= 0) return t.unitIndex;
    return 0;
  }

  function findNearestSentencePara(fromSi, fromPi) {
    var flat = [];
    (reader.doc.sections || []).forEach(function (s, si) {
      (s.paragraphs || []).forEach(function (p, pi) { flat.push({ si: si, pi: pi }); });
    });
    if (!flat.length) return null;
    var startIdx = 0;
    for (var i = 0; i < flat.length; i++) if (flat[i].si === Number(fromSi) && flat[i].pi === Number(fromPi)) { startIdx = i; break; }
    for (var k = 0; k < flat.length; k++) {
      var f = flat[(startIdx + k) % flat.length];
      if (sentUnitsOf(f.si, f.pi).length > 0) return f;
    }
    return null;
  }

  function openStudyWorkspace(opts) {
    if (!reader || !reader.doc || !reader.rootEl) return;
    opts = opts || {};
    var prevRenderKey = reader._studyTargetKey || (reader.studyTarget ? targetRenderKey(reader.studyTarget) : "");
    var t = null;
    if (opts.autoDefault) {
      if (reader.studyTarget && !reader.studyTarget.invalidReason && reader.studyTarget.docId === reader.doc.id) {
        t = reader.studyTarget;
      } else {
        var cp = currentTopParaPos(), near = findNearestSentencePara(cp.si, cp.pi);
        if (near) {
          reader.sentSecIdx = near.si; reader.sentParaIdx = near.pi;
          reader._sentListSi = near.si; reader._sentListPi = near.pi;
          t = makeSentenceTarget(near.si, near.pi, 0);
        } else t = makeEmptyTarget(cp.si, cp.pi, "no_target");
      }
    } else if (opts.mode === "sentence") {
      t = makeSentenceTarget(opts.si, opts.pi, opts.unitIndex);
      reader.sentSecIdx = Number(opts.si) || 0; reader.sentParaIdx = Number(opts.pi) || 0;
      reader._sentListSi = t.si; reader._sentListPi = t.pi;
    } else if (opts.mode === "fragment") {
      var txt = String(opts.text || "").trim();
      var SE = window.LESentenceExtract;
      var valid = SE ? SE.isValidAnalysisTarget(txt, "fragment") : !!txt;
      if (!valid) {
        t = makeEmptyTarget(opts.si, opts.pi, "bare_label");
      } else {
        var siF = opts.si != null ? Number(opts.si) : currentTopParaPos().si;
        var piF = opts.pi != null ? Number(opts.pi) : currentTopParaPos().pi;
        var unitsF = sentUnitsOf(siF, piF), mIdx = -1, nF = normLS(txt);
        unitsF.forEach(function (u, i) { if (mIdx < 0 && normLS(u.text) === nF) mIdx = i; });
        if (mIdx >= 0) t = makeSentenceTarget(siF, piF, mIdx);
        else {
          var pF = reader.doc.sections[siF].paragraphs[piF], extF = paraExtract(siF, piF);
          var stF = opts.start != null && Number(opts.start) >= 0 ? Number(opts.start) : pF.en.indexOf(txt);
          if (stF < 0) stF = -1;
          var enF = opts.end != null && Number(opts.end) > stF ? Number(opts.end) : (stF >= 0 ? stF + txt.length : -1);
          t = { docId: reader.doc.id, si: siF, pi: piF, text: txt, contextLabel: extF.contextLabel || "", zh: opts.zh || "",
            paraZh: pF.zh || "", targetKind: "fragment", start: stF, end: enF, unitIndex: -1, totalSentences: unitsF.length, invalidReason: "" };
        }
        if (!t.invalidReason) { reader._sentListSi = t.si; reader._sentListPi = t.pi; }
      }
    } else if (opts.mode === "paragraph") {
      var siP = Number(opts.si) || 0, piP = Number(opts.pi) || 0;
      var extP = paraExtract(siP, piP), bodyP = extP.bodyText || "";
      if (laWordCount(bodyP) < 3) {
        t = makeEmptyTarget(siP, piP, "non_sentence");
      } else {
        var pP = reader.doc.sections[siP].paragraphs[piP], stP = pP.en.indexOf(bodyP);
        t = { docId: reader.doc.id, si: siP, pi: piP, text: bodyP, contextLabel: extP.contextLabel || "", zh: "",
          paraZh: pP.zh || "", targetKind: "paragraph", start: stP >= 0 ? stP : -1, end: stP >= 0 ? stP + bodyP.length : -1,
          unitIndex: -1, totalSentences: sentUnitsOf(siP, piP).length, invalidReason: "" };
        reader.sentSecIdx = siP; reader.sentParaIdx = piP; reader._sentListSi = siP; reader._sentListPi = piP;
      }
    } else {
      t = makeEmptyTarget(opts.si != null ? opts.si : null, opts.pi != null ? opts.pi : null, opts.reason || "empty");
    }

    var newRenderKey = targetRenderKey(t), ck = studyTargetKey(t);
    if (newRenderKey !== prevRenderKey) {
      if (!ck || !reader.cloudStudyCache[ck]) reader.laAiSource = "local";
      else if (opts.mode !== "sentence") reader.laAiSource = "cloud";
    }
    reader.studyTarget = t;
    reader._studyTargetKey = newRenderKey;
    reader.customSent = null;
    reader.wsView = "sentence";
    normalizeMaterialTab(reader.doc);
    renderReaderTabs();
    renderReaderAside();
    toggleAsidePanel(true);
    setTimeout(function () {
      if (!reader || !reader.rootEl) return;
      var ab = reader.rootEl.querySelector("[data-r='aside-body']");
      if (ab) ab.scrollTop = 0;
    }, 30);
  }

  function laStepAvailability(t) {
    var list = (t && t.si != null) ? sentUnitsOf(t.si, t.pi) : [];
    if (!list.length) return { prev: true, next: true };
    if (t.unitIndex >= 0) return { prev: t.unitIndex <= 0, next: t.unitIndex >= list.length - 1 };
    var st = t.start >= 0 ? t.start : 0;
    var nextExists = list.some(function (u) { return u.start > st; });
    var prevExists = list.some(function (u) { return u.start < st; });
    return { prev: !prevExists, next: !nextExists };
  }

  function stepStudyTarget(dir) {
    var t = reader && reader.studyTarget;
    if (!t || t.si == null) return;
    var list = sentUnitsOf(t.si, t.pi);
    if (!list.length) return;
    var idx = 0;
    if (t.unitIndex >= 0) idx = Math.max(0, Math.min(list.length - 1, t.unitIndex + dir));
    else if (dir < 0) {
      idx = 0;
      for (var i = 0; i < list.length; i++) if (list[i].start < t.start) idx = i;
    } else {
      idx = list.length - 1;
      var found = false;
      for (var j = 0; j < list.length; j++) if (list[j].start > t.start) { idx = j; found = true; break; }
      if (!found) idx = 0;
    }
    var nt = makeSentenceTarget(t.si, t.pi, idx);
    if (studyTargetKey(nt) !== studyTargetKey(t)) reader.laAiSource = "local";
    reader.studyTarget = nt;
    reader._studyTargetKey = targetRenderKey(nt);
    reader._sentListSi = nt.si; reader._sentListPi = nt.pi;
    renderLaSentencePane(true);
  }

  function laEmptyCopy(t) {
    var r = t ? t.invalidReason : "no_target";
    if (r === "bare_label") return ["选区仅为条款编号或标题", "该段或选区仅为条款编号或标题，已跳过编号；可选择正文句或点击下方按钮继续分析（无正文时自动定位下一条完整正文句）。"];
    if (r === "cross_para") return ["当前为跨段落选择", "跨段选择暂不支持直接单句精读，可分段划选，或点击「分析当前段」分析起始段落正文。"];
    if (r === "zh_unmatched") return ["所选中文未对应到具体英文句", "中文片段未与单句英文精确配对，请划选对应英文原句，或点击「分析当前段」。"];
    if (r === "non_sentence") {
      var reason = "";
      if (t && t.si != null) reason = paraExtract(t.si, t.pi).nonSentenceReason || "";
      return ["未识别到可分析的完整句", reason || "当前段落主要为标题、编号或短语，可分析整段正文或查看邻近完整句。"];
    }
    if (r === "no_target") return ["未识别到可分析的完整句", "本篇暂未找到符合长度与结构要求的完整句，可点击「分析当前段」分析当前段落正文。"];
    return ["请划选完整的英文句子或片段", "可点段落右上角「学习分析」，或直接划选英文句子与片段开始精读。"];
  }

  function laTermSaved(term) {
    try {
      var r = lookupWord(term), k = (r && r.lemma) || cleanWord(term);
      return !!(state.wordbook[k] || state.wordbook[String(term).toLowerCase()]);
    } catch (e) { return false; }
  }

  function studySixDimHTML(t, L, meta) {
    meta = meta || {};
    var core = L.core || {}, st = L.structure || {}, gr = L.grammar || [], terms = L.terms || [], lg = L.logic || {}, study = L.study || {};
    var out = [];

    // 组 1：一、核心理解（默认展开）
    var transInner = "", srcNote = "";
    var isParaTrans = core.translationSource === "所在段落人工对照译文（非单句逐字译文）";
    if (meta.cloud && core.translation) {
      transInner = '<p class="cr-trans">' + esc(core.translation) + '</p>';
      srcNote = core.translationSource || "云端模型生成 · 请核对原文";
    } else if (!meta.cloud && core.translation && !isParaTrans) {
      transInner = '<p class="cr-trans">' + esc(core.translation) + '</p>';
      srcNote = core.translationSource && core.translationSource !== "none" ? core.translationSource : "平台人工对照译文";
    } else if (!meta.cloud && t.zh) {
      transInner = '<p class="cr-trans">' + esc(t.zh) + '</p>';
      srcNote = "原文档段落对照译文（句数一致，按句配对）";
    } else {
      srcNote = meta.cloud ? "云端模型未返回参考译文，请以英文原文为准。" : "本地模式未生成整句译文，可展开下方段落参考译文对照或使用云端精读";
    }
    var gistHtml = core.gist ? '<p class="cr-gist">' + esc(core.gist) + '</p>' : '';
    var litHtml = (!meta.cloud && core.literalVsLegal) ? '<p class="cr-sub">' + esc(core.literalVsLegal) + '</p>' : '';
    var paraFold = (!meta.cloud && !transInner && t.paraZh)
      ? '<details class="la-para-trans-fold"><summary>查看所在段落参考译文（段落对照，非本句逐字译文）</summary><p>' + esc(t.paraZh) + '</p></details>' : '';

    out.push('<section class="la-group la-group-core" data-cr-group="core">' +
      '<h3 class="la-group-title">一、核心理解</h3>' +
      '<section class="la-dim" data-cr-dim="core">' +
        '<div class="la-dim-head"><h4>译文、核心句意与句子主干</h4><p class="la-dim-desc">译文、句意概括与主谓宾核心</p></div>' +
        '<div class="la-field"><span class="la-field-label">参考译文</span>' + transInner + '<div class="cr-src-note">' + esc(srcNote) + '</div>' + paraFold + '</div>' +
        ((gistHtml || litHtml) ? '<div class="la-field"><span class="la-field-label">核心句意</span>' + gistHtml + litHtml + '</div>' : '') +
        '<div class="la-field"><span class="la-field-label">句子主干</span><p class="cr-main">' + esc(st.mainClause || "未定位到明确主句，请结合下方分层结构核对。") + '</p>' +
          (st.skeleton ? '<p class="cr-sub">' + esc(st.skeleton) + '</p>' : '') + '</div>' +
      '</section></section>');

    // 组 2：二、语言结构（默认收起）
    var layerRows = (st.layers || []).map(function (l, i) {
      var depth = Number(l.depth) || 0;
      var roleTxt = (l.marker ? "标记「" + l.marker + "」 · " : "") + (l.role || "");
      return '<div class="cr-hier-row" data-depth="' + depth + '"><span class="cr-hier-tag">' + esc(l.typeZh || l.type || (i === 0 ? "主句" : "结构层")) + '</span>' +
        '<span class="cr-hier-text">' + esc(l.text || "") + '</span><span class="cr-hier-role">' + esc(roleTxt) + '</span></div>';
    }).join("");
    if (!layerRows && st.mainClause) layerRows = '<div class="cr-hier-row" data-depth="0"><span class="cr-hier-tag">核心部分</span><span class="cr-hier-text">' + esc(st.mainClause) + '</span><span class="cr-hier-role">引擎提取的主要语义单元</span></div>';
    var seenMod = {}, modLis = [];
    (st.modifiers || []).forEach(function (m) {
      var key = (m.kind || "") + "|" + (m.text || "");
      if (!m.text || seenMod[key]) return;
      seenMod[key] = true;
      modLis.push('<li><b>' + esc(m.kind || "修饰成分") + '</b>：' + esc(m.text) + (m.role ? '<div class="cr-sub">' + esc(m.role) + '</div>' : '') + '</li>');
    });
    var uncLis = (st.uncertainties || []).map(function (u) { return '<li>' + esc(u) + '</li>'; }).join("");
    var lsExtra = "";
    if (meta.lsMatch) {
      lsExtra = '<div class="cr-sub-h">人工长难句精析</div>' + longSentenceBlocksHTML(meta.lsMatch, true, meta.hlKey, true);
    } else if (t.targetKind !== "fragment" || laWordCount(t.text) >= 4) {
      lsExtra = '<details class="la-syntax-hints"><summary>自动句法线索（非人工精析）</summary>' + syntaxHintsHTML(t.text) + '</details>';
    }
    var grammarHtml = (gr || []).map(function (g) {
      if (!g || (!g.note && !g.phrase && !g.title)) return "";
      return '<div class="cr-item"><b>' + esc(g.title || "语法难点") + '</b>' + (g.phrase ? ' <code>' + esc(g.phrase) + '</code>' : '') + '<p>' + esc(g.note || g.note_zh || "") + '</p></div>';
    }).join("");

    out.push('<details class="la-group" data-cr-group="language"><summary class="la-group-summary"><span>二、语言结构</span><small>主句、从句边界与修饰关系</small></summary><div class="la-group-body">' +
      '<section class="la-dim" data-cr-dim="structure">' +
        '<div class="la-dim-head"><h4>句子结构与从句关系</h4><p class="la-dim-desc">主句与从句的层级及修饰指向</p></div>' +
        '<div class="cr-layered">' + layerRows + '</div>' +
        (modLis.length ? '<div class="cr-sub-h">修饰关系</div><ul class="cr-list">' + modLis.join("") + '</ul>' : '') +
        (uncLis ? '<div class="cr-sub-h">不确定之处（如实说明）</div><ul class="cr-list cr-uncertain">' + uncLis + '</ul>' : '') +
        lsExtra +
      '</section>' +
      '<section class="la-dim" data-cr-dim="grammar">' +
        '<div class="la-dim-head"><h4>语法难点与复杂表达</h4><p class="la-dim-desc">句法难点与本句实际句型特征</p></div>' +
        (grammarHtml || '<p class="la-dim-none">本句为结构清晰的陈述句，未检出需单独讲解的嵌套从句、倒装或特殊句式；主谓与修饰关系见上方分层结构。</p>') +
      '</section>' +
    '</div></details>');

    // 组 3：三、法律理解（默认收起）
    var termRows = (terms || []).map(function (tm) {
      var phrase = String(tm.phrase || tm.term || "").trim();
      if (!phrase) return "";
      var zh = String(tm.legalZh || "").split(" / ")[0].trim();
      var note = String(tm.note || "").trim();
      var saved = laTermSaved(phrase);
      return '<div class="la-term-row"><div class="la-term-left"><button type="button" class="la-term-main" data-kt="' + esc(phrase) + '">' + esc(phrase) + (zh ? '<span class="la-term-zh">' + esc(zh) + '</span>' : '') + '</button>' +
        (note && note !== zh ? '<p class="la-term-note">' + esc(note) + '</p>' : '') + '</div>' +
        '<button type="button" class="la-link lr-term-star' + (saved ? " is-saved" : "") + '" data-la-act="term-save" data-term="' + esc(phrase) + '">' + (saved ? "★ 已加入" : "☆ 生词本") + '</button></div>';
    }).join("");
    var explicitHtml = (lg.explicit || []).map(function (e) {
      return '<div class="cr-item"><b>' + esc(e.label || e.kind || "法律标记") + '</b> <code>' + esc(e.phrase || "") + '</code>' +
        '<p>' + esc(e.effect || "") + '</p>' +
        (e.evidence ? '<p class="cr-sub">原文依据：' + esc(e.evidence) + '</p>' : '') + '</div>';
    }).join("");
    var inferredHtml = (lg.inferred || []).map(function (e) {
      return '<div class="cr-item cr-inferred"><b>' + esc(e.label || "需结合上下文判断") + '</b><p>' + esc(e.note || "") + '</p></div>';
    }).join("");
    var cautionsHtml = (lg.cautions || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("");
    var logicInner = (lg.chainZh ? '<p class="cr-chain">' + esc(lg.chainZh) + '</p>' : '') +
      (explicitHtml ? '<div class="cr-sub-h">文本明确表达</div>' + explicitHtml : '') +
      (inferredHtml ? '<div class="cr-sub-h">需结合上下文判断（非文本明示）</div>' + inferredHtml : '') +
      (cautionsHtml ? '<div class="cr-sub-h">误读与适用提示</div><ul class="cr-list">' + cautionsHtml + '</ul>' : '') +
      ((!lg.chainZh && !explicitHtml) ? '<p class="cr-sub">本句未检出可逐字定位的条件、义务或例外标记，法律效果须结合完整条款与上下文判断。</p>' : '');

    out.push('<details class="la-group" data-cr-group="legal"><summary class="la-group-summary"><span>三、法律理解</span><small>术语含义与权利义务效果</small></summary><div class="la-group-body">' +
      '<section class="la-dim" data-cr-dim="terms">' +
        '<div class="la-dim-head"><h4>法律术语与专业搭配' + (terms.length ? '（' + terms.length + '）' : '') + '</h4><p class="la-dim-desc">专业术语法律含义与搭配辨析</p></div>' +
        ((terms._hitTotal && terms._hitTotal > terms.length) ? '<p class="cr-sub la-term-hit-info">本句共命中 ' + terms._hitTotal + ' 项，展示核心 ' + terms.length + ' 项</p>' : '') +
        (termRows || '<p class="la-dim-none">未在本句检出典型法律术语或惯用搭配（未命中预设搭配表，不代表不含法律含义）；本句专业含义主要取决于普通动词与句法关系。</p>') +
      '</section>' +
      '<section class="la-dim" data-cr-dim="logic">' +
        '<div class="la-dim-head"><h4>法律逻辑与法律效果</h4><p class="la-dim-desc">明示条件、限制与法律后果的区分</p></div>' +
        logicInner +
        '<details class="la-crosscheck" data-la-crosscheck><summary>本地逻辑链交叉核对</summary><div class="la-crosscheck-body" data-la-crosscheck-body></div></details>' +
      '</section>' +
    '</div></details>');

    // 维度⑥：精读与迁移训练（默认收起）
    var paraHtml = (study.paraphrase || []).map(function (p) {
      return '<li><code>' + esc(p.from || "") + '</code> → <code>' + esc(p.to || "") + '</code>' + (p.note ? '<span class="cr-sub">（' + esc(p.note) + '）</span>' : '') + '</li>';
    }).join("");
    var qHtml = (study.questions || []).map(function (q, i) {
      return '<li><b>' + (i + 1) + '. ' + esc(q.q || q.question_zh || "") + '</b>' + (q.hint ? '<div class="cr-sub">提示：' + esc(q.hint) + '</div>' : '') + '</li>';
    }).join("");
    var misHtml = (study.misreading || []).map(function (m) { return '<li>' + esc(typeof m === "string" ? m : (m.text || "")) + '</li>'; }).join("");
    var studyBody = (paraHtml ? '<div class="cr-sub-h">关键表达替换与改写</div><ul class="cr-list">' + paraHtml + '</ul>' : '') +
      (qHtml ? '<div class="cr-sub-h">理解与自测</div><ol class="cr-list">' + qHtml + '</ol>' : '') +
      (misHtml ? '<div class="cr-sub-h">易误译辨析</div><ul class="cr-list">' + misHtml + '</ul>' : '') +
      (study.migration ? '<div class="cr-sub-h">迁移到合同 / 条约 / 判决阅读</div><p class="cr-sub">' + esc(study.migration) + '</p>' : '');
    out.push('<details class="la-dim la-study-fold" data-cr-dim="study"><summary>精读与迁移训练</summary><div class="la-study-body">' +
      '<div class="la-dim-head"><h4>改写、自测与易误译辨析</h4><p class="la-dim-desc">表达替换、自测问题与场景迁移</p></div>' +
      (studyBody || '<p class="la-dim-none">本句未生成专项改写练习，可回到原文核对主句谓语与各从句的修饰关系。</p>') +
    '</div></details>');

    return out.join("");
  }

  function renderLaSixDim(sd, t) {
    if (!sd || !t || t.invalidReason || !t.text) return;
    var targetKey = studyTargetKey(t);
    var sameTarget = sd.dataset.targetKey === targetKey;
    var openMap = {};
    if (sameTarget) {
      var lgDet = sd.querySelector('details[data-cr-group="language"]');
      var leDet = sd.querySelector('details[data-cr-group="legal"]');
      var stDet = sd.querySelector('details[data-cr-dim="study"]');
      openMap = { language: !!(lgDet && lgDet.open), legal: !!(leDet && leDet.open), study: !!(stDet && stDet.open) };
    }
    var ck = studyTargetKey(t);
    if (reader.laAiSource === "cloud" && !reader.cloudStudyCache[ck]) reader.laAiSource = "local";
    var fromCloud = reader.laAiSource === "cloud" && !!reader.cloudStudyCache[ck];
    var L = null, model = "", lsMatch = findLongSentenceMatch(t.docId, t.text), hlKey = laHlKeyFor(t);
    if (fromCloud) {
      var cached = reader.cloudStudyCache[ck];
      L = cached.layers; model = cached.model || "";
    } else {
      var res = null;
      try {
        if (window.LECloseReading && typeof window.LECloseReading.analyze === "function") {
          res = window.LECloseReading.analyze(t.text, { targetKind: t.targetKind, contextLabel: t.contextLabel, corpus: lsMatch, paraTranslation: t.zh ? "" : (t.paraZh || ""), vocabList: (window.VOCAB_DATA && window.VOCAB_DATA.vocab) || [] });
        }
      } catch (e) { res = null; }
      if (!res) { reader.laAiSource = "local"; fromCloud = false; }
      if (!res) { sd.dataset.targetKey = ""; return false; }
      L = res.layers;
    }
    sd.innerHTML = studySixDimHTML(t, L, { cloud: fromCloud, model: model, lsMatch: lsMatch, hlKey: hlKey });
    sd.dataset.targetKey = targetKey;
    sd.setAttribute("data-la-source-view", fromCloud ? "cloud" : "local");
    if (sameTarget) {
      var lg2 = sd.querySelector('details[data-cr-group="language"]');
      var le2 = sd.querySelector('details[data-cr-group="legal"]');
      var st2 = sd.querySelector('details[data-cr-dim="study"]');
      if (lg2) lg2.open = openMap.language;
      if (le2) le2.open = openMap.legal;
      if (st2) st2.open = openMap.study;
    }
    updateLaAiZoneState(t, fromCloud, model);
    return true;
  }

  function updateLaAiZoneState(t, fromCloud, model) {
    if (!reader || !reader.rootEl) return;
    var statusEl = reader.rootEl.querySelector("[data-la-ai-status]");
    if (statusEl) {
      statusEl.textContent = fromCloud
        ? ("当前为云端模型六层精读 · 结构化结果已通过格式校验" + (model ? "（" + model + "）" : ""))
        : "本地规则精读 · 未调用云端模型";
    }
    var hasCache = !!(t && t.text && reader.cloudStudyCache[studyTargetKey(t)]);
    var srcBox = reader.rootEl.querySelector("[data-la-ai-source]");
    if (srcBox) srcBox.hidden = !hasCache;
    $$("[data-la-source]", reader.rootEl).forEach(function (b) {
      var isC = b.getAttribute("data-la-source") === "cloud";
      b.classList.toggle("is-active", fromCloud ? isC : !isC);
    });
  }

  function renderLaSentencePane(fromScroll) {
    if (!reader || !reader.rootEl) return;
    var pane = reader.rootEl.querySelector('.la-pane[data-la-pane="sentence"]');
    if (!pane) return;
    if (!pane.querySelector(".la-target")) pane.innerHTML = LA_PANE1_SKELETON;
    var targetEl = pane.querySelector(".la-target"), emptyEl = pane.querySelector("[data-la-empty]");
    var sd = pane.querySelector("[data-la-six-dim]"), aiZone = pane.querySelector(".la-ai-zone");
    var t = reader.studyTarget;
    var bareT = !!(t && t.text && window.LESentenceExtract && window.LESentenceExtract.isBareLabel(t.text));
    if (!t || t.invalidReason || !t.text || bareT) {
      if (bareT) t = makeEmptyTarget(t.si, t.pi, "bare_label");
      targetEl.hidden = true;
      emptyEl.hidden = false;
      sd.hidden = true; sd.dataset.targetKey = "";
      aiZone.hidden = true;
      var copy = laEmptyCopy(t);
      emptyEl.querySelector(".la-empty-title").textContent = copy[0];
      emptyEl.querySelector(".la-empty-desc").textContent = copy[1];
      var curExt = (t && t.si != null) ? paraExtract(t.si, t.pi) : null;
      var hasBody = !!(curExt && laWordCount(curExt.bodyText) >= 3 && !(window.LESentenceExtract && window.LESentenceExtract.isBareLabel(curExt.bodyText)));
      var paraBtn = emptyEl.querySelector('[data-la-act="analyze-current-para"]');
      if (paraBtn) paraBtn.textContent = hasBody ? "分析当前段" : "分析下一条完整正文句";
      return;
    }

    var key = studyTargetKey(t);
    if (pane._renderedTargetKey !== key) { pane._expandedVal = false; pane._renderedTargetKey = key; }
    targetEl.hidden = false;
    emptyEl.hidden = true;
    sd.hidden = false;
    aiZone.hidden = false;

    var secNum = (reader.doc.sections[t.si] && reader.doc.sections[t.si].num) || (t.si + 1);
    pane.querySelector(".la-target-loc").textContent = t.contextLabel || ("Sec. " + secNum + " · 第 " + (t.pi + 1) + " 段");
    pane.querySelector(".la-target-type").textContent = t.targetKind === "fragment" ? "所选片段" : (t.targetKind === "paragraph" ? "本段" : "完整句");
    var textEl = pane.querySelector("[data-la-target-text]");
    var lsMatch = findLongSentenceMatch(t.docId, t.text), hlKey = laHlKeyFor(t);
    textEl.innerHTML = (lsMatch && reader.lsHlMap && reader.lsHlMap[hlKey]) ? tokenizeWithLSRanges(t.text, buildLSHighlightRanges(t.text, lsMatch)) : tokenizeHTML(t.text);
    textEl.classList.toggle("is-expanded", !!pane._expandedVal);
    var expBtn = pane.querySelector('[data-la-act="expand-target"]');
    if (expBtn) { expBtn.hidden = t.text.length <= 160; expBtn.textContent = pane._expandedVal ? "收起" : "展开全文"; }

    var bmBtn = pane.querySelector('[data-la-act="bookmark"]');
    if (bmBtn) {
      var bId = sentBookmarkId(t.docId, t.si, t.pi, t.text);
      var saved = !!(state.sentBookmarks && state.sentBookmarks[bId] && !state.sentBookmarks[bId].deleted);
      bmBtn.textContent = saved ? "★ 已收藏" : "☆ 收藏";
      bmBtn.classList.toggle("is-saved", saved);
      bmBtn.setAttribute("aria-pressed", saved ? "true" : "false");
    }
    var spkBtn = pane.querySelector("[data-la-speak-target]");
    if (spkBtn) spkBtn.setAttribute("data-sent-speak", t.text);

    var cntEl = pane.querySelector(".la-step-count");
    cntEl.textContent = t.targetKind === "sentence" ? ((t.unitIndex + 1) + "/" + (t.totalSentences || 1)) : (t.targetKind === "fragment" ? "片段" : "本段");
    var av = laStepAvailability(t);
    var prevB = pane.querySelector('[data-la-step="-1"]'), nextB = pane.querySelector('[data-la-step="1"]');
    if (prevB) prevB.disabled = av.prev;
    if (nextB) nextB.disabled = av.next;

    var dimOk = renderLaSixDim(sd, t);
    if (dimOk === false) {
      targetEl.hidden = true; sd.hidden = true; aiZone.hidden = true; emptyEl.hidden = false;
      var cp2 = laEmptyCopy({ invalidReason: "non_sentence" });
      emptyEl.querySelector(".la-empty-title").textContent = "所选内容不构成可分析的完整句或有效片段";
      emptyEl.querySelector(".la-empty-desc").textContent = "条款编号、标题或极短标签已跳过，请选择正文句子或分析下一条完整正文句。";
      emptyEl.querySelector('[data-la-act="analyze-current-para"]').textContent = "分析下一条完整正文句";
      return;
    }
    updateLaAiZoneState(t, reader.laAiSource === "cloud" && !!reader.cloudStudyCache[key], (reader.cloudStudyCache[key] && reader.cloudStudyCache[key].model) || "");
  }

  function renderLaSentsPane() {
    if (!reader || !reader.rootEl || !reader.doc) return;
    var pane = reader.rootEl.querySelector('.la-pane[data-la-pane="sents"]');
    if (!pane) return;
    var flat = [];
    (reader.doc.sections || []).forEach(function (s, si) { (s.paragraphs || []).forEach(function (p, pi) { flat.push({ si: si, pi: pi }); }); });
    if (!flat.length) { pane.innerHTML = '<p class="la-dim-none">本篇暂无段落。</p>'; return; }
    var si, pi;
    if (reader._sentListSi != null && reader._sentListPi != null) { si = Number(reader._sentListSi); pi = Number(reader._sentListPi); }
    else if (reader.studyTarget && reader.studyTarget.si != null) { si = reader.studyTarget.si; pi = reader.studyTarget.pi; }
    else { var cp = currentTopParaPos(); si = cp.si; pi = cp.pi; }
    var curFlat = 0, found = false;
    for (var f = 0; f < flat.length; f++) if (flat[f].si === si && flat[f].pi === pi) { curFlat = f; found = true; break; }
    if (!found) { curFlat = 0; si = flat[0].si; pi = flat[0].pi; }
    var p = reader.doc.sections[si].paragraphs[pi] || {}, ext = paraExtract(si, pi);
    var units = sentUnitsOf(si, pi), zhSents = splitZhSentences(p.zh || "");
    var secMeta = secMetaFor(reader.doc, si);
    var secTxt = ext.contextLabel || ("Sec. " + (secMeta.num || (si + 1)));
    var allPaired = units.length > 0 && units.every(function (u) { return u.paired; });

    var h = '<div class="la-sent-head"><div><span class="la-sent-head-title">本段句子</span><div class="la-sent-head-meta">' + esc(secTxt) + ' · 第 ' + (pi + 1) + ' 段 · 共 ' + units.length + ' 句</div></div>' +
      '<div class="la-sent-head-nav"><button type="button" class="la-link" data-la-para-nav="-1"' + (curFlat <= 0 ? " disabled" : "") + '>‹ 上一段</button>' +
      '<button type="button" class="la-link" data-la-para-nav="1"' + (curFlat >= flat.length - 1 ? " disabled" : "") + '>下一段 ›</button></div></div>';
    h += '<div class="la-sent-subbar"><span>' + (allPaired ? "英文 " + units.length + " 句，已与中文逐句对照" : "英文 " + units.length + " 句 / 中文 " + zhSents.length + " 句，中文按段落对照参考") + '</span>' +
      '<button type="button" class="la-link" data-sent-jump="1" data-sec="' + si + '" data-para="' + pi + '">定位本段</button></div>';
    if (units.length && !allPaired && p.zh) {
      h += '<div class="la-sent-pfold"><details class="la-para-trans-fold"><summary>本段中文参考译文</summary><p>' + esc(p.zh) + '</p></details></div>';
    }
    if (!units.length) {
      var listHasBody = laWordCount(ext.bodyText) >= 3 && !(window.LESentenceExtract && window.LESentenceExtract.isBareLabel(ext.bodyText));
      h += '<div class="la-sent-empty"><p class="la-dim-none">' + esc(ext.nonSentenceReason || "该段主要为编号、标题或短语，未识别到完整句。") + '</p>' +
        '<button type="button" class="la-link" data-la-act="analyze-list-para" data-si="' + si + '" data-pi="' + pi + '">' + (listHasBody ? "分析本段正文" : "分析下一条完整正文句") + '</button></div>';
    } else {
      h += '<div class="la-sent-list">' + units.map(function (u, i) {
        var active = reader.studyTarget && !reader.studyTarget.invalidReason && normLS(reader.studyTarget.text) === normLS(u.text);
        return '<button type="button" class="la-sent-row' + (active ? " is-active" : "") + '" data-la-sent-idx="' + i + '" data-si="' + si + '" data-pi="' + pi + '">' +
          '<span class="la-sent-idx">' + (i + 1) + '</span><span class="la-sent-en">' + esc(u.text) + '</span><span class="la-sent-zh">' + esc(u.zh || "") + '</span></button>';
      }).join("") + '</div>';
    }
    var docLS = arr(window.V3_LONG_SENTENCES).filter(function (x) { return x && x.docId === reader.doc.id; });
    reader._laLsJumpList = [];
    if (docLS.length) {
      h += '<details class="la-ls-index"><summary>本篇人工长难句精析索引（' + docLS.length + ' 条）</summary><div class="la-ls-index-list">' +
        docLS.map(function (ls, idx) {
          var tSi = ls.secIndex != null ? Number(ls.secIndex) : si, tPi = ls.paraIndex != null ? Number(ls.paraIndex) : pi;
          var uList = sentUnitsOf(tSi, tPi), uIdx = 0, nLs = normLS(ls.sentenceEn);
          for (var k = 0; k < uList.length; k++) if (normLS(uList[k].text) === nLs) { uIdx = k; break; }
          reader._laLsJumpList.push({ si: tSi, pi: tPi, unitIndex: uIdx });
          var q = String(ls.sentenceEn || ""); if (q.length > 78) q = q.slice(0, 78) + "…";
          return '<button type="button" class="la-ls-idx-btn" data-la-ls-jump="' + idx + '"><b>' + (idx + 1) + '.</b> ' + esc(q) + '</button>';
        }).join("") + '</div></details>';
    }
    pane.innerHTML = h;
  }

  function handleLaCrosscheck(det) {
    if (!det || !det.open) return;
    var body = det.querySelector("[data-la-crosscheck-body]");
    if (!body || body.dataset.loaded === "1") return;
    var t = reader && reader.studyTarget;
    var txt = t && t.text ? t.text : "";
    if (!txt) { body.innerHTML = '<p class="la-dim-none">请先选择要核对的英文文本。</p>'; return; }
    body.dataset.loaded = "1";
    var html = "";
    try {
      var r = (window.LELegalEngines && typeof window.LELegalEngines.analyzeLogic === "function") ? window.LELegalEngines.analyzeLogic(txt) : null;
      if (r) {
        var lis = (r.nodes || []).slice(0, 8).map(function (n) {
          return '<li><b>' + esc(n.labelZh || "要点") + '</b>「' + esc(n.match || n.snippet || "") + '」' + (n.explainZh ? '：' + esc(n.explainZh) : '') + '</li>';
        }).join("");
        html = (r.chainZh ? '<p class="la-xchain"><b>本地逻辑链：</b>' + esc(r.chainZh) + '</p>' : '') +
          (lis ? '<ul class="la-xlist">' + lis + '</ul>' : '') +
          (r.functionalSummaryZh ? '<p class="cr-sub">' + esc(r.functionalSummaryZh) + '</p>' : '');
      }
    } catch (e) { html = ""; }
    if (!html) html = '<p class="la-dim-none">本地交叉核对引擎暂不可用或未检出额外逻辑标记，请以原文句法关系为准。</p>';
    html += '<p class="cr-src-note">本地规则交叉核对仅作辅助校验</p>';
    body.innerHTML = html;
  }

  function handleWorkspaceCloudRun(runBtn) {
    if (!reader || !reader.doc || !reader.studyTarget) { toast("请先选择要精读的英文句子"); return; }
    var t = reader.studyTarget;
    var valid = t && !t.invalidReason && t.text;
    if (valid && window.LESentenceExtract) valid = window.LESentenceExtract.isValidAnalysisTarget(t.text, t.targetKind);
    if (!valid) { toast("请先选择有效的英文句子或片段"); return; }
    var reqKey = studyTargetKey(t), reqText = t.text;
    var slotEl = reader.rootEl.querySelector("[data-la-ai-feedback]");
    requestAiAssist({
      task: "close_reading", text: reqText, targetKind: t.targetKind, instruction: "",
      slotEl: slotEl, button: runBtn,
      onResult: function (d) {
        if (!reader || !reader.rootEl || !document.contains(reader.rootEl)) return;
        var fb = reader.rootEl.querySelector("[data-la-ai-feedback]");
        if (!d || !d.structured) {
          if (fb) fb.innerHTML = '<p class="la-ai-note">云端未返回有效的结构化六层结果，已保留本地分析（未用本地模板冒充）。</p>';
          return;
        }
        var norm = window.LECloseReading && window.LECloseReading.normalizeCloud ? window.LECloseReading.normalizeCloud(d.structured, reqText) : null;
        if (!norm || !norm.layers) {
          if (fb) fb.innerHTML = '<p class="la-ai-note">云端结构化结果格式未通过校验，已保留本地分析。</p>';
          return;
        }
        if (!reader.cloudStudyCache) reader.cloudStudyCache = {};
        reader.cloudStudyCache[reqKey] = { layers: norm.layers, model: d.model || "", translationSource: (norm.layers.core && norm.layers.core.translationSource) || "" };
        var curT = reader.studyTarget;
        if (!curT || curT.invalidReason || studyTargetKey(curT) !== reqKey) {
          toast("此前请求的云端精读已完成（结果已缓存到原句）");
          return;
        }
        reader.laAiSource = "cloud";
        renderLaSentencePane(true);
        if (fb && document.contains(fb)) fb.innerHTML = "";
      }
    });
  }

  function handleWorkspaceClick(e) {
    if (!reader || !reader.rootEl || !reader.doc) return false;
    var rootEl = reader.rootEl;

    var laTab = e.target.closest("[data-la-tab]");
    if (laTab && laTab.classList.contains("la-seg-btn")) {
      var v = laTab.getAttribute("data-la-tab");
      if (v !== "sentence" && v !== "sents" && v !== "materials") return true;
      reader.wsView = v;
      if (v === "materials") normalizeMaterialTab(reader.doc);
      renderReaderTabs();
      renderReaderAside();
      return true;
    }
    var stepBtn = e.target.closest("[data-la-step]");
    if (stepBtn) {
      if (!stepBtn.disabled) stepStudyTarget(Number(stepBtn.getAttribute("data-la-step")) < 0 ? -1 : 1);
      return true;
    }
    var srcBtn = e.target.closest("[data-la-source]");
    if (srcBtn) {
      var sv = srcBtn.getAttribute("data-la-source");
      if (sv === "cloud" && reader.studyTarget && reader.cloudStudyCache[studyTargetKey(reader.studyTarget)]) reader.laAiSource = "cloud";
      else reader.laAiSource = "local";
      renderLaSentencePane(true);
      return true;
    }
    var pNav = e.target.closest("[data-la-para-nav]");
    if (pNav) {
      var flat = [];
      (reader.doc.sections || []).forEach(function (s, si) { (s.paragraphs || []).forEach(function (p, pi) { flat.push({ si: si, pi: pi }); }); });
      var si0 = reader._sentListSi != null ? Number(reader._sentListSi) : (reader.studyTarget && reader.studyTarget.si != null ? reader.studyTarget.si : currentTopParaPos().si);
      var pi0 = reader._sentListPi != null ? Number(reader._sentListPi) : (reader.studyTarget && reader.studyTarget.pi != null ? reader.studyTarget.pi : currentTopParaPos().pi);
      var ci = 0;
      for (var i = 0; i < flat.length; i++) if (flat[i].si === si0 && flat[i].pi === pi0) { ci = i; break; }
      var ni = Math.max(0, Math.min(flat.length - 1, ci + Number(pNav.getAttribute("data-la-para-nav"))));
      if (flat[ni]) { reader._sentListSi = flat[ni].si; reader._sentListPi = flat[ni].pi; renderLaSentsPane(); }
      return true;
    }
    var rowBtn = e.target.closest("[data-la-sent-idx]");
    if (rowBtn) {
      var rsi = Number(rowBtn.getAttribute("data-si")), rpi = Number(rowBtn.getAttribute("data-pi")), rIdx = Number(rowBtn.getAttribute("data-la-sent-idx"));
      reader.sentSecIdx = rsi; reader.sentParaIdx = rpi; reader._sentListSi = rsi; reader._sentListPi = rpi;
      var nt = makeSentenceTarget(rsi, rpi, rIdx);
      if (studyTargetKey(nt) !== (reader.studyTarget && studyTargetKey(reader.studyTarget))) reader.laAiSource = "local";
      reader.studyTarget = nt;
      reader._studyTargetKey = targetRenderKey(nt);
      reader.customSent = null;
      reader.wsView = "sentence";
      renderReaderTabs();
      renderReaderAside();
      return true;
    }
    var lsJump = e.target.closest("[data-la-ls-jump]");
    if (lsJump) {
      var lj = (reader._laLsJumpList || [])[Number(lsJump.getAttribute("data-la-ls-jump"))];
      if (lj) {
        openStudyWorkspace({ mode: "sentence", si: lj.si, pi: lj.pi, unitIndex: lj.unitIndex });
        var t2 = reader.studyTarget, hk = laHlKeyFor(t2);
        reader.lsHlMap = reader.lsHlMap || {}; reader.lsHlMap[hk] = true;
        renderLaSentencePane(true);
        setTimeout(function () {
          if (!reader || !reader.rootEl) return;
          var lg = reader.rootEl.querySelector('details[data-cr-group="language"]');
          if (lg) lg.open = true;
        }, 35);
      }
      return true;
    }

    var actBtn = e.target.closest("[data-la-act]");
    if (actBtn) {
      var act = actBtn.getAttribute("data-la-act");
      var t = reader.studyTarget;
      if (act === "term-save") {
        e.stopPropagation();
        var term = actBtn.getAttribute("data-term") || "";
        if (term) {
          var rW = lookupWord(term), kW = rW.lemma || cleanWord(term);
          if (state.wordbook[kW] || state.wordbook[term.toLowerCase()]) {
            removeWordbookKey(state.wordbook[kW] ? kW : term.toLowerCase());
            toast("已移出生词本");
          } else {
            toggleWordSaved(term, { docId: reader.doc.id, docTitle: reader.doc.titleZh || reader.doc.title, contextEn: t && t.text ? t.text : "", contextZh: t && t.zh ? t.zh : "" });
          }
          var nowSaved = laTermSaved(term);
          $$('.la-term-row button[data-term]', rootEl).forEach(function (b) {
            if (String(b.getAttribute("data-term")).toLowerCase() !== term.toLowerCase()) return;
            b.textContent = nowSaved ? "★ 已加入" : "☆ 生词本";
            b.classList.toggle("is-saved", nowSaved);
          });
        }
        return true;
      }
      if (act === "locate") {
        if (t && t.si != null) { scrollReaderToPara(t.si, t.pi, true); if (window.innerWidth <= 1099) closeMobileReaderDrawers(); }
        return true;
      }
      if (act === "bookmark") {
        if (t && !t.invalidReason && t.text) {
          var added = toggleSentBookmark(t.docId, t.si, t.pi, t.text, t.zh || "");
          actBtn.textContent = added ? "★ 已收藏" : "☆ 收藏";
          actBtn.classList.toggle("is-saved", added);
          actBtn.setAttribute("aria-pressed", added ? "true" : "false");
          toast(added ? "已收藏该句，可在「资料与笔记 → 句子收藏」查看" : "已取消收藏该句");
        }
        return true;
      }
      if (act === "expand-target") {
        var pane = rootEl.querySelector('.la-pane[data-la-pane="sentence"]');
        var txtEl = rootEl.querySelector("[data-la-target-text]");
        if (pane && txtEl) {
          pane._expandedVal = !pane._expandedVal;
          txtEl.classList.toggle("is-expanded", pane._expandedVal);
          actBtn.textContent = pane._expandedVal ? "收起" : "展开全文";
        }
        return true;
      }
      if (act === "analyze-current-para" || act === "analyze-list-para") {
        var bSi = actBtn.getAttribute("data-si"), bPi = actBtn.getAttribute("data-pi");
        var siA = bSi != null ? Number(bSi) : (t && t.si != null ? t.si : (reader.sentSecIdx != null ? reader.sentSecIdx : currentTopParaPos().si));
        var piA = bPi != null ? Number(bPi) : (t && t.pi != null ? t.pi : (reader.sentParaIdx != null ? reader.sentParaIdx : currentTopParaPos().pi));
        var extA = paraExtract(siA, piA);
        var openedBody = false;
        if (extA && laWordCount(extA.bodyText) >= 3 && !(window.LESentenceExtract && window.LESentenceExtract.isBareLabel(extA.bodyText))) {
          openStudyWorkspace({ mode: "paragraph", si: siA, pi: piA });
          openedBody = !!(reader.studyTarget && !reader.studyTarget.invalidReason && reader.studyTarget.targetKind === "paragraph");
        }
        if (!openedBody) {
          var nearA = findNearestSentencePara(siA, piA);
          if (nearA) { openStudyWorkspace({ mode: "sentence", si: nearA.si, pi: nearA.pi, unitIndex: 0 }); if (nearA.si !== siA || nearA.pi !== piA) toast("本段无完整正文句，已定位下一条完整正文句"); }
          else { openStudyWorkspace({ mode: "paragraph", si: siA, pi: piA }); toast("本篇未识别到完整正文句"); }
        }
        return true;
      }
      if (act === "next-valid-sentence") {
        var fromSi = t && t.si != null ? t.si : 0, fromPi = t && t.pi != null ? t.pi : 0;
        var flat2 = [];
        (reader.doc.sections || []).forEach(function (s, si) { (s.paragraphs || []).forEach(function (p, pi) { flat2.push({ si: si, pi: pi }); }); });
        var startF = 0;
        for (var fi = 0; fi < flat2.length; fi++) if (flat2[fi].si === fromSi && flat2[fi].pi === fromPi) { startF = fi; break; }
        var hitF = null;
        for (var k = 1; k <= flat2.length; k++) {
          var cand = flat2[(startF + k) % flat2.length];
          if (sentUnitsOf(cand.si, cand.pi).length > 0) { hitF = cand; break; }
        }
        if (hitF) openStudyWorkspace({ mode: "sentence", si: hitF.si, pi: hitF.pi, unitIndex: 0 });
        else toast("本篇未找到可分析的完整句");
        return true;
      }
      return true;
    }
    if (e.target.closest("[data-la-target-text]")) {
      var paneT = rootEl.querySelector('.la-pane[data-la-pane="sentence"]');
      var txEl = rootEl.querySelector("[data-la-target-text]");
      if (paneT && txEl) {
        paneT._expandedVal = !paneT._expandedVal;
        txEl.classList.toggle("is-expanded", paneT._expandedVal);
        var eb = paneT.querySelector('[data-la-act="expand-target"]');
        if (eb) eb.textContent = paneT._expandedVal ? "收起" : "展开全文";
      }
      return true;
    }
    return false;
  }

  function focusHighlightCard(hi) {
    if (!reader || !reader.doc) return;
    closeDictPop();
    reader.wsView = "materials";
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
  var cmpFilter = { cmpMode: "topic", q: "", lang: "parallel", layout: "side", topicId: "", scope: "current", selected: {}, diff: !!(state.readerPrefs && state.readerPrefs.cmpDiff) }; // selected[topicId] = {docIdIdx: bool}
  var cmpSeq = 0, cmpLoadedDocs = {};

  function defaultSelectedIdxs(topic) {
    var items = topic.items || [], n = items.length;
    if (!n) return [];
    var cIdxs = [], otherIdxs = [];
    items.forEach(function (it, i) {
      if (it && /^C/i.test(String(it.docId || ""))) cIdxs.push(i); else otherIdxs.push(i);
    });
    var picked = cIdxs.slice(0, 2);
    for (var i = 0; i < otherIdxs.length && picked.length < Math.min(2, n); i++) picked.push(otherIdxs[i]);
    return picked.sort(function (a, b) { return a - b; });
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
    if (!cmpFilter.topicId && topics.length) cmpFilter.topicId = topics[0].id;
    cmpFilter.cmpMode = cmpFilter.cmpMode === "custom" ? "custom" : "topic";

    // 主题胶囊 DOM 保留供旧逻辑使用（CSS 隐藏）；主入口为下拉与分段模式钮
    setHTML("#clauseTopicStrip", topics.map(function (t) {
      return '<button type="button" class="cmp-topic-chip' + (t.id === cmpFilter.topicId && cmpFilter.scope === "current" ? " is-active" : "") + '" data-topic-chip="' + esc(t.id) + '" title="' + esc(t.nameEn || "") + '">' + esc(t.nameZh) + "</button>";
    }).join(""));
    var tSel = $("#clauseTopicSelect");
    if (tSel) {
      tSel.innerHTML = '<option value="">全部主题（共 ' + topics.length + '）</option>' + topics.map(function (t) {
        return '<option value="' + esc(t.id) + '"' + (t.id === cmpFilter.topicId ? " selected" : "") + '>' + esc(t.nameZh) + "</option>";
      }).join("");
      tSel.hidden = cmpFilter.cmpMode === "custom";
    }
    var topbar = $("#cmpTopbar");
    if (topbar) {
      topbar.classList.toggle("cmp-mode-custom", cmpFilter.cmpMode === "custom");
      topbar.classList.toggle("cmp-mode-topic", cmpFilter.cmpMode !== "custom");
    }
    $$("#cmpModeSeg [data-cmp-mode]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-cmp-mode") === cmpFilter.cmpMode); });
    $$("#clauseViewScope .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-scope") === cmpFilter.scope); });
    $$("#clauseLang .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-clang") === cmpFilter.lang); });
    $$("#clauseLayout .seg-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-clayout") === cmpFilter.layout); });
    var diffTg = $("#clauseDiffToggle"); if (diffTg) diffTg.checked = !!cmpFilter.diff;
    var diffLg = $("#cmpDiffLegend"); if (diffLg) { diffLg.hidden = !cmpFilter.diff; var tn = $("#cmpDiffTruncNote"); if (tn) tn.remove(); }

    var listHost = $("#clauseTopicsList"); if (!listHost) return;
    var stElTop = $("#clauseStatus"); if (stElTop) stElTop.hidden = true;

    // 两份对比（自定义）模式：编辑区 + 逐段配对结果（运行态内存保存，不写 localStorage）
    if (cmpFilter.cmpMode === "custom") {
      setText("#clauseCount", "两份条款对比");
      listHost.innerHTML = renderCustomWorkbenchHTML();
      drawCustomResults();
      return;
    }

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
    if (!topics.length) {
      listHost.innerHTML = '<div class="lr-empty-bar"><span>条款对比数据正在整理发布中，请稍后刷新查看。</span><button type="button" class="btn-outline btn-sm" data-goto="reading">前往法律文献阅览室</button></div>';
      bindGoto(listHost);
      return;
    }
    if (!visible.length) {
      listHost.innerHTML = '<div class="lr-empty-bar"><span>没有匹配「' + esc(cmpFilter.q) + '」的主题或条款。</span><button type="button" class="btn-outline btn-sm" data-cmp-reset="1">清除搜索</button></div>';
      on(listHost.querySelector("[data-cmp-reset]"), "click", function () { cmpFilter.q = ""; var iq = $("#clauseQ"); if (iq) iq.value = ""; cmpFilter.scope = "all"; renderClauses(); });
      refreshCmpRiskUI();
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
        '<div class="cmp-topic-head"><h2 class="cmp-topic-title">' + esc(t.nameZh) + '<span>' + esc(t.nameEn || "") + '</span></h2>' +
          '<div class="cmp-topic-head-ops"><span class="cmp-topic-n">' + items.length + ' 份样本</span><button type="button" class="text-action" data-cmp-open-risk="1">权利义务与风险 →</button></div></div>' +
        '<details class="cmp-source-fold"><summary>合同样本：已选 <b class="cmp-sel-cnt">' + selIdxs.length + '</b> / ' + items.length + ' · 调整 ▾</summary>' +
          '<div class="cmp-source-fold-body"><div class="cmp-source-bar">' + optsHtml + '<select class="cmp-cols-sel select-field" data-cmp-colcount="' + esc(t.id) + '" title="每栏并排份数"><option value="2"' + (selIdxs.length <= 2 ? " selected" : "") + '>并排 2 份</option><option value="3"' + (selIdxs.length >= 3 ? " selected" : "") + '>并排 3 份</option></select></div>' +
          '<aside class="cmp-brief cmp-brief-inline"><p class="cmp-why">' + esc(t.whyZh || "") + '</p>' +
            '<details class="cmp-brief-fold"><summary>谈判关注点与主题导读 ▾</summary><div class="cmp-focus-head">谈判关注点（通用核对问题）</div><ol class="cmp-focus-list">' + focus.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + '</ol>' +
            '<p class="cmp-howto">勾选公司标签可换入并排对比位（最多 3 份）；勾选后同步更新风险分析。</p></details></aside>' +
          '</div></details>' +
        '<div class="cmp-stage"><div class="cmp-items-wrap" data-cmp-items-for="' + esc(t.id) + '"></div></div></section>';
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
    var diffData = cmpFilter.diff ? computeCmpDiffForSelection(topic, selIdxs) : null;
    if (diffData && diffData.truncated) {
      var lgEl = $("#cmpDiffLegend");
      if (lgEl && !$("#cmpDiffTruncNote")) lgEl.insertAdjacentHTML("beforeend", '<span class="cmp-diff-trunc" id="cmpDiffTruncNote">部分样本总词数超过 1500 词，已截取前约 600 词参与比对。</span>');
    }

    var cards = selIdxs.map(function (ii, cardPos) {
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
      var dispInfo = getCmpDispIdxs(it, sec);
      var dispIdxs = dispInfo.dispIdxs, rangeLabel = dispInfo.rangeLabel, rawParas = dispInfo.rawParas;
      var firstPi = dispIdxs.length ? dispIdxs[0] : 0;
      var paras = dispIdxs.map(function (pi, localIdx) {
        var p = rawParas[pi];
        var ordSet = (diffData && diffData.localSets[cardPos]) ? diffData.localSets[cardPos][localIdx] : null;
        var diffCls = cardPos === 0 ? "cmp-diff-a" : "cmp-diff-b";
        return '<div class="lr-pair" data-doc-id="' + esc(it.docId) + '" data-sec-index="' + it.secIndex + '" data-para-index="' + pi + '">' +
          '<div class="lr-en" data-doc-id="' + esc(it.docId) + '" data-sec-index="' + it.secIndex + '" data-para-index="' + pi + '">' + cmpTokenizeHTML(p.en, ordSet, diffCls) + '</div>' +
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
    syncCmpSourceSummary(topic);
    refreshCmpRiskUI();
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

  // ---------- Phase 2 Task 2：合同比较台（两份对比 / 词级 diff / Lexi 风险抽屉） ----------
  var CMP_DEFAULT_TEXT_A = "1. Limitation of Liability and Indemnity. The aggregate liability of either party under this contract shall not exceed USD 1,000,000. Neither party shall be liable for consequential or indirect damages, except in the case of gross negligence or willful misconduct. Provider shall pay all undisputed fees within 30 days after receipt of an invoice.\n\n" +
    "2. Breach, Warranty and Termination. Each party warrants that performance of this contract will comply with applicable law. If a material breach of contract occurs, the non-breaching party may terminate this Agreement if the breach remains uncured.";
  var CMP_DEFAULT_TEXT_B = "1. Limitation of Liability and Indemnity. The aggregate liability of either party under this contract shall not exceed USD 1,000,000. Neither party shall be liable for consequential or indirect damages. Provider shall pay all undisputed fees within 30 days after receipt of an invoice.\n\n" +
    "2. Breach, Warranty and Termination. Each party warrants that performance of this contract will comply with applicable law. If a material breach of contract occurs, the non-breaching party may terminate this Agreement if the breach remains uncured for a reasonable period.";

  // 仅保存在运行态内存中，不写入 localStorage，避免多段合同撑大本地存储
  var cmpCustomState = {
    inputMode: "paste", textA: CMP_DEFAULT_TEXT_A, textB: CMP_DEFAULT_TEXT_B,
    onlyChanged: false, metaA: null, metaB: null, zhA: [], zhB: [],
    docAId: "", docBId: "", secAIdx: null, secBIdx: null
  };
  var CMP_SIDE = {
    a: { text: "textA", docId: "docAId", secIdx: "secAIdx", meta: "metaA", zh: "zhA", U: "A" },
    b: { text: "textB", docId: "docBId", secIdx: "secBIdx", meta: "metaB", zh: "zhB", U: "B" }
  };
  var cmpCustomResult = null, cmpCustomLoadSeq = { a: 0, b: 0 };
  var cmpDrawerOpen = false, cmpCurrentRiskModel = null;
  var cmpRiskCache = {}, cmpRiskCacheOrder = [], cmpWordingCache = {};

  function cmpStrHash(s) {
    var h = 2166136261, str = String(s || "");
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h.toString(36);
  }
  function contractDocChoices() {
    return docsIndex().filter(function (d) { return d && d.kind === "contract"; });
  }
  function splitCmpParagraphs(text) {
    return String(text || "").split(/\n\s*\n|\n/).map(function (p) { return p.replace(/\s+/g, " ").trim(); }).filter(Boolean);
  }
  function cmpParaTokens(text) { return cmpWordsOf(text); }
  function cmpParaSimSets(sa, sb) {
    var inter = 0, union = 0, k;
    var seen = {};
    for (k in sa) if (Object.prototype.hasOwnProperty.call(sa, k)) { union++; if (sb[k]) inter++; seen[k] = 1; }
    for (k in sb) if (Object.prototype.hasOwnProperty.call(sb, k) && !seen[k]) union++;
    var jacc = union ? inter / union : 0;
    var minN = Math.min(Object.keys(sa).length, Object.keys(sb).length);
    var contain = minN ? inter / minN : 0;
    return Math.max(jacc, contain * 0.85);
  }
  function cmpParaSim(aText, bText) {
    var a = cmpParaTokens(aText), b = cmpParaTokens(bText), ma = {}, mb = {};
    a.forEach(function (w) { ma[w] = (ma[w] || 0) + 1; });
    b.forEach(function (w) { mb[w] = (mb[w] || 0) + 1; });
    // 集合交并比（不重复计词频）+ 覆盖率折中
    var sa = {}, sb = {};
    a.forEach(function (w) { sa[w] = 1; }); b.forEach(function (w) { sb[w] = 1; });
    return cmpParaSimSets(sa, sb);
  }
  // 段落级 LCS 锚点对齐；锚点之间未配上的段落按顺序配对为修改段，多余段落保留为 A/B 独有段
  function alignCmpParagraphs(aParas, bParas) {
    var n = aParas.length, m = bParas.length, W = m + 1;
    var sims = [], i, j;
    for (i = 0; i < n; i++) { sims[i] = []; for (j = 0; j < m; j++) sims[i][j] = cmpParaSim(aParas[i], bParas[j]); }
    var dp = new Float64Array((n + 1) * (m + 1));
    for (i = n - 1; i >= 0; i--) {
      var row = i * W, next = (i + 1) * W;
      for (j = m - 1; j >= 0; j--) {
        var best = Math.max(dp[next + j], dp[row + j + 1]);
        if (sims[i][j] >= 0.3) best = Math.max(best, 1 + sims[i][j] + dp[next + j + 1]);
        dp[row + j] = best;
      }
    }
    var anchors = [], i0 = 0, j0 = 0;
    while (i0 < n && j0 < m) {
      if (sims[i0][j0] >= 0.3 && dp[i0 * W + j0] >= 1 + sims[i0][j0] + dp[(i0 + 1) * W + j0 + 1] - 1e-9) { anchors.push([i0, j0]); i0++; j0++; }
      else if (dp[(i0 + 1) * W + j0] >= dp[i0 * W + (j0 + 1)]) i0++;
      else j0++;
    }
    var out = [], prevA = 0, prevB = 0;
    anchors.concat([[n, m]]).forEach(function (ab) {
      var ai = ab[0], bi = ab[1];
      var uA = [], uB = [], x, y;
      for (x = prevA; x < ai; x++) uA.push(x);
      for (y = prevB; y < bi; y++) uB.push(y);
      var z, minU = Math.min(uA.length, uB.length);
      for (z = 0; z < minU; z++) out.push({ kind: "pair", aIndex: uA[z], bIndex: uB[z], aPara: aParas[uA[z]], bPara: bParas[uB[z]] });
      for (z = minU; z < uA.length; z++) out.push({ kind: "a-only", aIndex: uA[z], bIndex: null, aPara: aParas[uA[z]], bPara: "" });
      for (z = minU; z < uB.length; z++) out.push({ kind: "b-only", aIndex: null, bIndex: uB[z], aPara: "", bPara: bParas[uB[z]] });
      if (ab[0] < n && ab[1] < m) {
        out.push({ kind: "pair", aIndex: ai, bIndex: bi, aPara: aParas[ai], bPara: bParas[bi], anchor: true });
        prevA = ai + 1; prevB = bi + 1;
      }
    });
    return out;
  }
  var CMP_WDIFF_TOK_RE = /[A-Za-z][A-Za-z'’-]*|\d+(?:[.,]\d+)*(?:%|x)?|[^\sA-Za-z0-9]/g;
  function cmpWDiffTokens(text) {
    var m = String(text || "").match(CMP_WDIFF_TOK_RE) || [];
    return m.map(function (r) { return { raw: r, norm: /^[A-Za-z]/.test(r) ? r.toLowerCase().replace(/’/g, "'") : r }; });
  }
  function cmpTokSep(prevRaw, nextRaw) {
    if (!prevRaw || !nextRaw) return "";
    if (/^[.,;:!?%)\]>\"']/.test(nextRaw) || /^[([$<]/.test(prevRaw)) return "";
    return " ";
  }
  function cmpJoinTokens(toks) {
    var out = "";
    for (var i = 0; i < toks.length; i++) out += (i ? cmpTokSep(toks[i - 1].raw, toks[i].raw) : "") + toks[i].raw;
    return out;
  }
  // 健壮词级 diff：LCS 后把相邻 del+ins 合并成「修改」块，输出 <del class="cmp-del"> 与 <ins class="cmp-ins">
  function cmpWordDiff(aText, bText) {
    var ta = cmpWDiffTokens(aText), tb = cmpWDiffTokens(bText), n = ta.length, m = tb.length, W = m + 1;
    var i, j, ops = [];
    if (n * m <= 1500000) {
      var dp = new Uint32Array((n + 1) * (m + 1));
      for (i = n - 1; i >= 0; i--) {
        var row = i * W, next = (i + 1) * W;
        for (j = m - 1; j >= 0; j--) dp[row + j] = ta[i].norm === tb[j].norm ? (dp[next + j + 1] + 1) : Math.max(dp[next + j], dp[row + j + 1]);
      }
      i = 0; j = 0;
      while (i < n || j < m) {
        if (i < n && j < m && ta[i].norm === tb[j].norm) { ops.push({ t: "eq", tok: ta[i] }); i++; j++; }
        else if (i < n && (j === m || dp[(i + 1) * W + j] >= dp[i * W + (j + 1)])) { ops.push({ t: "del", tok: ta[i] }); i++; }
        else { ops.push({ t: "ins", tok: tb[j] }); j++; }
      }
    } else {
      // 超长段落兜底：公共前后缀保留，中段作为一组修改，避免矩阵过大卡死页面
      var pre = 0, suf = 0;
      while (pre < n && pre < m && ta[pre].norm === tb[pre].norm) pre++;
      while (suf < n - pre && suf < m - pre && ta[n - 1 - suf].norm === tb[m - 1 - suf].norm) suf++;
      for (i = 0; i < pre; i++) ops.push({ t: "eq", tok: ta[i] });
      for (i = pre; i < n - suf; i++) ops.push({ t: "del", tok: ta[i] });
      for (j = pre; j < m - suf; j++) ops.push({ t: "ins", tok: tb[j] });
      for (i = n - suf; i < n; i++) ops.push({ t: "eq", tok: ta[i] });
    }
    var segs = [], curD = [], curI = [];
    function flushCh() {
      if (!curD.length && !curI.length) return;
      segs.push({ kind: curD.length && curI.length ? "mod" : (curD.length ? "del" : "ins"), a: curD, b: curI });
      curD = []; curI = [];
    }
    ops.forEach(function (o) {
      if (o.t === "eq") { flushCh(); segs.push({ kind: "eq", a: [o.tok], b: [o.tok] }); }
      else if (o.t === "del") curD.push(o.tok);
      else curI.push(o.tok);
    });
    flushCh();

    var pA = [], pB = [], stats = { ins: 0, del: 0, mod: 0, delAll: 0, insAll: 0 }, numChanges = [];
    function pushSide(list, html, toks) {
      if (!toks.length) return;
      list.push({ h: html, first: toks[0].raw, last: toks[toks.length - 1].raw });
    }
    segs.forEach(function (s) {
      if (s.kind === "eq") {
        pushSide(pA, esc(cmpJoinTokens(s.a)), s.a); pushSide(pB, esc(cmpJoinTokens(s.b)), s.b);
      } else if (s.kind === "del") {
        stats.del += s.a.length; stats.delAll += s.a.length;
        pushSide(pA, '<del class="cmp-del">' + esc(cmpJoinTokens(s.a)) + '</del>', s.a);
      } else if (s.kind === "ins") {
        stats.ins += s.b.length; stats.insAll += s.b.length;
        pushSide(pB, '<ins class="cmp-ins">' + esc(cmpJoinTokens(s.b)) + '</ins>', s.b);
      } else {
        stats.mod += 1; stats.delAll += s.a.length; stats.insAll += s.b.length;
        pushSide(pA, '<del class="cmp-del cmp-del-mod">' + esc(cmpJoinTokens(s.a)) + '</del>', s.a);
        pushSide(pB, '<ins class="cmp-ins cmp-ins-mod">' + esc(cmpJoinTokens(s.b)) + '</ins>', s.b);
      }
      if (s.kind !== "eq") {
        var na = s.a.filter(function (t) { return /\d/.test(t.raw); }), nb = s.b.filter(function (t) { return /\d/.test(t.raw); });
        var z, lim = Math.min(na.length, nb.length);
        for (z = 0; z < lim; z++) if (na[z].raw !== nb[z].raw) numChanges.push('“' + na[z].raw + '” → “' + nb[z].raw + '”');
        for (z = lim; z < na.length; z++) numChanges.push('− “' + na[z].raw + '”');
        for (z = lim; z < nb.length; z++) numChanges.push('+ “' + nb[z].raw + '”');
      }
    });
    function assemble(list) {
      var out = "";
      for (var k = 0; k < list.length; k++) out += (k ? cmpTokSep(list[k - 1].last, list[k].first) : "") + list[k].h;
      return out;
    }
    var dedupNums = [];
    numChanges.forEach(function (s) { if (dedupNums.indexOf(s) < 0) dedupNums.push(s); });
    return { aHtml: assemble(pA), bHtml: assemble(pB), stats: stats, changed: segs.some(function (s) { return s.kind !== "eq"; }), numChanges: dedupNums };
  }
  function computeWordingStats(textA, textB) {
    var aParas = splitCmpParagraphs(textA), bParas = splitCmpParagraphs(textB), al = alignCmpParagraphs(aParas, bParas);
    var stats = { ins: 0, del: 0, mod: 0, delAll: 0, insAll: 0 }, nums = [];
    al.forEach(function (it) {
      if (it.kind === "pair") {
        var d = cmpWordDiff(it.aPara, it.bPara);
        Object.keys(stats).forEach(function (k) { stats[k] += d.stats[k] || 0; });
        d.numChanges.forEach(function (s) { if (nums.indexOf(s) < 0) nums.push(s); });
      } else if (it.kind === "a-only") {
        var na = cmpWordsOf(it.aPara).length; stats.del += na; stats.delAll += na;
      } else if (it.kind === "b-only") {
        var nb = cmpWordsOf(it.bPara).length; stats.ins += nb; stats.insAll += nb;
      }
    });
    var wA = cmpWordsOf(textA).length, wB = cmpWordsOf(textB).length;
    var simPct = (wA + wB) ? Math.max(0, Math.min(100, Math.round(100 * (1 - (stats.delAll + stats.insAll) / (wA + wB))))) : 100;
    return { stats: stats, numChanges: nums.slice(0, 24), simPct: simPct, alignedCount: al.length };
  }

  function cmpCustomSrcCaption(side) {
    var meta = cmpCustomState[CMP_SIDE[side].meta];
    if (!meta) return "自定义文本（无原文定位）";
    return esc(meta.party || meta.docId) + ' · <span class="cmp-src-cap-ref">' + esc(meta.clauseRef || "") + "</span>（可定位原文）";
  }
  function cmpDocPickerHTML(side, cdocs) {
    var K = CMP_SIDE[side];
    var docId = cmpCustomState[K.docId], secIdx = cmpCustomState[K.secIdx];
    var doc = docCache[docId] || cmpLoadedDocs[docId];
    var secOpts = doc ? (doc.sections || []).map(function (s, si) {
      var label = (s.num ? "Section " + s.num + " · " : "") + (s.headingEn || s.headingZh || "条款") + "（" + ((s.paragraphs || []).length) + " 段）";
      return '<option value="' + si + '"' + (secIdx != null && Number(secIdx) === si ? " selected" : "") + '>' + esc(label.length > 68 ? label.slice(0, 66) + "…" : label) + '</option>';
    }).join("") : '<option value="">正在载入 Section…</option>';
    var docOpts = cdocs.map(function (d) { return '<option value="' + esc(d.id) + '"' + (d.id === docId ? " selected" : "") + '>' + esc(d.id + " · " + (d.titleZh || d.title || d.id)) + '</option>'; }).join("");
    var labelTxt = side === "a" ? "A 来源（基准文本）" : "B 来源（对照文本）";
    return '<div class="cmp-doc-picker cmp-doc-picker-' + side + '">' +
      '<div class="cmp-doc-picker-title">' + labelTxt + '</div>' +
      '<div class="cmp-doc-picker-sels"><select class="select-field" id="cmpCustomDoc' + K.U + '" data-cmp-doc-select="' + side + '" aria-label="' + labelTxt + ' 文档">' + docOpts + '</select>' +
      '<select class="select-field" id="cmpCustomSec' + K.U + '" data-cmp-sec-select="' + side + '" aria-label="' + labelTxt + ' Section">' + secOpts + '</select></div></div>';
  }
  function renderCustomWorkbenchHTML() {
    var cdocs = contractDocChoices();
    if (cdocs.length) {
      if (!cdocs.some(function (d) { return d.id === cmpCustomState.docAId; })) cmpCustomState.docAId = cdocs[0].id;
      if (!cdocs.some(function (d) { return d.id === cmpCustomState.docBId; })) cmpCustomState.docBId = (cdocs[1] || cdocs[0]).id;
    }
    var isDoc = cmpCustomState.inputMode === "doc";
    return '<div class="cmp-custom-workbench" id="cmpCustomWorkbench">' +
      '<div class="cmp-custom-editor">' +
        '<div class="cmp-custom-editor-top">' +
          '<div class="seg-group" id="cmpCustomInputMode">' +
            '<button type="button" class="seg-btn' + (!isDoc ? " active" : "") + '" data-cmp-input-mode="paste">直接输入/粘贴条款</button>' +
            '<button type="button" class="seg-btn' + (isDoc ? " active" : "") + '" data-cmp-input-mode="doc">从文献库选条款</button>' +
          '</div>' +
          '<button type="button" class="text-action" data-cmp-swap="1">⇄ 交换 A/B</button>' +
        '</div>' +
        '<p class="cmp-custom-intro">两份英文合同或条款逐段比较：字面改动看「文字差异」，权利义务偏移看「风险分析」。多段文本按换行/段落自动配对。</p>' +
        (isDoc ? '<div class="cmp-doc-pickers">' + cmpDocPickerHTML("a", cdocs) + cmpDocPickerHTML("b", cdocs) + '</div>' : "") +
        '<div class="cmp-custom-input-grid">' +
          '<div class="cmp-custom-input-box">' +
            '<label class="cmp-ta-label" for="cmpCustomA"><b>基准文本 A（修改前）</b><span class="cmp-ta-src" data-cmp-src-caption="a">' + cmpCustomSrcCaption("a") + '</span></label>' +
            '<textarea class="cmp-custom-ta" id="cmpCustomA" rows="6" data-cmp-custom-ta="a" spellcheck="false" placeholder="粘贴基准英文合同或条款…">' + esc(cmpCustomState.textA) + '</textarea>' +
          '</div>' +
          '<div class="cmp-custom-input-box">' +
            '<label class="cmp-ta-label" for="cmpCustomB"><b>对照文本 B（修改后）</b><span class="cmp-ta-src" data-cmp-src-caption="b">' + cmpCustomSrcCaption("b") + '</span></label>' +
            '<textarea class="cmp-custom-ta" id="cmpCustomB" rows="6" data-cmp-custom-ta="b" spellcheck="false" placeholder="粘贴对照英文合同或条款…">' + esc(cmpCustomState.textB) + '</textarea>' +
          '</div>' +
        '</div>' +
        '<div class="cmp-custom-editor-ops">' +
          '<button type="button" class="btn-solid btn-sm" id="cmpCustomStartBtn" data-cmp-start="1">开始比较</button>' +
          '<label class="cmp-only-chg-lbl" for="cmpOnlyChanged"><input type="checkbox" id="cmpOnlyChanged" data-cmp-only-changed="1"' + (cmpCustomState.onlyChanged ? " checked" : "") + '> 仅看有改动段（默认展示完整条款）</label>' +
          '<span class="cmp-dirty-hint" id="cmpCustomDirtyHint"></span>' +
        '</div>' +
      '</div>' +
      '<div id="cmpCustomResultsHost" class="cmp-custom-results-host"></div>' +
    '</div>';
  }
  function cmpGotoBtnHTML(meta, paraOverride) {
    if (!meta || !meta.docId) return "";
    var pi = paraOverride != null ? paraOverride : (meta.paraIndex || 0);
    var label = (meta.party || meta.docId) + " · " + (meta.clauseRef || ("Section 索引 " + meta.secIndex));
    return '<span class="cmp-goto-src">' + esc(label) + '</span><button type="button" class="text-action cmp-goto-full" data-cmp-goto="' + esc(meta.docId) + '" data-sec="' + (meta.secIndex || 0) + '" data-para="' + (pi || 0) + '">在完整合同中查看前后文 →</button>';
  }
  function drawCustomResults() {
    var host = $("#cmpCustomResultsHost"); if (!host) return;
    var r = computeCustomComparison();
    cmpCustomResult = r;
    var modeClass = cmpFilter.lang === "parallel" ? "lr-mode-bi" : "lr-mode-" + cmpFilter.lang;
    var hasZh = !!(r.items.some(function (it) { return it.zhA || it.zhB; }));
    var s = r.stats;
    var topHtml = '<div class="cmp-custom-summary" id="cmpCustomSummary">' +
      '<div class="cmp-custom-summary-row"><div><b>逐段对齐结果：共 ' + r.items.length + ' 组</b> · 有改动 ' + r.changedCount + ' 组 · 一致 ' + r.sameCount + ' 组' +
        (r.aOnlyCount ? ' · A 独有 ' + r.aOnlyCount + ' 段' : '') + (r.bOnlyCount ? ' · B 新增 ' + r.bOnlyCount + ' 段' : '') + '</div>' +
        '<button type="button" class="text-action cmp-open-risk-inline" data-cmp-open-risk="1">查看权利义务与风险分析 →</button></div>' +
      '<div class="cmp-custom-legend cmp-custom-stats" data-ins="' + s.ins + '" data-del="' + s.del + '" data-mod="' + s.mod + '">' +
        '<span>图例：</span><del class="cmp-del">删除/被替换</del><ins class="cmp-ins">新增/修改后</ins>' +
        '<span class="cmp-diff-count-line">文字差异统计：+新增 ' + s.ins + ' · −删除 ' + s.del + ' · 修改 ' + s.mod + ' 处</span>' +
        '<em>（字面词级差异，不等于法律效果变化；法律效果差异请打开「风险分析」）</em></div>' +
      '<div class="cmp-custom-src-heads"><div><b>基准文本 A（修改前）</b><div class="cmp-head-links">' + cmpGotoBtnHTML(r.metaA, r.metaA ? r.metaA.paraIndex : 0) + '</div></div>' +
        '<div><b>对照文本 B（修改后）</b><div class="cmp-head-links">' + cmpGotoBtnHTML(r.metaB, r.metaB ? r.metaB.paraIndex : 0) + '</div></div></div>' +
      (!hasZh && cmpFilter.lang !== "en" ? '<p class="cmp-zh-note">提示：当前为直接输入/编辑文本，未附本地中文译文；纯中文模式显示说明，完整英文与法律效果分析不受影响。从文献库载入的条款自带译文。</p>' : "") +
    '</div>';
    var listHtml = '<div class="cmp-custom-pairs-list" id="cmpCustomPairsList">';
    var shown = 0;
    r.items.forEach(function (it, idx) {
      if (cmpCustomState.onlyChanged && !it.changed) return;
      shown++;
      var kindLabel = it.kind === "pair" ? (it.changed ? "有改动" : "无改动") : (it.kind === "a-only" ? "A 有 / B 删除段" : "B 新增段");
      var pairTitle = "配对 " + (idx + 1) + " · " + (it.aIndex != null ? "A 第 " + (it.aIndex + 1) + " 段" : "A 无对应段") + " ↔ " + (it.bIndex != null ? "B 第 " + (it.bIndex + 1) + " 段" : "B 无对应段");
      var links = "";
      if (it.kind !== "b-only") links += '<span class="cmp-goto-pair">' + cmpGotoBtnHTML(r.metaA, it.aIndex != null ? r.metaA && r.metaA.paraIndex != null ? r.metaA.paraIndex + it.aIndex : 0 : 0) + '</span>';
      if (it.kind !== "a-only") links += '<span class="cmp-goto-pair">' + cmpGotoBtnHTML(r.metaB, it.bIndex != null ? r.metaB && r.metaB.paraIndex != null ? r.metaB.paraIndex + it.bIndex : 0 : 0) + '</span>';
      var zhAHtml = it.zhA ? '<div class="lr-zh">' + esc(it.zhA) + '</div>' : '<div class="cmp-zh-missing">本段暂无本地中文译文（自定义或已编辑文本）。</div>';
      var zhBHtml = it.zhB ? '<div class="lr-zh">' + esc(it.zhB) + '</div>' : '<div class="cmp-zh-missing">本段暂无本地中文译文（自定义或已编辑文本）。</div>';
      listHtml += '<article class="cmp-custom-pair' + (it.kind !== "pair" ? " cmp-only-block" : "") + '" data-pair-index="' + idx + '" data-pair-kind="' + it.kind + '" data-changed="' + (it.changed ? "1" : "0") + '">' +
        '<div class="cmp-pair-head"><span class="cmp-pair-no">' + pairTitle + '</span><span class="cmp-pair-badge ' + (it.changed ? "is-chg" : "is-same") + '">' + kindLabel + '</span></div>' +
        '<div class="cmp-custom-cols ' + modeClass + (cmpFilter.layout === "vertical" ? " is-vertical" : "") + '">' +
          '<div class="cmp-cc-cell"><div class="cmp-cc-coltag">基准文本 A（修改前）</div><div class="lr-en">' + it.aHtml + '</div>' + zhAHtml + '</div>' +
          '<div class="cmp-cc-cell"><div class="cmp-cc-coltag">对照文本 B（修改后）</div><div class="lr-en">' + it.bHtml + '</div>' + zhBHtml + '</div>' +
        '</div>' +
        (links ? '<div class="cmp-pair-foot">' + links + '</div>' : "") +
      '</article>';
    });
    if (!shown) listHtml += '<div class="lr-empty-bar"><span>当前勾选了「仅看有改动段」，而两段文本完全一致，没有改动段落。</span></div>';
    listHtml += '</div>';
    host.innerHTML = topHtml + listHtml;

    // 自定义区内的定位按钮绑定（主题卡片已有各自绑定，这里只处理自定义结果容器）
    $$("[data-cmp-goto]", host).forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var docId = b.getAttribute("data-cmp-goto"), si = Number(b.getAttribute("data-sec")), pi0 = Number(b.getAttribute("data-para") || 0);
        openDocAt(docId, si, pi0, { view: "clauses", cmpMode: "custom", label: "← 返回两份对比结果" });
      });
    });
    refreshCmpRiskUI();
  }
  function computeCustomComparison() {
    var textA = String(cmpCustomState.textA || ""), textB = String(cmpCustomState.textB || "");
    var aParas = splitCmpParagraphs(textA), bParas = splitCmpParagraphs(textB);
    var al = alignCmpParagraphs(aParas, bParas);
    var useZhA = cmpCustomState.zhA && cmpCustomState.zhA.length === aParas.length ? cmpCustomState.zhA : [];
    var useZhB = cmpCustomState.zhB && cmpCustomState.zhB.length === bParas.length ? cmpCustomState.zhB : [];
    var items = [], stats = { ins: 0, del: 0, mod: 0, delAll: 0, insAll: 0 }, changedCount = 0, sameCount = 0, aOnlyCount = 0, bOnlyCount = 0;
    al.forEach(function (p) {
      var aHtml = "", bHtml = "", chg = false;
      if (p.kind === "pair") {
        var d = cmpWordDiff(p.aPara, p.bPara);
        aHtml = d.aHtml; bHtml = d.bHtml; chg = d.changed;
        Object.keys(stats).forEach(function (k) { stats[k] += d.stats[k] || 0; });
      } else if (p.kind === "a-only") {
        var nd = cmpWordsOf(p.aPara).length; stats.del += nd; stats.delAll += nd;
        aHtml = '<del class="cmp-del">' + esc(p.aPara) + '</del>'; bHtml = '<span class="cmp-gap-placeholder">（对照文本 B 中无对应段落）</span>'; chg = true; aOnlyCount++;
      } else {
        var ni = cmpWordsOf(p.bPara).length; stats.ins += ni; stats.insAll += ni;
        aHtml = '<span class="cmp-gap-placeholder">（基准文本 A 中无对应段落）</span>'; bHtml = '<ins class="cmp-ins">' + esc(p.bPara) + '</ins>'; chg = true; bOnlyCount++;
      }
      if (chg) changedCount++; else sameCount++;
      items.push({
        kind: p.kind, aIndex: p.aIndex, bIndex: p.bIndex, changed: chg, aHtml: aHtml, bHtml: bHtml,
        zhA: p.aIndex != null ? (useZhA[p.aIndex] || "") : "", zhB: p.bIndex != null ? (useZhB[p.bIndex] || "") : ""
      });
    });
    var metaA = cmpCustomState.metaA ? Object.assign({}, cmpCustomState.metaA) : null;
    var metaB = cmpCustomState.metaB ? Object.assign({}, cmpCustomState.metaB) : null;
    return { items: items, stats: { ins: stats.ins, del: stats.del, mod: stats.mod }, changedCount: changedCount, sameCount: sameCount,
      aOnlyCount: aOnlyCount, bOnlyCount: bOnlyCount, textA: aParas.join("\n\n"), textB: bParas.join("\n\n"), metaA: metaA, metaB: metaB };
  }

  // 文献库合同条款：文档 + Section 自动载入
  function pickDefaultCmpSection(doc) {
    var secs = (doc && doc.sections) || [];
    for (var i = 0; i < secs.length; i++) {
      var h = String(secs[i].headingEn || "") + " " + (secs[i].paragraphs || []).slice(0, 2).map(function (p) { return p.en || ""; }).join(" ");
      if (/liabilit|indemn|consequential|termination|confidential/i.test(h) && (secs[i].paragraphs || []).length >= 1 && (secs[i].paragraphs || []).length <= 8) return i;
    }
    for (var j = 0; j < secs.length; j++) if ((secs[j].paragraphs || []).length >= 1) return j;
    return 0;
  }
  function refreshCustomDocSectionSelect(side, doc) {
    var K = CMP_SIDE[side], sel = $("#cmpCustomSec" + K.U);
    if (!sel || !doc) return;
    sel.innerHTML = (doc.sections || []).map(function (s, si) {
      var label = (s.num ? "Section " + s.num + " · " : "") + (s.headingEn || s.headingZh || "条款") + "（" + ((s.paragraphs || []).length) + " 段）";
      return '<option value="' + si + '"' + (Number(cmpCustomState[K.secIdx]) === si ? " selected" : "") + '>' + esc(label.length > 68 ? label.slice(0, 66) + "…" : label) + '</option>';
    }).join("");
  }
  function applyCustomSectionToSide(side, doc, secIdx) {
    var K = CMP_SIDE[side];
    var sec = (doc.sections || [])[secIdx]; if (!sec) return;
    var disp = getCmpDispIdxs({ docId: doc.id, secIndex: secIdx, clauseRef: "" }, sec);
    var enList = disp.dispIdxs.map(function (pi) { return String(disp.rawParas[pi].en || "").replace(/\s+/g, " ").trim(); }).filter(Boolean);
    var zhList = disp.dispIdxs.map(function (pi) { return String(disp.rawParas[pi].zh || "").replace(/\s+/g, " ").trim(); });
    cmpCustomState[K.text] = enList.join("\n\n");
    cmpCustomState[K.zh] = zhList;
    cmpCustomState[K.secIdx] = secIdx;
    cmpCustomState[K.docId] = doc.id;
    cmpCustomState[K.meta] = {
      docId: doc.id, secIndex: secIdx, paraIndex: disp.dispIdxs.length ? disp.dispIdxs[0] : 0,
      docTitle: doc.titleZh || doc.title || doc.id, party: doc.contractCompany || doc.subtitle || doc.id,
      clauseRef: sec.num ? "Section " + sec.num : (sec.headingEn || "导言"), secNum: sec.num || ""
    };
    var ta = $("#cmpCustom" + K.U); if (ta) ta.value = cmpCustomState[K.text];
    var cap = $('[data-cmp-src-caption="' + side + '"]'); if (cap) cap.innerHTML = cmpCustomSrcCaption(side);
  }
  function ensureCustomDocReady(side, autoFill) {
    var K = CMP_SIDE[side], docId = cmpCustomState[K.docId];
    if (!docId) return;
    var seq = ++cmpCustomLoadSeq[side];
    loadDoc(docId, function (doc) {
      if (seq !== cmpCustomLoadSeq[side]) return;
      if (!doc) { toast("未能载入合同文档 " + docId); return; }
      cmpLoadedDocs[docId] = doc;
      var secIdx = cmpCustomState[K.secIdx];
      if (secIdx == null || !(doc.sections || [])[secIdx]) secIdx = pickDefaultCmpSection(doc);
      cmpCustomState[K.secIdx] = secIdx;
      refreshCustomDocSectionSelect(side, doc);
      if (autoFill) {
        applyCustomSectionToSide(side, doc, secIdx);
        drawCustomResults();
      }
    });
  }

  function syncCmpSourceSummary(topic) {
    if (!topic) return;
    var sec = $("#cmp-topic-" + cssSelEsc(topic.id));
    if (!sec) return;
    var cnt = sec.querySelector(".cmp-sel-cnt");
    if (cnt) cnt.textContent = String(getSelectedForTopic(topic).length);
  }

  // ---------- Lexi 法律效果比较 + 风险抽屉 ----------
  function cmpItemFullEn(it) {
    if (!it) return null;
    var doc = docCache[it.docId] || cmpLoadedDocs[it.docId]; if (!doc) return null;
    var sec = (doc.sections || [])[it.secIndex]; if (!sec) return null;
    var disp = getCmpDispIdxs(it, sec);
    return disp.dispIdxs.map(function (pi) { return disp.rawParas[pi].en || ""; }).filter(Boolean).join("\n\n");
  }
  function extractCmpKeyTerms(textA, textB) {
    var combined = " " + (String(textA || "") + " " + String(textB || "")).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ") + " ";
    var found = [], seen = {};
    function add(term, zh, pri) {
      var k = String(term || "").toLowerCase().trim(); if (!k || seen[k]) return; seen[k] = 1;
      found.push({ term: String(term).trim(), zh: String(zh || "").split(/\n/)[0].slice(0, 60), pri: pri || 1 });
    }
    ALL.forEach(function (v) {
      if (!v || !v.term) return;
      var pat = escReg(v.term.toLowerCase().replace(/\s+/g, " ")).replace(/ /g, "\\s+");
      try { if (new RegExp("(^|[^a-z])" + pat + "($|[^a-z])", "i").test(combined)) add(v.term, v.zh, 2); } catch (e) {}
    });
    var toks = String(textA || "").concat(" ", String(textB || "")).match(/[A-Za-z][A-Za-z'’-]{3,}/g) || [];
    var tried = {};
    for (var i = 0; i < toks.length && Object.keys(tried).length < 420 && found.length < 30; i++) {
      var w = toks[i].toLowerCase(); if (tried[w]) continue; tried[w] = 1;
      try {
        var r = lookupWord(w);
        if (r && r.found && r.legal && r.legal.term && r.legal.zh) add(r.legal.term, r.legal.zh, 1);
      } catch (e) {}
    }
    found.sort(function (a, b) { return b.pri - a.pri || b.term.length - a.term.length; });
    return found.slice(0, 8);
  }
  function getCachedRiskModel(textA, textB, statsHint) {
    var key = textA.length + ":" + cmpStrHash(textA) + "|" + textB.length + ":" + cmpStrHash(textB);
    if (cmpRiskCache[key]) { cmpCurrentRiskModel = cmpRiskCache[key]; return cmpRiskCache[key]; }
    var res = null, err = "";
    try {
      if (window.LELegalEngines && typeof window.LELegalEngines.makeComparator === "function") {
        res = window.LELegalEngines.makeComparator().compare(textA, textB);
      } else err = "本地法律规则引擎未加载，文字差异仍可正常查看。";
    } catch (e) { err = "本地法律规则分析暂不可用（" + (e && e.message ? "计算异常" : "未知异常") + "），请人工通读全文。"; }
    var sum = (res && res.summary) || {};
    var dims = res && Array.isArray(res.dimensions) ? res.dimensions.filter(function (d) { return d && d.status !== "none"; }) : [];
    var highN = sum.highCount != null ? sum.highCount : dims.filter(function (d) { return d.risk === "high"; }).length;
    var medN = sum.mediumCount != null ? sum.mediumCount : dims.filter(function (d) { return d.risk === "medium"; }).length;
    var cross = (res && Array.isArray(res.crossMechanismNotes) ? res.crossMechanismNotes : (Array.isArray(sum.crossMechanismNotes) ? sum.crossMechanismNotes : [])) || [];
    var cautions = (res && Array.isArray(res.manualReviewCautions) ? res.manualReviewCautions : (Array.isArray(sum.manualReviewCautions) ? sum.manualReviewCautions : [])) || [];
    var suggestions = [], sSeen = {};
    dims.forEach(function (d) {
      arr(d.suggestions).forEach(function (s) {
        if (s && s.en && !sSeen[s.en]) { sSeen[s.en] = 1; suggestions.push({ en: String(s.en), zh: String(s.zh || ""), dimName: String(d.nameZh || "") }); }
      });
    });
    var statsInfo = statsHint || computeWordingStats(textA, textB);
    var m = {
      res: res, dims: dims, summary: sum, highN: highN, medN: medN, badgeN: (highN || 0) + (medN || 0),
      cross: cross, cautions: cautions, suggestions: suggestions, terms: extractCmpKeyTerms(textA, textB),
      needManual: !!sum.needManualReviewNotice, manualText: sum.manualNoticeText || "未识别到特定法律机制变化，需人工审阅完整条款",
      manualReasons: Array.isArray(sum.manualReasons) ? sum.manualReasons : [], error: err, statsInfo: statsInfo, textA: textA, textB: textB
    };
    cmpRiskCache[key] = m; cmpRiskCacheOrder.push(key);
    while (cmpRiskCacheOrder.length > 12) delete cmpRiskCache[cmpRiskCacheOrder.shift()];
    cmpCurrentRiskModel = m;
    return m;
  }
  function getCurrentCmpRiskContext() {
    if (cmpFilter.cmpMode === "custom") {
      if (!cmpCustomResult) cmpCustomResult = computeCustomComparison();
      return { isCustom: true, topic: null, textA: cmpCustomResult.textA, textB: cmpCustomResult.textB, loading: false, statsHint: null,
        label: "两份对比（自定义条款）", subLabel: (cmpCustomResult.metaA ? "A 来源：" + (cmpCustomResult.metaA.party || cmpCustomResult.metaA.docId) + " · " : "A：直接输入文本 · ") + (cmpCustomResult.metaB ? "B 来源：" + (cmpCustomResult.metaB.party || cmpCustomResult.metaB.docId) : "B：直接输入文本") };
    }
    var topics = window.CLAUSE_TOPICS || [], topic = null;
    for (var i = 0; i < topics.length; i++) if (topics[i].id === cmpFilter.topicId) topic = topics[i];
    if (!topic) topic = topics[0] || null;
    if (!topic) return null;
    var sel = getSelectedForTopic(topic).slice(0, 2);
    var tA = sel[0] != null ? cmpItemFullEn(topic.items[sel[0]]) : null;
    var tB = sel[1] != null ? cmpItemFullEn(topic.items[sel[1]]) : null;
    return { isCustom: false, topic: topic, textA: tA || "", textB: tB || "", loading: sel.length >= 2 && (tA == null || tB == null), statsHint: null,
      subNeedTwo: sel.length < 2 ? "当前仅勾选 " + sel.length + " 份样本，请至少勾选 2 份公司样本进行法律效果比较。" : "",
      label: "主题对照：" + (topic.nameZh || topic.id), subLabel: sel.length < 2 ? "当前仅勾选 " + sel.length + " 份样本" : ("A：" + (topic.items[sel[0]].party || "") + " ↔ B：" + (topic.items[sel[1]].party || "")) };
  }
  function cmpRiskStatusLabel(st) {
    return st === "added_in_b" ? "B 新增该机制" : st === "missing_in_b" ? "B 未检出该机制" : st === "both" ? "双方均含 · 参数/措辞变化" : String(st || "");
  }
  function cmpRiskLevelLabel(rk) { return rk === "high" ? "高关注" : rk === "medium" ? "中关注" : "低关注"; }
  function cmpTextListHTML(list, cls) {
    var arrL = arr(list).map(function (x) { return typeof x === "string" ? x : (x && (x.text || x.messageZh || x.message || x.note)) || ""; }).filter(Boolean);
    if (!arrL.length) return "";
    return '<ul class="' + cls + '">' + arrL.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
  }
  function renderCmpRiskDrawerHTML(ctx) {
    var h = '<div class="cmp-risk-drawer-head"><div><h3>权利义务与风险分析</h3><p>本地规则辅助分析 · 仅供参考，非法律意见</p></div>' +
      '<button type="button" class="cmp-risk-close" data-cmp-close-risk="1" aria-label="关闭风险分析">×</button></div>' +
      '<div class="cmp-risk-ctx"><b>' + esc(ctx.label) + '</b><span>' + esc(ctx.subLabel || "") + '</span></div>';
    if (ctx.subNeedTwo) {
      return h + '<div class="cmp-risk-sec"><p class="cmp-risk-empty">' + esc(ctx.subNeedTwo) + '</p><p class="cmp-risk-sub">提示：请展开「合同样本」折叠条勾选至少 2 份公司样本。</p></div>';
    }
    if (ctx.loading) {
      return h + '<div class="cmp-risk-sec"><p class="cmp-risk-empty">正在载入当前勾选的合同样本全文…载入完成后此处自动更新。</p></div>';
    }
    var m = getCachedRiskModel(ctx.textA, ctx.textB, ctx.statsHint);
    cmpCurrentRiskModel = m;
    var st = m.statsInfo.stats;
    // ① 文字差异概览
    h += '<section class="cmp-risk-sec cmp-risk-sec-word"><h4>① 文字差异（字面改动统计）</h4>' +
      '<p class="cmp-word-stat-line">+新增 <b>' + st.ins + '</b> 词 · −删除 <b>' + st.del + '</b> 词 · 修改 <b>' + st.mod + '</b> 处 · 词级重合度约 ' + m.statsInfo.simPct + '%</p>' +
      (m.statsInfo.numChanges && m.statsInfo.numChanges.length ? '<div class="cmp-num-chg"><span>数值/期限 token 变化：</span>' + cmpTextListHTML(m.statsInfo.numChanges, "cmp-num-chg-list") + '</div>' : '<p class="cmp-risk-sub">未检出数字/金额 token 变化。</p>') +
    '</section>';
    // ② 法律效果差异
    h += '<section class="cmp-risk-sec"><h4>② 法律效果差异（权利义务变化）</h4><p class="cmp-risk-sub">只展示命中的机制维度，未命中的维度不铺空卡；「未检出」不等于合同中绝对没有该机制。</p>';
    if (m.needManual) {
      var fixedTitle = "未识别到特定法律机制变化，需人工审阅完整条款";
      h += '<div class="cmp-manual-banner"><b>' + fixedTitle + '</b>' +
        (m.manualText && m.manualText.trim() !== fixedTitle ? '<p>' + esc(m.manualText) + '</p>' : "") + cmpTextListHTML(m.manualReasons, "cmp-manual-reasons") + '</div>';
    }
    if (m.error) h += '<p class="cmp-risk-empty">' + esc(m.error) + '</p>';
    else if (!m.dims.length) h += '<p class="cmp-risk-empty">本次未命中 10 类核心法律机制（责任上限、间接损失、赔偿、解除/宽限期、先决条件、抵销、不可抗力、准据法/争议解决、保证免责等）的明确变化。字面改动可能仍影响解释，请人工通读 A/B 全文。</p>';
    else {
      h += m.dims.map(function (d) {
        var rk = d.risk === "high" || d.risk === "medium" ? d.risk : "low";
        var evA = arr(d.evidenceA).slice(0, 2), evB = arr(d.evidenceB).slice(0, 2);
        return '<article class="cmp-dim-card cmp-risk-' + rk + '">' +
          '<div class="cmp-dim-head"><span class="cmp-dim-dot risk-' + rk + '"></span><b class="cmp-dim-name">' + esc(d.nameZh || d.id || "维度") + '</b><span class="cmp-dim-en">' + esc(d.enName || d.id || "") + '</span><span class="cmp-risk-pill risk-' + rk + '">' + cmpRiskLevelLabel(rk) + '</span></div>' +
          '<div class="cmp-dim-meta"><span class="cmp-status-chip">' + esc(cmpRiskStatusLabel(d.status)) + '</span></div>' +
          '<p class="cmp-dim-dir"><b>变化方向：</b>' + esc(d.direction || "方向需人工结合准据法与上下文判断") + '</p>' +
          (arr(d.reasons).length ? '<div class="cmp-dim-rzs"><b>具体依据/参数变化：</b>' + cmpTextListHTML(d.reasons, "cmp-dim-reasons") + '</div>' : "") +
          (d.messageZh ? '<p class="cmp-dim-msg">' + esc(d.messageZh) + '</p>' : "") +
          ((evA.length || evB.length) ? '<details class="cmp-ev-fold"><summary>原文证据摘录 ▾</summary>' + (evA.length ? '<p class="cmp-ev-a"><b>A：</b>' + esc(evA.join(" … ")) + '</p>' : "") + (evB.length ? '<p class="cmp-ev-b"><b>B：</b>' + esc(evB.join(" … ")) + '</p>' : "") + '</details>' : "") +
          (d.status === "missing_in_b" ? '<p class="cmp-dim-caution">B 侧关键词未检出可能是措辞改写而非机制删除，需人工通读 B 全文确认。</p>' : "") +
        '</article>';
      }).join("");
    }
    h += '</section>';
    // ③ 跨维度与人工复核
    h += '<section class="cmp-risk-sec"><h4>③ 跨维度联动与人工复核提示</h4>';
    h += m.cross.length ? '<div class="cmp-cross-box"><b>跨机制联动提醒</b>' + cmpTextListHTML(m.cross, "cmp-note-list cmp-cross-list") + '</div>' : '';
    h += m.cautions.length ? '<div class="cmp-caution-box"><b>除上述维度外，另请人工核对</b>' + cmpTextListHTML(m.cautions, "cmp-note-list cmp-caution-list") + '</div>' : '';
    if (!m.cross.length && !m.cautions.length) h += '<p class="cmp-risk-muted">本次未触发额外跨机制联动或人工复核规则；仍请核对定义词、Section 交叉引用与附件文件。</p>';
    h += '</section>';
    // ④ 关键术语
    h += '<section class="cmp-risk-sec"><h4>④ 本组条款关键术语</h4><p class="cmp-risk-sub">点击术语可查看音标、法律释义、例句并朗读。</p><div class="cmp-key-terms">';
    h += m.terms.length ? m.terms.map(function (t) {
      return '<button type="button" class="cmp-key-term" data-cmp-term="' + esc(t.term) + '"><b>' + esc(t.term) + '</b><span>' + esc(t.zh) + '</span></button>';
    }).join("") : '<p class="cmp-risk-muted">未在词库中匹配到核心法律术语。</p>';
    h += '</div></section>';
    // ⑤ 修改建议
    h += '<section class="cmp-risk-sec"><h4>⑤ 英文修改建议与中文说明</h4>';
    if (m.suggestions.length) {
      h += '<div class="cmp-sug-actions"><button type="button" class="btn-outline btn-sm" data-cmp-copy-all-sug="1">一键复制全部建议</button><span>通用平衡型起草模板，非针对具体交易的法律意见</span></div>' +
        m.suggestions.map(function (s, si) {
          return '<div class="cmp-sug-item"><div class="cmp-sug-top"><span>参考维度：' + esc(s.dimName) + '</span><button type="button" class="text-action cmp-copy-sug-btn" data-cmp-copy-sug="' + si + '">复制</button></div>' +
            '<p class="cmp-sug-en">' + esc(s.en) + '</p><p class="cmp-sug-zh"><b>中文说明：</b>' + esc(s.zh) + '</p></div>';
        }).join("");
    } else h += '<p class="cmp-risk-muted">当前未命中带英文修改模板的维度，可调整对比条款后重试。</p>';
    h += '</section>';
    // 按需模型辅助分析（默认空 slot，点击且确认后才写入结果）
    h += '<section class="cmp-risk-sec cmp-ai-sec"><h4>模型辅助分析（按需）</h4><p class="cmp-risk-sub">上方本地规则分析已就绪；模型辅助仅在点击并确认后调用。</p>' +
      '<div class="lg-ai-ops"><button type="button" class="lr-link-btn ai-entry-btn" data-ai-run="clause_risk">用所选模型辅助分析 A/B 差异</button><button type="button" class="lr-link-btn ai-set-link" data-ai-open-settings="1">模型设置</button></div>' +
      '<div class="cmp-ai-slot" data-cmp-ai-slot="1"></div></section>';
    // 主题模式底部：保留原有起草练习（runDraftCheck）与横向深度解析
    if (!ctx.isCustom && ctx.topic) {
      h += '<section class="cmp-risk-sec cmp-risk-extra-sec"><details class="cmp-drawer-draft-fold"><summary>起草修改练习 ▾</summary><div class="cmp-drawer-draft-body">' + renderClauseExtraHTML(ctx.topic) + '</div></details></section>';
    }
    return h;
  }
  function refreshCmpRiskUI() {
    var btn = $("#cmpRiskBtn"), drawer = $("#cmpRiskDrawer");
    var onClauses = readerIsOnPage("#view-clauses");
    if (!onClauses && !cmpDrawerOpen) return;
    var ctx = getCurrentCmpRiskContext();
    var m = null, n = 0;
    if (ctx && !ctx.loading && ctx.textA && ctx.textB) {
      m = getCachedRiskModel(ctx.textA, ctx.textB, ctx.statsHint); n = m.badgeN || 0;
    } else if (ctx && !ctx.loading && (!ctx.textA || !ctx.textB) && cmpFilter.cmpMode === "custom") {
      m = getCachedRiskModel(ctx.textA, ctx.textB, ctx.statsHint); n = m.badgeN || 0;
    }
    cmpCurrentRiskModel = m;
    if (btn) {
      btn.textContent = "风险分析 (" + n + ")";
      btn.setAttribute("aria-expanded", cmpDrawerOpen ? "true" : "false");
      btn.title = "高 + 中关注维度数：" + n + "（点击打开本地规则辅助分析抽屉）";
    }
    if (drawer) {
      drawer.hidden = !cmpDrawerOpen;
      drawer.classList.toggle("is-open", cmpDrawerOpen);
      if (cmpDrawerOpen) {
        var dkey = ctx ? (cmpFilter.cmpMode + "|" + ctx.textA.length + ":" + cmpStrHash(ctx.textA) + "|" + ctx.textB.length + ":" + cmpStrHash(ctx.textB) + "|" + (ctx.loading ? "L" : "R") + "|" + (ctx.subNeedTwo || "")) : "none";
        if (drawer.getAttribute("data-ctx-key") !== dkey) {
          drawer.setAttribute("data-ctx-key", dkey);
          if (!ctx) drawer.innerHTML = '<div class="cmp-risk-drawer-head"><h3>风险分析</h3><button type="button" class="cmp-risk-close" data-cmp-close-risk="1">×</button></div><p class="cmp-risk-empty">暂无可用条款。</p>';
          else drawer.innerHTML = renderCmpRiskDrawerHTML(ctx);
        }
      }
    }
  }
  function openCmpRiskDrawer() {
    cmpDrawerOpen = true;
    var drawer = $("#cmpRiskDrawer"); if (drawer) drawer.removeAttribute("data-ctx-key");
    refreshCmpRiskUI();
  }
  function closeCmpRiskDrawer() {
    cmpDrawerOpen = false;
    var drawer = $("#cmpRiskDrawer"); if (drawer) { drawer.hidden = true; drawer.classList.remove("is-open"); }
    var btn = $("#cmpRiskBtn"); if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function toggleCmpRiskDrawer() { if (cmpDrawerOpen) closeCmpRiskDrawer(); else openCmpRiskDrawer(); }

  function setupCmpWorkbenchEvents() {
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t) return;
      var modeBtn = t.closest("[data-cmp-mode]");
      if (modeBtn) {
        var nextMode = modeBtn.getAttribute("data-cmp-mode") === "custom" ? "custom" : "topic";
        if (cmpFilter.cmpMode !== nextMode) { cmpFilter.cmpMode = nextMode; renderClauses(); }
        return;
      }
      if (t.closest("[data-cmp-open-risk]")) { e.preventDefault(); toggleCmpRiskDrawer(); return; }
      if (t.closest("[data-cmp-close-risk]")) { e.preventDefault(); closeCmpRiskDrawer(); return; }
      var imBtn = t.closest("[data-cmp-input-mode]");
      if (imBtn) {
        var im = imBtn.getAttribute("data-cmp-input-mode") === "doc" ? "doc" : "paste";
        if (cmpCustomState.inputMode !== im) {
          cmpCustomState.inputMode = im;
          if (im === "paste") { cmpCustomState.metaA = null; cmpCustomState.metaB = null; cmpCustomState.zhA = []; cmpCustomState.zhB = []; }
          renderClauses();
          if (im === "doc") { ensureCustomDocReady("a", true); ensureCustomDocReady("b", true); }
        }
        return;
      }
      if (t.closest("[data-cmp-start]")) {
        var taA = $("#cmpCustomA"), taB = $("#cmpCustomB");
        if (taA) cmpCustomState.textA = taA.value;
        if (taB) cmpCustomState.textB = taB.value;
        cmpCustomResult = null;
        drawCustomResults();
        var dh0 = $("#cmpCustomDirtyHint"); if (dh0) dh0.textContent = "已更新比较结果与风险统计";
        return;
      }
      if (t.closest("[data-cmp-swap]")) {
        var cs = cmpCustomState;
        var tmp;
        tmp = cs.textA; cs.textA = cs.textB; cs.textB = tmp;
        tmp = cs.metaA; cs.metaA = cs.metaB; cs.metaB = tmp;
        tmp = cs.zhA; cs.zhA = cs.zhB; cs.zhB = tmp;
        tmp = cs.docAId; cs.docAId = cs.docBId; cs.docBId = tmp;
        tmp = cs.secAIdx; cs.secAIdx = cs.secBIdx; cs.secBIdx = tmp;
        renderClauses();
        toast("已交换基准文本 A 与对照文本 B");
        return;
      }
      var termBtn = t.closest("[data-cmp-term]");
      if (termBtn) {
        e.preventDefault();
        openWordPop(termBtn.getAttribute("data-cmp-term") || "", termBtn.getBoundingClientRect(), { contextEn: "" }, "click");
        return;
      }
      var cpOne = t.closest("[data-cmp-copy-sug]");
      if (cpOne && cmpCurrentRiskModel) {
        var idx = Number(cpOne.getAttribute("data-cmp-copy-sug")), s = cmpCurrentRiskModel.suggestions[idx];
        if (s) copyText(s.en, cpOne);
        return;
      }
      if (t.closest("[data-cmp-copy-all-sug]") && cmpCurrentRiskModel) {
        var allTxt = cmpCurrentRiskModel.suggestions.map(function (s, i) { return (i + 1) + ". " + s.en + (s.zh ? "\n中文说明：" + s.zh : ""); }).join("\n\n");
        copyText(allTxt, t.closest("[data-cmp-copy-all-sug]"));
        return;
      }
      var ds = $("#cmpDisplaySettings");
      if (ds && ds.open && !ds.contains(t)) ds.open = false;
    });
    document.addEventListener("input", function (e) {
      var t = e.target; if (!t || !t.hasAttribute("data-cmp-custom-ta")) return;
      var side = t.getAttribute("data-cmp-custom-ta"), K = CMP_SIDE[side];
      if (!K) return;
      cmpCustomState[K.text] = t.value;
      cmpCustomState[K.zh] = []; // 手动改动英文后不再套用旧译文，避免错位误导
      var dh = $("#cmpCustomDirtyHint"); if (dh) dh.textContent = "文本已修改，点击「开始比较」更新结果";
    });
    document.addEventListener("change", function (e) {
      var t = e.target; if (!t) return;
      if (t.hasAttribute("data-cmp-only-changed")) {
        cmpCustomState.onlyChanged = !!t.checked;
        drawCustomResults();
      } else if (t.hasAttribute("data-cmp-doc-select")) {
        var s1 = t.getAttribute("data-cmp-doc-select"), K1 = CMP_SIDE[s1]; if (!K1) return;
        cmpCustomState[K1.docId] = t.value; cmpCustomState[K1.secIdx] = null;
        ensureCustomDocReady(s1, true);
      } else if (t.hasAttribute("data-cmp-sec-select")) {
        var s2 = t.getAttribute("data-cmp-sec-select"), K2 = CMP_SIDE[s2]; if (!K2) return;
        var doc = docCache[cmpCustomState[K2.docId]] || cmpLoadedDocs[cmpCustomState[K2.docId]];
        var si = Number(t.value);
        if (doc) { applyCustomSectionToSide(s2, doc, si); drawCustomResults(); }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (cmpDrawerOpen) closeCmpRiskDrawer();
        var ds = $("#cmpDisplaySettings"); if (ds && ds.open) ds.open = false;
      }
    });
  }

  // ---------- 04 判例研读索引 ----------
  var caseFilter = { mode: "table", q: "", cat: "", year: "" };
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
    setText("#caseCount", allCases.length ? list.length + " / " + allCases.length + " 篇" : "");

    var fullEl = $("#caseFullList"), tblWrap = $("#caseTableWrap"), em = $("#caseEmpty");
    if (!allCases.length) {
      if (fullEl) { fullEl.hidden = false; fullEl.innerHTML = '<div class="lr-empty-bar"><span>判例全文数据正在整理发布中，稍后刷新即可研读判决长文。</span><button type="button" class="btn-outline btn-sm" data-goto="reading">前往阅览室</button></div>'; bindGoto(fullEl); }
      if (tblWrap) tblWrap.hidden = true; if (em) em.hidden = true;
    } else if (caseFilter.mode === "table") {
      if (fullEl) fullEl.hidden = true; if (tblWrap) tblWrap.hidden = false;
      setHTML("#caseTableBody", list.map(function (d) {
        var metaParts = [d.subtitle || d.jurisdiction || "", d.year || "", fmtNum(d.wordCount) + " 词"].filter(Boolean);
        return '<tr class="case-tr" data-case-open="' + esc(d.id) + '" tabindex="0" aria-label="研读判例 ' + esc(d.titleZh || d.title) + '">' +
          '<td><div class="case-name-zh">' + esc(d.titleZh || d.title) + '</div><div class="case-name-en">' + esc(d.title) + '</div><div class="case-mobile-meta">' + esc(metaParts.join(" · ")) + '</div></td>' +
          '<td class="case-col-court">' + esc(d.subtitle || "") + '</td><td class="case-col-year">' + esc(d.year || "") + '</td><td class="case-col-wc">' + fmtNum(d.wordCount) + '</td>' +
          '<td class="case-col-go"><button type="button" class="lr-link-btn case-go-btn" data-case-open="' + esc(d.id) + '">研读 →</button></td></tr>';
      }).join(""));
      if (em) em.hidden = list.length > 0;
    } else {
      if (fullEl) { fullEl.hidden = false; fullEl.innerHTML = list.map(function (d) {
        var issues = arr(d.topics).slice(0, 3).map(function (t) { return TOPIC_ZH[t] || t; }).join("、");
        return '<div class="case-row-v2" data-case-open="' + esc(d.id) + '"><div><div class="cc-case-zh">' + esc(d.titleZh || d.title) + '</div><div class="cc-case-en">' + esc(d.title) + '</div></div>' +
          '<div><div class="cc-court-line">' + esc(d.subtitle || d.jurisdiction || "—") + '</div><div class="cc-issues-line">' + esc(issues || (d.introZh || "").slice(0, 45)) + '</div></div>' +
          '<div class="cc-cat-cell"><span class="cc-cat-plain">' + esc(d.category || "") + '</span><br><span class="cc-wc-plain">' + fmtNum(d.wordCount) + ' 词 · ' + esc(d.year || "") + '</span></div>' +
          '<div class="cc-ops-cell"><button type="button" class="lr-link-btn case-go-btn" data-case-open="' + esc(d.id) + '">研读 →</button></div></div>';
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
  var wbFilter = { q: "", type: "all", status: "unmastered", docId: "all", sort: "recent" };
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

  function renderSentBookmarkPanel() {
    var sp = $("#wbSentPanel"); if (!sp) return;
    var list = activeSentBookmarks();
    if (wbFilter.docId && wbFilter.docId !== "all") list = list.filter(function (b) { return b.docId === wbFilter.docId; });
    if (wbFilter.q) {
      var q = wbFilter.q.toLowerCase();
      list = list.filter(function (b) { return (b.text || "").toLowerCase().indexOf(q) >= 0 || (b.zh || "").toLowerCase().indexOf(q) >= 0; });
    }
    setText("#wbCountTip", "");
    if (!list.length) {
      sp.innerHTML = '<div class="wb-sent-empty"><p>还没有符合条件的收藏句子。在文献阅读器「句译」面板点「☆ 收藏这句」，或划选正文文字后点「☆ 收藏句子」即可加入。</p><button type="button" class="btn-outline btn-sm" data-goto="reading">去法律文献阅览室</button></div>';
      bindGoto(sp);
      return;
    }
    sp.innerHTML = '<div class="wb-sent-list">' + list.map(function (b) {
      var di = docIndexById(b.docId);
      var title = b.docTitle || (di && (di.titleZh || di.title)) || activeDocTitleFor(b.docId) || b.docId;
      return '<article class="wb-sent-item" data-sb-card="' + esc(b.id) + '">' +
        '<div class="wb-sent-en lr-en" data-dict-scope="1">' + tokenizeHTML(b.text) + '</div>' +
        (b.zh ? '<div class="wb-sent-zh">' + esc(b.zh) + '</div>' : "") +
        '<div class="wb-sent-meta"><span class="wb-sent-src">' + esc(b.docId + " · " + title) + ' · Section ' + esc(b.secIndex) + ' · 第 ' + (Number(b.paraIndex) + 1) + ' 段</span></div>' +
        '<div class="wb-sent-ops">' +
          '<button type="button" class="btn-outline btn-sm wb-sent-goto-btn" data-sb-goto="' + esc(b.id) + '">定位原文 →</button>' +
          '<button type="button" class="btn-outline btn-sm" data-sb-speak="' + esc(b.id) + '">▶ 朗读</button>' +
          '<button type="button" class="btn-outline btn-sm wb-sent-del-btn" data-sb-del="' + esc(b.id) + '">删除</button>' +
        '</div></article>';
    }).join("") + '</div>';
  }

  function renderWordbook() {
    updateBadges();
    updateSentBmBadges();
    var sentMode = wbFilter.status === "sentences";
    var sp = $("#wbSentPanel"); if (sp) sp.hidden = !sentMode;
    var wtb = $(".wb-toolbar"); if (wtb) wtb.hidden = sentMode;
    var wtwHide = $(".wb-table-wrap"); if (wtwHide && sentMode) wtwHide.hidden = true;
    var wem = $("#wbEmpty"); if (wem && sentMode) wem.hidden = true;
    if (sentMode) {
      var allS = activeSentBookmarks();
      setText("#wbSummary", "句子收藏 " + allS.length + " 句 · 点击「定位原文」回到原书对应段落");
      $$(".wb-tab").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-wbtab") === wbFilter.status); });
      renderSentBookmarkPanel();
      return;
    }
    var wtw0 = $(".wb-table-wrap"); if (wtw0) wtw0.hidden = false;
    var all = wordbookEntries();
    var unMasteredCount = all.filter(function (e) { return !e.mastered; }).length;
    var masteredCount = all.length - unMasteredCount;
    setText("#wbSummary", "共 " + all.length + " 词 / 短语 · 待复习 " + unMasteredCount + " · 已掌握 " + masteredCount);
    setText("#wbUnmasteredN", unMasteredCount);
    setText("#wbMasteredN", masteredCount);
    $$(".wb-tab").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-wbtab") === wbFilter.status); });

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
      return '<tr data-wb-key="' + esc(k) + '"' + (e.mastered ? ' class="is-mastered"' : "") + '>' +
        '<td class="wb-cb-col"><input type="checkbox" data-wb-chk="' + esc(k) + '"' + (wbChecked[k] ? " checked" : "") + ' aria-label="选择 ' + esc(k) + '"></td>' +
        '<td><button type="button" class="wb-term-btn" data-wb-open="' + esc(k) + '">' + esc(e.surface || k) + '</button>' + (e.mastered ? '<span class="wb-mastered-tag">✓ 已掌握</span>' : "") +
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
    if (empty && empty.querySelector("span")) {
      empty.querySelector("span").textContent = wbFilter.status === "mastered"
        ? "已掌握模块暂无词条。在待复习生词表中点「标为已掌握」后，词条会归到这里。"
        : "当前分组下没有生词。在阅览室、比较台或训练原句里单击英文单词并点「加入生词本」，或切换到「已掌握」查看已攻克词条。";
    }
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
  var trainFilter = { type: "mixed", cat: "", docKind: "", tagQ: "", onlyWrong: false, track: "all", examMode: false };
  var quiz = {
    queue: [], idx: 0, correct: 0, answered: false, current: null,
    modeSource: "normal", chosenMap: {}, runWrong: [], answeredAt: 0,
    examMode: false, examRevealed: false, returnTo: "", review: false, historyIdx: -1
  };
  function examDictLocked() {
    return currentView === "train" && quiz.examMode && !quiz.review && !quiz.examRevealed &&
      $("#trainSession") && !$("#trainSession").hidden;
  }
  var _bankMergedCache = null, _bankMergedSig = "";
  function bank() {
    var a = window.QUIZ_BANK || [], b = window.V3_VOCAB_QUIZ || [];
    if (!b.length) return a;
    var sig = a.length + "|" + b.length + "|" + (b[0] && b[0].id) + "|" + (b[b.length - 1] && b[b.length - 1].id);
    if (_bankMergedCache && _bankMergedSig === sig) return _bankMergedCache;
    var seen = {}, out = [];
    a.concat(b).forEach(function (q) {
      if (!q) return;
      var k = q.id || ("anon_" + out.length);
      if (!seen[k]) { seen[k] = true; out.push(q); }
    });
    _bankMergedCache = out; _bankMergedSig = sig;
    return out;
  }

  function errorCatFor(q) {
    var cats = ["词汇", "句法", "法律概念", "逻辑推理"];
    if (q && q.errorCat && cats.indexOf(q.errorCat) >= 0) return q.errorCat;
    var t = q && q.type;
    if (t === "zh_to_en" || t === "en_to_zh" || t === "context_meaning" || t === "synonym") return "词汇";
    if (t === "connector_cloze" || t === "collocation") return "句法";
    if (t === "logic") return "逻辑推理";
    return "法律概念";
  }

  function trackMatches(q, track) {
    if (!track || track === "all") return true;
    if (track === "vocab") return q.quizTrack === "vocab" || q.type === "zh_to_en" || q.type === "en_to_zh";
    var did = q.sourceRef && q.sourceRef.docId ? String(q.sourceRef.docId) : "";
    if (track === "contract") return /^C\d{3}$/.test(did);
    if (track === "case") return /^K\d{3}$/.test(did);
    return true;
  }

  function questionMatchesFilter(q, ignoreType) {
    if (!trackMatches(q, trainFilter.track)) return false;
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
      id: w.qid || w.id, type: w.type, category: w.category, tags: w.tags || [], errorCat: w.errorCat || errorCatFor(w),
      prompt: w.prompt || "", sentence: w.sentence || "", target: w.target || "", blankText: w.blankText || "",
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
    var modeOrder = ["mixed", "context_meaning", "connector_cloze", "logic", "synonym", "collocation", "zh_to_en", "en_to_zh"];
    setHTML("#trainModeList", modeOrder.map(function (t) {
      var pool = b.filter(function (q) {
        if (!trackMatches(q, trainFilter.track)) return false;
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
    $$("#trainTrackBtns .qz-track-btn").forEach(function (b) {
      var tr = b.getAttribute("data-qtrack");
      b.classList.toggle("is-active", (trainFilter.track || "all") === tr);
      b.setAttribute("aria-pressed", (trainFilter.track || "all") === tr ? "true" : "false");
    });
    $$("#trainExamBtns .qz-exam-btn").forEach(function (b) {
      var isOn = (b.getAttribute("data-exam") === "1") === !!trainFilter.examMode;
      b.classList.toggle("is-active", isOn);
      b.setAttribute("aria-pressed", isOn ? "true" : "false");
    });
    renderTrainPoolInfo();
    renderTrainHistory();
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

  function fmtShortTime(ts) {
    var d = new Date(ts || Date.now());
    function p2(x) { return x < 10 ? "0" + x : String(x); }
    return (d.getMonth() + 1) + "-" + d.getDate() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  function renderTrainHistory() {
    var box = $("#trainHistoryList"); if (!box) return;
    var hist = state.quizHistory || [];
    setText("#trainHistoryCount", hist.length ? "（最近 " + hist.length + " 轮）" : "");
    if (!hist.length) {
      box.innerHTML = '<p class="qz-pool-info" style="margin:0">暂无训练记录。完成一轮训练后，可在这里回顾全部题目与逐项解析（包括蒙对但拿不准的题）。</p>';
      return;
    }
    box.innerHTML = hist.map(function (h, i) {
      var pct = h.total ? Math.round((h.correct || 0) / h.total * 100) : 0;
      var done = Object.keys(h.chosenMap || {}).length;
      return '<div class="qz-history-item"><span class="qz-history-meta">' + esc(fmtShortTime(h.at)) +
        ' · ' + (h.examMode ? "测验模式" : "练习模式") + ' · 已答 ' + done + '/' + h.total +
        ' · 答对 ' + (h.correct || 0) + '（' + pct + '%）</span>' +
        '<button type="button" class="btn-outline btn-sm" data-history-review="' + i + '">回顾本轮</button></div>';
    }).join("");
    $$("[data-history-review]", box).forEach(function (b) {
      b.addEventListener("click", function () { reviewQuizRun(Number(b.getAttribute("data-history-review"))); });
    });
  }
  function reviewQuizRun(idx) {
    var h = (state.quizHistory || [])[idx]; if (!h) return;
    quiz.queue = h.queue.slice(); quiz.idx = 0; quiz.correct = h.correct || 0;
    quiz.chosenMap = Object.assign({}, h.chosenMap || {});
    quiz.runWrong = []; quiz.examMode = false; quiz.examRevealed = true; quiz.review = true;
    quiz.returnTo = ""; quiz.historyIdx = idx; quiz.modeSource = h.modeSource || "normal";
    quiz.current = null; quiz.answered = false;
    var st = $("#trainSetup"), ses = $("#trainSession"), res = $("#trainResult");
    if (st) st.hidden = true; if (res) res.hidden = true; if (ses) ses.hidden = false;
    if (ses) { ses.classList.remove("exam-mode", "exam-locked"); ses.classList.add("review-mode"); }
    var mp = $("#trainSessionMode"); if (mp) { mp.textContent = "历史回顾 · " + fmtShortTime(h.at); mp.hidden = false; }
    window.scrollTo(0, 0);
    renderQuestion();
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

  function startQuiz(forcedQueue, modeSource, opts) {
    opts = opts || {};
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
    quiz.examMode = !!trainFilter.examMode && !opts.review;
    quiz.examRevealed = false;
    quiz.returnTo = opts.returnTo || "";
    quiz.review = !!opts.review;
    quiz.historyIdx = -1;

    var st = $("#trainSetup"), ses = $("#trainSession"), res = $("#trainResult");
    if (st) st.hidden = true; if (res) res.hidden = true; if (ses) ses.hidden = false;
    if (ses) {
      ses.classList.toggle("exam-mode", quiz.examMode);
      ses.classList.toggle("exam-locked", quiz.examMode && !quiz.examRevealed);
      ses.classList.toggle("review-mode", quiz.review);
    }
    setText("#qTotal", queue.length);
    var mp = $("#trainSessionMode");
    if (mp) {
      mp.hidden = !(quiz.modeSource && quiz.modeSource !== "normal");
      mp.textContent = quiz.modeSource === "wordbook" ? "生词专项" : quiz.modeSource === "vocabtest" ? (quiz.vocabTestLabel || "词汇测试") : "错题重练";
    }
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
    if (q.type === "zh_to_en" && q.blankText) {
      var bLen = String(q.blankText).length;
      var bPos = s.indexOf(q.blankText);
      if (bPos >= 0 && bLen > 0) {
        var bOverlap = spans.some(function (b) { return bPos < b.e && bPos + bLen > b.s; });
        if (!bOverlap) spans.push({ s: bPos, e: bPos + bLen, type: "blank" });
      }
    }
    if ((q.type === "context_meaning" || q.type === "en_to_zh") && q.target) {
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

    var sesEl = $("#trainSession");
    if (sesEl) sesEl.classList.toggle("exam-locked", quiz.examMode && !quiz.examRevealed && !quiz.review);
    var fb = $("#quizFeedback"), ac = $("#quizActions");
    var locked = quiz.examMode && !quiz.examRevealed && !quiz.review;
    var prevB = $("#prevQuestion"); if (prevB) prevB.hidden = quiz.idx === 0;
    var goSrc = $("#quizGoSource"); if (goSrc) goSrc.hidden = locked;
    var saveW = $("#quizSaveWord"); if (saveW) saveW.hidden = locked;
    var nextB = $("#nextQuestion");
    if (quiz.review) {
      $$("#quizOptions .qz-opt").forEach(function (b) { b.disabled = true; });
      $$("#quizQuestion .qz-blank").forEach(function (b) {
        b.textContent = (q.type === "zh_to_en" && q.blankText) ? q.blankText : ((q.options || [])[q.answer] || "");
      });
      var fbNote = $("#quizFeedback");
      renderFeedbackUI(q, chosen == null ? q.answer : chosen, false);
      if (fbNote) fbNote.insertAdjacentHTML("afterbegin", '<p class="qz-review-note">历史回顾（只读）· 可点词查义、查看原文依据</p>');
      if (nextB) nextB.textContent = quiz.idx + 1 >= quiz.queue.length ? "结束回顾 →" : "下一题 →";
      return;
    }
    if (locked && quiz.answered) {
      var ok = chosen === q.answer;
      if (fb) {
        fb.innerHTML = '<div class="qz-fb-banner ' + (ok ? "ok" : "no") + '">' + (ok ? "✓ 回答正确" : "✗ 回答错误") + '</div><p class="qz-review-note">测验模式：交卷后可统一查看逐题解析与原文依据。</p>';
        fb.hidden = false;
      }
      if (ac) ac.hidden = false;
      if (nextB) nextB.textContent = quiz.idx + 1 >= quiz.queue.length ? "查看本轮结果 →" : "下一题 →";
      return;
    }
    if (quiz.answered) renderFeedbackUI(q, chosen, false);
    else { if (fb) fb.hidden = true; if (ac) ac.hidden = false; }
  }

  function answerWordForQuestion(q) {
    // ui_spec §8.4 收藏目标优先级：logic 中文选项取 tags[0]
    var t = "";
    if (q.type === "zh_to_en") {
      var optZ = (q.options || [])[q.answer] || "";
      t = /^[A-Za-z]/.test(optZ) ? optZ : ((q.tags || [])[0] || "");
    } else if (q.type === "en_to_zh") {
      t = q.target || ((q.tags || [])[0] || "");
    } else if (q.type === "context_meaning" && q.target) t = q.target;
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

  function citationPlainText(q) {
    if (q.citation) return q.citation;
    var sr = q.sourceRef || {}, docId = sr.docId || "";
    if (!docId) return (q.__dynamic || q.quizTrack === "vocab") ? "词库来源（无原文跳转参数）" : "无标注出处";
    var d = docIndexById(docId) || docCache[docId];
    var title = d ? (d.titleZh || d.title || docId) : docId;
    var sec = d && docCache[docId] && docCache[docId].sections ? docCache[docId].sections[sr.secIndex] : null;
    var secLabel = "";
    if (sec && sec.num != null) secLabel = docId.charAt(0).toUpperCase() === "T" ? ("Article " + sec.num) : ("Section " + sec.num);
    else if (sr.secIndex != null) secLabel = "Section " + (Number(sr.secIndex) + 1);
    return (title.length > 38 ? title.slice(0, 36) + "…" : title) + (secLabel ? " · " + secLabel : "");
  }

  function fullSentenceAnswered(q) {
    return String(q.sentence || "").replace(/_{3,}/g, (q.options || [])[q.answer] || "");
  }

  function answerQuestion(i) {
    if (quiz.answered || quiz.review) return;
    var q = quiz.current; if (!q) return;
    quiz.answered = true; quiz.answeredAt = Date.now();
    quiz.chosenMap[quiz.idx] = i;
    var correct = i === q.answer;
    if (correct) quiz.correct++;
    recordActivity("quizDone", 1);
    if (correct) recordActivity("quizCorrect", 1);

    // quizStats 记录
    var qid = q.id || ("Q" + Math.random().toString(36).slice(2, 8));
    var st = state.quizStats[qid] || { right: 0, wrong: 0, lastWrong: 0 };
    if (correct) st.right = (st.right || 0) + 1; else { st.wrong = (st.wrong || 0) + 1; st.lastWrong = Date.now(); }
    state.quizStats[qid] = st;

    // quizWrong：答错写入并 streakRight 归零；答对 streakRight++，连续 2 次自动移出
    if (!correct) {
      var prevW = state.quizWrong[qid];
      state.quizWrong[qid] = {
        qid: qid, id: qid, type: q.type, category: q.category, tags: q.tags || [], errorCat: errorCatFor(q), prompt: q.prompt || "",
        sentence: q.sentence, target: q.target || "", blankText: q.blankText || "", options: q.options, answer: q.answer, chosen: i,
        chosenText: (q.options || [])[i], answerText: (q.options || [])[q.answer],
        explanations: q.explanations || [], summaryZh: q.summaryZh || "", sourceRef: q.sourceRef || null,
        wrongCount: (prevW ? prevW.wrongCount || 1 : 0) + 1, streakRight: 0, lastAt: Date.now()
      };
      var sr = q.sourceRef || {};
      pushLearningEvent("train", "wrong", "实战错题：" + (q.target || qid) + (q.topic ? " · " + q.topic : ""),
        sr.docId ? { docId: sr.docId, secIndex: sr.secIndex, paraIndex: sr.paraIndex, topic: q.topic } : (q.topic ? { topic: q.topic } : null));
      quiz.runWrong.push({ q: q, chosen: i });
      vocabLabEnqueueFromWrong(q);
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
      b.textContent = (q.type === "zh_to_en" && q.blankText) ? q.blankText : ((q.options || [])[q.answer] || "");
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
    var fullEn = fullSentenceAnswered(q).replace(/\s+/g, " ").trim();
    var hasSrc = !!(q.sourceRef && q.sourceRef.docId);
    var evHtml = '<div class="qz-evidence"><div class="qz-ev-head"><b>原文依据</b><span>' + esc(citationPlainText(q)) + '</span></div>' +
      (fullEn ? '<div class="qz-ev-sent lr-en" data-dict-scope="1">' + tokenizeHTML(fullEn) + '</div>' : '<p class="qz-ev-fallback">本题无独立原句引用，考点依据见下方逐项解析与考点总结。</p>') +
      (hasSrc ? '<button type="button" class="lr-link-btn qz-ev-goto" data-qb-goto="1">查看原文上下文 →</button>' : '<span class="qz-ev-note">（教学题，未绑定原文段落定位）</span>') + '</div>';
    fb.innerHTML = banner + evHtml + '<div class="qz-exp-list">' + rows + '</div>' +
      (q.summaryZh ? '<div class="qz-summary"><b>考点总结</b>' + esc(q.summaryZh) + '</div>' : "");
    on(fb.querySelector("[data-qb-goto]"), "click", goSourceFromQuiz);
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
    if (quiz.examMode && !quiz.examRevealed && !quiz.review) { btn.hidden = true; return; }
    var w = answerWordForQuestion(q);
    if (!w) { btn.hidden = true; return; }
    btn.hidden = false;
    var saved = !!state.wordbook[w.toLowerCase()];
    btn.classList.toggle("is-saved", saved);
    btn.textContent = saved ? "★ 已在生词本" : "☆ 加入生词本（" + (w.length > 14 ? w.slice(0, 12) + "…" : w) + "）";
  }

  function goSourceFromQuiz() {
    if (examDictLocked()) { toast("测验模式不可查询原文，交卷后可查看"); return; }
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
    if (!quiz.review && quiz.queue.length) {
      state.quizHistory = state.quizHistory || [];
      state.quizHistory.unshift({
        at: Date.now(), total: quiz.queue.length, correct: quiz.correct,
        modeSource: quiz.modeSource, examMode: quiz.examMode, returnTo: quiz.returnTo,
        queue: quiz.queue, chosenMap: quiz.chosenMap
      });
      if (state.quizHistory.length > 20) state.quizHistory.length = 20;
      pushLearningEvent("train", "quiz", "实战训练 " + quiz.correct + "/" + quiz.queue.length,
        quiz.modeSource ? { modeSource: quiz.modeSource } : null);
      saveState();
    }
    quiz.examRevealed = true;
    if (ses) ses.classList.remove("exam-locked");
    var rbw = $("#returnWrongbook"); if (rbw) rbw.hidden = quiz.returnTo !== "wrongbook";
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
  var wrongTab = "quiz", wrongErrCat = "all";
  function renderWrongbook() {
    updateBadges();
    $$(".wbk-tab").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-wbtab") === wrongTab); });
    var qp = $("#wbkQuizPane"), vp = $("#wbkVocabPane");
    if (qp) qp.hidden = wrongTab !== "quiz";
    if (vp) vp.hidden = wrongTab !== "vocab";

    if (wrongTab === "quiz") {
      var tf = ($("#wbkTypeFilter") || {}).value || "all";
      var allItems = wrongItemsList();
      var items = allItems.sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); }).filter(function (w) {
        return (tf === "all" || w.type === tf) && (wrongErrCat === "all" || errorCatFor(w) === wrongErrCat);
      });
      $$("#wbkErrorCatBtns .wbk-cat-btn").forEach(function (b) {
        var c = b.getAttribute("data-wberrcat");
        var n = c === "all" ? allItems.length : allItems.filter(function (w) { return errorCatFor(w) === c; }).length;
        b.classList.toggle("is-active", wrongErrCat === c);
        b.textContent = (c === "all" ? "全部" : c) + " (" + n + ")";
      });
      setHTML("#wbkQuizList", items.map(function (w) {
        var ec = errorCatFor(w);
        return '<div class="qz-wrong-item" data-wqid="' + esc(w.qid) + '">' +
          '<div class="qz-wr-meta"><span><span class="wbk-err-badge" data-errcat="' + esc(ec) + '">' + esc(ec) + '</span> ' + esc(QTYPE_SHORT[w.type] || w.type || "题目") + (w.category ? " · " + esc(w.category) + " · 答错 " + (w.wrongCount || 1) + " 次 · 连续答对 " + (w.streakRight || 0) + "/2" : "") + '</span>' +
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
      if (we && !items.length && allItems.length) we.querySelector("span").textContent = "当前题型/归类筛选下没有错题（全部错题共 " + allItems.length + " 题，可切换上方归类按钮查看）。";
      else if (we && we.querySelector("span") && !allItems.length) we.querySelector("span").textContent = "当前没有未攻克的实战错题。完成一轮实战训练后，答错的题目会自动记录在这里。";
      var rb = $("#wbkRetrainBtn"); if (rb) rb.disabled = !items.length;
      var rcb = $("#wbkRetrainCatBtn"); if (rcb) rcb.disabled = !items.length;
    } else {
      var list = vocab.filter(function (v) { return state.wrong.indexOf(v.id) >= 0; });
      setHTML("#legacyWrongList", list.map(termItemHTML).join(""));
      $$("#legacyWrongList .term-item").forEach(function (b) { b.addEventListener("click", function () { openDrawer(b.getAttribute("data-id")); }); });
      var le = $("#legacyWrongEmpty"); if (le) le.hidden = list.length > 0;
      var lw = $("#legacyWrongList"); if (lw) lw.hidden = list.length === 0;
    }
  }

  function startWrongRetrain(onlyQid, forceErrCat) {
    var catFilter = forceErrCat !== undefined ? forceErrCat : wrongErrCat;
    var items = wrongItemsList().filter(function (w) { return (!onlyQid || w.qid === onlyQid) && (catFilter === "all" || errorCatFor(w) === catFilter); });
    var tf = ($("#wbkTypeFilter") || {}).value || "all";
    items = items.filter(function (w) { return tf === "all" || w.type === tf; }).sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });
    var countSel = ($("#wbkRetrainCount") || {}).value || "10";
    if (!onlyQid && countSel !== "all") items = items.slice(0, parseInt(countSel, 10) || 10);
    var qs = shuffle(items.map(wrongItemToQ));
    if (!qs.length) { toast("当前筛选下没有可重练的错题"); return; }
    go("train");
    startQuiz(qs, "wrong", { returnTo: "wrongbook" });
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


  // ---------- v3.0 第一阶段：术语模块（近义词对比 / 词汇测试） ----------
  var termsTab = "list", synSelectedId = null, vqMode = "zh_to_en";

  function applyTermsTabVisibility() {
    $$("#termsTabs .terms-tab").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-termtab") === termsTab); });
    var lp = $("#termsListPanel"), sp = $("#termsSynPanel"), qp = $("#termsQuizPanel");
    if (lp) lp.hidden = termsTab !== "list";
    if (sp) sp.hidden = termsTab !== "syn";
    if (qp) qp.hidden = termsTab !== "quiz";
    var groups = window.V3_SYNONYM_GROUPS || [];
    setText("#synGroupCount", groups.length ? String(groups.length) : "—");
    if (termsTab === "syn") renderSynPanel();
    else if (termsTab === "quiz") renderTermsQuizPanel();
  }

  function sourceKindLabel(sk) {
    return sk === "case" ? "真实判决原句" : sk === "treaty" ? "条约官方文本" : sk === "contract" ? "真实合同原句" : "真实文书原句";
  }

  function renderSynPanel() {
    var groups = window.V3_SYNONYM_GROUPS || [];
    var nav = $("#synGroupNav"), body = $("#synGroupBody");
    if (!nav || !body) return;
    if (!groups.length) {
      nav.innerHTML = '<div class="syn-nav-empty">词组列表加载中</div>';
      body.innerHTML = '<div class="syn-empty-card"><b>近义法律术语辨析数据正在整理发布中</b><p>数据文件接入后，此处将自动列出全部近义词组的核心含义、法律语境、关键区别、常见搭配与真实文书例句对比。</p></div>';
      return;
    }
    if (!groups.some(function (g) { return g.id === synSelectedId; })) synSelectedId = groups[0].id;
    nav.innerHTML = groups.map(function (g, gi) {
      var active = g.id === synSelectedId;
      return '<button type="button" class="syn-nav-item' + (active ? " is-active" : "") + '" data-syn-id="' + esc(g.id) + '">' +
        '<span class="syn-nav-idx">' + (gi + 1 < 10 ? "0" + (gi + 1) : String(gi + 1)) + '</span><span class="syn-nav-txt"><b>' + esc(g.titleZh || g.titleEn || g.id) + '</b><small>' + esc((g.members || []).join(" / ") || g.titleEn || "") + '</small></span></button>';
    }).join("");
    var g = groups.filter(function (x) { return x.id === synSelectedId; })[0] || groups[0];
    renderSynGroupDetail(g);
  }

  function renderSynGroupDetail(g) {
    var body = $("#synGroupBody"); if (!body) return;
    var html = '<div class="syn-head"><div class="eyebrow">SYNONYM COMPARISON</div><h2>' + esc(g.titleZh || "") + '<span>' + esc(g.titleEn || "") + '</span></h2>' +
      (g.members && g.members.length ? '<div class="syn-member-tags">' + g.members.map(function (m) { return '<span class="syn-member-pill">' + esc(m) + '</span>'; }).join("") + '</div>' : "") + '</div>' +
      (g.noteZh ? '<div class="syn-note-box"><b>总述辨析</b><p>' + esc(g.noteZh) + '</p></div>' : "") +
      (g.examTipZh ? '<div class="syn-tip-box"><b>易混提示</b><p>' + esc(g.examTipZh) + '</p></div>' : "");

    var rows = Array.isArray(g.rows) ? g.rows : [];
    if (rows.length) {
      html += '<div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>术语与操作</th><th>核心含义</th><th>法律语境</th><th>关键区别</th><th>常见搭配</th><th>真实例句</th></tr></thead><tbody>';
      rows.forEach(function (r) {
        var term = String(r.term || "");
        var low = term.toLowerCase();
        var inVocab = vocab.filter(function (v) { return (v.term || "").toLowerCase() === low; })[0];
        var wb = state.wordbook[low] || state.wordbook[lookupWord(term).lemma];
        var mst = isTermMastered(low);
        var ex = r.example || {};
        html += '<tr>' +
          '<td data-label="术语">' + '<div class="syn-term-cell"><b class="syn-term-name">' + esc(term) + '</b>' + (mst ? '<span class="syn-mst-tag">已掌握</span>' : "") + '</div>' +
            '<div class="syn-term-ops">' + (inVocab ? '<button type="button" class="btn-outline btn-xs" data-syn-view="' + esc(inVocab.id) + '">查看词条</button>' : "") +
            '<button type="button" class="btn-outline btn-xs" data-syn-save="' + esc(low) + '">' + (wb ? "★ 移出生词本" : "☆ 加入生词本") + '</button></div></td>' +
          '<td data-label="核心含义">' + esc(r.coreMeaningZh || "—") + '</td>' +
          '<td data-label="法律语境">' + esc(r.legalContextZh || "—") + '</td>' +
          '<td data-label="关键区别">' + esc(r.differenceZh || "—") + '</td>' +
          '<td data-label="常见搭配">' + (arr(r.collocations).length ? arr(r.collocations).map(function (c) { return '<button type="button" class="kt-chip syn-kt-chip" data-kt="' + esc(c) + '">' + esc(c) + '</button>'; }).join(" ") : "—") + '</td>' +
          '<td data-label="真实例句">' + (ex.en ? '<div class="syn-ex-box"><div class="lr-en syn-ex-en" data-dict-scope="1">' + tokenizeHTML(ex.en) + '</div>' +
            (ex.zh ? '<div class="syn-ex-zh">' + esc(ex.zh) + '</div>' : "") +
            '<div class="syn-ex-meta"><span class="lr-kind-tag ' + (ex.sourceKind === "case" ? "k-case" : ex.sourceKind === "treaty" ? "k-treaty" : "k-contract") + '">' + sourceKindLabel(ex.sourceKind) + '</span>' +
            (ex.sourceLabel ? '<span class="syn-ex-src">' + esc(ex.sourceLabel) + '</span>' : "") + '</div>' +
            '<div class="syn-ex-foot">' + (ex.zhLabel ? '<span class="syn-zhlabel">' + esc(ex.zhLabel) + '</span>' : "") +
            (ex.docId ? '<button type="button" class="lr-link-btn" data-locate-real="1" data-doc="' + esc(ex.docId) + '" data-sec="' + (ex.secIndex != null ? ex.secIndex : 0) + '" data-para="' + (ex.paraIndex != null ? ex.paraIndex : 0) + '">定位文献原文 →</button>' : "") + '</div></div>' : '<span class="syn-no-ex">该词未在当前语料中逐字命中（详见本组辨析）</span>') + '</td>' +
          '</tr>';
      });
      html += '</tbody></table></div>';
    }
    body.innerHTML = html;
  }

  function vocabQuizPoolFor(mode) {
    return bank().filter(function (q) {
      if (mode === "zh_to_en") return q.type === "zh_to_en";
      if (mode === "en_to_zh") return q.type === "en_to_zh";
      if (mode === "context_meaning") return q.type === "context_meaning" && q.quizTrack === "vocab";
      return q.quizTrack === "vocab" || q.type === "zh_to_en" || q.type === "en_to_zh";
    });
  }

  function renderTermsQuizPanel() {
    var counts = {
      zh_to_en: vocabQuizPoolFor("zh_to_en").length,
      en_to_zh: vocabQuizPoolFor("en_to_zh").length,
      context_meaning: vocabQuizPoolFor("context_meaning").length
    };
    setText("#vqN_zh_to_en", counts.zh_to_en + " 题");
    setText("#vqN_en_to_zh", counts.en_to_zh + " 题");
    setText("#vqN_context_meaning", counts.context_meaning + " 题");
    setText("#vqN_mix", (counts.zh_to_en + counts.en_to_zh + counts.context_meaning) + " 题");
    $$("#termsQuizModes .vq-mode-card").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-vqmode") === vqMode); });
    var pool = vocabQuizPoolFor(vqMode);
    var n = parseInt(($("#termsQuizCount") || {}).value || "5", 10) || 5;
    setText("#termsQuizPoolInfo", pool.length ? ("当前模式可抽 " + pool.length + " 题，本轮抽取 " + Math.min(n, pool.length) + " 题") : "当前模式题库接入中（0 题可抽）；可先使用「词库例句自测（备用）」练习内置 110 词。");
    var btn = $("#startTermsQuizBtn"); if (btn) btn.disabled = !pool.length;
  }

  function startTermsVocabTest(useBuiltin) {
    var n = parseInt(($("#termsQuizCount") || {}).value || "5", 10) || 5;
    var qs = [], label = "";
    if (useBuiltin) {
      var vs = shuffle(vocab).slice(0, n);
      vs.forEach(function (v) { var q = makeVocabQuestion(v); if (q) qs.push(q); });
      label = "词库例句自测";
      if (!qs.length) { toast("当前词库暂未生成出符合结构的例句题"); return; }
    } else {
      var pool = vocabQuizPoolFor(vqMode);
      if (!pool.length) { toast("当前模式词库题正在整理中，可先使用词库例句自测"); return; }
      qs = pickQueueFromPool(pool, n);
      label = vqMode === "zh_to_en" ? "词汇测试·中译英" : vqMode === "en_to_zh" ? "词汇测试·英译中" : vqMode === "context_meaning" ? "词汇测试·语境选词" : "词汇测试·混合";
    }
    state.practiceLog.vocabTests = (state.practiceLog.vocabTests || 0) + 1;
    saveState();
    quiz.vocabTestLabel = label;
    go("train");
    startQuiz(qs, "vocabtest");
  }


  // ---------- v3.0 阅览室增强：PDF / 收藏进度 / 句译与长难句 / 判例 Brief 扩展 ----------
  var VERIFIED_PDF_URLS = {
    K001: "https://tile.loc.gov/storage-services/service/ll/usrep/usrep563/usrep563333/usrep563333.pdf",
    K002: "https://icsidfiles.worldbank.org/icsid/ICSIDBLOBS/OnlineAwards/C4/DC504_En.pdf",
    K003: "https://www.wto.org/English/Tratop_E/dispu_e/58abr.pdf"
  };
  var pdfModalDoc = null, pdfTabCur = "online";

  function getOfficialPdfUrl(doc) {
    if (!doc) return "";
    if (VERIFIED_PDF_URLS[doc.id]) return VERIFIED_PDF_URLS[doc.id];
    var su = String(doc.sourceUrl || "");
    if (safeUrl(su) && /\.pdf(?:$|[?#])/i.test(su)) return su;
    return "";
  }
  function openPdfModal() {
    var doc = (reader && reader.doc) || null;
    if (!doc) { toast("全文尚未载入完成，请稍后再试"); return; }
    pdfModalDoc = doc;
    var m = $("#pdfModal"); if (!m) return;
    setText("#pdfModalTitle", "PDF 原件与导出 · " + doc.id);
    setText("#pdfModalSub", (doc.titleZh || "") + (doc.titleZh && doc.title ? " · " : "") + (doc.title || ""));
    switchPdfTab("online");
    m.hidden = false;
    closeDictPop();
  }
  function closePdfModal() {
    var m = $("#pdfModal"); if (m) m.hidden = true;
    var op = $("#pdfOnlinePane"); if (op) op.innerHTML = "";
  }
  function switchPdfTab(tab) {
    if (tab !== "print") tab = "online";
    pdfTabCur = tab;
    $$(".pdf-tab").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-pdftab") === tab); });
    var op = $("#pdfOnlinePane"), pp = $("#pdfPrintPane");
    if (tab === "online") {
      if (op) { renderPdfOnlinePane(); op.hidden = false; }
      if (pp) pp.hidden = true;
    } else {
      if (op) op.hidden = true;
      if (pp) pp.hidden = false;
    }
  }
  function renderPdfOnlinePane() {
    var op = $("#pdfOnlinePane"); if (!op) return;
    var doc = pdfModalDoc;
    if (!doc) { op.innerHTML = '<p class="pdf-note">未找到当前文献。</p>'; return; }
    var pdfUrl = getOfficialPdfUrl(doc);
    if (pdfUrl) {
      var isVerified = !!VERIFIED_PDF_URLS[doc.id];
      op.innerHTML = '<div class="pdf-online-bar">' +
        '<div class="pdf-online-meta"><b>官方 PDF 原件</b>（' + (isVerified ? "已核实官方直链" : "来源页官方 PDF") + '）<span>若内嵌预览被官网安全策略拦截或空白，请点击右侧新窗口打开。</span></div>' +
        '<a class="btn-outline btn-sm" href="' + esc(pdfUrl) + '" target="_blank" rel="noopener noreferrer">在新窗口打开官方 PDF ↗</a></div>' +
        '<iframe class="pdf-frame" src="' + esc(pdfUrl) + '" title="官方 PDF 原件预览" loading="lazy"></iframe>' +
        '<p class="pdf-src-line">PDF 直链：<a href="' + esc(pdfUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(pdfUrl) + '</a></p>';
    } else {
      var su = safeUrl(doc.sourceUrl) ? doc.sourceUrl : "";
      op.innerHTML = '<div class="pdf-web-only">' +
        '<div class="pdf-web-badge">官方发布格式说明</div>' +
        '<h4>本文件官方发布格式为网页文本</h4>' +
        '<p>该文献未提供已核实的官方 PDF 直链。为避免指向失效或非官方地址，本站不猜测、不拼接 PDF 链接。您可以直接前往官方网页原文查阅，或切换到「本页双语全文导出 PDF（打印版）」自行保存本页全文。</p>' +
        '<div class="pdf-web-ops">' +
          (su ? '<a class="btn-solid btn-sm" href="' + esc(su) + '" target="_blank" rel="noopener noreferrer">前往官方网页原文 ↗</a>' : '<span class="pdf-note">暂无可用来源链接</span>') +
          '<button type="button" class="btn-outline btn-sm" data-pdftab="print">使用本页全文导出 PDF →</button>' +
        '</div>' +
        (su ? '<p class="pdf-src-line">官方来源：' + esc(su) + '</p>' : "") +
      '</div>';
    }
  }
  function buildPrintSheetHTML(doc, lang) {
    var bi = lang !== "en";
    var secs = doc.sections || [];
    var html = '<div class="ps-cover"><div class="ps-kicker">LegalEase · 涉外法治学习平台（本页全文导出 · 仅供个人学习）</div>' +
      '<h1 class="ps-title">' + esc(doc.title || doc.id) + '</h1>' +
      (doc.titleZh ? '<div class="ps-title-zh">' + esc(doc.titleZh) + '</div>' : "") +
      '<div class="ps-meta">文献编号：' + esc(doc.id) + ' · 类型：' + esc(KIND_ZH[doc.kind] || doc.kind || "文献") + ' · 法域：' + esc(doc.jurisdiction || "—") + ' · 年份：' + esc(doc.year || "—") + '</div>' +
      '<div class="ps-meta">原文出处：' + esc(doc.source || "—") + (safeUrl(doc.sourceUrl) ? "（" + esc(doc.sourceUrl) + "）" : "") + '</div>' +
      '<div class="ps-meta">中文译文来源说明：' + esc(doc.zhSource || "—") + ' · 内容范围：' + (bi ? "英中双语对照" : "纯英文") + ' · 共 ' + secs.length + ' 个 Section · 导出生成日期：' + esc(todayStr()) + '</div></div>';
    secs.forEach(function (s, si) {
      html += '<section class="ps-sec"><h2 class="ps-sec-h">' + esc(fmtSecNum(s.num, doc.kind)) + " " + esc(s.headingEn || "") + (bi && s.headingZh ? '<span class="ps-sec-hzh">（' + esc(s.headingZh) + '）</span>' : "") + '</h2>';
      (s.paragraphs || []).forEach(function (p) {
        html += '<div class="ps-pair"><p class="ps-en">' + esc(p.en || "") + '</p>' + (bi && p.zh ? '<p class="ps-zh">' + esc(p.zh) + '</p>' : "") + '</div>';
      });
      html += '</section>';
    });
    return html;
  }
  function doPdfPrint() {
    var doc = pdfModalDoc || (reader && reader.doc);
    if (!doc) { toast("请先打开一篇文献再导出"); return; }
    var lang = ($("#pdfPrintLangSel") || {}).value || "bi";
    var sheet = $("#printSheet"); if (!sheet) return;
    sheet.innerHTML = buildPrintSheetHTML(doc, lang);
    sheet.hidden = false;
    closeDictPop();
    var restored = false;
    function restore() {
      if (restored) return; restored = true;
      sheet.hidden = true;
      window.removeEventListener("afterprint", restore);
    }
    window.addEventListener("afterprint", restore);
    try { window.print(); } catch (e) {}
    setTimeout(restore, 1200);
    toast("已生成打印版式：请在打印窗口选择「另存为 PDF」");
  }

  // ---------- 收藏与阅读进度 ----------
  function toggleBookmarkDoc(docId) {
    if (!docId) return;
    state.bookmarkedDocs = state.bookmarkedDocs || {};
    var onFlag = !state.bookmarkedDocs[docId];
    if (onFlag) {
      state.bookmarkedDocs[docId] = Date.now();
      pushLearningEvent("reading", "bookmark", "收藏文献：" + activeDocTitleFor(docId), { docId: docId });
      toast("已收藏该文献");
    } else {
      delete state.bookmarkedDocs[docId];
      pushLearningEvent("reading", "unbookmark", "取消收藏：" + activeDocTitleFor(docId), { docId: docId });
      toast("已取消收藏");
    }
    saveState();
    syncReaderBookmarkBtn();
    if (currentView === "reading" && !(reader && reader.docId && $("#readerHost") && !$("#readerHost").hidden)) renderShelf();
  }
  function syncReaderBookmarkBtn() {
    if (!reader || !reader.rootEl || !reader.docId) return;
    var b = reader.rootEl.querySelector("[data-r='bm-btn']");
    if (!b) return;
    var bm = !!(state.bookmarkedDocs && state.bookmarkedDocs[reader.docId]);
    b.textContent = bm ? "★ 已收藏" : "☆ 收藏";
    b.classList.toggle("is-bm", bm);
    b.setAttribute("aria-pressed", bm ? "true" : "false");
  }
  function updateDocProgress() {
    if (!reader || !reader.doc || !reader.rootEl || !document.contains(reader.rootEl)) return;
    var sc = reader.rootEl.querySelector("[data-r='scroll']"); if (!sc) return;
    var id = reader.docId;
    var maxTop = sc.scrollHeight - sc.clientHeight;
    var ratio = maxTop <= 8 ? 1 : Math.min(1, Math.max(0, sc.scrollTop / maxTop));
    var lp = currentTopParaPos();
    reader.lastPara = lp;
    var lastSec = lp.si != null ? lp.si : (reader.secCur || 0);
    state.docProgress = state.docProgress || {};
    var prevPct = Number((state.docProgress[id] || {}).pct) || 0;
    // 进度取历史最高值（避免刷新初期滚动位置尚未恢复时把已完成进度清零）；滚动位置单独保存用于精确续读
    var pct = Math.max(prevPct, Math.round(ratio * 100));
    state.docProgress[id] = { pct: pct, lastSec: lastSec, lastPara: lp, scrollRatio: Math.round(ratio * 10000) / 10000, updatedAt: Date.now() };
    if (prevPct === 0 && pct > 0) {
      pushLearningEvent("reading", "start", "开始阅读：" + activeDocTitleFor(id), { docId: id, secIndex: lastSec, paraIndex: lp.pi });
    } else if (prevPct < 80 && pct >= 80) {
      pushLearningEvent("reading", "finish", "读完文献：" + activeDocTitleFor(id), { docId: id, secIndex: lastSec, paraIndex: lp.pi });
    }

    var act = ensureTodayActivity();
    act._docs = act._docs || {};
    if (!act._docs[id]) { act._docs[id] = 1; act.docsRead = (Number(act.docsRead) || 0) + 1; }
    reader._countedSecs = reader._countedSecs || {};
    if (!reader._countedSecs[lastSec]) {
      reader._countedSecs[lastSec] = true;
      act.pagesOrSecs = (Number(act.pagesOrSecs) || 0) + 1;
    }
    saveState();
  }
  function scheduleDocProgress() {
    if (!reader || !reader.doc) return;
    if (reader._progTimer) return;
    reader._progTimer = setTimeout(function () {
      if (reader) reader._progTimer = null;
      updateDocProgress();
    }, 300);
  }

  // ---------- 英文切句（保护缩写、小数点与条款编号；优先委托 LESentenceExtract） ----------
  function splitSentencesPlain(text) {
    if (typeof window !== "undefined" && window.LESentenceExtract && typeof window.LESentenceExtract.splitLegalSentences === "function") {
      return window.LESentenceExtract.splitLegalSentences(text);
    }
    var s = String(text || "").replace(/\s+/g, " ").trim();
    if (!s) return [];
    var PROT = "\uE000";
    s = s.replace(/\b(\d+)\.(\d+)\b/g, "$1" + PROT + "$2");
    var abbrs = ["U.S.", "U.K.", "U.N.", "e.g.", "i.e.", "etc.", "Inc.", "Ltd.", "Corp.", "Co.", "LLC.", "LLP.", "L.L.C.", "L.L.P.", "v.", "vs.", "Art.", "Arts.", "Sec.", "Secs.", "No.", "Nos.", "Mr.", "Mrs.", "Ms.", "Dr.", "Prof.", "St.", "S.A.", "A.G.", "p.m.", "a.m.", "Jan.", "Feb.", "Mar.", "Apr.", "Jun.", "Jul.", "Aug.", "Sep.", "Sept.", "Oct.", "Nov.", "Dec."];
    abbrs.forEach(function (ab) {
      var pat = ab.split(".").map(function (x) { return escReg(x); }).join("\\.");
      s = s.replace(new RegExp(pat, "g"), function (m) { return m.replace(/\./g, PROT); });
    });
    s = s.replace(/\b([A-Z])\./g, "$1" + PROT);
    var out = [], start = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch !== "." && ch !== "!" && ch !== "?") continue;
      if (ch === "." && s.charAt(i + 1) === ".") continue;
      var j = i + 1;
      while (j < s.length && s.charAt(j) === " ") j++;
      if (j >= s.length) { var tail = s.slice(start, j).replace(new RegExp(PROT, "g"), ".").trim(); if (tail) out.push(tail); start = j; break; }
      var nc = s.charAt(j);
      if (/[A-Z"“‘'(\[]/.test(nc)) {
        var seg = s.slice(start, i + 1).replace(new RegExp(PROT, "g"), ".").trim();
        if (seg) out.push(seg);
        start = j; i = j - 1;
      }
    }
    if (start < s.length) { var last = s.slice(start).replace(new RegExp(PROT, "g"), ".").trim(); if (last) out.push(last); }
    return out;
  }
  function splitZhSentences(zh) {
    var m = String(zh || "").match(/[^。！？]+[。！？]?/g);
    return m ? m.map(function (x) { return x.trim(); }).filter(Boolean) : [];
  }
  function normLS(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function findLongSentenceMatch(docId, sentEn) {
    var list = arr(window.V3_LONG_SENTENCES).filter(function (x) { return x && x.docId === docId && x.sentenceEn; });
    if (!list.length) return null;
    var ns = normLS(sentEn); if (!ns) return null;
    for (var i = 0; i < list.length; i++) {
      if (normLS(list[i].sentenceEn) === ns) return list[i];
    }
    return null;
  }
  function buildLSHighlightRanges(sentEn, ls) {
    var low = sentEn.toLowerCase(), cands = [];
    // 空白归一化索引映射（处理原句与标注片段间多空格/换行差异）
    var mapBack = [], compactChars = [], wroteSpace = false;
    for (var i2 = 0; i2 < low.length; i2++) {
      if (/\s/.test(low.charAt(i2))) {
        if (!wroteSpace) { compactChars.push(" "); mapBack.push(i2); wroteSpace = true; }
      } else { compactChars.push(low.charAt(i2)); mapBack.push(i2); wroteSpace = false; }
    }
    var compactLow = compactChars.join("");
    function findNorm(subLow) {
      var direct = low.indexOf(subLow);
      if (direct >= 0) return { s: direct, e: direct + subLow.length };
      var nSub = subLow.replace(/\s+/g, " ").trim();
      if (!nSub) return null;
      var idx = compactLow.indexOf(nSub);
      if (idx < 0 || !mapBack.length) return null;
      var s0 = mapBack[idx], lastI = Math.min(mapBack.length - 1, idx + nSub.length - 1);
      var e0 = mapBack[lastI] + 1;
      return { s: s0, e: e0 };
    }
    function pushRange(txt, kind) {
      if (!txt) return;
      var t = String(txt).trim(); if (t.length < 2) return;
      var fp = findNorm(t.toLowerCase());
      if (!fp) return;
      var s = fp.s, e = fp.e;
      while (s > 0 && /[A-Za-z]/.test(sentEn.charAt(s - 1))) s--;
      while (e < sentEn.length && /[A-Za-z]/.test(sentEn.charAt(e))) e++;
      cands.push({ s: s, e: e, kind: kind });
    }
    if (ls.mainClause && ls.mainClause.text) pushRange(ls.mainClause.text, "m");
    arr(ls.clauses).forEach(function (c) { if (c && c.text) pushRange(c.text, "c"); });
    arr(ls.modifiers).forEach(function (m) { if (m && m.text) pushRange(m.text, "d"); });
    cands.sort(function (a, b) { return (b.e - b.s) - (a.e - a.s) || a.s - b.s; });
    var picked = [];
    cands.forEach(function (c) {
      var overlap = picked.some(function (p) { return c.s < p.e && c.e > p.s; });
      if (!overlap) picked.push(c);
    });
    picked.sort(function (a, b) { return a.s - b.s; });
    return picked;
  }
  function tokenizeWithLSRanges(text, ranges) {
    if (!ranges.length) return tokenizeHTML(text);
    var out = "", cur = 0;
    ranges.forEach(function (r) {
      if (r.s < cur) return;
      out += tokenizeHTML(text.slice(cur, r.s));
      out += '<span class="ls-seg ls-seg-' + r.kind + '">' + tokenizeHTML(text.slice(r.s, r.e)) + "</span>";
      cur = r.e;
    });
    out += tokenizeHTML(text.slice(cur));
    return out;
  }
  function syntaxHintsHTML(sentEn) {
    var s = String(sentEn || "");
    var words = s.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g) || [];
    var connRe = /\b(?:that|which|who|whom|whose|where|when|whereas|although|though|if|unless|because|while|since|until|before|after|provided that|insofar as|so that|such that)\b/gi;
    var conns = (s.match(connRe) || []).map(function (x) { return x.toLowerCase(); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 8);
    var passives = s.match(/\b(?:is|are|was|were|be|been|being)\s+(?:not\s+|duly\s+|expressly\s+|hereby\s+)?[a-z]{3,}(?:ed|en)\b/gi) || [];
    passives = passives.map(function (x) { return x.toLowerCase(); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 4);
    var andN = (s.match(/\band\b/gi) || []).length, orN = (s.match(/\bor\b/gi) || []).length, butN = (s.match(/\bbut\b/gi) || []).length, semiN = (s.split(";").length - 1);
    var prepRe = /\b(?:in accordance with|pursuant to|subject to|without prejudice to|for the purposes of|in respect of|by virtue of|in relation to|with respect to|on behalf of|in the event of|under the provisions of)\b[^,.;]{0,95}/gi;
    var preps = (s.match(prepRe) || []).map(function (x) { return x.trim(); }).slice(0, 3);
    return '<div class="ls-auto-note"><b>自动句法线索（非人工精析）</b> · 本句未匹配到人工长难句精析条目，以下由本地规则即时提取，仅供拆解参考。</div>' +
      '<ul class="ls-auto-list">' +
        '<li><b>长度与标点：</b>约 ' + words.length + ' 个英文单词；分号 ' + semiN + ' 处（分号常连接并列款项或独立分句）。</li>' +
        '<li><b>从属/关系连词：</b>' + (conns.length ? conns.map(function (c) { return "<code>" + esc(c) + "</code>"; }).join("、") + "（提示可能存在从句或关系修饰，需结合谓语动词判断边界）" : "未检出常见从属连词，可能是并列句或简单句。") + '</li>' +
        '<li><b>被动语态线索：</b>' + (passives.length ? passives.map(function (p) { return "<code>" + esc(p) + "</code>"; }).join("、") : "未检出典型 be + 过去分词结构。") + '</li>' +
        '<li><b>并列连词与转折：</b>and × ' + andN + '，or × ' + orN + '，but × ' + butN + '。</li>' +
        (preps.length ? '<li><b>长介词短语（常为修饰成分）：</b>' + preps.map(function (p) { return "<code>" + esc(p) + "</code>"; }).join("<br>") + '</li>' : "") +
      '</ul>';
  }
  function longSentenceBlocksHTML(ls, showHighlightSwitch, openKey, omitTrans) {
    var html = '<div class="ls-detail">' + (!omitTrans && ls.translationZh ? '<div class="ls-trans-zh" style="font-size:12px;color:var(--ink-2);margin-bottom:8px;line-height:1.7"><b>参考译文：</b>' + esc(ls.translationZh) + '</div>' : '');
    if (showHighlightSwitch) {
      html += '<div class="ls-hl-bar"><label class="chk-inline"><input type="checkbox" data-ls-hl-toggle="' + esc(openKey) + '"' + (reader.lsHlMap && reader.lsHlMap[openKey] ? " checked" : "") + '> 高亮原句成分</label>' +
        '<span class="ls-lg"><i class="ls-sw-m"></i>主句</span><span class="ls-lg"><i class="ls-sw-c"></i>从句</span><span class="ls-lg"><i class="ls-sw-d"></i>修饰成分</span></div>';
    }
    html += '<div class="ls-parts">';
    html += '<div class="ls-part ls-part-m"><div class="ls-part-h"><span class="ls-tag ls-tag-m">主句 Main Clause</span></div>' +
      (ls.mainClause && ls.mainClause.text ? '<div class="ls-part-en lr-en" data-dict-scope="1">' + tokenizeHTML(ls.mainClause.text) + '</div>' + (ls.mainClause.explainZh ? '<div class="ls-part-zh">' + esc(ls.mainClause.explainZh) + '</div>' : "") : '<p class="ls-part-zh">未标注主句</p>') + '</div>';
    var cls = arr(ls.clauses);
    html += '<div class="ls-part ls-part-c"><div class="ls-part-h"><span class="ls-tag ls-tag-c">从句 Clauses（' + cls.length + '）</span></div>' +
      (cls.length ? cls.map(function (c) {
        return '<div class="ls-sub-item"><div class="ls-sub-en lr-en" data-dict-scope="1">' + tokenizeHTML(c.text || "") + '</div><div class="ls-sub-meta">' + (c.typeZh ? '<span class="ls-chip">' + esc(c.typeZh) + '</span>' : "") + (c.roleZh ? '<span>' + esc(c.roleZh) + '</span>' : "") + '</div></div>';
      }).join("") : '<p class="ls-part-zh">未单列从句成分</p>') + '</div>';
    var mods = arr(ls.modifiers);
    html += '<div class="ls-part ls-part-d"><div class="ls-part-h"><span class="ls-tag ls-tag-d">修饰成分 Modifiers（' + mods.length + '）</span></div>' +
      (mods.length ? mods.map(function (m) {
        return '<div class="ls-sub-item"><div class="ls-sub-en lr-en" data-dict-scope="1">' + tokenizeHTML(m.text || "") + '</div><div class="ls-sub-meta">' + (m.kindZh ? '<span class="ls-chip">' + esc(m.kindZh) + '</span>' : "") + (m.modifyZh ? '<span>' + esc(m.modifyZh) + '</span>' : "") + '</div></div>';
      }).join("") : '<p class="ls-part-zh">未单列修饰成分</p>') + '</div>';
    html += '</div></div>';
    return html;
  }

  function sentAsideHTML(doc) {
    var secs = doc.sections || [];
    if (!secs.length) return '<div class="lr-aside-pad">本篇暂无段落可供切句。</div>';
    // 展平全部段落以支持上一段/下一段
    var flat = [];
    secs.forEach(function (s, si) { (s.paragraphs || []).forEach(function (p, pi) { flat.push({ si: si, pi: pi, p: p }); }); });
    if (!flat.length) return '<div class="lr-aside-pad">本篇暂无段落可供切句。</div>';
    if (reader.sentSecIdx == null || reader.sentParaIdx == null) {
      reader.sentSecIdx = Math.min(reader.secCur || 0, secs.length - 1);
      reader.sentParaIdx = 0;
    }
    var curFlatIdx = 0, found = false;
    for (var f = 0; f < flat.length; f++) {
      if (flat[f].si === Number(reader.sentSecIdx) && flat[f].pi === Number(reader.sentParaIdx)) { curFlatIdx = f; found = true; break; }
    }
    if (!found) { curFlatIdx = 0; reader.sentSecIdx = flat[0].si; reader.sentParaIdx = flat[0].pi; }
    var item = flat[curFlatIdx], p = item.p, sec = secs[item.si] || {};
    var enSents = splitSentencesPlain(p.en), zhSents = splitZhSentences(p.zh);
    var paired = enSents.length > 0 && enSents.length === zhSents.length;
    var pKeyBase = item.si + "_" + item.pi + "_";

    var html = '<div class="sent-panel" data-sent-para="' + item.si + ':' + item.pi + '">';
    html += '<div class="sent-cur-bar"><div class="sent-cur-txt"><b>句子精读 / 句译</b><span>Section ' + esc(sec.num || (item.si + 1)) + ' · 第 ' + (item.pi + 1) + ' 段</span></div>' +
      '<div class="sent-nav-btns"><button type="button" class="lr-tool-btn" data-sent-nav="-1"' + (curFlatIdx <= 0 ? " disabled" : "") + '>‹ 上一段</button>' +
      '<button type="button" class="lr-tool-btn" data-sent-nav="1"' + (curFlatIdx >= flat.length - 1 ? " disabled" : "") + '>下一段 ›</button></div></div>';

    // 本篇长难句索引
    var docLS = arr(window.V3_LONG_SENTENCES).filter(function (x) { return x && x.docId === doc.id; });
    if (docLS.length) {
      html += '<details class="sent-ls-idx"><summary>本篇人工长难句精析索引（' + docLS.length + ' 条）</summary><div class="sent-ls-idx-list">' +
        docLS.map(function (ls, idx) {
          var q = String(ls.sentenceEn || ""); if (q.length > 78) q = q.slice(0, 78) + "…";
          return '<button type="button" class="sent-ls-idx-btn" data-ls-jump="' + idx + '" data-ls-doc="' + esc(doc.id) + '"><b>' + (idx + 1) + '.</b> ' + esc(q) + '</button>';
        }).join("") + '</div></details>';
    }

    html += '<div class="sent-align-note">' + (paired
      ? '本段英文 ' + enSents.length + ' 句，中文对应句数一致（' + zhSents.length + ' 句），已按 1:1 逐句对照。'
      : '中/英文句子数不一致（英 ' + enSents.length + ' 句 / 中 ' + zhSents.length + ' 句），以下为英文逐句精练，中文采用<b>段译文对照</b>。') + '</div>';
    if (!paired) {
      html += '<div class="sent-zh-para"><span class="sent-tag-zh">段译文对照</span>' + esc(p.zh || "（本段暂无中文译文）") + '</div>';
    }

    reader._sentLsIndex = docLS.map(function (ls) {
      var tSi = ls.secIndex != null ? Number(ls.secIndex) : item.si, tPi = ls.paraIndex != null ? Number(ls.paraIndex) : item.pi;
      var tp = (secs[tSi] && (secs[tSi].paragraphs || [])[tPi]) || p;
      var sents = splitSentencesPlain(tp.en), idxInP = 0;
      for (var k = 0; k < sents.length; k++) { if (findLongSentenceMatch(doc.id, sents[k]) === ls || normLS(sents[k]) === normLS(ls.sentenceEn)) { idxInP = k; break; } }
      return { ls: ls, si: tSi, pi: tPi, sentIdx: idxInP };
    });

    html += enSents.map(function (sen, i) {
      var key = pKeyBase + i;
      var open = !!(reader.sentOpenMap && reader.sentOpenMap[key]);
      var ls = findLongSentenceMatch(doc.id, sen);
      var hlOn = !!(reader.lsHlMap && reader.lsHlMap[key]);
      var enHtml = (ls && hlOn) ? tokenizeWithLSRanges(sen, buildLSHighlightRanges(sen, ls)) : tokenizeHTML(sen);
      return '<div class="sent-card' + (ls ? " has-ls" : "") + '" data-sent-key="' + key + '">' +
        '<div class="sent-card-head"><span class="sent-num">句 ' + (i + 1) + '</span>' +
          (ls ? '<span class="sent-ls-badge">人工长难句精析</span>' : "") +
          '<button type="button" class="lr-link-btn sent-speak-btn" data-sent-speak="' + esc(sen) + '" title="英式人声朗读本句；再点一次停止">▶ 朗读本句</button>' +
          '<button type="button" class="lr-link-btn sent-bm-btn" data-sent-bm="1" data-sent-bm-i="' + i + '" aria-pressed="false" title="收藏这句到句子收藏">☆ 收藏这句</button>' +
          '<button type="button" class="lr-link-btn sent-struct-btn" data-sent-struct="' + i + '" aria-expanded="' + (open ? "true" : "false") + '">' + (open ? "收起结构 ▴" : "结构分析 ▾") + '</button></div>' +
        '<div class="sent-en lr-en" data-dict-scope="1">' + enHtml + '</div>' +
        (paired ? '<div class="sent-zh"><span class="sent-tag-zh">译文</span>' + esc(zhSents[i]) + '</div>' : "") +
        (open ? '<div class="ls-struct-box">' + (ls ? longSentenceBlocksHTML(ls, true, key) : syntaxHintsHTML(sen)) + '</div>' : "") +
        legalLogicHTML(sen, reader.logicOpenKey === key, key, ls) +
      '</div>';
    }).join("");

    if (reader.customSent && reader.customSent.paraKey === item.si + ":" + item.pi) {
      var cs = reader.customSent;
      html = '<div class="sent-card is-custom-sent"><div class="sent-card-head"><span class="sent-num">划选片段</span>' +
        '<button type="button" class="lr-link-btn sent-speak-btn" data-sent-speak="' + esc(cs.text) + '">▶ 朗读本句</button>' +
        '<button type="button" class="lr-link-btn sent-bm-btn" data-sent-bm="1" data-sent-bm-i="-1" aria-pressed="false">☆ 收藏这句</button>' +
        '<button type="button" class="lr-link-btn" data-sent-back-para="1" title="回到本段完整切句">返回整段</button></div>' +
        '<div class="sent-en lr-en" data-dict-scope="1">' + tokenizeHTML(cs.text) + '</div>' +
        (cs.zh ? '<div class="sent-zh"><span class="sent-tag-zh">参考译文</span>' + esc(cs.zh) + '</div>' : "") +
        legalLogicHTML(cs.text, reader.logicOpenKey === "custom", "custom") +
        '</div>' + html;
    }
    html += '<div class="sent-foot"><button type="button" class="lr-link-btn" data-sent-jump="1" data-sec="' + item.si + '" data-para="' + item.pi + '">在正文中定位本段 →</button></div></div>';
    setTimeout(refreshSentBmCardButtons, 0);
    return html;
  }

  // ---------- 判例 Brief / 司法表达 / Brief 填空 ----------
  function briefAnchorBtnsHTML(anchors, key) {
    var list = arr(anchors);
    if (!list.length) return '<div class="brief-anchors brief-anchors-empty"><span>原文定位整理中，可结合左侧 Section 目录阅读</span></div>';
    return '<div class="brief-anchors"><span class="ba-label">原文段落定位：</span>' + list.map(function (a, i) {
      if (!a || a.secIndex == null) return "";
      return '<button type="button" class="lr-tool-btn brief-anchor-btn" data-anchor-sec="' + Number(a.secIndex) + '" data-anchor-para="' + (a.paraIndex != null ? Number(a.paraIndex) : "") + '">' + (key === "reasoning" || key === "holding" ? "定位" : "原文") + ' ' + (i + 1) + '</button>';
    }).join("") + '</div>';
  }
  var lastBriefEvidence = null;
  function briefTextOrListHTML(val, pCls, ulCls) {
    if (Array.isArray(val)) return '<ul class="' + (ulCls || "detail-list") + '">' + val.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    return '<p class="' + (pCls || "") + '">' + esc(val || "暂无内容") + "</p>";
  }
  function findBriefQuote(elKey, qIdx) {
    if (!lastBriefEvidence || !lastBriefEvidence.res || !reader || !reader.doc || lastBriefEvidence.docId !== reader.doc.id) return null;
    var els = arr(lastBriefEvidence.res.elements);
    for (var i = 0; i < els.length; i++) {
      if (els[i] && els[i].key === elKey) return arr(els[i].quotes)[qIdx] || null;
    }
    return null;
  }
  function briefQuoteSaved(docId, q) {
    if (!docId || !q || !state.sentBookmarks) return false;
    var id = sentBookmarkId(docId, q.secIndex, q.paraIndex, q.textEn);
    return !!(state.sentBookmarks[id] && !state.sentBookmarks[id].deleted);
  }
  function briefSourceSecHTML(doc) {
    var srcUrl = safeUrl(doc.sourceUrl || doc.source_url);
    var courtLine = doc.subtitle || doc.court || doc.jurisdiction || "—";
    var verText = docVerifyText(doc) || "";
    var vNotes = [doc.verification_note, doc.verification_scope, doc.document_version, doc.zhSource].filter(Boolean);
    return '<details class="case-source-sec"><summary>判决来源与引用</summary><div class="case-source-body">' +
      '<dl>' +
        '<dt>法院 / 引注</dt><dd>' + esc(courtLine) + '</dd>' +
        '<dt>年份</dt><dd>' + esc(doc.year || doc.publication_date || "—") + '</dd>' +
        (doc.source_title ? '<dt>原文题名</dt><dd>' + esc(doc.source_title) + '</dd>' : '') +
        (doc.source ? '<dt>来源说明</dt><dd>' + esc(doc.source) + '</dd>' : '') +
        (doc.source_organization ? '<dt>收藏机构</dt><dd>' + esc(doc.source_organization) + '</dd>' : '') +
      '</dl>' +
      (srcUrl ? '<div class="case-source-url-line">' + urlHTML(srcUrl, "lr-url case-source-link", "官方判决来源网页 / PDF ↗") + '</div>' : '') +
      ((verText || vNotes.length) ? '<details class="case-verify-fold"><summary>文本与来源核验说明</summary><div class="case-verify-body">' +
        (verText ? '<p>' + esc(verText) + '</p>' : '') +
        vNotes.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") +
      '</div></details>' : '') +
    '</div></details>';
  }
  function renderBriefV3HTML(doc) {
    var bd = getCaseBriefData(doc);
    var briefRes = null;
    try {
      if (window.LELegalEngines && typeof window.LELegalEngines.buildBriefEvidence === "function") {
        briefRes = window.LELegalEngines.buildBriefEvidence(doc, {
          briefData: bd,
          caseMeta: (window.V3_CASE_META && window.V3_CASE_META[doc.id]) || null
        });
      }
    } catch (e) { briefRes = null; }
    lastBriefEvidence = (briefRes && arr(briefRes.elements).length) ? { docId: doc.id, res: briefRes } : null;

    if (!lastBriefEvidence) {
      var fb = '<div class="lr-aside-pad"><p>本地规则 Brief 引擎暂不可用，以下为整理的中文摘要；可直接在正文阅读核对原文。</p></div>';
      if (bd) {
        fb += arr(bd.steps).filter(function (st) { return st && st[1]; }).map(function (st, i) {
          return '<details class="lr-brief-step"' + (i === 0 ? " open" : "") + '><summary>' + esc(st[0]) + '</summary><div class="bs-body">' + briefTextOrListHTML(st[1]) + '</div></details>';
        }).join("");
      }
      return fb + briefSourceSecHTML(doc);
    }

    var enShort = { facts: "Facts", issues: "Issues", rules: "Rules", reasoning: "Reasoning", holding: "Holding" };
    var zhShort = { facts: "事实梳理", issues: "争点提炼", rules: "法律规则", reasoning: "裁判说理", holding: "裁判结果" };
    var els = arr(briefRes.elements);
    var html = '<div class="brief-v3-wrap">';
    html += '<div class="brief-lexi-note" title="' + esc(briefRes.noticeLabel || "") + '">本地规则辅助整理 · 引句逐字摘自原文 · 中文为概括解释（非 AI 结论）</div>';

    html += els.map(function (el, i) {
      if (!el || !el.key) return "";
      var key = String(el.key);
      var status = el.status === "anchored" ? "anchored" : "unanchored";
      var quotes = arr(el.quotes);
      var briefZh = typeof el.briefZh === "string" ? el.briefZh : (Array.isArray(el.briefZh) ? el.briefZh.join("；") : "");
      var preview = briefZh ? (briefZh.length > 36 ? briefZh.slice(0, 36) + "…" : briefZh) : (el.statusLabelZh || "");
      var firstQ = null;
      for (var fi = 0; fi < quotes.length; fi++) {
        if (quotes[fi] && quotes[fi].secIndex != null && quotes[fi].paraIndex != null) { firstQ = quotes[fi]; break; }
      }
      var sumHTML = '<summary><div class="cbs-sum-in"><div class="cbs-sum-top">' +
        '<span class="cbs-title-zh">' + esc(zhShort[key] || el.titleZh || key) + '</span>' +
        '<span class="cbs-title-en">' + esc(enShort[key] || key) + '</span>' +
        '<span class="cbs-status is-' + status + '">' + esc(el.statusLabelZh || (status === "anchored" ? "已锚定原文段落" : "暂未锚定原文段落")) + '</span>' +
      '</div>' + (preview ? '<div class="cbs-sum-preview">' + esc(preview) + '</div>' : '') + '</div></summary>';

      var body = '<div class="cbs-body"><div class="cbs-zh-block"><div class="cbs-block-label">中文 Brief 解释</div>' +
        briefTextOrListHTML(el.briefZh, "cbs-brief-zh", "cbs-brief-zh-list") +
        '<div class="cbs-brief-label">' + esc(el.briefZhLabel || "概括解释，非单句译文") + '</div>' +
        (el.oneSentenceZh ? '<p class="cbs-one-sentence">' + esc(el.oneSentenceZh) + '</p>' : '') +
      '</div><div class="cbs-en-block"><div class="cbs-block-head"><span class="cbs-block-label">对应英文原文引句' + (quotes.length ? '（' + quotes.length + '）' : '') + '</span>' +
        (firstQ ? '<button type="button" class="lr-link-btn cbs-sec-loc" data-anchor-sec="' + Number(firstQ.secIndex) + '" data-anchor-para="' + Number(firstQ.paraIndex) + '">在正文中定位 →</button>' : '') +
      '</div>';

      if (quotes.length) {
        body += quotes.map(function (q, qi) {
          if (!q) return "";
          var saved = briefQuoteSaved(doc.id, q);
          return '<div class="cbs-quote" data-quote-idx="' + qi + '">' +
            '<div class="cbs-quote-en lr-en">' + esc(q.textEn || "") + '</div>' +
            (q.caution ? '<div class="cbs-caution">本段疑似异议/协同意见段落，引用为多数意见前请核对上下文</div>' : '') +
            '<div class="cbs-quote-meta">' + esc(q.locationLabel || ("Sec. " + (Number(q.secIndex) + 1) + " · 第 " + (Number(q.paraIndex) + 1) + " 段")) + '</div>' +
            '<div class="cbs-quote-ops">' +
              '<button type="button" class="lr-link-btn" data-anchor-sec="' + Number(q.secIndex) + '" data-anchor-para="' + (q.paraIndex != null ? Number(q.paraIndex) : "") + '">定位</button>' +
              '<button type="button" class="lr-link-btn brief-bm-btn' + (saved ? " is-saved" : "") + '" data-brief-bm="' + key + ':' + qi + '" aria-pressed="' + (saved ? "true" : "false") + '" title="收藏这句到句子收藏">' + (saved ? "★" : "☆") + '</button>' +
              '<button type="button" class="lr-link-btn brief-spk-btn" data-brief-speak="' + key + ':' + qi + '" title="英式朗读这句">▶</button>' +
            '</div>' +
            '<details class="cbs-full-fold"><summary>完整段落与中英对照</summary><div class="cbs-full-body">' +
              '<div class="cbs-full-en">' + esc(q.fullParaEn || "") + '</div>' +
              '<div class="cbs-full-zh-label">全段译文（参考）</div>' +
              '<div class="cbs-full-zh">' + esc(q.fullParaZh || "本段暂无参考译文") + '</div>' +
            '</div></details>' +
          '</div>';
        }).join("");
      } else {
        body += '<div class="cbs-unanchored">' +
          '<p class="cbs-unanchored-status">' + esc(el.statusLabelZh || "暂未锚定原文段落") + '</p>' +
          '<p class="cbs-unanchored-note">' + esc(el.statusNoteZh || "该要素暂无已核验的原文锚点，不展示伪造引句。") + '</p>' +
          '<button type="button" class="btn-outline btn-sm cbs-find-kw-btn" data-brief-search="rule">去正文搜索规则关键词</button>' +
        '</div>';
      }
      if (arr(el.skippedAnchors).length) {
        body += '<div class="cbs-skipped-note">有 ' + el.skippedAnchors.length + ' 处整理锚点超出原文段落范围，已跳过不展示。</div>';
      }
      body += '</div></div>';
      return '<details class="case-brief-sec is-' + status + '" data-brief-sec="' + esc(key) + '"' + (i === 0 ? " open" : "") + '>' + sumHTML + body + '</details>';
    }).join("");

    var cbRaw = (bd && bd.raw) || {};
    var sigVal = cbRaw.significanceZh || (bd && bd.steps && bd.steps[4] && bd.steps[4][1]);
    html += '<details class="case-brief-sec case-brief-supp" data-brief-sec="significance"><summary><div class="cbs-sum-in"><div class="cbs-sum-top"><span class="cbs-title-zh">裁判意义与影响（补充）</span><span class="cbs-title-en">Significance</span></div></div></summary><div class="cbs-body cbs-sig-body">' +
      (sigVal ? briefTextOrListHTML(sigVal, "cbs-brief-zh") : '<p class="cbs-brief-zh">本篇暂无裁判意义补充说明。</p>') +
    '</div></details>';

    html += briefSourceSecHTML(doc) +
      '<div class="brief-ai-sec"><div class="cbs-block-label">按需模型辅助</div><div class="lg-ai-ops"><button type="button" class="lr-link-btn ai-entry-btn" data-ai-run="case_brief">用模型辅助解释本组要素（按需）</button><button type="button" class="lr-link-btn ai-set-link" data-ai-open-settings="1">模型设置</button></div><div class="case-ai-slot" data-case-ai-slot="1"></div></div>' +
    '</div>';
    return html;
  }

  function extractCaseKeyTerms(doc, limit) {
    var fullText = arr(doc && doc.sections).map(function (sec) {
      return arr(sec && sec.paragraphs).map(function (p) { return p.en || ""; }).join(" ");
    }).join(" ");
    var combined = " " + fullText.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ") + " ";
    var found = [], seen = {};
    function add(term, zh, pri) {
      var k = String(term || "").toLowerCase().trim();
      if (!k || seen[k] || !zh) return;
      seen[k] = 1;
      found.push({ term: String(term).trim(), zh: String(zh || "").split(/\n/)[0].slice(0, 60), pri: pri || 1 });
    }
    function zhFor(t) {
      try {
        var r = lookupWord(t);
        if (r) {
          if (r.legal && r.legal.zh) return r.legal.zh;
          if (r.zhLines && r.zhLines.length) return r.zhLines[0];
          if (r.zh) return r.zh;
        }
      } catch (e) {}
      for (var i = 0; i < ALL.length; i++) {
        if (ALL[i] && ALL[i].term && ALL[i].term.toLowerCase() === String(t).toLowerCase()) return ALL[i].zh || "";
      }
      return "";
    }
    arr(doc && doc.keyTerms).forEach(function (t) {
      var term = typeof t === "string" ? t : (t && t.term);
      if (!term) return;
      var pat = escReg(term.toLowerCase().replace(/\s+/g, " ")).replace(/ /g, "\\s+");
      try { if (!new RegExp("(^|[^a-z])" + pat + "($|[^a-z])", "i").test(combined)) return; } catch (e) { return; }
      add(term, zhFor(term), 3);
    });
    ALL.forEach(function (v) {
      if (!v || !v.term || found.length >= 40) return;
      var pat = escReg(v.term.toLowerCase().replace(/\s+/g, " ")).replace(/ /g, "\\s+");
      try { if (new RegExp("(^|[^a-z])" + pat + "($|[^a-z])", "i").test(combined)) add(v.term, v.zh, 2); } catch (e) {}
    });
    found.sort(function (a, b) { return b.pri - a.pri || b.term.length - a.term.length; });
    return found.slice(0, limit || 10);
  }

  function renderJudicialHTML(doc) {
    var cm = (window.V3_CASE_META || {})[doc.id] || {};
    var list = arr(cm.judicialExpressions);
    var html = '<div class="lr-aside-sec-head"><span>法院常用句式与法律表达（点词查词，定位或收藏进生词本）</span></div>';
    if (list.length) {
      html += '<div class="je-list">' + list.map(function (it, idx) {
        var pKey = normPhrase(it.exprEn || "").replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, "");
        var saved = !!state.wordbook[pKey];
        return '<div class="je-card" data-je-idx="' + idx + '">' +
          '<div class="je-en lr-en" data-dict-scope="1">' + tokenizeHTML(it.exprEn || "") + '</div>' +
          (it.zh ? '<div class="je-zh">' + esc(it.zh) + '</div>' : "") +
          (it.usageZh ? '<div class="je-usage">' + esc(it.usageZh) + '</div>' : "") +
          '<div class="je-ops">' +
            '<button type="button" class="lr-link-btn" data-je-locate="' + idx + '">定位原文</button>' +
            '<button type="button" class="lr-link-btn' + (saved ? " is-saved" : "") + '" data-je-save="' + idx + '">' + (saved ? "★ 移出生词本" : "☆ 加入生词本") + '</button>' +
          '</div></div>';
      }).join("") + '</div>';
    } else {
      html += '<div class="lr-aside-pad"><p>本篇司法表达句式正在整理中，可使用下方重要法律术语或正文点词查词。</p></div>';
    }
    var terms = [];
    try { terms = extractCaseKeyTerms(doc, 10); } catch (e) { terms = []; }
    if (terms.length) {
      html += '<div class="case-terms-sec"><div class="lr-aside-sec-head"><span>本篇重要法律术语（' + terms.length + '）</span><span class="case-terms-hint" style="font-size:11px;color:var(--muted)">点击查词</span></div><div class="case-term-list">' +
        terms.map(function (t) {
          return '<button type="button" class="case-term-item" data-kt="' + esc(t.term) + '" title="打开词典卡查看发音、释义并加入生词本">' +
            '<span class="ct-term">' + esc(t.term) + '</span><span class="ct-zh">' + esc(t.zh) + '</span></button>';
        }).join("") + '</div></div>';
    }
    return html;
  }
  function bcHintText(item) {
    var ans = String(item.answer || "").trim();
    var words = ans ? ans.split(/\s+/) : [];
    var initials = words.map(function (w) { return w.charAt(0).toUpperCase(); }).join(" · ");
    return "共 " + words.length + " 个词；首字母提示：" + (initials || "—");
  }
  function briefClozeHTML(doc) {
    var cm = (window.V3_CASE_META || {})[doc.id] || {};
    var list = arr(cm.briefCloze);
    if (!list.length) return '<div class="lr-aside-pad"><p><b>Brief 练习</b></p><p>本篇 Brief 挖空自测题正在整理发布中（依赖 V3_CASE_META.briefCloze 数据）。</p></div>';
    if (!reader.bqState) reader.bqState = { draft: {}, per: {}, graded: false, score: null };
    var st = reader.bqState;
    var best = (state.practiceLog.briefClozeBest || {})[doc.id];
    var html = '<div class="bc-top-bar"><div><b>Brief 要点回填自测（共 ' + list.length + ' 题）</b><div class="bc-best">历史最佳：' + (best != null ? best + " / " + list.length : "尚未完成") + '</div></div>' +
      '<div class="bc-top-btns"><button type="button" class="btn-solid btn-sm" data-bc-submit="1">提交核对</button>' +
      '<button type="button" class="btn-outline btn-sm" data-bc-reset="1">重置重做</button></div></div>';
    if (st.graded) html += '<div class="bc-score-banner" data-bc-scoreline>本轮得分：<b>' + st.score + ' / ' + list.length + '</b>' + (st.score === list.length ? ' · 全部正确！' : ' · 错题下方已附正确答案与解析') + '</div>';
    html += '<div class="bc-list">' + list.map(function (item, i) {
      var qid = String(item.id != null ? item.id : i);
      var parts = String(item.sentenceTemplate || "").split(/_{2,}/);
      var res = st.per[qid];
      var inpCls = "cb-blank-input" + (res ? (res.ok ? " is-ok" : " is-bad") : "");
      var sentHtml = esc(parts[0]) + '<input type="text" class="' + inpCls + '" data-bc-input="' + esc(qid) + '" value="' + esc(st.draft[qid] || "") + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="第' + (i + 1) + '题填空">' + esc(parts.slice(1).join(" "));
      return '<div class="bc-card" data-bc-qid="' + esc(qid) + '">' +
        '<div class="bc-meta"><span class="bc-part">' + esc(item.part || "Brief") + '</span><span class="bc-idx">第 ' + (i + 1) + ' 题</span></div>' +
        '<div class="bc-sentence lr-en">' + sentHtml + '</div>' +
        '<div class="bc-hint-line">' + (item.optionsHint ? '<span class="bc-opt-hint">选项/范围提示：' + esc(item.optionsHint) + '</span>' : "") +
          '<button type="button" class="lr-link-btn" data-bc-hint="' + esc(qid) + '">提示（词数+首字母）</button>' +
          '<span class="bc-hint-pop" data-bc-hintbox="' + esc(qid) + '" hidden>' + esc(bcHintText(item)) + '</span></div>' +
        (res ? '<div class="bc-fb ' + (res.ok ? "bc-fb-ok" : "bc-fb-bad") + '" data-bc-fb="' + esc(qid) + '">' +
          (res.ok ? '<b>✓ 回答正确</b>' : '<b>✗ 未答对</b> · 正确答案：<b class="bc-ans">' + esc(item.answer) + '</b>' +
            (item.explanationZh ? '<div class="bc-exp">' + esc(item.explanationZh) + '</div>' : "")) +
          (item.secIndex != null ? '<div><button type="button" class="lr-link-btn" data-bc-locate="1" data-sec="' + Number(item.secIndex) + '" data-para="' + (item.paraIndex != null ? Number(item.paraIndex) : 0) + '">查看原文出处 →</button></div>' : "") +
        '</div>' : "") +
      '</div>';
    }).join("") + '</div>';
    return html;
  }
  function submitBriefCloze() {
    if (!reader || !reader.doc) return;
    var doc = reader.doc, cm = (window.V3_CASE_META || {})[doc.id] || {};
    var list = arr(cm.briefCloze);
    if (!list.length || !reader.bqState) return;
    var st = reader.bqState, per = {}, score = 0;
    function nrm(v) { return String(v || "").trim().replace(/\s+/g, " ").toLowerCase(); }
    list.forEach(function (item, i) {
      var qid = String(item.id != null ? item.id : i);
      var inp = reader.rootEl.querySelector('[data-bc-input="' + cssSelEsc(qid) + '"]');
      var val = inp ? inp.value : (st.draft[qid] || "");
      st.draft[qid] = val;
      var accept = [item.answer].concat(arr(item.accept)).map(nrm).filter(Boolean);
      var ok = !!String(val || "").trim() && accept.indexOf(nrm(val)) >= 0;
      if (ok) score++;
      per[qid] = { ok: ok, val: val };
    });
    st.per = per; st.graded = true; st.score = score;
    var bestObj = state.practiceLog.briefClozeBest || (state.practiceLog.briefClozeBest = {});
    if (bestObj[doc.id] == null || score > bestObj[doc.id]) bestObj[doc.id] = score;
    pushLearningEvent("cases", "brief", "判例 Brief 练习：" + doc.id + " " + score + "/" + list.length, { docId: doc.id });
    saveState();
    recordActivity("practiceDone", 1);
    renderReaderAside(true);
    toast("Brief 练习已核对：" + score + " / " + list.length);
  }

  function saveJudicialExpr(idx) {
    if (!reader || !reader.doc) return;
    var cm = (window.V3_CASE_META || {})[reader.doc.id] || {};
    var it = arr(cm.judicialExpressions)[Number(idx)];
    if (!it || !it.exprEn) return;
    var key = normPhrase(it.exprEn).replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, "");
    if (!key) { toast("表达文本为空，无法收藏"); return; }
    if (state.wordbook[key]) {
      delete state.wordbook[key]; saveState(); afterWordbookChange(); toast("已移出生词本：" + key);
    } else {
      state.wordbook[key] = {
        key: key, type: "phrase", surface: it.exprEn, lemma: key,
        phonetic: "", pos: "司法表达", zhLegal: it.zh || "", zh: it.zh || "",
        en: "", isLegal: true, category: "司法表达",
        contextEn: it.exprEn, contextZh: it.zh || "",
        docId: reader.doc.id, secIndex: it.secIndex != null ? it.secIndex : null,
        paraIndex: it.paraIndex != null ? it.paraIndex : null,
        docTitle: reader.doc.titleZh || reader.doc.title || reader.doc.id,
        usageZh: it.usageZh || "",
        addedAt: Date.now(), mastered: false, reviewCount: 0
      };
      recordActivity("wordsAdded", 1);
      saveState(); afterWordbookChange();
      toast("已收藏司法表达（可在生词本查看）");
    }
    renderReaderAside(true);
  }

  function locateInCurrentReader(si, pi) {
    if (!reader || !reader.doc) return;
    if (readerPrefsMode() === "zh") applyReaderMode("bi", true);
    closeMobileReaderDrawers();
    scrollReaderToPara(si, pi, true);
  }


  // ---------- v3.0 比较台：默认 C 合同 / 词级 LCS 措辞差异 / 深度解析 / 修改练习 ----------
  var cmpDiffCache = {}, cmpDiffCacheOrder = [];
  // 分词同时纳入英文单词与数字/金额/百分比（如 30、1,000,000、12.5%），确保天数与金额改动可检出
  var CMP_TOKEN_RE = /[A-Za-z][A-Za-z'’-]*|\d+(?:[.,]\d+)*(?:%|x)?/g;
  function cmpTokenNorm(raw) {
    var t = String(raw || "");
    if (/^\d/.test(t)) return t.replace(/\.$/, "").toLowerCase();
    return t.toLowerCase().replace(/’/g, "'");
  }
  function cmpWordsOf(text) {
    var m = String(text || "").match(CMP_TOKEN_RE) || [];
    return m.map(cmpTokenNorm).filter(Boolean);
  }
  // 与 cmpWordsOf 同序号的渲染：字母词仍是可点击查词的 .w，数字词用 .cmp-num-tok 参与差异着色
  function cmpTokenizeHTML(text, ordSet, ordCls) {
    var raw = String(text == null ? "" : text);
    var re = new RegExp(CMP_TOKEN_RE.source, "g");
    var out = "", last = 0, m, ord = 0;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += esc(raw.slice(last, m.index));
      var w = m[0], isNum = /^\d/.test(w), low = cmpTokenNorm(w);
      var exCls = (ordSet && ordSet[ord]) ? " " + (ordCls || "") : "";
      ord++;
      if (isNum) out += '<span class="cmp-num-tok' + exCls + '">' + esc(w) + '</span>';
      else if (low) out += '<span class="w' + exCls + '" data-w="' + esc(cleanWord(w) || low) + '">' + esc(w) + '</span>';
      else out += esc(w);
      last = m.index + w.length;
    }
    if (last < raw.length) out += esc(raw.slice(last));
    return out;
  }
  function getCmpDispIdxs(it, sec) {
    var rawParas = (sec && sec.paragraphs) || [];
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
    return { dispIdxs: dispIdxs, rangeLabel: rangeLabel, rawParas: rawParas };
  }
  function lcsDiffGlobal(aW, bW) {
    var n = aW.length, m = bW.length, W = m + 1;
    var dp = new Uint16Array((n + 1) * (m + 1));
    for (var i = n - 1; i >= 0; i--) {
      var base = i * W, nextBase = (i + 1) * W;
      for (var j = m - 1; j >= 0; j--) {
        dp[base + j] = aW[i] === bW[j] ? (dp[nextBase + j + 1] + 1) : (dp[nextBase + j] >= dp[base + j + 1] ? dp[nextBase + j] : dp[base + j + 1]);
      }
    }
    var aSet = {}, bSet = {}, i0 = 0, j0 = 0;
    while (i0 < n && j0 < m) {
      if (aW[i0] === bW[j0]) { i0++; j0++; }
      else if (dp[(i0 + 1) * W + j0] >= dp[i0 * W + j0 + 1]) { aSet[i0] = true; i0++; }
      else { bSet[j0] = true; j0++; }
    }
    while (i0 < n) { aSet[i0] = true; i0++; }
    while (j0 < m) { bSet[j0] = true; j0++; }
    return { aSet: aSet, bSet: bSet };
  }
  function globalToLocalSets(globalSet, paraCounts) {
    var local = [], off = 0;
    paraCounts.forEach(function (cnt) {
      var s = {};
      for (var l = 0; l < cnt; l++) { if (globalSet[off + l]) s[l] = true; }
      local.push(s); off += cnt;
    });
    return local;
  }
  function computeCmpDiffForSelection(topic, selIdxs) {
    if (selIdxs.length < 2) return null;
    var cards = selIdxs.map(function (ii) {
      var it = (topic.items || [])[ii]; if (!it) return null;
      var doc = docCache[it.docId] || cmpLoadedDocs[it.docId]; if (!doc) return null;
      var sec = (doc.sections || [])[it.secIndex]; if (!sec) return null;
      var d = getCmpDispIdxs(it, sec);
      var paras = d.dispIdxs.map(function (pi) { return d.rawParas[pi]; });
      var counts = paras.map(function (p) { return cmpWordsOf(p.en).length; });
      return { it: it, secIndex: it.secIndex, dispIdxs: d.dispIdxs, counts: counts, total: counts.reduce(function (a, b) { return a + b; }, 0), fullEn: paras.map(function (p) { return p.en || ""; }).join(" ") };
    });
    if (!cards[0] || cards.slice(1).every(function (c) { return !c; })) return null;
    var base = cards[0];
    var baseWordsAll = cmpWordsOf(base.fullEn);
    var truncated = base.total > 1500;
    var limit = truncated ? 600 : base.total;
    var aWords = baseWordsAll.slice(0, limit);
    var baseOrdMap = base.counts.map(function (c) { return c; }); // paragraph offsets computed in globalToLocalSets
    var mergedA = {}, localB = new Array(cards.length).fill(null), anyTrunc = truncated;

    cards.forEach(function (c, k) {
      if (k === 0 || !c) return;
      var sigB = c.it.docId + ":" + c.secIndex + ":" + c.dispIdxs.join(",");
      var sigA = base.it.docId + ":" + base.secIndex + ":" + base.dispIdxs.join(",");
      var tB = c.total > 1500; if (tB) anyTrunc = true;
      var bWords = cmpWordsOf(c.fullEn).slice(0, tB ? 600 : c.total);
      var key = sigA + "||" + sigB + (anyTrunc ? ":t" : ":f") + ":v2num";
      var res = cmpDiffCache[key];
      if (!res) {
        res = lcsDiffGlobal(aWords, bWords);
        cmpDiffCache[key] = res; cmpDiffCacheOrder.push(key);
        if (cmpDiffCacheOrder.length > 50) { delete cmpDiffCache[cmpDiffCacheOrder.shift()]; }
      }
      Object.keys(res.aSet).forEach(function (g) { mergedA[g] = true; });
      localB[k] = globalToLocalSets(res.bSet, c.counts);
    });
    var localA = globalToLocalSets(mergedA, baseOrdMap);
    var localSets = [localA].concat(localB.slice(1));
    return { localSets: localSets, truncated: anyTrunc };
  }

  function draftRubricMap(tid) {
    var c = (state.practiceLog.clauseCompleted || {})[tid];
    if (!c || typeof c !== "object") return {};
    return c.items && typeof c.items === "object" ? c.items : c;
  }
  function renderClauseExtraHTML(t) {
    var cm = (window.V3_CLAUSE_META || {})[t.id];
    if (!cm || typeof cm !== "object") return "";
    var html = "";
    var hasDeep = cm.legalEffectZh || cm.partyInterestZh || arr(cm.sentenceNotes).length;
    if (hasDeep) {
      html += '<details class="cmp-deep"><summary><span>横向对比深度解析</span><em>法律效果 · 双方利益 · 关键句式精讲</em></summary><div class="cmp-deep-body">';
      if (cm.legalEffectZh) html += '<div class="cmp-deep-sec"><h4>法律效果比较</h4><p>' + esc(cm.legalEffectZh) + '</p></div>';
      if (cm.partyInterestZh) html += '<div class="cmp-deep-sec"><h4>双方利益分析</h4><p>' + esc(cm.partyInterestZh) + '</p></div>';
      if (arr(cm.sentenceNotes).length) {
        html += '<div class="cmp-deep-sec"><h4>关键句式逐句解释</h4><div class="cmp-snote-list">' + arr(cm.sentenceNotes).map(function (sn) {
          return '<div class="cmp-snote"><div class="cmp-snote-en lr-en" data-dict-scope="1">' + tokenizeHTML(sn.quoteEn || "") + '</div>' + (sn.noteZh ? '<div class="cmp-snote-zh">' + esc(sn.noteZh) + '</div>' : "") + '</div>';
        }).join("") + '</div></div>';
      }
      html += '</div></details>';
    }

    var de = cm.draftExercise;
    if (de) {
      var tid = t.id;
      var draftVal = (state.practiceLog.clauseDrafts || {})[tid] || "";
      var rubMap = draftRubricMap(tid), cMeta = (state.practiceLog.clauseCompleted || {})[tid] || {};
      var doneCount = arr(de.rubric).filter(function (_, ri) { return !!rubMap[ri]; }).length;
      var wc = draftVal.trim() ? draftVal.trim().split(/\s+/).length : 0;
      html += '<div class="draft-box" data-draft-box="' + esc(tid) + '">' +
        '<div class="draft-head"><h4>条款修改练习</h4><span class="draft-saved-tag">草稿自动保存在本机</span></div>' +
        (de.baseQuoteEn ? '<div class="draft-base"><div class="draft-base-top"><span class="draft-base-tag">参考底稿 · ' + esc(de.baseDocId || "") + (de.baseSecIndex != null ? ' · Section ' + esc(((docCache[de.baseDocId] || {}).sections || [])[de.baseSecIndex] ? ((docCache[de.baseDocId].sections[de.baseSecIndex].num || de.baseSecIndex)) : (de.baseSecIndex + 1)) : "") + '</span>' +
          (de.baseDocId ? '<button type="button" class="lr-link-btn" data-draft-locate="' + esc(de.baseDocId) + '" data-sec="' + (de.baseSecIndex != null ? de.baseSecIndex : 0) + '" data-para="' + (de.baseParaIndex != null ? de.baseParaIndex : 0) + '">查看原合同出处 →</button>' : "") +
        '</div><div class="draft-base-en lr-en" data-dict-scope="1">' + tokenizeHTML(de.baseQuoteEn) + '</div></div>' : "") +
        (de.taskZh ? '<p class="draft-task"><b>修改任务：</b>' + esc(de.taskZh) + '</p>' : "") +
        (arr(de.hints).length ? '<div class="draft-hints"><span class="draft-hints-label">可用表达（点击插入光标处）：</span><div class="draft-hints-chips">' + arr(de.hints).map(function (h) {
          return '<button type="button" class="kt-chip draft-hint-chip" data-draft-hint="' + esc(h) + '">+ ' + esc(h) + '</button>';
        }).join("") + '</div></div>' : "") +
        '<label class="draft-ta-label" for="draft-ta-' + esc(tid) + '">我的条款修改稿（英文）</label>' +
        '<textarea class="draft-textarea" id="draft-ta-' + esc(tid) + '" rows="7" data-draft-input="' + esc(tid) + '" placeholder="在此输入或修改英文条款草稿…">' + esc(draftVal) + '</textarea>' +
        '<div class="draft-ops"><span class="draft-wc" data-draft-wc>词数：' + wc + '</span><div class="draft-op-btns">' +
          (de.baseQuoteEn ? '<button type="button" class="btn-outline btn-sm" data-draft-fillbase="1">以参考底稿起稿</button>' : "") +
          '<button type="button" class="btn-outline btn-sm" data-draft-clear="1">清空草稿</button>' +
          '<button type="button" class="btn-solid btn-sm" data-draft-check="' + esc(tid) + '">检查我的修改并看参考稿</button>' +
        '</div></div>' +
        '<div class="draft-result" data-draft-result="' + esc(tid) + '" hidden></div>' +
        (arr(de.rubric).length ? '<div class="draft-rubric-permanent"><div class="draft-rubric-h">Rubric 自评清单（可边写边勾选，自动保存）</div><div class="draft-rubric-list">' +
          arr(de.rubric).map(function (r, ri) { return '<label class="draft-rubric-item"><input type="checkbox" data-draft-rubric="' + ri + '" data-draft-rubric-topic="' + esc(tid) + '"' + (rubMap[ri] ? ' checked' : '') + '> <span>' + esc(r) + '</span></label>'; }).join("") +
          '</div><div class="draft-rubric-status" data-draft-rubric-status="' + esc(tid) + '">已勾选 ' + doneCount + ' / ' + arr(de.rubric).length + ' 项' + (arr(de.rubric).length && doneCount === arr(de.rubric).length ? '（全部要素自评完成）' : '') + '</div></div>' : "") +
      '</div>';
    }
    return html;
  }

  function runDraftCheck(tid) {
    var cm = (window.V3_CLAUSE_META || {})[tid];
    var de = cm && cm.draftExercise; if (!de) return;
    var box = $('[data-draft-box="' + cssSelEsc(tid) + '"]'); if (!box) return;
    var ta = box.querySelector('[data-draft-input="' + cssSelEsc(tid) + '"]');
    var text = ta ? ta.value : "";
    state.practiceLog.clauseDrafts[tid] = text;
    var prevC = state.practiceLog.clauseCompleted[tid] || {};
    var itemsMap = prevC.items && typeof prevC.items === "object" ? prevC.items : {};
    state.practiceLog.clauseCompleted[tid] = { items: itemsMap, doneAt: Date.now() };
    pushLearningEvent("clauses", "complete", "合同条款改写自检：" + tid, { topic: tid });
    saveState();
    recordActivity("practiceDone", 1);

    var res = box.querySelector('[data-draft-result="' + cssSelEsc(tid) + '"]');
    var rubMap = itemsMap;
    var checksHtml = arr(de.keyChecks).map(function (c) {
      var ok = false;
      try { ok = new RegExp(c.pattern, "i").test(text); }
      catch (e) { ok = text.toLowerCase().indexOf(String(c.pattern || "").toLowerCase()) >= 0; }
      return '<li class="draft-chk-item ' + (ok ? "is-hit" : "is-miss") + '"><b>' + (ok ? "✓ 已覆盖" : "△ 未检出") + '</b> · ' + esc(c.label || c.pattern) + (ok ? "" : '<span class="draft-chk-sub">（请自查条款中是否明确写入了该要素；若用了同义表述可人工确认）</span>') + '</li>';
    }).join("");
    var mWords = String(de.modelEn || "").trim() ? String(de.modelEn || "").trim().split(/\s+/).length : 0;
    res.innerHTML = '<div class="draft-res-sec"><h5>一、本地要素自检（自动正则匹配）</h5>' +
        (checksHtml ? '<ul class="draft-chk-list">' + checksHtml + '</ul>' : '<p class="draft-muted">本题未配置自动关键词要素，请直接对照下方自评清单与参考修改稿。</p>') +
        '<p class="draft-disclaimer">说明：本地关键词要素检查（不区分大小写），仅供核对参考，不构成完整法律审查或唯一标准答案。</p></div>' +

      '<div class="draft-res-sec draft-model-box" style="margin-bottom:0"><div class="draft-model-head"><span class="draft-model-badge">教学参考修改稿（非合同原文）</span><span class="draft-model-wc">词数：' + mWords + '</span></div>' +
        '<div class="draft-model-en lr-en" data-dict-scope="1">' + tokenizeHTML(de.modelEn || "") + '</div>' +
        (de.modelZh ? '<div class="draft-model-zh"><b>中文参考意思：</b>' + esc(de.modelZh) + '</div>' : "") + '</div>';
    res.hidden = false;
    res.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
    toast("已完成本地要素自检并展开参考修改稿");
  }

  function insertAtCursor(ta, text) {
    if (!ta) return;
    var s = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
    var e = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
    var before = ta.value.slice(0, s), after = ta.value.slice(e);
    var padB = before && !/\s$/.test(before) ? " " : "";
    var padA = after && !/^\s/.test(after) && !/^[,.;:]/.test(after) ? " " : "";
    var ins = padB + text + padA;
    ta.value = before + ins + after;
    var pos = before.length + ins.length;
    try { ta.focus(); ta.setSelectionRange(pos, pos); } catch (err) {}
  }
  function draftWordCount(v) { var t = String(v || "").trim(); return t ? t.split(/\s+/).length : 0; }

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
        var sb = $("#sidebar");
        setSidebarOpen(!(sb && sb.classList.contains("open")));
      }
    });
    on("#sidebarBackdrop", "click", function () { setSidebarOpen(false); });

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
        var pm = $("#pdfModal"); if (pm && !pm.hidden) { closePdfModal(); return; }
        var am = $("#accountModal"); if (am && !am.hidden) { closeAccountModal(); return; }
        closeContentDrawer(); closeMobileReaderDrawers();
        setSidebarOpen(false);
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
        toggleWordSaved(st, { contextEn: "", docTitle: "法律词库" });
        syncTermActionButtons(st);
        if (currentView === "terms" && termsTab === "list" && selectedId) showDetail(selectedId);
        return;
      }

      var masterTermBtn = e.target.closest("[data-master-term]");
      if (masterTermBtn) {
        var mtLow = masterTermBtn.getAttribute("data-master-term").toLowerCase();
        setTermMastered(mtLow, !isTermMastered(mtLow));
        return;
      }
      var locateRealBtn = e.target.closest("[data-locate-real]");
      if (locateRealBtn) {
        openDocAt(locateRealBtn.getAttribute("data-doc"), Number(locateRealBtn.getAttribute("data-sec") || 0), Number(locateRealBtn.getAttribute("data-para") || 0), null);
        return;
      }
      var bmDocBtn = e.target.closest("[data-bm-doc]");
      if (bmDocBtn) { e.stopPropagation(); toggleBookmarkDoc(bmDocBtn.getAttribute("data-bm-doc")); return; }
      var contDocBtn = e.target.closest("[data-cont-doc]");
      if (contDocBtn) { e.stopPropagation(); openDocAt(contDocBtn.getAttribute("data-cont-doc"), Number(contDocBtn.getAttribute("data-sec") || 0), null, null, "reading"); return; }

      // PDF 弹窗
      if (e.target.closest("[data-pdf-close]")) { closePdfModal(); return; }
      var pdfTabBtn = e.target.closest("[data-pdftab]");
      if (pdfTabBtn) { switchPdfTab(pdfTabBtn.getAttribute("data-pdftab")); return; }
      if (e.target.closest("#pdfPrintGoBtn")) { doPdfPrint(); return; }

      // 题类赛道与错题归类
      var qtrackBtn = e.target.closest("[data-qtrack]");
      if (qtrackBtn) {
        trainFilter.track = qtrackBtn.getAttribute("data-qtrack") || "all";
        trainFilter.docKind = ""; var dks = $("#trainDocKind"); if (dks) dks.value = "";
        renderTrainSetup(); return;
      }
      var wbCatBtn = e.target.closest("[data-wberrcat]");
      if (wbCatBtn) { wrongErrCat = wbCatBtn.getAttribute("data-wberrcat") || "all"; renderWrongbook(); return; }
      if (e.target.closest("#wbkRetrainCatBtn")) { startWrongRetrain(null, wrongErrCat); return; }

      // 句译与长难句面板交互
      var sentNavBtn = e.target.closest("[data-sent-nav]");
      if (sentNavBtn && reader && reader.doc) {
        var flatAll = [];
        (reader.doc.sections || []).forEach(function (s2, si2) { (s2.paragraphs || []).forEach(function (p2, pi2) { flatAll.push({ si: si2, pi: pi2 }); }); });
        var curF = 0;
        for (var fi = 0; fi < flatAll.length; fi++) { if (flatAll[fi].si === Number(reader.sentSecIdx) && flatAll[fi].pi === Number(reader.sentParaIdx)) { curF = fi; break; } }
        var nextF = Math.max(0, Math.min(flatAll.length - 1, curF + Number(sentNavBtn.getAttribute("data-sent-nav"))));
        reader.sentSecIdx = flatAll[nextF].si; reader.sentParaIdx = flatAll[nextF].pi;
        renderReaderAside(); scheduleDocProgress();
        return;
      }
      var sentSpeakBtn = e.target.closest("[data-sent-speak]");
      if (sentSpeakBtn) { toggleSpeak(sentSpeakBtn.getAttribute("data-sent-speak") || "", sentSpeakBtn); return; }
      var sentStructBtn = e.target.closest("[data-sent-struct]");
      if (sentStructBtn && reader) {
        var siIdx = reader.sentSecIdx, piIdx = reader.sentParaIdx;
        var sKey = siIdx + "_" + piIdx + "_" + sentStructBtn.getAttribute("data-sent-struct");
        reader.sentOpenMap = reader.sentOpenMap || {};
        if (reader.sentOpenMap[sKey]) delete reader.sentOpenMap[sKey]; else reader.sentOpenMap[sKey] = true;
        renderReaderAside(true); return;
      }
      var lsJumpBtn = e.target.closest("[data-ls-jump]");
      if (lsJumpBtn && reader && reader._sentLsIndex) {
        var lsi = reader._sentLsIndex[Number(lsJumpBtn.getAttribute("data-ls-jump"))];
        if (lsi) {
          reader.sentSecIdx = lsi.si; reader.sentParaIdx = lsi.pi;
          var lkey = lsi.si + "_" + lsi.pi + "_" + lsi.sentIdx;
          reader.sentOpenMap = reader.sentOpenMap || {}; reader.sentOpenMap[lkey] = true;
          reader.lsHlMap = reader.lsHlMap || {}; reader.lsHlMap[lkey] = true;
          renderReaderAside();
          setTimeout(function () {
            if (!reader || !reader.rootEl) return;
            var card = reader.rootEl.querySelector('[data-sent-key="' + lkey + '"]');
            var ab = reader.rootEl.querySelector("[data-r='aside-body']");
            if (card && ab) ab.scrollTop = Math.max(0, card.getBoundingClientRect().top - ab.getBoundingClientRect().top + ab.scrollTop - 30);
          }, 30);
        }
        return;
      }
      var lsHlChk = e.target.closest("[data-ls-hl-toggle]");
      if (lsHlChk && reader) return; // change 事件处理

      var sentBmBtn = e.target.closest("[data-sent-bm]");
      if (sentBmBtn && reader && reader.doc) {
        var idxBm = Number(sentBmBtn.getAttribute("data-sent-bm-i"));
        var siBm = Number(reader.sentSecIdx) || 0, piBm = Number(reader.sentParaIdx) || 0;
        var pBm = reader.doc.sections[siBm] && reader.doc.sections[siBm].paragraphs[piBm];
        var txtBm = "", zhBm = "";
        if (idxBm === -1 && reader.customSent) { txtBm = reader.customSent.text; zhBm = reader.customSent.zh || ""; }
        else if (pBm) {
          var enSB = splitSentencesPlain(pBm.en), zhSB = splitZhSentences(pBm.zh);
          txtBm = enSB[idxBm] || ""; zhBm = enSB.length === zhSB.length ? (zhSB[idxBm] || "") : (pBm.zh || "");
        }
        if (txtBm) {
          var addedBm = toggleSentBookmark(reader.doc.id, siBm, piBm, txtBm, zhBm);
          if (addedBm) toast("已收藏该句，可在生词本「句子」或右栏「句子收藏」查看");
          else toast("已取消收藏该句");
          refreshSentBmCardButtons();
        }
        return;
      }
      var sentBackBtn = e.target.closest("[data-sent-back-para]");
      if (sentBackBtn) { if (reader) { reader.customSent = null; renderReaderAside(true); } return; }
      var sbGotoBtn = e.target.closest("[data-sb-goto]");
      if (sbGotoBtn) {
        var gid = sbGotoBtn.getAttribute("data-sb-goto"), sbArr = activeSentBookmarks();
        for (var gi = 0; gi < sbArr.length; gi++) if (sbArr[gi].id === gid) {
          openDocAt(sbArr[gi].docId, Number(sbArr[gi].secIndex) || 0, Number(sbArr[gi].paraIndex) || 0, currentView === "wordbook" ? { view: "wordbook", label: "← 返回生词本（句子）" } : null);
          break;
        }
        return;
      }
      var sbSpeakBtn = e.target.closest("[data-sb-speak]");
      if (sbSpeakBtn) {
        var sid = sbSpeakBtn.getAttribute("data-sb-speak"), sbArr2 = activeSentBookmarks();
        for (var sj = 0; sj < sbArr2.length; sj++) if (sbArr2[sj].id === sid) { toggleSpeak(sbArr2[sj].text, sbSpeakBtn); break; }
        return;
      }
      var sbDelBtn = e.target.closest("[data-sb-del]");
      if (sbDelBtn) {
        deleteSentBookmark(sbDelBtn.getAttribute("data-sb-del"));
        if (reader && reader.wsView === "materials" && reader.asideTab === "sents") renderReaderAside(true);
        toast("已删除该收藏句子");
        return;
      }

      var sentJumpBtn = e.target.closest("[data-sent-jump]");
      if (sentJumpBtn) { locateInCurrentReader(Number(sentJumpBtn.getAttribute("data-sec") || 0), Number(sentJumpBtn.getAttribute("data-para") || 0)); return; }

      // Brief 定位 / 司法表达 / Brief 填空
      var anchorBtn = e.target.closest("[data-anchor-sec]");
      if (anchorBtn) {
        var aSec = Number(anchorBtn.getAttribute("data-anchor-sec")), aParaAttr = anchorBtn.getAttribute("data-anchor-para");
        locateInCurrentReader(aSec, aParaAttr !== "" && aParaAttr != null ? Number(aParaAttr) : null);
        return;
      }
      var briefBmBtn = e.target.closest("[data-brief-bm]");
      if (briefBmBtn) {
        var bmRef = String(briefBmBtn.getAttribute("data-brief-bm") || "").split(":");
        var bmItem = findBriefQuote(bmRef[0], Number(bmRef[1]));
        if (bmItem && reader && reader.doc) {
          var added = toggleSentBookmark(reader.doc.id, bmItem.secIndex, bmItem.paraIndex, bmItem.textEn, "");
          briefBmBtn.classList.toggle("is-saved", added);
          briefBmBtn.setAttribute("aria-pressed", added ? "true" : "false");
          briefBmBtn.textContent = added ? "★" : "☆";
          toast(added ? "已收藏该句到「句子收藏」" : "已取消收藏该句");
        }
        return;
      }
      var briefSpkBtn = e.target.closest("[data-brief-speak]");
      if (briefSpkBtn) {
        var spRef = String(briefSpkBtn.getAttribute("data-brief-speak") || "").split(":");
        var spItem = findBriefQuote(spRef[0], Number(spRef[1]));
        if (spItem) speakText(spItem.textEn);
        return;
      }
      var briefSearchBtn = e.target.closest("[data-brief-search]");
      if (briefSearchBtn) {
        if (reader && reader.doc && reader.rootEl) {
          closeMobileReaderDrawers();
          if (readerPrefsMode() === "zh") applyReaderMode("bi", true);
          var kw = briefSearchBtn.getAttribute("data-brief-search") || "rule";
          var tbS = reader.rootEl.querySelector(".lr-toolbar");
          if (tbS && window.innerWidth <= 720) tbS.classList.add("is-mfind-open");
          var finpS = reader.rootEl.querySelector(".lr-find-input");
          if (finpS) finpS.value = kw;
          runReaderSearch(kw, { jump: true });
          toast("已在正文全文检索「" + kw + "」（全文搜索匹配，非锚定 Brief 引句）");
        }
        return;
      }
      var jeSaveBtn = e.target.closest("[data-je-save]");
      if (jeSaveBtn) { saveJudicialExpr(jeSaveBtn.getAttribute("data-je-save")); return; }
      var jeLocBtn = e.target.closest("[data-je-locate]");
      if (jeLocBtn && reader && reader.doc) {
        var cmJ = (window.V3_CASE_META || {})[reader.doc.id] || {};
        var jeIt = arr(cmJ.judicialExpressions)[Number(jeLocBtn.getAttribute("data-je-locate"))];
        if (jeIt) locateInCurrentReader(jeIt.secIndex != null ? jeIt.secIndex : 0, jeIt.paraIndex != null ? jeIt.paraIndex : null);
        return;
      }
      var bcSubmitBtn = e.target.closest("[data-bc-submit]");
      if (bcSubmitBtn) { submitBriefCloze(); return; }
      var bcResetBtn = e.target.closest("[data-bc-reset]");
      if (bcResetBtn) { if (reader) reader.bqState = null; renderReaderAside(true); toast("已重置，可重新作答（历史最佳成绩保留）"); return; }
      var bcHintBtn = e.target.closest("[data-bc-hint]");
      if (bcHintBtn) {
        var hb = $('[data-bc-hintbox="' + cssSelEsc(bcHintBtn.getAttribute("data-bc-hint")) + '"]');
        if (hb) hb.hidden = !hb.hidden;
        return;
      }
      var bcLocBtn = e.target.closest("[data-bc-locate]");
      if (bcLocBtn) { locateInCurrentReader(Number(bcLocBtn.getAttribute("data-sec") || 0), bcLocBtn.getAttribute("data-para") !== "" ? Number(bcLocBtn.getAttribute("data-para")) : null); return; }

      // 条款修改练习
      var draftHintBtn = e.target.closest("[data-draft-hint]");
      if (draftHintBtn) {
        var dBox = draftHintBtn.closest(".draft-box"), taH = dBox && dBox.querySelector(".draft-textarea");
        if (taH) {
          insertAtCursor(taH, draftHintBtn.getAttribute("data-draft-hint") || "");
          state.practiceLog.clauseDrafts[dBox.getAttribute("data-draft-box")] = taH.value;
          var wcH = dBox.querySelector("[data-draft-wc]"); if (wcH) wcH.textContent = "词数：" + draftWordCount(taH.value);
          saveState();
        }
        return;
      }
      if (e.target.closest("[data-draft-fillbase]")) {
        var dBox2 = e.target.closest(".draft-box"), taB = dBox2 && dBox2.querySelector(".draft-textarea"), cmB = (window.V3_CLAUSE_META || {})[dBox2.getAttribute("data-draft-box")];
        if (taB && cmB && cmB.draftExercise) { taB.value = cmB.draftExercise.baseQuoteEn || ""; state.practiceLog.clauseDrafts[dBox2.getAttribute("data-draft-box")] = taB.value; saveState(); var wcB = dBox2.querySelector("[data-draft-wc]"); if (wcB) wcB.textContent = "词数：" + draftWordCount(taB.value); }
        return;
      }
      if (e.target.closest("[data-draft-clear]")) {
        var dBox3 = e.target.closest(".draft-box"), taC = dBox3 && dBox3.querySelector(".draft-textarea"), dResC = dBox3 && dBox3.querySelector(".draft-result");
        if (taC) { taC.value = ""; state.practiceLog.clauseDrafts[dBox3.getAttribute("data-draft-box")] = ""; saveState(); var wcC = dBox3.querySelector("[data-draft-wc]"); if (wcC) wcC.textContent = "词数：0"; if (dResC) { dResC.hidden = true; dResC.innerHTML = ""; } }
        return;
      }
      var draftCheckBtn = e.target.closest("[data-draft-check]");
      if (draftCheckBtn) { runDraftCheck(draftCheckBtn.getAttribute("data-draft-check")); return; }
      var draftLocateBtn = e.target.closest("[data-draft-locate]");
      if (draftLocateBtn) {
        openDocAt(draftLocateBtn.getAttribute("data-draft-locate"), Number(draftLocateBtn.getAttribute("data-sec") || 0), Number(draftLocateBtn.getAttribute("data-para") || 0), { view: "clauses", topicId: cmpFilter.topicId, label: "← 返回合同条款比较" });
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

    // 划词选区工具条与悬停查词（划词只出轻量选区工具条，不自动弹词组窗；单击单词仍走 .w 点击弹 #dictPop）
    document.addEventListener("mousedown", function (e) {
      if (e.target && e.target.closest && (e.target.closest("#selToolbar") || e.target.closest("#dictPop"))) return;
      hideSelToolbar();
    });
    document.addEventListener("mouseup", function (e) {
      if (e.target && e.target.closest && (e.target.closest("#dictPop") || e.target.closest("#selToolbar"))) return;
      setTimeout(updateSelToolbar, 12);
    });
    var selTimer = null;
    document.addEventListener("selectionchange", function () {
      var sel = window.getSelection();
      var collapsed = !sel || sel.isCollapsed;
      clearTimeout(selTimer);
      selTimer = setTimeout(updateSelToolbar, collapsed ? 20 : (window.innerWidth <= 980 ? 320 : 120));
    });
    window.addEventListener("resize", function () { hideSelToolbar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (reader && reader.rootEl) {
        var pm = reader.rootEl.querySelector('[data-r="pref-menu"]');
        if (pm && !pm.hidden) pm.hidden = true;
      }
      hideSelToolbar();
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
      } else if (t.hasAttribute("data-ls-hl-toggle")) {
        if (reader) { reader.lsHlMap = reader.lsHlMap || {}; reader.lsHlMap[t.getAttribute("data-ls-hl-toggle")] = !!t.checked; renderReaderAside(true); }
      } else if (t.hasAttribute("data-draft-rubric")) {
        var tidR = t.getAttribute("data-draft-rubric-topic"), riR = Number(t.getAttribute("data-draft-rubric"));
        var stR = state.practiceLog.clauseCompleted[tidR] || {};
        var imR = (stR.items && typeof stR.items === "object") ? stR.items : {};
        if (t.checked) imR[riR] = true; else delete imR[riR];
        state.practiceLog.clauseCompleted[tidR] = { items: imR, doneAt: Date.now() };
        saveState();
        var cmR = (window.V3_CLAUSE_META || {})[tidR], totR = cmR && cmR.draftExercise ? arr(cmR.draftExercise.rubric).length : 0;
        var cntR = Object.keys(imR).filter(function (k2) { return imR[k2]; }).length;
        var stTxt = boxStatusText(tidR, cntR, totR);
        var elS = $('[data-draft-rubric-status="' + cssSelEsc(tidR) + '"]'); if (elS) elS.textContent = stTxt;
      } else if (t.id === "shelfOnlyBookmarked") {
        shelf.onlyBm = !!t.checked; renderShelf();
      } else if (t.id === "clauseDiffToggle") {
        cmpFilter.diff = !!t.checked;
        state.readerPrefs.cmpDiff = !!t.checked; saveState();
        var lg2 = $("#cmpDiffLegend"); if (lg2) { lg2.hidden = !cmpFilter.diff; var tn2 = $("#cmpDiffTruncNote"); if (tn2) tn2.remove(); }
        $$("[data-cmp-items-for]").forEach(function (h) {
          var tidC = h.getAttribute("data-cmp-items-for");
          var tpC = (window.CLAUSE_TOPICS || []).filter(function (x) { return x.id === tidC; })[0];
          if (tpC) drawCmpStage(tpC);
        });
      }
    });
    function boxStatusText(tid, cnt, tot) { return "已勾选 " + cnt + " / " + tot + " 项" + (tot && cnt === tot ? "（全部要素自评完成）" : ""); }

    document.addEventListener("input", function (e) {
      var t = e.target; if (!t) return;
      if (t.hasAttribute("data-draft-input")) {
        var tidD = t.getAttribute("data-draft-input");
        state.practiceLog.clauseDrafts[tidD] = t.value;
        var boxD = t.closest(".draft-box"), wcD = boxD && boxD.querySelector("[data-draft-wc]");
        if (wcD) wcD.textContent = "词数：" + draftWordCount(t.value);
        clearTimeout(state._draftSaveTimer);
        state._draftSaveTimer = setTimeout(function () { saveState(); }, 250);
      } else if (t.hasAttribute("data-bc-input")) {
        if (reader && reader.bqState) reader.bqState.draft[t.getAttribute("data-bc-input")] = t.value;
      }
    });

    // 01 术语筛选
    on("#termSearch", "input", function () { searchTerm = this.value.trim(); var c = $("#termSearchClear"); if (c) c.classList.toggle("show", !!searchTerm); renderTerms(); });
    on("#termSearchClear", "click", function () { var i = $("#termSearch"); if (i) i.value = ""; searchTerm = ""; this.classList.remove("show"); renderTerms(); });
    on("#termSort", "change", function () { sortMode = this.value; renderTerms(); });
    on("#goTrainFromTerms", "click", function () { go("train"); });
    $$("#termsTabs .terms-tab").forEach(function (b) {
      b.addEventListener("click", function () { termsTab = b.getAttribute("data-termtab"); applyTermsTabVisibility(); });
    });
    on("#termsQuizModes", "click", function (e) {
      var c = e.target.closest("[data-vqmode]"); if (!c) return;
      vqMode = c.getAttribute("data-vqmode"); renderTermsQuizPanel();
    });
    on("#termsQuizCount", "change", renderTermsQuizPanel);
    on("#startTermsQuizBtn", "click", function () { startTermsVocabTest(false); });
    on("#startBuiltinVocabQuizBtn", "click", function () { startTermsVocabTest(true); });
    on("#synGroupNav", "click", function (e) {
      var b = e.target.closest("[data-syn-id]"); if (!b) return;
      synSelectedId = b.getAttribute("data-syn-id"); renderSynPanel();
    });
    on("#synGroupBody", "click", function (e) {
      var vb = e.target.closest("[data-syn-view]");
      if (vb) { e.stopPropagation(); selectTerm(vb.getAttribute("data-syn-view")); var td = $("#termDetail"); if (td) td.scrollIntoView({ block: "nearest", behavior: reducedMotion() ? "auto" : "smooth" }); return; }
      var sb = e.target.closest("[data-syn-save]");
      if (sb) {
        e.stopPropagation();
        var term = sb.getAttribute("data-syn-save");
        toggleWordSaved(term, { contextEn: "", docTitle: "近义词辨析" });
        renderSynPanel();
      }
    });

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
    setupCmpWorkbenchEvents();

    // 04 判例索引
    $$("#caseViewMode .seg").forEach(function (b) { b.addEventListener("click", function () { caseFilter.mode = b.getAttribute("data-cmode"); renderCases(); }); });
    on("#caseSearch", "input", function () { caseFilter.q = this.value.trim(); renderCases(); });
    on("#caseCategory", "change", function () { caseFilter.cat = this.value; renderCases(); });
    on("#caseYear", "change", function () { caseFilter.year = this.value; renderCases(); });
    on("#caseTableBody", "keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var tr = e.target && e.target.closest ? e.target.closest("tr.case-tr[data-case-open]") : null;
      if (tr && e.target === tr) { e.preventDefault(); openDocAt(tr.getAttribute("data-case-open"), null, null, null, "cases"); }
    });

    // 生词本筛选与操作
    $$(".wb-tab").forEach(function (b) {
      b.addEventListener("click", function () { wbFilter.status = b.getAttribute("data-wbtab"); renderWordbook(); });
    });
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
        var unM = wordbookEntries().filter(function (e) { return !e.mastered; }).map(function (e) { return e.key; });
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
    on("#trainExamBtns", "click", function (e) {
      var b = e.target.closest("[data-exam]"); if (!b) return;
      trainFilter.examMode = b.getAttribute("data-exam") === "1";
      renderTrainSetup();
    });
    on("#resetTrainFilter", "click", function () {
      trainFilter = { type: "mixed", cat: "", docKind: "", tagQ: "", onlyWrong: false, track: "all", examMode: false };
      renderTrainSetup();
    });
    on("#startTrain", "click", function () { startQuiz(null, trainFilter.onlyWrong ? "wrong" : "normal"); });
    on("#startSavedQuiz", "click", function () { startWordbookQuiz(null); });
    function leaveTrainSession() {
      if (quiz.returnTo === "wrongbook") { go("wrongbook"); return; }
      var ses = $("#trainSession"); if (ses) ses.hidden = true;
      var res = $("#trainResult"); if (res) res.hidden = true;
      var st = $("#trainSetup"); if (st) st.hidden = false;
      renderTrainSetup();
    }
    on("#quitTrain", "click", leaveTrainSession);
    function nextStepQuiz() {
      if (quiz.review && quiz.idx + 1 >= quiz.queue.length) { leaveTrainSession(); return; }
      quiz.idx++;
      if (quiz.idx >= quiz.queue.length) showQuizResult(); else renderQuestion();
    }
    on("#nextQuestion", "click", nextStepQuiz);
    on("#prevQuestion", "click", function () {
      if (quiz.idx > 0) { quiz.idx--; renderQuestion(); }
    });
    on("#reviewAllQuestions", "click", function () {
      quiz.review = true; quiz.examMode = false; quiz.examRevealed = true; quiz.idx = 0; quiz.returnTo = "";
      var ses = $("#trainSession"), res = $("#trainResult"), st = $("#trainSetup");
      if (st) st.hidden = true; if (res) res.hidden = true; if (ses) ses.hidden = false;
      if (ses) { ses.classList.remove("exam-mode", "exam-locked"); ses.classList.add("review-mode"); }
      var mp = $("#trainSessionMode"); if (mp) { mp.textContent = "本轮回顾"; mp.hidden = false; }
      window.scrollTo(0, 0);
      renderQuestion();
    });
    on("#returnWrongbook", "click", function () { go("wrongbook"); });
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
      if (examDictLocked()) { toast("测验模式不可收藏单词，交卷后可操作"); return; }
      var w = answerWordForQuestion(quiz.current || {}); if (!w) { toast("本题无可收藏的英文考点词"); return; }
      var q = quiz.current || {};
      var fullS = fullSentenceAnswered(q), sr = q.sourceRef || {};
      var ctx = { contextEn: fullS, text: fullS, contextZh: "", docId: sr.docId || "", secIndex: sr.secIndex != null ? sr.secIndex : null, paraIndex: sr.paraIndex != null ? sr.paraIndex : null };
      toggleWordSaved(w, ctx);
      updateQuizSaveWordBtn();
    });
    on("#retryRunWrong", "click", function () {
      var qs = quiz.runWrong.map(function (x) { return x.q; });
      if (qs.length) startQuiz(shuffle(qs), "wrong", { returnTo: quiz.returnTo });
    });
    on("#againTrain", "click", function () {
      var ret = quiz.returnTo;
      if (quiz.modeSource === "wrong" && Object.keys(state.quizWrong).length) {
        var qz = wrongItemsList().slice(0, 20).map(wrongItemToQ); startQuiz(shuffle(qz), "wrong", { returnTo: ret });
      } else startQuiz(null, "normal", { returnTo: ret });
    });
    on("#backSetup", "click", leaveTrainSession);

    // 第二阶段：写作实验室与个人学习中心（委托事件绑定一次，重绘不丢监听）
    var viewWriting = $("#view-writing");
    if (viewWriting) {
      viewWriting.addEventListener("click", onDraftLabClick);
      viewWriting.addEventListener("input", onDraftLabInput);
    }
    var viewDash = $("#view-dashboard");
    if (viewDash) viewDash.addEventListener("click", onDashActionClick);
    var viewRs = $("#view-research");
    if (viewRs) {
      viewRs.addEventListener("click", onResearchClick);
      viewRs.addEventListener("input", onResearchInput);
      viewRs.addEventListener("change", onResearchChange);
    }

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

  // ---------- 账号与跨设备同步 ----------
  function updateAccountUI() {
    var b = $("#accountBtn"), l = $("#accountLabel");
    if (!b) return;
    b.classList.toggle("is-online", !!account.user);
    if (l) l.textContent = account.user || "登录同步";
  }
  function pullAccountState() {
    if (!account.user) return Promise.resolve(null);
    var uAtStart = account.user;
    return fetch("/api/account/state", { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || !account.user || d.user !== uAtStart || account.user !== d.user) return null;
      var remoteSt = d.state || {};
      var remoteVer = Number(d.stateVersion || 0);
      var merged = mergeStates(state, remoteSt);
      applyMergedState(merged);
      account.baseVersion = remoteVer;
      // 若本地合入后还有云端没有的增量，安排上传收敛；否则保持干净不空转上传
      if (JSON.stringify(merged) !== JSON.stringify(remoteSt)) {
        account.dirty = true; account.dirtySeq++;
        scheduleAccountSync();
      } else {
        account.dirty = false;
      }
      return d;
    }).catch(function () { return null; });
  }
  function connectAccountSync() {
    if (!account.available || account.es || typeof EventSource === "undefined") return;
    try {
      var es = new EventSource("/api/events");
      account.es = es;
      es.addEventListener("account", function (e) {
        try {
          var d = JSON.parse(e.data);
          if (d.user === account.user && Number(d.version || 0) !== Number(account.baseVersion || 0)) pullAccountState();
        } catch (err) {}
      });
      es.onerror = function () { es.close(); account.es = null; };
    } catch (e) {}
  }
  function closeAccountModal() { var m = $("#accountModal"); if (m) m.hidden = true; }
  function openAccountModal() {
    var m = $("#accountModal"), body = $("#accountBody"); if (!m || !body) return;
    m.hidden = false;
    if (account.user) {
      var syncInfo = account.lastSyncAt ? ("上次确认同步 " + new Date(account.lastSyncAt).toLocaleTimeString()) : "尚未完成本轮同步确认";
      body.innerHTML = '<div class="account-status">已登录：<b>' + esc(account.user) + '</b> · <span id="accSyncStateTxt">' + esc(syncInfo) + '</span></div>' +
        '<p class="account-note">在手机或另一台电脑打开同一地址，登录同一账号，学习进度会按字段合并同步（不静默覆盖新数据）。</p>' +
        '<div class="account-actions"><button type="button" class="btn-solid btn-sm" id="accSyncNow">立即同步</button>' +
        '<button type="button" class="btn-outline btn-sm" id="accLogout">退出登录</button></div>' +
        '<details class="account-pw-box" style="margin-top:12px"><summary class="text-action" style="cursor:pointer">修改账号密码</summary>' +
        '<div class="field" style="margin-top:8px"><input type="password" id="accOldPw" placeholder="当前密码" autocomplete="current-password"></div>' +
        '<div class="field"><input type="password" id="accNewPw" placeholder="新密码（至少 6 位）" autocomplete="new-password"></div>' +
        '<button type="button" class="btn-outline btn-sm" id="accChgPwBtn">确认修改密码</button></details>';
      on("#accSyncNow", "click", function () {
        var btn = $("#accSyncNow"); if (!btn || btn.disabled) return;
        btn.disabled = true; btn.textContent = "同步中…";
        uploadAccountState(true).then(function () {
          var el = $("#accSyncStateTxt"); if (el) el.textContent = "刚刚已确认同步到服务端";
          toast("已上传并获服务端确认（版本 v" + account.baseVersion + "）");
        }).catch(function (e) {
          toast("同步未完成：" + (e && e.message ? e.message : "网络错误"), true);
        }).then(function () {
          btn.disabled = false; btn.textContent = "立即同步";
        });
      });
      on("#accChgPwBtn", "click", function () {
        var oldPw = ($("#accOldPw") || {}).value || "", newPw = ($("#accNewPw") || {}).value || "";
        fetch("/api/account/password", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ oldPassword: oldPw, newPassword: newPw })
        }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
          .then(function (res) {
            if (!res.ok) { toast(res.d.error || "修改失败", true); return; }
            toast("账号密码已修改（其它设备的旧登录已失效）");
          }).catch(function () { toast("网络错误，密码未修改", true); });
      });
      on("#accLogout", "click", function () {
        clearTimeout(account.syncTimer);
        fetch("/api/account/logout", { method: "POST", body: "{}" }).then(function (r) {
          if (!r.ok) { toast("退出失败，请重试", true); return; }
          if (account.es) { try { account.es.close(); } catch (e) {} account.es = null; }
          account.user = null; account.baseVersion = 0; account.dirty = false;
          updateAccountUI(); closeAccountModal();
          toast("已退出，当前进度保留在本机浏览器");
        }).catch(function () { toast("退出失败：网络连接异常", true); });
      });
    } else {
      body.innerHTML = '<p class="account-note" style="margin-top:0">注册或登录后，生词本、错题本、已掌握标记与训练历史保存在服务端；手机与电脑登录同一账号即可共享。密码至少 6 位。</p>' +
        '<div class="field"><label>用户名</label><input type="text" id="accUser" placeholder="请输入用户名" autocomplete="username"></div>' +
        '<div class="field"><label>密码</label><input type="password" id="accPass" placeholder="至少 6 位密码" autocomplete="current-password"></div>' +
        '<div class="account-actions"><button type="button" class="btn-solid btn-sm" id="accLogin">登录</button>' +
        '<button type="button" class="btn-outline btn-sm" id="accRegister">注册并登录</button></div>' +
        '<p class="account-note">手机访问：直接打开公网地址即可登录同一账号（无需与电脑同一 WiFi）。</p>';
      function auth(action) {
        var u = ($("#accUser") || {}).value.trim(), p = ($("#accPass") || {}).value || "";
        if (!u) { toast("请输入用户名"); return; }
        if (p.length < 6) { toast("密码不能为空且至少 6 位"); return; }
        var btnL = $("#accLogin"), btnR = $("#accRegister");
        btnL.disabled = true; btnR.disabled = true;
        var prevLocalUser = "";
        try { prevLocalUser = localStorage.getItem("legalease_last_user") || ""; } catch (e) {}
        fetch("/api/account/" + action, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: u, password: p })
        }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, status: r.status, d: d }; }); })
          .then(function (res) {
            if (!res.ok) { toast(res.d.error || "操作失败"); btnL.disabled = false; btnR.disabled = false; return; }
            // 服务端已确认身份；处理本地与云端状态合并（切换账号时隔离上一账号数据）
            account.user = res.d.user;
            account.available = true;
            account.baseVersion = Number(res.d.stateVersion || 0);
            account.dirty = false;
            updateAccountUI();
            try { localStorage.setItem("legalease_last_user", account.user); } catch (e) {}
            var remote = res.d.state || {};
            var merged;
            if (prevLocalUser && prevLocalUser !== account.user) {
              // 不同账号共用同一浏览器：不合并上一账号本地缓存，仅采用本账号云端数据
              merged = mergeStates(defaultState(), remote);
            } else {
              merged = mergeStates(state, remote);
            }
            applyMergedState(merged);
            connectAccountSync();
            return uploadAccountState(true).then(function (upRes) {
              closeAccountModal();
              toast(action === "register" ? "注册成功，进度已保存到服务端" : ("已登录：" + res.d.user + "，学习进度已合并并获服务端确认"));
            }).catch(function (upErr) {
              closeAccountModal();
              toast("身份已登录，但进度上传未获服务端确认：" + (upErr && upErr.message ? upErr.message : "网络错误"), true);
            });
          }).catch(function () {
            toast("连接失败，请确认后台服务已开启或检查网络"); btnL.disabled = false; btnR.disabled = false;
          });
      }
      on("#accLogin", "click", function () { auth("login"); });
      on("#accRegister", "click", function () { auth("register"); });
    }
  }
  function initAccount() {
    on("#accountBtn", "click", openAccountModal);
    $$("[data-acc-close]").forEach(function (el) { el.addEventListener("click", closeAccountModal); });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && account.user) pullAccountState();
    });
    setInterval(function () { if (account.user && !document.hidden) pullAccountState(); }, 45000);
    fetch("/api/account", { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("no backend");
      return r.json();
    }).then(function (d) {
      account.available = true;
      if (d.user) {
        account.user = d.user;
        updateAccountUI();
        try { localStorage.setItem("legalease_last_user", account.user); } catch (e) {}
        pullAccountState().then(function () { connectAccountSync(); });
      } else updateAccountUI();
    }).catch(function () {
      var b = $("#accountBtn"); if (b) b.hidden = true; // 纯静态托管（如 GitHub Pages）下隐藏账号入口
    });
  }

  // ==================== Phase 2 Task 8：Advanced Vocabulary Lab ====================
  var labUi = { entry: "library", view: "home", domain: "all", mode: "recall", question: null, answered: false, chosen: null, cardKey: "", cardReveal: 0 };
  var LAB_MODE_LABELS = { recall: "主动回忆", cloze: "法律语境填空", discriminate: "近义术语辨析", output: "专业表达输出" };

  function labEngine() { return window.LEVocabLab || null; }
  function labRecord(key) {
    var E = labEngine();
    if (!E) return null;
    return E.normalizeRecord((state.vocabLab && state.vocabLab.records || {})[key], key, Date.now());
  }
  function vocabLabEnroll(key, contextRef) {
    var E = labEngine(); if (!E || !key) return;
    var k = E.termKey(key);
    var recs = state.vocabLab.records;
    recs[k] = E.markEnrolled(recs[k], k, Date.now(), contextRef || "wordbook");
    pushLearningEvent("lab", "enroll", "加入记忆计划：" + k, null);
  }
  function vocabLabEnqueueFromWrong(q) {
    var E = labEngine(); if (!E || !q) return;
    var cand = [q.target, (q.tags || [])[0], (q.options || [])[q.answer]].filter(Boolean);
    var canon = {};
    E.canonicalVocab().forEach(function (v) { canon[E.termKey(v.term)] = v; });
    var key = "";
    cand.forEach(function (c) { if (!key && canon[E.termKey(c)]) key = E.termKey(c); });
    if (!key) return;
    var recs = state.vocabLab.records, now = Date.now();
    var r = E.normalizeRecord(recs[key], key, now);
    r.wrongCount += 1;
    r.status = "learning";
    r.dueAt = now;
    r.intervalDays = 0;
    if (r.distinctContexts.indexOf("wrongbook") < 0) r.distinctContexts.push("wrongbook");
    recs[key] = r;
  }
  function labPlan() {
    var E = labEngine(); if (!E) return null;
    return E.buildDailyPlan(state.vocabLab, Date.now(), state.vocabLab.settings.dailyNew, labUi.domain);
  }
  function labSetEntry(entry) {
    labUi.entry = entry === "lab" ? "lab" : "library";
    labUi.view = "home";
    var lp = $("#vocabLibraryPanel"), ap = $("#vocabLabPanel");
    if (lp) lp.hidden = labUi.entry !== "library";
    if (ap) ap.hidden = labUi.entry !== "lab";
    $$("#vocabEntrySwitch [data-vocab-entry]").forEach(function (b) {
      var active = b.getAttribute("data-vocab-entry") === labUi.entry;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (labUi.entry === "lab") renderVocabLab();
  }
  function labShowStage(name) {
    var home = $("#vlabHome"), card = $("#vlabCardStage"), quiz = $("#vlabQuizStage");
    if (home) home.hidden = name !== "home";
    if (card) card.hidden = name !== "card";
    if (quiz) quiz.hidden = name !== "quiz";
  }
  function renderVocabLab() {
    var E = labEngine(); if (!E) return;
    labShowStage(labUi.view === "card" && labUi.cardKey ? "card" : (labUi.view === "quiz" && labUi.question ? "quiz" : "home"));
    if (labUi.view === "card" && labUi.cardKey) renderVocabLabCard();
    else if (labUi.view === "quiz" && labUi.question) renderVocabLabQuiz();
    else renderVocabLabHome();
  }
  function renderVocabLabHome() {
    var E = labEngine(), host = $("#vlabHome"); if (!E || !host) return;
    var plan = labPlan(), c = plan.counts, allPlan = E.buildDailyPlan(state.vocabLab, Date.now(), state.vocabLab.settings.dailyNew);
    var domains = E.domainList(), canon = E.canonicalVocab(), domCount = {};
    canon.forEach(function (v) { var d = E.domainOf(v); domCount[d] = (domCount[d] || 0) + 1; });
    var pct = c.total ? Math.round((c.mastered / c.total) * 100) : 0;
    var domainHtml = '<div class="vlab-domains" id="vlabDomains">' +
      '<button type="button" class="vlab-domain is-active' + (labUi.domain === "all" ? "" : "") + '" data-vlab-domain="all">全部领域 <em>' + canon.length + '</em></button>' +
      domains.map(function (d) {
        return '<button type="button" class="vlab-domain' + (labUi.domain === d.key ? " is-active" : "") + '" data-vlab-domain="' + esc(d.key) + '" title="' + esc(d.desc) + '">' +
          esc(d.zh) + ' · ' + esc(d.en) + ' <em>' + (domCount[d.key] || 0) + '</em></button>';
      }).join("") + '</div>';
    var modeHtml = Object.keys(LAB_MODE_LABELS).map(function (m) {
      var desc = { recall: "看法律语境义，回忆英文术语", cloze: "在真实法律文本中选择准确术语", discriminate: "辨析近义术语的要件与救济差异", output: "用专业英文表达中文法律概念" }[m];
      return '<button type="button" class="vlab-mode" data-vlab-mode="' + m + '"><b>' + esc(LAB_MODE_LABELS[m]) + '</b><span>' + esc(desc) + '</span></button>';
    }).join("");
    host.innerHTML =
      '<div class="vlab-head"><div><div class="eyebrow">ADVANCED VOCABULARY LAB</div><h2>专业法律英语词汇记忆系统</h2>' +
      '<p class="vlab-sub">真实法律语境驱动 · 主动回忆与间隔重复 · 不把单次选择题正确率当作掌握</p></div></div>' +
      '<div class="vlab-tasks">' +
        '<div class="vlab-task"><b>' + c.newToday + '</b><span>今日新词任务</span></div>' +
        '<div class="vlab-task"><b>' + c.due + '</b><span>今日到期复习</span></div>' +
        '<div class="vlab-task"><b>' + c.learning + '</b><span>待巩固词汇</span></div>' +
        '<div class="vlab-task"><b>' + c.streak + '</b><span>连续学习天数</span></div>' +
        '<div class="vlab-task"><b>' + c.mastered + ' / ' + c.total + '</b><span>学习进度 · 已掌握（' + pct + '%）</span></div>' +
      '</div>' +
      '<div class="vlab-primary">' +
        '<button type="button" class="btn-solid" data-vlab-start="due"' + (allPlan.dueReviews.length ? "" : " disabled") + '>开始今日复习（' + allPlan.dueReviews.length + '）</button>' +
        '<button type="button" class="btn-outline" data-vlab-start="new"' + (allPlan.newTerms.length ? "" : " disabled") + '>学习今日新词（' + Math.min(state.vocabLab.settings.dailyNew, allPlan.newTerms.length) + '）</button>' +
        '</div>' +
      '<div class="vlab-section-h">按专业领域学习</div>' + domainHtml +
      '<div class="vlab-section-h">四种记忆训练</div><div class="vlab-modes">' + modeHtml + '</div>' +
      '<p class="vlab-foot">掌握需跨日期、跨语境稳定回忆，并通过语境理解或主动输出检验；词库复用既有 107 个核验词条，不新增未经核验词目。</p>';
  }
  function renderVocabLabCard() {
    var E = labEngine(), host = $("#vlabCardStage"); if (!E || !host) return;
    var v = E.canonicalVocab().filter(function (x) { return E.termKey(x.term) === labUi.cardKey; })[0];
    if (!v) { labUi.view = "home"; renderVocabLabHome(); return; }
    var ex = E.realExampleFor(v), cols = E.collocationsOf(v), rec = labRecord(v.term);
    var synMembers = [];
    (window.V3_SYNONYM_GROUPS || []).forEach(function (g) {
      if ((g.members || []).some(function (m) { return E.termKey(m) === labUi.cardKey; })) {
        (g.members || []).forEach(function (m) { if (E.termKey(m) !== labUi.cardKey && synMembers.indexOf(m) < 0) synMembers.push(m); });
      }
    });
    var saved = !!state.wordbook[labUi.cardKey];
    var level0 =
      '<div class="vlab-card-top"><div class="vlab-card-term">' + esc(v.term) + '</div>' +
      (v.ipa ? '<div class="vlab-card-ipa">' + esc(v.ipa) + '</div>' : '') +
      '<div class="vlab-card-ops"><button type="button" class="lr-link-btn" data-vlab-speak="' + esc(v.term) + '">▶ 英式发音</button>' +
      '<button type="button" class="lr-link-btn" data-vlab-save="' + esc(v.term) + '">' + (saved ? "已入生词本 / 记忆计划" : "收入生词本与记忆计划") + '</button>' +
      '<button type="button" class="lr-link-btn" data-vlab-reveal="1">' + (labUi.cardReveal ? "收起深度解析" : "展开深度卡片") + '</button></div></div>';
    var deep = "";
    if (labUi.cardReveal) {
      deep = '<div class="vlab-card-deep">' +
        '<div class="vlab-row"><span class="vlab-lab">中文核心释义</span><p>' + esc(v.zh || "") + ' <span class="vlab-pos">' + esc(v.pos || "") + '</span></p></div>' +
        '<div class="vlab-row"><span class="vlab-lab">法律语境准确含义</span><p>' + esc(E.contextNoteOf(v) || v.en || "") + '</p></div>' +
        '<div class="vlab-row"><span class="vlab-lab">常见法律搭配</span><p>' + (cols.length ? esc(cols.slice(0, 8).join("；")) : "本词条未收录固定搭配") + '</p></div>' +
        '<div class="vlab-row"><span class="vlab-lab">真实法律文本例句及翻译</span>' +
          '<p class="vlab-ex-en">' + esc(ex.en || "") + '</p>' +
          (ex.zh ? '<p class="vlab-ex-zh">' + esc(ex.zh) + '</p>' : '') +
          '<div class="vlab-src">' + esc(ex.sourceLabel) + (ex.docId ? ' <button type="button" class="lr-link-btn" data-vlab-locate="' + esc(ex.docId) + '|' + esc(ex.secIndex == null ? "" : ex.secIndex) + '|' + esc(ex.paraIndex == null ? "" : ex.paraIndex) + '">在原文中定位</button>' : "") + '</div></div>' +
        '<div class="vlab-row"><span class="vlab-lab">易混淆词汇</span><p>' + (synMembers.length ? esc(synMembers.join(" / ")) : "本词条未收录近义辨析组") + '</p></div>' +
        '<div class="vlab-row"><span class="vlab-lab">普通义 / 法律义区别与应用场景</span><p>' +
          esc(E.contextNoteOf(v) ? ("法律义：" + E.contextNoteOf(v).slice(0, 200)) : (v.en || "").slice(0, 220)) +
          '　场景：' + esc([v.category, v.legalSystem, v.jurisdiction].filter(Boolean).join(" · ")) + '</p></div>' +
        '<div class="vlab-row"><span class="vlab-lab">复习状态</span><p>' + esc(labStatusText(rec)) + '</p></div>' +
        '</div>';
    }
    host.innerHTML =
      '<div class="vlab-nav"><button type="button" class="lr-link-btn" data-vlab-back="1">← 返回记忆首页</button></div>' +
      '<div class="vlab-card">' + level0 + deep +
      '<div class="vlab-grade"><span>按真实回忆情况评分，系统将据此调整下次复习间隔：</span>' +
      '<div class="vlab-grade-btns">' +
      '<button type="button" data-vlab-grade="forgot" data-vlab-term="' + esc(v.term) + '" data-vlab-grade-mode="card">忘记了</button>' +
      '<button type="button" data-vlab-grade="vague" data-vlab-term="' + esc(v.term) + '" data-vlab-grade-mode="card">有些模糊</button>' +
      '<button type="button" data-vlab-grade="solid" data-vlab-term="' + esc(v.term) + '" data-vlab-grade-mode="card">记得很牢</button>' +
      '</div></div></div>';
  }
  function labStatusText(rec) {
    if (!rec) return "尚未加入记忆计划";
    var status = { new: "新词", learning: "学习中", familiar: "熟悉中", mastered: "已掌握" }[rec.status] || rec.status;
    return status + " · 复习 " + rec.reviewCount + " 次（正确 " + rec.correctCount + " / 错误 " + rec.wrongCount + "）" +
      " · 熟悉度 " + rec.familiarity + "/5 · 当前间隔 " + rec.intervalDays + " 天" +
      " · 跨日期 " + rec.distinctDates.length + " 天 / 跨语境 " + rec.distinctContexts.length + " 类" +
      (rec.dueAt ? " · 下次复习 " + new Date(rec.dueAt).toLocaleDateString("zh-CN") : "");
  }
  function labStartMode(mode, source) {
    var E = labEngine(); if (!E) return;
    labUi.mode = mode;
    labUi.answered = false; labUi.chosen = null; labUi.userText = ""; labUi.revealed = false;
    labUi.question = E.makeQuestion(mode, labPlan());
    if (!labUi.question) { toast("当前筛选下暂无可生成的题目，请切换领域或先学习新词"); return; }
    labUi.view = "quiz";
    renderVocabLab();
  }
  function labStartBySource(source) {
    var E = labEngine(), plan = labPlan(); if (!E || !plan) return;
    if (source === "due" && plan.dueReviews.length) {
      var pick = plan.dueReviews[0];
      labUi.cardKey = E.termKey(pick.v.term);
      labUi.cardReveal = 0;
      labUi.view = "card";
      renderVocabLab();
      return;
    }
    if (source === "new" && plan.newTerms.length) {
      labUi.cardKey = E.termKey(plan.newTerms[0].term);
      labUi.cardReveal = 0;
      labUi.view = "card";
      renderVocabLab();
      return;
    }
    toast("今日任务已完成，可选择四种记忆训练继续巩固");
  }
  function labFeedbackHtml(q, chosenIsCorrect, userText) {
    var E = labEngine(), correct = chosenIsCorrect;
    var ans = esc(q.answerDisplay || q.answer || "");
    var related = (q.related || []).map(function (r) { return '<button type="button" class="lr-link-btn" data-vlab-card="' + esc(r.term) + '">' + esc(r.term) + (r.zh ? "（" + esc(r.zh) + "）" : "") + '</button>'; }).join("");
    return '<div class="vlab-feedback ' + (correct ? "is-ok" : "is-no") + '">' +
      '<div class="vlab-fb-head">' + (correct ? "回答正确" : "需要修正") + ' · 正确答案：<b>' + ans + '</b>' +
      (userText ? ' <span>你的作答：' + esc(userText) + '</span>' : '') + '</div>' +
      '<p><b>解释：</b>' + esc(q.explanation || "") + '</p>' +
      (q.exampleEn ? '<p class="vlab-ex-en"><b>原文依据：</b>' + esc(q.exampleEn) + '</p>' : '') +
      (q.exampleZh ? '<p class="vlab-ex-zh">' + esc(q.exampleZh) + '</p>' : '') +
      '<p class="vlab-src">' + esc(q.provenance || "平台核验语料") +
        (q.exampleRef && q.exampleRef.docId ? ' <button type="button" class="lr-link-btn" data-vlab-locate="' + esc(q.exampleRef.docId) + '|' + esc(q.exampleRef.secIndex == null ? "" : q.exampleRef.secIndex) + '|' + esc(q.exampleRef.paraIndex == null ? "" : q.exampleRef.paraIndex) + '">在原文中定位</button>' : "") + '</p>' +
      '<p><b>典型错误原因：</b>' + esc(q.typicalError || "") + '</p>' +
      (related ? '<p><b>相关词汇：</b>' + related + '</p>' : '') +
      '</div>';
  }
  function renderVocabLabQuiz() {
    var E = labEngine(), host = $("#vlabQuizStage"), q = labUi.question; if (!E || !host || !q) return;
    var body = "";
    if (q.mode === "cloze" || q.mode === "discriminate") {
      body = '<div class="vlab-prompt">' + esc(q.prompt) + '</div>' +
        (q.mode === "cloze"
          ? '<p class="vlab-sentence">' + esc(q.sentenceEn || "") + '</p>' + (q.sentenceZh ? '<p class="vlab-ex-zh">' + esc(q.sentenceZh) + '</p>' : '')
          : '<p class="vlab-sentence vlab-sentence-zh">' + esc(q.answerPrompt || "") + '</p>' + (q.hint ? '<p class="vlab-src">' + esc(q.hint) + '</p>' : '')) +
        '<div class="vlab-opts">' + (q.options || []).map(function (o, i) {
          var cls = "vlab-opt";
          if (labUi.answered) {
            if (o === q.answer) cls += " is-right";
            else if (o === labUi.chosen) cls += " is-wrong";
          }
          return '<button type="button" class="' + cls + '" data-vlab-opt="' + esc(o) + '"' + (labUi.answered ? " disabled" : "") + '>' + esc(o) + '</button>';
        }).join("") + '</div>';
    } else {
      body = '<div class="vlab-prompt">' + esc(q.prompt) + '</div>' +
        '<p class="vlab-sentence vlab-sentence-zh">' + esc(q.answerPrompt || "") + '</p>' +
        (q.hint ? '<p class="vlab-src">' + esc(q.hint) + '</p>' : '') +
        (labUi.answered || labUi.revealed
          ? ''
          : '<div class="vlab-input-row"><input type="text" id="vlabAnswerInput" class="vlab-input" placeholder="输入英文术语或专业表达" autocomplete="off">' +
            '<button type="button" class="btn-solid" data-vlab-submit="1">提交答案</button>' +
            '<button type="button" class="lr-link-btn" data-vlab-reveal-answer="1">显示答案</button></div>');
    }
    var fb = labUi.answered ? labFeedbackHtml(q, labUi.chosen === q.answer, labUi.userText || "") : "";
    var grade = labUi.answered
      ? '<div class="vlab-grade"><span>本次回忆质量（决定下次复习间隔）：</span><div class="vlab-grade-btns">' +
        '<button type="button" data-vlab-grade="forgot" data-vlab-term="' + esc(q.term) + '" data-vlab-grade-mode="' + esc(q.mode) + '" data-vlab-ctx="' + esc(q.contextRef || "") + '">忘记了</button>' +
        '<button type="button" data-vlab-grade="vague" data-vlab-term="' + esc(q.term) + '" data-vlab-grade-mode="' + esc(q.mode) + '" data-vlab-ctx="' + esc(q.contextRef || "") + '">有些模糊</button>' +
        '<button type="button" data-vlab-grade="solid" data-vlab-term="' + esc(q.term) + '" data-vlab-grade-mode="' + esc(q.mode) + '" data-vlab-ctx="' + esc(q.contextRef || "") + '">记得很牢</button>' +
        '</div><div class="vlab-grade-note" id="vlabGradeNote"></div>' +
        '<button type="button" class="btn-outline" data-vlab-next="1">下一题 →</button></div>'
      : "";
    host.innerHTML = '<div class="vlab-nav"><button type="button" class="lr-link-btn" data-vlab-back="1">← 返回记忆首页</button>' +
      '<span class="vlab-mode-tag">' + esc(LAB_MODE_LABELS[q.mode] || q.mode) + '</span></div>' +
      '<div class="vlab-quiz">' + body + fb + grade + '</div>';
  }
  function labAnswerOption(opt) {
    if (labUi.answered || !labUi.question) return;
    labUi.answered = true; labUi.chosen = opt;
    renderVocabLabQuiz();
  }
  function labAnswerTyped(text, reveal) {
    var E = labEngine(), q = labUi.question; if (!E || !q || labUi.answered) return;
    labUi.answered = true; labUi.revealed = !!reveal;
    labUi.userText = String(text || "").trim();
    labUi.chosen = reveal ? null : (E.gradeOutput(labUi.userText, E.canonicalVocab().filter(function (v) { return E.termKey(v.term) === q.term; })[0] || { term: q.answer }).correct ? q.answer : "__wrong__");
    renderVocabLabQuiz();
  }
  function labGrade(term, quality, mode, ctx) {
    var E = labEngine(); if (!E || !term) return;
    var recs = state.vocabLab.records, now = Date.now();
    recs[E.termKey(term)] = E.review(recs[E.termKey(term)], quality, mode || "recall", ctx || ("lab_" + (mode || "recall")), now);
    state.vocabLab.streak = E.touchStreak(state.vocabLab, now);
    pushLearningEvent("lab", "review", "记忆复习：" + term + " · " + E.qualityMeta(quality).label, null);
    saveState();
    if (currentView === "dashboard") renderDashboard();
    var note = $("#vlabGradeNote");
    if (note) note.textContent = "已记录：" + E.qualityMeta(quality).label + " · " + labStatusText(recs[E.termKey(term)]);
    else toast("已记录复习：" + E.qualityMeta(quality).label);
  }
  function initVocabLabFrontend() {
    document.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var entry = e.target.closest("[data-vocab-entry]");
      if (entry) { labSetEntry(entry.getAttribute("data-vocab-entry")); return; }
      if (labUi.entry !== "lab" || currentView !== "terms") return;
      var dom = e.target.closest("[data-vlab-domain]");
      if (dom) {
        labUi.domain = dom.getAttribute("data-vlab-domain");
        labUi.view = "home"; labUi.question = null; renderVocabLab(); return;
      }
      var start = e.target.closest("[data-vlab-start]");
      if (start) { labStartBySource(start.getAttribute("data-vlab-start")); return; }
      var modeBtn = e.target.closest("[data-vlab-mode]");
      if (modeBtn) { labStartMode(modeBtn.getAttribute("data-vlab-mode")); return; }
      var back = e.target.closest("[data-vlab-back]");
      if (back) { labUi.view = "home"; labUi.question = null; renderVocabLab(); return; }
      var cardBtn = e.target.closest("[data-vlab-card]");
      if (cardBtn) {
        var E0 = labEngine();
        labUi.cardKey = E0 ? E0.termKey(cardBtn.getAttribute("data-vlab-card")) : "";
        labUi.cardReveal = 1; labUi.view = "card"; renderVocabLab(); return;
      }
      var reveal = e.target.closest("[data-vlab-reveal]");
      if (reveal) { labUi.cardReveal = labUi.cardReveal ? 0 : 1; renderVocabLabCard(); return; }
      var speak = e.target.closest("[data-vlab-speak]");
      if (speak) { speakText(speak.getAttribute("data-vlab-speak")); return; }
      var save = e.target.closest("[data-vlab-save]");
      if (save) {
        var term = save.getAttribute("data-vlab-save");
        if (state.wordbook[labEngine().termKey(term)]) {
          toast("已在生词本与记忆计划中");
        } else {
          toggleWordSaved(term, { contextEn: "", contextZh: "" });
          labUi.cardReveal = labUi.cardReveal || 0;
          renderVocabLabCard();
        }
        return;
      }
      var locate = e.target.closest("[data-vlab-locate]");
      if (locate) {
        var parts = locate.getAttribute("data-vlab-locate").split("|");
        openDocAt(parts[0], parts[1] === "" ? null : Number(parts[1]), parts[2] === "" ? null : Number(parts[2]), { view: "terms", label: "← 返回词汇实验室" });
        return;
      }
      var opt = e.target.closest("[data-vlab-opt]");
      if (opt) { labAnswerOption(opt.getAttribute("data-vlab-opt")); return; }
      var submit = e.target.closest("[data-vlab-submit]");
      if (submit) {
        var inp = $("#vlabAnswerInput");
        labAnswerTyped(inp ? inp.value : "", false); return;
      }
      var revealAnswer = e.target.closest("[data-vlab-reveal-answer]");
      if (revealAnswer) { labAnswerTyped("", true); return; }
      var grade = e.target.closest("[data-vlab-grade]");
      if (grade) {
        labGrade(grade.getAttribute("data-vlab-term"), grade.getAttribute("data-vlab-grade"),
          grade.getAttribute("data-vlab-grade-mode"), grade.getAttribute("data-vlab-ctx")); return;
      }
      var next = e.target.closest("[data-vlab-next]");
      if (next) { labStartMode(labUi.mode); return; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && labUi.entry === "lab" && labUi.view === "quiz" && !labUi.answered && e.target && e.target.id === "vlabAnswerInput") {
        e.preventDefault();
        labAnswerTyped(e.target.value, false);
      }
    });
  }

  function init() {
    setupEvents();
    initVocabLabFrontend();
    syncDerivedState();
    renderDashboard(); renderTerms(); renderShelf(); renderClauses(); renderCases();
    renderWordbook(); renderWrongbook(); renderTrainSetup();
    updateBadges();
    var r = parseLocation();
    applyRoute(r.view, r);
    initAccount();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
