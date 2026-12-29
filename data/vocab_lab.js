/* LegalEase Advanced Vocabulary Lab：领域体系、间隔重复与四类语境训练引擎
 * 仅复用已核验的 110 条核心词库、15 组近义词辨析与真实法律语境例句；
 * 不凭空生成新词条，不把单次选择题正确率当作掌握程度。
 */
(function (global) {
  "use strict";

  var DOMAINS = [
    { key: "contract", en: "Contract Law", zh: "合同法", desc: "合同成立、违约、救济与责任限制" },
    { key: "corporate", en: "Corporate Law", zh: "公司法", desc: "公司治理、股权、并购与信义义务" },
    { key: "trade", en: "International Trade Law", zh: "国际贸易法", desc: "贸易术语、结算、关税与运输单证" },
    { key: "ip", en: "Intellectual Property Law", zh: "知识产权法", desc: "专利、商标、版权与侵权救济" },
    { key: "public_intl", en: "International Public Law", zh: "国际公法", desc: "条约、国家责任、管辖与国际投资" },
    { key: "litigation", en: "Litigation & Arbitration", zh: "诉讼与仲裁", desc: "程序、证据、裁判效力与争议解决" },
    { key: "research", en: "Legal Research & Writing", zh: "法律检索与写作", desc: "法源、先例、法律推理与文书表达" },
    { key: "other", en: "Other Legal Fields", zh: "其他法律领域", desc: "侵权、刑法、财产法等既有核验词条" }
  ];
  var DOMAIN_MAP = {};
  DOMAINS.forEach(function (d) { DOMAIN_MAP[d.key] = d; });

  var CATEGORY_TO_DOMAIN = {
    "合同法": "contract",
    "公司法": "corporate",
    "国际贸易法": "trade",
    "国际贸易法；国际投资法": "trade",
    "国际法": "public_intl",
    "国际法；条约法": "public_intl",
    "国际投资法": "public_intl",
    "民事诉讼法": "litigation",
    "争议解决": "litigation",
    "证据法": "litigation",
    "法律文书": "research",
    "法律体系": "research",
    "侵权法": "other",
    "刑法": "other",
    "财产法": "other",
    "通用": "other"
  };
  var ID_TO_DOMAIN = { IT003: "trade" };

  function domainOf(v) {
    if (!v) return "other";
    if (ID_TO_DOMAIN[v.id]) return ID_TO_DOMAIN[v.id];
    if (CATEGORY_TO_DOMAIN[v.category]) return CATEGORY_TO_DOMAIN[v.category];
    return "other";
  }
  function domainList() { return DOMAINS.slice(); }
  function domainLabel(key) {
    var d = DOMAIN_MAP[key] || DOMAIN_MAP.other;
    return d.zh + " · " + d.en;
  }
  function vocabOf() {
    return (global.VOCAB_DATA && Array.isArray(global.VOCAB_DATA.vocab)) ? global.VOCAB_DATA.vocab : [];
  }
  /* 词库含 3 组 See TTxxx 存根（plaintiff/defendant/liability），Lab 去重用主词条 */
  function canonicalVocab() {
    var out = [], seen = {};
    vocabOf().forEach(function (v) {
      var k = termKey(v.term);
      if (!k || seen[k]) return;
      if (/^See\s+[A-Z]{2}\d{3}/i.test(String(v.en || "").trim())) return;
      seen[k] = true; out.push(v);
    });
    return out;
  }
  function linksOf() {
    return (global.V3_VOCAB_LINKS && typeof global.V3_VOCAB_LINKS === "object") ? global.V3_VOCAB_LINKS : {};
  }
  function linkFor(v) { return linksOf()[termKey(v && v.term)] || null; }
  function realExampleFor(v) {
    var lk = linkFor(v), ex = (lk && Array.isArray(lk.examples)) ? lk.examples : [];
    if (ex.length) {
      var e = ex[0];
      return {
        en: String(e.en || ""), zh: String(e.zh || ""),
        sourceLabel: String(e.sourceLabel || "真实法律文本原句"),
        zhLabel: String(e.zhLabel || ""),
        docId: String(e.docId || ""), secIndex: e.secIndex, paraIndex: e.paraIndex,
        isRealText: true
      };
    }
    return {
      en: String(v.example || ""), zh: String(v.exampleZh || ""),
      sourceLabel: provenanceOf(v), zhLabel: "", docId: "", secIndex: null, paraIndex: null,
      isRealText: false
    };
  }
  function contextNoteOf(v) {
    var lk = linkFor(v);
    return String((lk && lk.contextZh) || "");
  }
  function collocationsOf(v) {
    var lk = linkFor(v), base = Array.isArray(v.collocations) ? v.collocations.slice() : [];
    ((lk && lk.collocationsExtra) || []).forEach(function (c) { if (base.indexOf(c) < 0) base.push(c); });
    return base;
  }
  function termKey(s) { return String(s || "").toLowerCase().trim().replace(/\s+/g, " "); }

  function dayKey(ts) {
    var d = new Date(Number(ts) || Date.now());
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayDiff(a, b) {
    var da = dayKey(a).split("-").map(Number), db = dayKey(b).split("-").map(Number);
    return Math.round((Date.UTC(da[0], da[1] - 1, da[2]) - Date.UTC(db[0], db[1] - 1, db[2])) / 86400000);
  }

  function normalizeRecord(rec, key, now) {
    now = Number(now) || Date.now();
    var r = (rec && typeof rec === "object" && !Array.isArray(rec)) ? rec : {};
    var out = {
      term: String(r.term || key || ""),
      firstSeenAt: Number(r.firstSeenAt) || now,
      lastReviewAt: Number(r.lastReviewAt) || 0,
      reviewCount: Number(r.reviewCount) || 0,
      correctCount: Number(r.correctCount) || 0,
      wrongCount: Number(r.wrongCount) || 0,
      familiarity: Math.max(0, Math.min(5, Number(r.familiarity) || 0)),
      intervalDays: Math.max(0, Number(r.intervalDays) || 0),
      ease: Math.max(1.3, Math.min(3.0, Number(r.ease) || 2.5)),
      dueAt: Number(r.dueAt) || 0,
      status: ["new", "learning", "familiar", "mastered"].indexOf(r.status) >= 0 ? r.status : "new",
      distinctDates: Array.isArray(r.distinctDates) ? r.distinctDates.slice(-20) : [],
      distinctContexts: Array.isArray(r.distinctContexts) ? r.distinctContexts.slice(-20) : [],
      skill: {
        meaning: Number((r.skill || {}).meaning) || 0,
        discriminate: Number((r.skill || {}).discriminate) || 0,
        context: Number((r.skill || {}).context) || 0,
        output: Number((r.skill || {}).output) || 0
      },
      contextHits: Array.isArray(r.contextHits) ? r.contextHits.slice(-8) : [],
      lastMode: String(r.lastMode || "")
    };
    if (!out.distinctDates.length && out.lastReviewAt) out.distinctDates.push(dayKey(out.lastReviewAt));
    if (!out.dueAt && out.lastReviewAt) out.dueAt = out.lastReviewAt + out.intervalDays * 86400000;
    return out;
  }

  var QUALITY = {
    forgot: { value: 0, label: "忘记了", interval: 0, easeDelta: -0.2, familiarity: 0 },
    vague: { value: 3, label: "有些模糊", interval: 2, easeDelta: -0.05, familiarity: 1 },
    solid: { value: 5, label: "记得很牢", interval: 6, easeDelta: 0.05, familiarity: 2 }
  };
  function qualityMeta(q) { return QUALITY[q] || QUALITY.forgot; }

  /* SM-2 变体：按真实答题质量调整间隔；Mastered 需跨日期、跨语境稳定回忆 */
  function review(rec, quality, mode, contextRef, now) {
    now = Number(now) || Date.now();
    var r = normalizeRecord(rec, rec && rec.term, now);
    var q = qualityMeta(quality);
    var dk = dayKey(now);
    if (r.distinctDates.indexOf(dk) < 0) r.distinctDates.push(dk);
    if (r.distinctDates.length > 30) r.distinctDates = r.distinctDates.slice(-30);
    var ctx = String(contextRef || (mode === "recall" ? "lab_recall" : "lab_" + mode));
    if (r.distinctContexts.indexOf(ctx) < 0) r.distinctContexts.push(ctx);
    if (r.distinctContexts.length > 30) r.distinctContexts = r.distinctContexts.slice(-30);
    if (r.skill[mode] !== undefined) r.skill[mode] += (q.value >= 3 ? 1 : 0);

    r.reviewCount += 1;
    r.lastReviewAt = now;
    r.lastMode = mode;
    if (q.value >= 3) r.correctCount += 1;
    else r.wrongCount += 1;
    r.ease = Math.max(1.3, Math.min(3.0, Math.round((r.ease + q.easeDelta) * 100) / 100));
    r.familiarity = Math.max(0, Math.min(5, q.value >= 5 ? Math.min(5, r.familiarity + 1)
      : (q.value >= 3 ? Math.max(1, Math.min(4, r.familiarity)) : 0)));

    if (quality === "forgot") {
      r.intervalDays = 0;
      r.dueAt = now; // 立即重新进入复习队列，不等待间隔
    } else if (quality === "vague") {
      r.intervalDays = r.intervalDays <= 2 ? 2 : Math.max(2, Math.round(r.intervalDays * 0.7));
      r.dueAt = now + r.intervalDays * 86400000;
    } else {
      if (r.intervalDays <= 0) r.intervalDays = 1;
      else if (r.intervalDays === 1) r.intervalDays = 6;
      else r.intervalDays = Math.max(6, Math.round(r.intervalDays * r.ease));
      r.dueAt = now + r.intervalDays * 86400000;
    }

    var total = Math.max(1, r.reviewCount);
    var rate = r.correctCount / total;
    var activeOutput = (r.skill.context + r.skill.output) >= 1;
    var stableAcrossDates = r.distinctDates.length >= 3 &&
      dayDiff(now, r.distinctDates[0]) >= 2;
    var stableAcrossContexts = r.distinctContexts.length >= 2;
    if (r.reviewCount >= 4 && rate >= 0.75 && r.intervalDays >= 21 &&
        stableAcrossDates && stableAcrossContexts && activeOutput && r.wrongCount <= 1) {
      r.status = "mastered";
    } else if (r.intervalDays >= 6 && rate >= 0.7 && r.reviewCount >= 2) {
      r.status = "familiar";
    } else {
      r.status = "learning";
    }
    return r;
  }

  function markEnrolled(rec, key, now, contextRef) {
    now = Number(now) || Date.now();
    var r = normalizeRecord(rec, key, now);
    if (r.contextHits.length < 8) {
      var ref = String(contextRef || "manual");
      var exist = r.contextHits.some(function (h) { return h.ref === ref; });
      if (!exist) r.contextHits.push({ ref: ref, at: now });
    }
    if (r.distinctContexts.indexOf(String(contextRef || "wordbook")) < 0) r.distinctContexts.push(String(contextRef || "wordbook"));
    if (r.status === "new" && !r.lastReviewAt) r.status = "learning";
    return r;
  }

  function streakOf(lab, now) {
    now = Number(now) || Date.now();
    var s = (lab && lab.streak) || {};
    var today = dayKey(now), yesterday = dayKey(now - 86400000);
    var current = Number(s.current) || 0;
    if (s.lastDay === today) return { current: current, lastDay: s.lastDay };
    if (s.lastDay === yesterday) return { current: current, lastDay: s.lastDay, atRiskToday: true };
    return { current: 0, lastDay: s.lastDay || "" };
  }
  function touchStreak(lab, now) {
    now = Number(now) || Date.now();
    var st = streakOf(lab, now), today = dayKey(now), yesterday = dayKey(now - 86400000);
    var next = st.lastDay === today ? st.current : (st.lastDay === yesterday ? st.current + 1 : 1);
    lab.streak = { current: next, lastDay: today };
    return lab.streak;
  }

  function buildDailyPlan(lab, now, dailyNew, domainFilter) {
    now = Number(now) || Date.now();
    var vocab = canonicalVocab(), recs = (lab && lab.records) || {};
    if (domainFilter && domainFilter !== "all") {
      vocab = vocab.filter(function (v) { return domainOf(v) === domainFilter; });
    }
    var due = [], learning = [], fresh = [], masteredN = 0, familiarN = 0;
    vocab.forEach(function (v) {
      var k = termKey(v.term);
      var r = recs[k];
      if (!r) {
        fresh.push(v);
      } else {
        var n = normalizeRecord(r, k, now);
        if (n.status === "mastered") masteredN++;
        else if (n.status === "familiar") familiarN++;
        if (n.lastReviewAt && (n.dueAt || 0) <= now && n.status !== "mastered") due.push({ v: v, r: n });
        else if (n.status === "learning" || n.status === "familiar") learning.push({ v: v, r: n });
      }
    });
    due.sort(function (a, b) {
      var wa = (a.r.wrongCount > 0 ? 0 : 1) * 1e12 + (a.r.dueAt || 0);
      var wb = (b.r.wrongCount > 0 ? 0 : 1) * 1e12 + (b.r.dueAt || 0);
      return wa - wb;
    });
    learning.sort(function (a, b) { return (a.r.dueAt || 0) - (b.r.dueAt || 0); });
    var cap = Math.max(1, Math.min(30, Number(dailyNew) || 8));
    var todayKey = dayKey(now);
    var seededToday = Object.keys(recs).filter(function (k) {
      var r = recs[k];
      return r && dayKey(r.firstSeenAt) === todayKey;
    }).length;
    var newCap = Math.max(0, cap - seededToday);
    return {
      dueReviews: due,
      consolidate: learning.slice(0, 12),
      newTerms: fresh.slice(0, newCap),
      counts: {
        total: vocab.length, enrolled: Object.keys(recs).length,
        newToday: Math.min(newCap, fresh.length),
        due: due.length, learning: learning.length,
        familiar: familiarN, mastered: masteredN,
        streak: streakOf(lab, now).current
      }
    };
  }

  function normAns(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
      .replace(/[^a-z0-9' -]/g, " ").replace(/\s+/g, " ").trim();
  }
  function acceptedAnswers(v) {
    var out = [termKey(v.term)];
    var cols = collocationsOf(v);
    cols.forEach(function (c) {
      var t = termKey(c);
      if (t && t.indexOf(termKey(v.term)) >= 0 && t.length <= termKey(v.term).length + 22) out.push(t);
    });
    return out.filter(Boolean);
  }
  function gradeOutput(input, v) {
    var got = normAns(input), okList = acceptedAnswers(v);
    if (!got) return { correct: false, matched: "" };
    var exact = okList.some(function (a) { return a === got; });
    if (exact) return { correct: true, matched: got };
    var loose = okList.some(function (a) { return a.replace(/[^a-z0-9]/g, "") === got.replace(/[^a-z0-9]/g, ""); });
    return { correct: loose, matched: loose ? got : "" };
  }

  function shuffled(arr, rand) {
    var a = arr.slice(), f = rand || Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(f() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function relatedTerms(v, vocab, n) {
    if (!v) return [];
    var d = domainOf(v), out = [], pool = vocab || canonicalVocab();
    pool.forEach(function (x) {
      if (x === v || termKey(x.term) === termKey(v.term)) return;
      if (domainOf(x) === d) out.push(x);
    });
    if (!out.length) pool.forEach(function (x) { if (x !== v && x.category === v.category) out.push(x); });
    return shuffled(out).slice(0, n || 3).map(function (x) { return { term: x.term, zh: x.zh }; });
  }
  function explainOf(v) {
    var plain = String(v.en || "").trim();
    if (plain.length > 340) plain = plain.slice(0, 340) + "…";
    return plain;
  }
  function provenanceOf(v) {
    return String(v.example_provenance_label || (v.exampleType === "Adapted Source Example" ? "参考例句（改写/概括，非逐字原文）" : "平台核验例句"));
  }
  function pickFromPlan(plan, mode, rand) {
    var f = rand || Math.random;
    if (mode === "recall") {
      var p = plan.dueReviews.concat(plan.newTerms.map(function (v) { return { v: v, r: null }; }));
      if (!p.length) p = plan.consolidate;
      return p.length ? p[Math.floor(f() * p.length)] : null;
    }
    if (mode === "cloze") {
      function hasBlankable(v) {
        var ex = realExampleFor(v), t = termKey(v.term), s = ex.en;
        if (!ex.isRealText || !t || !s) return false;
        return new RegExp("\\b" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "\\b", "i").test(s);
      }
      var pool = plan.dueReviews.concat(plan.newTerms.map(function (v) { return { v: v, r: null }; }));
      var eligible = pool.filter(function (x) { return hasBlankable(x.v); });
      if (!eligible.length) {
        eligible = canonicalVocab().filter(hasBlankable).map(function (v) { return { v: v, r: null }; });
      }
      return eligible.length ? eligible[Math.floor(f() * eligible.length)] : null;
    }
    return null;
  }
  function synonymPool() {
    return (global.V3_SYNONYM_GROUPS && Array.isArray(global.V3_SYNONYM_GROUPS)) ? global.V3_SYNONYM_GROUPS : [];
  }

  function makeQuestion(mode, plan, rand) {
    mode = ["recall", "cloze", "discriminate", "output"].indexOf(mode) >= 0 ? mode : "recall";
    var vocab = canonicalVocab(), f = rand || Math.random;
    var picked, v, q = null;

    if (mode === "recall" || mode === "output") {
      picked = pickFromPlan(plan, "recall", f);
      if (!picked) return null;
      v = picked.v;
      var cols = collocationsOf(v), ex = realExampleFor(v);
      var hint = mode === "recall"
        ? (cols.length ? "常见搭配：" + cols.slice(0, 2).join(" / ") : "领域：" + (v.category || "法律英语"))
        : ("法律语境：" + String(ex.zh || v.exampleZh || v.zh || "").slice(0, 140));
      q = {
        mode: mode, id: "lab_" + mode + "_" + v.id, term: termKey(v.term), domain: domainOf(v),
        vocabId: v.id, prompt: mode === "recall"
          ? "根据下列法律语境含义，主动回忆对应的英文法律术语："
          : "根据中文法律表述，写出准确的专业英文表达：",
        answerPrompt: String(v.zh || ""),
        hint: hint, answer: v.term, answerDisplay: v.term,
        explanation: "法律语境义：" + contextNoteOf(v).slice(0, 220) + (contextNoteOf(v) ? " " : "") + explainOf(v) +
          (cols.length ? " 常见搭配：" + cols.slice(0, 3).join("；") : ""),
        provenance: ex.sourceLabel,
        exampleEn: ex.en, exampleZh: ex.zh,
        exampleRef: ex.docId ? { docId: ex.docId, secIndex: ex.secIndex, paraIndex: ex.paraIndex } : null,
        typicalError: mode === "recall"
          ? "易把普通英语义直接套入法律语境，或只写出词根而遗漏法律搭配（如 indemnity 与 indemnification、breach 与 breach of contract）。"
          : "易混用近义术语或大小写/介词搭配；请对照例句与搭配核对，勿凭中文逐字直译。",
        related: relatedTerms(v, vocab, 3),
        contextRef: "lab_" + mode
      };
    } else if (mode === "cloze") {
      picked = pickFromPlan(plan, "cloze", f);
      if (!picked) return null;
      v = picked.v;
      var term = termKey(v.term), exC = realExampleFor(v), sent = exC.en;
      var re = new RegExp("\\b" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "\\b", "i");
      if (!re.test(sent)) return null;
      var blanked = sent.replace(re, "________");
      var distractors = shuffled(vocab.filter(function (x) {
        return termKey(x.term) !== term && domainOf(x) === domainOf(v) && termKey(x.term).length >= 4;
      }), f).slice(0, 3).map(function (x) { return x.term; });
      if (distractors.length < 3) {
        vocab.forEach(function (x) {
          if (distractors.length >= 3) return;
          if (termKey(x.term) !== term && distractors.indexOf(x.term) < 0) distractors.push(x.term);
        });
      }
      var opts = shuffled([v.term].concat(distractors.slice(0, 3)), f);
      q = {
        mode: mode, id: "lab_cloze_" + v.id, term: term, domain: domainOf(v), vocabId: v.id,
        prompt: "选择最符合真实法律语境的术语填入空格：",
        sentenceEn: blanked, sentenceZh: exC.zh,
        options: opts, answer: v.term, answerDisplay: v.term,
        explanation: explainOf(v), provenance: exC.sourceLabel,
        exampleEn: sent, exampleZh: exC.zh,
        exampleRef: exC.docId ? { docId: exC.docId, secIndex: exC.secIndex, paraIndex: exC.paraIndex } : null,
        typicalError: "仅凭中文直译或词形相近选词；应回到句子主谓关系与权利义务指向判断。",
        related: relatedTerms(v, vocab, 3),
        contextRef: "lab_cloze"
      };
    } else if (mode === "discriminate") {
      var groups = synonymPool();
      if (!groups.length) return null;
      var g = groups[Math.floor(f() * groups.length)];
      var rows = (g.rows && g.rows.length) ? g.rows : [];
      var row = rows.length ? rows[Math.floor(f() * rows.length)] : null;
      var members = (g.members && g.members.length) ? g.members.slice() : [];
      if (!row || members.length < 2) return null;
      var ctx = String(row.legalContextZh || g.noteZh || "").slice(0, 200);
      q = {
        mode: mode, id: "lab_syn_" + g.id + "_" + termKey(row.term), term: termKey(row.term),
        domain: "contract", groupId: g.id,
        prompt: "【" + String(g.titleZh || g.titleEn || "近义术语辨析") + "】下列法律语境应选用哪一术语？",
        answerPrompt: ctx,
        hint: String(g.titleEn || ""),
        options: shuffled(members, f), answer: row.term, answerDisplay: row.term,
        explanation: String(row.differenceZh || g.noteZh || ""),
        provenance: "平台人工近义词辨析语料（V3_SYNONYM_GROUPS）",
        exampleEn: String((row.example && row.example.en) || ""),
        exampleZh: String((row.example && row.example.zh) || ""),
        typicalError: String(g.examTipZh || "近义术语在构成要件、救济路径或适用法域上不同，不可按中文近义词互换。"),
        related: members.filter(function (m) { return termKey(m) !== termKey(row.term); }).slice(0, 3).map(function (m) {
          var hit = vocab.filter(function (x) { return termKey(x.term) === termKey(m); })[0];
          return { term: m, zh: hit ? hit.zh : "" };
        }),
        contextRef: "lab_syn_" + g.id
      };
    }
    return q;
  }

  global.LEVocabLab = {
    DOMAINS: DOMAINS,
    domainOf: domainOf,
    domainList: domainList,
    domainLabel: domainLabel,
    termKey: termKey,
    normalizeRecord: normalizeRecord,
    review: review,
    markEnrolled: markEnrolled,
    qualityMeta: qualityMeta,
    dayKey: dayKey,
    streakOf: streakOf,
    touchStreak: touchStreak,
    buildDailyPlan: buildDailyPlan,
    makeQuestion: makeQuestion,
    gradeOutput: gradeOutput,
    acceptedAnswers: acceptedAnswers,
    relatedTerms: relatedTerms,
    provenanceOf: provenanceOf,
    vocabOf: vocabOf,
    canonicalVocab: canonicalVocab,
    realExampleFor: realExampleFor,
    contextNoteOf: contextNoteOf,
    collocationsOf: collocationsOf,
    linkFor: linkFor
  };
})(typeof window !== "undefined" ? window : globalThis);
