/* LegalEase 法律文本句子提取与有效目标防线（纯函数，无 DOM 依赖）
 * 兼容浏览器 <script>（挂载 window.LESentenceExtract）与 Node require（module.exports 同步导出）。
 * 核心原则：偏移区间严格对应原文 slice；条款编号/标题回显不进入分析单元；中英文数量不齐时绝不错位配对。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.LESentenceExtract = api;
  if (typeof window !== "undefined" && window !== root) window.LESentenceExtract = api;
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this), function () {
  "use strict";

  var EN_WORD_RE = /[A-Za-z]+(?:[-'’][A-Za-z]+)*/g;

  var ABBRS = [
    "U.S.", "U.K.", "U.N.", "e.g.", "i.e.", "etc.", "cf.", "al.",
    "Inc.", "Ltd.", "Corp.", "Co.", "LLC.", "LLP.", "L.L.C.", "L.L.P.",
    "v.", "vs.", "Art.", "Arts.", "Sec.", "Secs.", "No.", "Nos.",
    "Mr.", "Mrs.", "Ms.", "Dr.", "Prof.", "St.", "S.A.", "A.G.",
    "p.m.", "a.m.", "Jan.", "Feb.", "Mar.", "Apr.", "Jun.", "Jul.",
    "Aug.", "Sep.", "Sept.", "Oct.", "Nov.", "Dec."
  ];

  // 实义/限定动词线索：出现这些词说明短语具备谓语或完整句特征，不应判为标签
  var VERB_TOKEN_RE = /\b(?:shall|may|must|will|should|would|could|can|is|are|was|were|be|been|being|am|has|have|had|do|does|did|give|gives|gave|given|make|makes|made|deliver|delivers|delivered|pay|pays|paid|notify|notifies|notified|send|sends|sent|receive|receives|received|terminate|terminates|terminated|agree|agrees|agreed|require|requires|required|deem|deemed|constitute|constitutes|constituted|apply|applies|applied|include|includes|included|exclude|excludes|excluded|govern|governs|governed|bind|binds|bound|assign|assigns|assigned|transfer|transfers|transferred|indemnify|indemnifies|indemnified|reimburse|reimburses|reimbursed|execute|executes|executed|sign|signs|signed|issue|issues|issued|grant|grants|granted|withhold|withholds|withheld|elect|elects|elected|fail|fails|failed|cease|ceases|ceased|expire|expires|expired|vest|vests|vested|forfeit|forfeits|forfeited|accrue|accrues|accrued|remain|remains|remained|become|becomes|became|represent|represents|represented|warrant|warrants|warranted|acknowledge|acknowledges|acknowledged|provide|provides|providing|undertake|undertakes|undertook|undertaken|exercise|exercises|exercised|waive|waives|waived|settle|settles|settled|vote|votes|voted|own|owns|owned|hold|holds|held|act|acts|acted|perform|performs|performed|observe|observes|observed|comply|complies|complied|submit|submits|submitted)\b/i;

  var ROMAN_TOK = "^(?:i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii|xiii|xiv|xv|xvi|xvii|xviii|xix|xx)$";

  function escReg(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function countEnglishWords(text) {
    var m = String(text == null ? "" : text).match(EN_WORD_RE);
    return m ? m.length : 0;
  }

  function hasPredicateVerb(s) { return VERB_TOKEN_RE.test(String(s || "")); }

  function stripEdgePunct(s) {
    return String(s || "").replace(/^[\s("'“‘\[«]+|[\s)"'”’\]\)»]+$/g, "").trim();
  }

  function isSmallConnector(w) {
    return /^(?:of|on|for|and|the|in|to|by|or|under|with|as|at)$/i.test(w);
  }
  function isTitleCasePhrase(ph) {
    var ws = String(ph || "").split(/\s+/).filter(Boolean);
    if (!ws.length) return false;
    var cap = 0;
    for (var i = 0; i < ws.length; i++) {
      if (/^[A-Z]/.test(ws[i])) cap++;
      else if (!isSmallConnector(ws[i])) return false;
    }
    return cap >= 1 && /^[A-Z]/.test(ws[0]);
  }

  var PAREN_ONE = "(?:\\([a-z]\\)|\\([A-Z]\\)|\\(\\d{1,3}\\)|\\([ivxlcdm]{1,6}\\))";
  var LEADING_MARKER_RE = new RegExp("^(?:§\\s*\\d+(?:\\.\\d+)*\\.?\\s*" + PAREN_ONE + "*|(?:sec\\.?|section|art\\.?|article|clause)\\s+\\d+(?:\\.\\d+)*\\.?\\s*" + PAREN_ONE + "*|(?:sec\\.?|section|art\\.?|article|clause)\\s+[ivxlcdm]{1,8}\\.?|(?:\\d{1,3}(?:\\.\\d+)+\\.?|\\d{1,3}\\.)(?=\\s+(?![.\\d])|\\s*$)|(?:" + PAREN_ONE + "\\s*)+)", "i");

  function isBareLabel(text) {
    var s = String(text == null ? "" : text).trim();
    if (!s) return true;
    if (countEnglishWords(s) === 0) return true;

    // 单个或连续堆叠的括号列表标记：(a)、(i)、(1)、(A)、(a)(i) 等
    if (new RegExp("^(?:" + PAREN_ONE + "\\s*)+$", "i").test(s)) return true;
    if (/^(?:\([a-z]\)|\([A-Z]\)|\(\d{1,3}\)|\([ivxlcdm]{1,6}\))+$/i.test(s.replace(/\s+/g, ""))) return true;

    var noDot = s.replace(/\s*\.\s*$/, "").trim();
    var core = stripEdgePunct(noDot);
    // "Sec. 14" / "§ 13(a)" / "Section 13(a)(i)" / "ARTICLE XIII" / "Article 5" / "Clause 3.2"
    var kwRef = core.match(/^(?:§\s*|(?:sec\.?|section|art\.?|article|clause|no\.?|part|schedule|exhibit|appendix|annex|item|para\.?|paragraph)\s*:?\s*)(.*)$/i);
    if (kwRef) {
      var refBody = kwRef[1].replace(/\([^)]{0,4}\)/g, "").replace(/\s+/g, "").trim();
      if (/^\d{1,4}(?:\.\d+)*$/.test(refBody) || /^[ivxlcdm]{1,8}$/i.test(refBody)) return true;
    }
    if (/^(?:§+\s*)?\d{1,4}(?:\.\d+)*$/.test(core)) return true;

    // "a." / 短罗马数字标记
    if (/^[a-z]\.$/i.test(s)) return true;
    if (new RegExp(ROMAN_TOK, "i").test(core) && core.length <= 4) return true;

    // 剥离一个或多个编号/列表前缀后看剩余标题词（如 "13.2 Termination"、"(a) General ."）
    var hadPrefix = false, ph = s, guard = 0;
    ph = ph.replace(/\s*\.\s*$/, "");
    while (guard++ < 5) {
      var m = ph.match(LEADING_MARKER_RE);
      if (!m || !m[0].trim()) break;
      hadPrefix = true;
      ph = ph.slice(m[0].length).replace(/^\s+|\s+$/g, "");
    }
    ph = stripEdgePunct(ph);
    var wc = countEnglishWords(ph);
    if (!wc) return true;
    if (hasPredicateVerb(ph)) return false;

    if (hadPrefix && (wc <= 3 || (wc <= 4 && isTitleCasePhrase(ph)))) return true;
    // 标题回显特有的点前空格："Notices ." / "Limitations on Rights ."
    if (/\s\.\s*$/.test(s) && wc <= 14) return true;
    return false;
  }

  function isValidAnalysisTarget(text, kind) {
    var s = String(text == null ? "" : text).trim();
    if (!s || isBareLabel(s)) return false;
    if (countEnglishWords(s) < 1) return false;
    if (kind === "fragment") return true;
    if (kind === "paragraph") {
      var body = s.replace(/^\s*(?:\d{1,3}\.|[a-z0-9]{1,4}\s*\)|§\s*\d+)\s*/i, "");
      return countEnglishWords(body) >= 3 && !isBareLabel(body);
    }
    var letters = (s.match(/[A-Za-z]/g) || []).length;
    return countEnglishWords(s) >= 3 && letters >= 15;
  }

  // 检查段首短标题回显（如 "Limitations on Rights Associated with RSUs . The ..."），返回需一并剥离的字符长度，0 表示不剥离
  function matchTitleEchoLen(rest) {
    var src = String(rest || "");
    // A. 点前有空格的经典转换回显："General Provisions . The ..."
    var m = src.match(/^[A-Z][A-Za-z ,&/()'\-]{1,90}\s\.\s+(?=[A-Z"“‘'([A-Z])/);
    if (m) {
      var title = m[0].slice(0, m[0].lastIndexOf("."));
      if (countEnglishWords(title) <= 14 && !hasPredicateVerb(title)) return m[0].length;
    }
    // B. 换行分隔的短标题："Notices\nAny notice ..."
    var mn = src.match(/^([A-Z][A-Za-z ,&/()'\-]{1,70})\r?\n+(?=[A-Z"“‘'(])/);
    if (mn && countEnglishWords(mn[1]) <= 10 && !hasPredicateVerb(mn[1])) return mn[0].length;
    // C. 首字母大写短标题 + 紧接句点（无点前空格）："13. Confidentiality. The Company shall ..." 剥离编号后的 "Confidentiality. The..."
    var mt = src.match(/^[A-Z][A-Za-z&,/'\-]{0,40}(?:\s+(?:[A-Z][A-Za-z&,/'\-]{0,40}|of|on|for|and|the|in|to|by|or|under|with|as)){0,7}\.(?=\s+[A-Z"“‘'(])/);
    if (mt) {
      var t2 = mt[0].slice(0, -1);
      var after = src.slice(mt[0].length);
      if (countEnglishWords(t2) <= 10 && !hasPredicateVerb(t2) && isTitleCasePhrase(t2) &&
          (hasPredicateVerb(after.slice(0, 200)) || /^(?:The|Any|Each|This|These|In|If|No|All|Such|Subject|Notwithstanding|For|Under|Upon)\b/.test(after))) {
        return mt[0].length;
      }
    }
    return 0;
  }

  function splitLegalSentencesWithOffsets(text) {
    var src = String(text == null ? "" : text);
    var out = [];
    if (!src || /^\s*$/.test(src)) return out;

    var prot = src.indexOf("\uE000") >= 0 ? "\uE001" : "\uE000";
    var chars = src.split("");
    function protectIdx(idx) { if (idx >= 0 && idx < chars.length && src.charAt(idx) === ".") chars[idx] = prot; }

    // 1. 小数与多级编号（14.2 / 1.1.3）
    var reDec = /\b\d+\.\d+(?:\.\d+)*/g, m;
    while ((m = reDec.exec(src)) !== null) {
      for (var k = 0; k < m[0].length; k++) if (m[0].charAt(k) === ".") protectIdx(m.index + k);
    }
    // 2. 省略号：保护前若干点，保留最后一点可断句
    var reEll = /\.{2,}/g;
    while ((m = reEll.exec(src)) !== null) {
      for (var e = 0; e < m[0].length - 1; e++) protectIdx(m.index + e);
    }
    // 3. 固定缩写（在原文上匹配，字符位置不受替换影响）
    ABBRS.forEach(function (ab) {
      var pat = ab.split(".").map(escReg).join("\\.");
      var re = new RegExp("(^|[^A-Za-z])(" + pat + ")(?![A-Za-z])", "g"), am;
      while ((am = re.exec(src)) !== null) {
        var startIdx = am.index + am[1].length;
        for (var p = 0; p < am[2].length; p++) if (am[2].charAt(p) === ".") protectIdx(startIdx + p);
        if (re.lastIndex === am.index) re.lastIndex++;
      }
    });
    // 4. 段首/换行后的条款编号点号：如行首 "14. Any..."（仅保护数字点，正文起点仍按原样切）
    var reLineNum = /(^|[\r\n])\s*(\d{1,3}(?:\.\d+)*)\.(?=\s)/g;
    while ((m = reLineNum.exec(src)) !== null) {
      var dPos = m.index + m[0].lastIndexOf(m[2]) + m[2].length;
      protectIdx(dPos);
    }
    // 5. 说明：不在此保护 "Section 2.2." 的末尾句点——句末引用（如 "...in Section 2.2. For each..."）后的大写新句必须正常断开；
    //    "Sec." 缩写点由 ABBRS 保护、多级小数点由规则 1 保护，段首编号已在 extractParagraph 中先行剥离。

    // 6. 段首编号 + 标题回显点前空格保护：如 "14. Notices . Any..." 中的 "Notices ."
    var reNumTitle = /^\s*\d{1,3}(?:\.\d+)*\.\s+[A-Z][A-Za-z ,&/()'\-]{0,80}\s\.(?=\s*(?:[A-Z"“‘'(\[]|$))/;
    m = src.match(reNumTitle);
    if (m) protectIdx(m.index + m[0].lastIndexOf("."));

    // 7. 无编号段首标题回显保护（点前有空格且标题内无动词）：避免切出独立 "Notices ."
    var mGen = src.match(/^\s*[A-Z][A-Za-z ,&/()'\-]{1,80}\s\.(?=\s+[A-Z"“‘'])/);
    if (mGen) {
      var gt = mGen[0].slice(0, mGen[0].lastIndexOf("."));
      if (countEnglishWords(gt) <= 14 && !hasPredicateVerb(gt)) protectIdx(mGen.index + mGen[0].lastIndexOf("."));
    }

    // 8. 人名单字母缩写点号（John A. Smith）；排除 Schedule A. / Exhibit B. 等章节附件编号
    var reInit = /\b([A-Z])\.(?=\s+[A-Z][a-z])/g;
    while ((m = reInit.exec(src)) !== null) {
      var before = src.slice(Math.max(0, m.index - 24), m.index);
      if (/\b(?:Schedule|Exhibit|Appendix|Annex|Article|Section|Part|Table|Clause|Category|Class|Type)\s+$/i.test(before)) continue;
      protectIdx(m.index + 1);
    }

    var s = chars.join("");

    function pushSeg(a, b) {
      while (a < b && /\s/.test(src.charAt(a))) a++;
      while (b > a && /\s/.test(src.charAt(b - 1))) b--;
      if (b > a) out.push({ text: src.slice(a, b), start: a, end: b });
    }

    var start = 0, len = s.length;
    for (var i = 0; i < len; i++) {
      var ch = s.charAt(i);
      if (ch !== "." && ch !== "!" && ch !== "?") continue;
      if (ch === "." && s.charAt(i + 1) === ".") continue;
      var k = i + 1;
      while (k < len && /["”’']/.test(s.charAt(k))) k++; // 句末闭引号归入本句
      var segEnd = k;
      var j = segEnd;
      while (j < len && /\s/.test(s.charAt(j))) j++;
      if (j >= len) { pushSeg(start, segEnd); start = len; break; }
      var nc = s.charAt(j);
      if (/[A-Z"“‘'(\[]/.test(nc)) {
        pushSeg(start, segEnd);
        start = j;
        i = j - 1;
      }
    }
    if (start < len) pushSeg(start, len);
    return out;
  }

  function splitLegalSentences(text) {
    return splitLegalSentencesWithOffsets(text)
      .map(function (u) { return u.text; })
      .filter(function (t) { return !isBareLabel(t); });
  }

  function splitZhSimple(zh) {
    var raw = String(zh || "").match(/[^。！？]+[。！？]?/g) || [];
    return raw.map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function headingRegex(headingEn, requireDot) {
    var words = String(headingEn || "").trim().split(/\s+/).map(function (w) {
      // 容忍首尾引号差异，词内字符逐字转义
      return escReg(w.replace(/^["'“”‘’]+|["'“”‘’]+$/g, ""));
    }).filter(Boolean);
    if (!words.length) return null;
    var corePat = words.join("\\s+");
    var tail = requireDot ? "(?:\\s*[\\\"'”’])?\\s*\\.(?=\\s|$)" : "(?=\\s+|$)";
    return new RegExp("^(?:[\\\"'“”‘’]\\s*)?" + corePat + tail, "i");
  }

  function extractParagraph(p, secMeta) {
    p = p || {};
    var rawEn = String(p.en == null ? "" : p.en);
    var meta = secMeta || p.secMeta || null;
    if (!meta && (p.num != null || p.headingEn)) meta = { num: p.num, headingEn: p.headingEn };
    meta = meta || {};
    var numRaw = meta.num != null ? String(meta.num).trim() : "";
    var headRaw = meta.headingEn != null ? String(meta.headingEn).trim() : "";
    var headClean = headRaw.replace(/\s+\./g, ".").replace(/\s+/g, " ").trim();
    var numIsNumeric = /^\d+(?:\.\d+)*$/.test(numRaw);

    var contextLabel = "";
    if (numRaw) {
      if (numIsNumeric) contextLabel = "Sec. " + numRaw + (headClean ? " · " + headClean : "");
      else contextLabel = numRaw + (headClean ? " · " + headClean : "");
    } else if (headClean) {
      contextLabel = headClean;
    }

    var pos = 0, len = rawEn.length;
    while (pos < len && /\s/.test(rawEn.charAt(pos))) pos++;
    var numMatched = false;
    var extraLabels = [];

    function skipWs() { while (pos < len && /\s/.test(rawEn.charAt(pos))) pos++; }
    function stripMoreListMarkers() {
      var g = 0;
      while (g++ < 4) {
        skipWs();
        var mm = rawEn.slice(pos).match(new RegExp("^(?:" + PAREN_ONE + "\\s*)+", "i"));
        if (!mm) break;
        pos += mm[0].length;
        extraLabels.push(mm[0].trim());
      }
      skipWs();
    }

    // 1) 优先按 secMeta.num 剥离段首编号（兼容 14. / 14 / § 14 / Sec. 14）
    if (numIsNumeric) {
      var numRe = new RegExp("^(?:§\\s*|Sec(?:tion)?\\.?\\s*|Art(?:icle)?\\.?\\s*)?" + escReg(numRaw) + "(?:\\.(?!\\d)|(?=\\s|$|\\())");
      var mNum = rawEn.slice(pos).match(numRe);
      if (mNum) {
        pos += mNum[0].length;
        numMatched = true;
        skipWs();
        var headMatched = false;
        if (headClean) {
          var hre = headingRegex(headClean, true);
          var hm = hre ? rawEn.slice(pos).match(hre) : null;
          if (!hm) {
            var hre2 = headingRegex(headClean, false);
            if (hre2) {
              var hm2 = rawEn.slice(pos).match(hre2);
              if (hm2 && hasExactCase(rawEn.slice(pos), headClean)) hm = hm2;
            }
          }
          if (hm) {
            pos += hm[0].length;
            headMatched = true;
            skipWs();
          }
        }
        // 未匹配到 secMeta.headingEn 或其后仍有列表标记时，用通用标题回显与列表标记识别兜底
        if (!headMatched) {
          var tl0 = matchTitleEchoLen(rawEn.slice(pos));
          if (tl0) { pos += tl0; skipWs(); }
        }
        stripMoreListMarkers();
      }
    }

    // 2) 通用前缀剥离：多级编号（13.1 / 13.1.2）、§/Section/Article/Clause 编号、罗马数字章节、堆叠列表标记（(a)(i) / (1)(a)）
    if (!numMatched) {
      var labels = [], g2 = 0;
      while (g2++ < 5) {
        skipWs();
        var seg = rawEn.slice(pos), mm = seg.match(LEADING_MARKER_RE);
        if (!mm) break;
        pos += mm[0].length;
        labels.push(mm[0].trim().replace(/\.$/, ""));
        skipWs();
      }
      if (labels.length) {
        var allParen = labels.every(function (x) { return /^\([A-Za-z0-9]{1,4}\)$/.test(x); });
        contextLabel = "款项 " + (allParen ? labels.join("") : labels.join(" "));
        var tLen = matchTitleEchoLen(rawEn.slice(pos));
        if (tLen) { pos += tLen; skipWs(); }
        stripMoreListMarkers();
      } else {
        // 无编号但段首就是标题回显（"Notices . Any ..."）
        var tLen0 = matchTitleEchoLen(rawEn.slice(pos));
        if (tLen0) {
          pos += tLen0;
          skipWs();
          if (!contextLabel) contextLabel = "标题 " + rawEn.slice(0, tLen0).replace(/\s*\.\s*$/, "").trim();
        }
      }
    }

    var strippedPrefix = rawEn.slice(0, pos);
    var bodyEnd = len;
    while (bodyEnd > pos && /\s/.test(rawEn.charAt(bodyEnd - 1))) bodyEnd--;
    var bodyText = rawEn.slice(pos, bodyEnd);
    var bodyOffset = pos;

    var rawUnits = splitLegalSentencesWithOffsets(bodyText);
    var sentenceUnits = [], residuals = [];
    rawUnits.forEach(function (u) {
      var gs = bodyOffset + u.start, ge = bodyOffset + u.end;
      if (rawEn.slice(gs, ge) !== u.text) return; // 防御性校验，绝不产出错位区间
      var unit = { text: u.text, zh: "", start: gs, end: ge, paired: false, kind: "sentence", contextLabel: contextLabel };
      if (isValidAnalysisTarget(u.text, "sentence")) sentenceUnits.push(unit);
      else if (!isBareLabel(u.text) && countEnglishWords(u.text) >= 1) residuals.push(Object.assign({}, unit, { kind: "nonSentence" }));
    });

    var units = sentenceUnits.slice();
    var nonSentenceReason = "";
    if (!sentenceUnits.length) {
      var isPureLabel = !bodyText || isBareLabel(bodyText) || (countEnglishWords(bodyText) <= 4 && !/\b(?:shall|may|must|will|is|are|was|were|be|been|being)\b/i.test(bodyText) && isTitleCasePhrase(bodyText.replace(/\s*\.$/, "")));
      if (isPureLabel && bodyText) {
        var tlAppend = bodyText.replace(/\s*\.$/, "").trim();
        contextLabel = contextLabel ? (contextLabel + " " + tlAppend) : ("标题 " + tlAppend);
        pos = bodyEnd;
        strippedPrefix = rawEn.slice(0, pos);
        bodyText = "";
        bodyOffset = pos;
        units = [];
      }
      nonSentenceReason = isPureLabel
        ? "该段仅为条款编号或标题，已跳过编号与标题并作为上下文标注，未识别到完整正文句；可选择正文句或点击「分析当前段」。"
        : "该段剥离编号与标题后主要为非完整句短语，未识别到完整句，未自动送入六维精读。";
      // 非编号类的非完整句残余可供 UI 展示原因，但 kind 明确标为 nonSentence，绝不冒充完整句
      units = residuals.map(function (u) { u.zh = ""; u.paired = false; return u; });
    }

    // 中文配对：仅当有效英文完整句数与中文句数严格相等时按序配对，否则一律 paired:false
    var zhSents = splitZhSimple(p.zh);
    if (sentenceUnits.length > 0 && sentenceUnits.length === zhSents.length) {
      sentenceUnits.forEach(function (u, i) { u.zh = zhSents[i]; u.paired = true; });
    }

    return {
      contextLabel: contextLabel,
      strippedPrefix: strippedPrefix,
      bodyText: bodyText,
      paraZh: String(p.zh || ""),
      nonSentenceReason: nonSentenceReason,
      units: units
    };
  }

  function hasExactCase(text, phrase) {
    var first = String(phrase).split(" ")[0];
    return text.indexOf(first) === 0;
  }

  return {
    countEnglishWords: countEnglishWords,
    isBareLabel: isBareLabel,
    isValidAnalysisTarget: isValidAnalysisTarget,
    splitLegalSentencesWithOffsets: splitLegalSentencesWithOffsets,
    splitLegalSentences: splitLegalSentences,
    extractParagraph: extractParagraph
  };
});
