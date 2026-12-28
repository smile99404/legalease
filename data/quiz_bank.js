/* LegalEase 数据文件：题目已做原文定位与可自动核验项核对，详见 verification_status / review_state */
window.QUIZ_BANK = [
  {
    "id": "QA001",
    "type": "context_meaning",
    "category": "股权激励",
    "tags": [
      "device",
      "RSU"
    ],
    "prompt": "句中 highlighted 部分在股权激励条款中的准确法律含义是？",
    "sentence": "The RSUs shall be used solely as a device for the determination of the Shares eventually to be issued to the Participant if such RSUs vest pursuant to this Award Agreement.",
    "target": "device",
    "options": [
      "用于计算或确定股份数量的工具与手段",
      "一项具有独立交易价格的金融证券",
      "用来隐瞒真实持股的规避手段",
      "具有固定物理形态的机器设备"
    ],
    "answer": 0,
    "explanations": [
      "此处 device 并非硬件设备，而是指 RSU 作为簿记计算工具的手段性法律功能，承接 sole purpose 限定。",
      "下文明言 RSU 只是计算股份的工具且不构成财产，故非独立有价证券凭证。",
      "贬义避税或规避策略含义与协议公开合规的计量目的不符，且缺乏文本依据。",
      "日常物理装置含义在本协议股权计量语境中不适用，RSU 明确只是簿记单位。"
    ],
    "summaryZh": "device 在股权激励语境下指确定股份数量的簿记手段或工具，而非物理装置或财产凭证。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section 2",
      "heading": "RSUs",
      "locator": "C001#s2p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA002",
    "type": "context_meaning",
    "category": "股权激励",
    "tags": [
      "tolled",
      "leave of absence"
    ],
    "prompt": "句中高亮动词 tolled 在期限计算语境下的法律含义是？",
    "sentence": "The vesting of the Award shall be tolled beginning on the thirty-first (31st) day of a personal leave of absence.",
    "target": "tolled",
    "options": [
      "加快进行（缩短归属所需天数）",
      "暂停计算（中止归属期间的累计进程）",
      "彻底终止并清零全部已归属期次",
      "按日折算（按比例部分归属）"
    ],
    "answer": 1,
    "explanations": [
      "暂停计时仅意味着期间中止累计，并非加快归属进程，方向理解正好相反。",
      "toll 在法律时效与期间计算中专指暂停或中止期间起算，本句指个人事假第31天起归属时钟暂停。",
      "条文仅说 tolled 而非 terminated，已归属部分不取消，仅后续期间停止累计。",
      "第4条前文刚否定按比例归属，暂停计时正是不给该期间归属进度的安排。"
    ],
    "summaryZh": "tolled 在合同法与时效规则中指期间暂停计算（中止），区别于终止或消灭权利。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 4,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 4,
      "paraIndex": 0,
      "sectionLabel": "Section 4",
      "heading": "Continuance of Employment",
      "locator": "C001#s4p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA003",
    "type": "context_meaning",
    "category": "股权激励",
    "tags": [
      "Recoupment",
      "clawback"
    ],
    "prompt": "句中高亮名词 Recoupment 在奖励协议中的法律含义是？",
    "sentence": "Notwithstanding any other provision herein, the Award and any Shares or other amount or property that may be issued, delivered or paid in respect of the Award, as well as any consideration that may be received in respect of a sale or other disposition of any such Shares or property, shall be subject to any recoupment, “clawback” or similar provisions of Applicable Laws relevant to the Shares and any recoupment, “clawback” or similar policy maintained by the Company from time to time.",
    "target": "recoupment",
    "options": [
      "会计分录的调整与重新入账",
      "预先核准与事先备案程序",
      "薪酬总额的日常现金发放",
      "追回（公司收回已授予或已发放的激励利益）"
    ],
    "answer": 3,
    "explanations": [
      "recoupment 在财务上虽可指补偿收回，但此处并列 clawback 明确指追回利益而非记账调整。",
      "与词义无关，核准对应 approval，且后文 clawback 为强制收回而非事前程序。",
      "方向相反，recoupment 是把已发出去的钱或股份要回来，而非向外发放。",
      "Recoupment 在本条指追回/追索回扣（clawback），后文并列任何 Shares 或 property 的返还印证此义。"
    ],
    "summaryZh": "Recoupment 在公司股权激励文件中意为追回（追回不当行为或法律政策触发下的既得股权利益）。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 9",
      "heading": "Recoupment",
      "locator": "C001#s9p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA004",
    "type": "context_meaning",
    "category": "股权激励",
    "tags": [
      "satisfy",
      "Tax-Related Items"
    ],
    "prompt": "句中高亮动词 satisfy 搭配税务相关款项时的准确含义是？",
    "sentence": "Prior to the relevant taxable or tax withholding event, as applicable, the Participant shall pay or make arrangements satisfactory to the Company and/or the Employer to satisfy all Tax-Related Items.",
    "target": "satisfy",
    "options": [
      "履行、清偿（缴清税务相关款项义务）",
      "使某人对结果感到满意",
      "充分证实或证明某一事实主张",
      "豁免免除全部纳税义务"
    ],
    "answer": 0,
    "explanations": [
      "satisfy 在债务或税负语境中指履行或清偿义务，此处宾语为 all Tax-Related Items 说明是缴清税款责任。",
      "日常使满意义项不能接抽象税务负债作宾语表达缴清款项之义。",
      "satisfy 虽有满足要求之意，但宾语为 Tax-Related Items 时应解作清偿税款而非举证。",
      "履行义务意味着实际缴清应付税款，而非获得免税豁免，免税在法律上应使用免除概念。"
    ],
    "summaryZh": "satisfy 后接税款或义务时意为履行或清偿，而非日常语义的令人满意。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 11,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 11,
      "paraIndex": 1,
      "sectionLabel": "Section 11",
      "heading": "Responsibility for Taxes",
      "locator": "C001#s11p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA005",
    "type": "context_meaning",
    "category": "股权激励",
    "tags": [
      "construe",
      "Section 409A"
    ],
    "prompt": "句中高亮动词 construed 在法律解释条款中的含义是？",
    "sentence": "This Award Agreement shall be construed and interpreted consistent with that intent.",
    "target": "construed",
    "options": [
      "解释（对合同条款含义的诠释）",
      "强制执法或行政命令执行",
      "建筑施工或物理建造",
      "协商修订合同条款内容"
    ],
    "answer": 0,
    "explanations": [
      "construe 与 interpret 并列属于法律文本典型近义连用，指对合同条款进行法律解释。",
      "强制执行另有专门动词对应，且本句后半句并列出现的另一动词亦明确提示此处是解释含义。",
      "日常建造词形属于近形词联想干扰，法律文书中的这一动词形式专用于解释文本含义。",
      "对既有文本作含义上的诠释不等于协商修改或改写合同条款本身，二者法律行为不同。"
    ],
    "summaryZh": "construe 在法律英语中意为解释或诠释合同文本，常与 interpret 连用。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 20,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 20,
      "paraIndex": 0,
      "sectionLabel": "Section 21",
      "heading": "Construction",
      "locator": "C001#s20p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA006",
    "type": "context_meaning",
    "category": "雇佣与高管",
    "tags": [
      "direction",
      "reporting"
    ],
    "prompt": "句中高亮词 direction 在汇报关系搭配中的法律含义是？",
    "sentence": "During Executive’s employment with Employer, Executive will report directly to, and take direction from, the Chief Executive Officer (the “ CEO ”).",
    "target": "direction",
    "options": [
      "上级的指示与工作指令",
      "企业长期战略方向蓝图",
      "董事会正式投票表决决议",
      "公司的地理方位或办公朝向"
    ],
    "answer": 0,
    "explanations": [
      "这是上下级管理关系中的固定搭配，指接受特定上级的指令并听其指挥，与前半句直接汇报对象呼应。",
      "此处宾语来源是具体自然人 CEO 而非公司，指上下级汇报中的指令。",
      "条文明确汇报与受指示对象是 CEO，董事投票表决在此没有提及。",
      "地理方位或行进方向属于物理空间概念，不能放在接受首席执行官指挥的人际指令搭配中。"
    ],
    "summaryZh": "take direction from 意为接受某人的工作指示，属于雇佣汇报链条常用表达。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 2,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 2,
      "paraIndex": 1,
      "sectionLabel": "Section 1.2",
      "heading": "Authority and Duties",
      "locator": "C002#s2p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA007",
    "type": "context_meaning",
    "category": "雇佣与高管",
    "tags": [
      "binding",
      "arbitration"
    ],
    "prompt": "句中高亮形容词 binding 修饰仲裁裁决时的准确含义是？",
    "sentence": "Any award made by such panel shall be final, binding and conclusive on the parties for all purposes, and judgment upon the award rendered by the arbitrators may be entered in any court having jurisdiction thereof.",
    "target": "binding",
    "options": [
      "具有法律约束力的（不可随意推翻）",
      "装订成册的或粘贴固定的",
      "初步提议且可自由撤回的",
      "强制捆扎在一起的"
    ],
    "answer": 0,
    "explanations": [
      "binding 与 final、conclusive 并列形容仲裁裁决，指对双方具有法律约束力并须履行。",
      "物理上把纸张粘合或装订成册的日常含义不能修饰具有终局性的法律文书裁决结果。",
      "可自由撤回的意思与本词的约束效力正好相反，且本句并列使用的终局性一词已排除可随意反悔。",
      "这里讨论的是仲裁裁决的法律效力，与物理上的捆扎固定无关，属于直观词形联想干扰。"
    ],
    "summaryZh": "binding 修饰合同、裁决或义务时指具有法律约束力的，而非物理上的捆绑或装订。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 31,
      "paraIndex": 1
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 31,
      "paraIndex": 1,
      "sectionLabel": "Section 5.14",
      "heading": "Dispute Resolution",
      "locator": "C002#s31p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA008",
    "type": "context_meaning",
    "category": "咨询服务",
    "tags": [
      "consideration",
      "covenants"
    ],
    "prompt": "句中高亮词 consideration 在英美合同法引言句式中的含义是？",
    "sentence": "NOW THEREFORE , for and in consideration for the mutual covenants and promises contained in the Consulting Agreement, the engagement of Consultant and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the Parties agree as follows:",
    "target": "consideration",
    "options": [
      "对价（换取合同承诺所付出的利益）",
      "对他人处境的体谅关怀",
      "股东大会审议的议案清单",
      "谈判前的深思熟虑"
    ],
    "answer": 0,
    "explanations": [
      "这是英美合同法前言中的固定引言句式，其中该名词表示一方为换取对方承诺而付出的交换对价。",
      "日常礼貌体贴含义不可能出现在合同 mutual promises 交换的法律句式中。",
      "会议审议议题的含义无法解释双方在相互契约与承诺中彼此交换的商业利益基础。",
      "consider 的名词动作义，属于普通英语日常用法而非合同成立要件术语。"
    ],
    "summaryZh": "consideration 在英美合同法专指对价，是合同承诺获得法律强制执行力的交换基础。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 0,
      "paraIndex": 3
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 0,
      "paraIndex": 3,
      "sectionLabel": "Section 导言",
      "heading": "",
      "locator": "C003#s0p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA009",
    "type": "context_meaning",
    "category": "咨询服务",
    "tags": [
      "pendency",
      "exclusive"
    ],
    "prompt": "句中高亮名词 pendency 在描述服务关系存续时的准确含义是？",
    "sentence": "The Parties acknowledge and agree that the Consulting Services provided hereunder are on an exclusive basis and that the Consultant may not take on other employment during the pendency of providing the consulting services; provided that the foregoing shall not prevent Consultant from (i) serving on the boards of directors of non-profit organizations, (ii) participating in charitable, civic, educational, professional, community or industry affairs, and (iii) managing Executive’s personal investments and legal affairs.",
    "target": "pendency",
    "options": [
      "悬而未决时的自动放弃权利",
      "薪资发放被暂时扣押的状态",
      "（咨询服务提供关系的）持续期间",
      "法院对未决诉讼的正式立案行为"
    ],
    "answer": 2,
    "explanations": [
      "pendency 是期间名词不含放弃权利之义，义务恰恰在该期间持续有效。",
      "与薪资扣发无关，本句讨论的是排他性咨询义务的时间范围。",
      "pendency 在法律文本中指某状态或程序持续未决的期间，这里指顾问提供咨询服务这段期间。",
      "pendency 虽常用于诉讼未决状态，但此处搭配 providing the services 指服务存续期而非立案动作。"
    ],
    "summaryZh": "pendency 表示某事项持续未决的期间，本句中指顾问提供咨询服务的存续期间。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 1,
      "paraIndex": 1
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 1,
      "paraIndex": 1,
      "sectionLabel": "Section 1",
      "heading": "Consulting Services",
      "locator": "C003#s1p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA010",
    "type": "context_meaning",
    "category": "咨询服务",
    "tags": [
      "willful misconduct",
      "gross negligence"
    ],
    "prompt": "句中高亮形容词 willful 修饰 misconduct 时的法律含义是？",
    "sentence": "The Company shall indemnify the Consultant from each demand, claim, loss, liability or damage, including actual attorney’s fees, incurred in connection with any claim which is made by a third party with respect to the Consulting Services, or any deliverables provided as part of the Consulting Services, other than claims caused by the gross negligence or willful misconduct of Consultant.",
    "target": "willful",
    "options": [
      "未经授权但出于善意的",
      "反复无常且情绪化的",
      "心甘情愿且乐于配合的",
      "故意的、蓄意的（明知而为的不当行为）"
    ],
    "answer": 3,
    "explanations": [
      "该词修饰不当行为时强调主观上的明知与故意，而善意抗辩在主观心态上恰恰与之相反。",
      "willful 偶尔可指任性固执，但修饰法律上的 misconduct 时核心含义是故意的、故意的作为。",
      "日常 willing（愿意）的近义联想，与 misconduct（不当行为）搭配在法律上须解作故意。",
      "willful misconduct 是法律固定术语“故意不当行为”，与重大过失并列作为赔偿责任的除外情形。"
    ],
    "summaryZh": "willful misconduct 指故意不当行为，是赔偿、免责与保险条款中的关键除外触发标准。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 8,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 8,
      "paraIndex": 0,
      "sectionLabel": "Section 9",
      "heading": "Indemnification",
      "locator": "C003#s8p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA011",
    "type": "context_meaning",
    "category": "咨询服务",
    "tags": [
      "accrued",
      "fees"
    ],
    "prompt": "句中高亮形容词 accrued 在 accrued but unpaid fees 中的含义是？",
    "sentence": "If the Company terminates this Consulting Agreement pursuant to the terms hereof, any and all obligations it may otherwise have under this Consulting Agreement shall cease immediately except that the Company agrees to pay Consultant the accrued but unpaid fees and approved expenses due at the time of termination.",
    "target": "accrued",
    "options": [
      "已累计产生（但尚未支付）的",
      "事先预估并书面批准的",
      "已支付并完成清算的",
      "因违约而被没收取消的"
    ],
    "answer": 0,
    "explanations": [
      "accrued but unpaid 是合同结算固定搭配，指费用已随时间累计产生债权但尚未实际支付。",
      "事前预估批准对应 estimated/approved，accrued 强调已实际发生累计而非预算预估。",
      "该词常与表示尚未支付的后置形容词对照连用，指债权已经发生但钱款尚未实际付清。",
      "本句公司承诺支付这些费用，方向上是承认债务而非没收。"
    ],
    "summaryZh": "accrued 在财务与合同权利中指已发生累计的权利或债务，常与 unpaid 搭配。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 5,
      "paraIndex": 4
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 5,
      "paraIndex": 4,
      "sectionLabel": "Section 5",
      "heading": "Termination",
      "locator": "C003#s5p4"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA012",
    "type": "context_meaning",
    "category": "雇佣与高管",
    "tags": [
      "inure",
      "successors"
    ],
    "prompt": "句中高亮动词 inure 在合同继受条款中的含义是？",
    "sentence": "This Employment Agreement will inure to the benefit of, and be binding upon, the parties hereto and their respective heirs, legal representatives, and successors.",
    "target": "inure",
    "options": [
      "使……遭受负担与不利后果",
      "使……享有利益、对……发生效力",
      "为……提供保险承保保障",
      "向……签发正式知识产权许可"
    ],
    "answer": 1,
    "explanations": [
      "方向理解完全相反，原短语明确指向利益归属受益方，而不是让相关主体承担额外负担。",
      "inure to the benefit of 是合同标准搭配，指本协议利益及于继承人、法定代表人及继受人。",
      "本词与表示购买保险的单词拼写相近但含义截然不同，本句讨论合同继受而非投保事项。",
      "许可对应 license，本句讨论的是合同约束力和利益的归属延续。"
    ],
    "summaryZh": "inure to the benefit of 意为使特定主体从合同中受益，是受益归属与约束力条款的标准用语。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 25,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 25,
      "paraIndex": 0,
      "sectionLabel": "Section 5.8",
      "heading": "",
      "locator": "C002#s25p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA013",
    "type": "context_meaning",
    "category": "知识产权许可",
    "tags": [
      "prosecute",
      "Patents"
    ],
    "prompt": "句中高亮动词 prosecute 后接专利对象时的专业法律含义是？",
    "sentence": "As between the Parties, each Licensor will have the sole and exclusive right, but no obligation, at its own cost and expense, to file, prosecute, and maintain all Patents within the Licensed IP under which such Licensor grants a license to a Licensee hereunder.",
    "target": "prosecute",
    "options": [
      "推进专利申请、跟进专利审查程序",
      "在法庭上对被告进行交叉询问",
      "放弃对某项专利的继续保护",
      "对侵权人或犯罪人提起刑事公诉"
    ],
    "answer": 0,
    "explanations": [
      "prosecute a patent 在知识产权法中专指办理专利申请并答复审查意见（专利审查跟进），而非刑事起诉。",
      "庭审交叉询问有专门的英文术语，本句处于专利提交申请与维持的权利管理语境而非法庭质证。",
      "该词与维持一词并列出现，表达持续办理和保有专利权利的动作，方向上与放弃专利相反。",
      "刑事起诉是 prosecute 的日常法律义，但宾语是 patents（专利申请）时必须解作专利申请审查跟进。"
    ],
    "summaryZh": "prosecute patents 指推进专利申请及审查答复程序，与日常“起诉某人”含义截然不同。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 17,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 17,
      "paraIndex": 0,
      "sectionLabel": "Section 4.01",
      "heading": "Prosecution and Maintenance",
      "locator": "C004#s17p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA014",
    "type": "context_meaning",
    "category": "知识产权许可",
    "tags": [
      "exploit",
      "Licensed IP"
    ],
    "prompt": "句中高亮动词 exploit 在知识产权许可条款中的含义是？",
    "sentence": "SpinCo Licensee shall not, and shall ensure that all SpinCo sublicensees do not, directly or indirectly, use, practice, or otherwise exploit any Parent Licensed IP outside of the SpinCo Field.",
    "target": "exploit",
    "options": [
      "公开宣扬个人英勇事迹",
      "商业性开发利用（技术或知识产权）",
      "系统漏洞被黑客恶意攻击利用",
      "剥削或压榨劳动者的剩余价值"
    ],
    "answer": 1,
    "explanations": [
      "exploit 作名词才可指英雄壮举，此处是谓语动词且宾语为许可知识产权。",
      "exploit 在知识产权许可语境中指对技术或专利作商业性利用开发，与 use、practice 并列。",
      "网络安全语境含义不适用，此处宾语是母公司许可知识产权且受领域限制。",
      "社会政治语境中的负面剥削义不适用于技术许可条款中的知识产权利用。"
    ],
    "summaryZh": "exploit 在 IP 合同中意为开发利用（尤其是商业化利用），属于中性专业术语。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 2.01",
      "heading": "License to SpinCo Licensee",
      "locator": "C004#s3p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA015",
    "type": "context_meaning",
    "category": "知识产权许可",
    "tags": [
      "estoppel",
      "implied license"
    ],
    "prompt": "句中高亮法律术语 estoppel 在权利保留条款中的准确含义是？",
    "sentence": "Except as expressly set forth in this Article II of this IP License Agreement, in the PDS License Agreement, or in the Electronics Collaboration Agreement, this IP License Agreement grants no right or license, whether by implication, estoppel or otherwise, under any intellectual property rights that any Party or any of their Affiliates may own or control now or in the future.",
    "target": "estoppel",
    "options": [
      "禁止反言（因先前行为或表示不得反悔抗辩）",
      "合同权利的部分转让让与",
      "因超过法定期间而失权",
      "设定质押担保物权"
    ],
    "answer": 0,
    "explanations": [
      "estoppel 是普通法核心原则“禁止反言”，此处指不得以默示或先前行为矛盾为由主张额外许可。",
      "合同权利转让对应另一专门法律名词，而本句恰恰是在否定以默示或先前表示方式取得许可的途径。",
      "法定时效对应 statute of limitations，estoppel 强调不得自食其言而非单纯时间流逝。",
      "设定质押担保物权另有固定英文术语，与本句禁止反言原则在词源和制度上均无关联。"
    ],
    "summaryZh": "estoppel 指禁止反言原则，本条排除以默示或禁止反言方式扩大许可权利范围。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 11,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 11,
      "paraIndex": 0,
      "sectionLabel": "Section 2.10",
      "heading": "No Other Rights or Obligations",
      "locator": "C004#s11p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA016",
    "type": "connector_cloze",
    "category": "股权激励",
    "tags": [
      "subject to",
      "vesting"
    ],
    "prompt": "句中横线处填入哪个功能短语，能准确表达后文对主句归属规则的约束关系？",
    "sentence": "______ Sections 4 and 8 below, the Award shall vest and become nonforfeitable as set forth in the Grant Notice.",
    "target": "",
    "options": [
      "Except for",
      "Without regard to",
      "Subject to",
      "In addition to"
    ],
    "answer": 2,
    "explanations": [
      "except for 表示排除某物不算在内，但后句并未排除第4和第8条本身适用，只是受其约束。",
      "该短语表示不考虑或不顾及后述事项，与句中将后述两条作为归属限制条件对待的正向态度正好相反。",
      "subject to 在此意为“以……为条件/受……约束”，表示第3条归属受第4和第8条例外限制。",
      "in addition to 表示“除……之外还增加”，而本句是限制而非叠加归属规则。"
    ],
    "summaryZh": "subject to 表示“受……约束、以……为准”，常用于引言主规则受例外条款限制的句首结构。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 3",
      "heading": "Vesting",
      "locator": "C001#s3p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：3. Vesting . Subject to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA017",
    "type": "connector_cloze",
    "category": "股权激励",
    "tags": [
      "in accordance with",
      "Governing Law"
    ],
    "prompt": "句中横线处最恰当的固定法律连接短语是？",
    "sentence": "This Award Agreement shall be governed by and construed and enforced ______ the laws of the State of California and applicable U.S. federal laws without regard to conflict of law principles thereunder.",
    "target": "",
    "options": [
      "in accordance with",
      "in conflict with",
      "in disregard of",
      "in contravention of"
    ],
    "answer": 0,
    "explanations": [
      "in accordance with 表示“依照、按照”，说明解释与执行须遵循加州法及联邦法，符合准据法条款固定表述。",
      "in conflict with 意为“与……相冲突”，合同解释与执行不可能以冲突于法律为目标。",
      "无视法律规定的含义与句首明确宣告本协议受法律管辖的正面合规表述直接矛盾。",
      "该短语意为与规定相抵触或违反法律，同样违背了依循法律进行解释与执行的正面逻辑。"
    ],
    "summaryZh": "in accordance with the laws 是准据法与解释条款中最标准的搭配，意为依照某法解释和执行。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 18,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 18,
      "paraIndex": 0,
      "sectionLabel": "Section 19",
      "heading": "Governing Law",
      "locator": "C001#s18p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in accordance with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA018",
    "type": "connector_cloze",
    "category": "股权激励",
    "tags": [
      "to the extent that",
      "conflict"
    ],
    "prompt": "句中横线处最恰当的引导限定范围的功能短语是？",
    "sentence": "______ the terms of this Award Agreement and any Company recoupment policy conflict, the terms of the recoupment policy shall prevail.",
    "target": "",
    "options": [
      "Supposing that",
      "In the event that",
      "Now that",
      "To the extent that"
    ],
    "answer": 3,
    "explanations": [
      "supposing that 意为“假设”，带有假设虚拟色彩，不如 to the extent that 准确界定规范适用边界。",
      "in the event that 仅表示“如果发生”这一事件条件，未体现“在冲突重叠的范围内”这一程度限定。",
      "now that 意为“既然”，引导既成原因，本句冲突未必已经发生，原文是预防性程度限定而非既成事实。",
      "to the extent that 引导范围限定从句，意为“在……（冲突）的范围内”，精确限定追回政策优先适用的范围。"
    ],
    "summaryZh": "to the extent that 是法律文本界定适用范围（而非简单触发条件 if）的核心短语。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 9,
      "paraIndex": 4
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 9,
      "paraIndex": 4,
      "sectionLabel": "Section 9",
      "heading": "Recoupment",
      "locator": "C001#s9p4"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA019",
    "type": "connector_cloze",
    "category": "股权激励",
    "tags": [
      "pursuant to",
      "vesting"
    ],
    "prompt": "句中横线处填入哪个功能介词短语，能准确表达“依据协议进行归属”的含义？",
    "sentence": "The RSUs shall be used solely as a device for the determination of the Shares eventually to be issued to the Participant if such RSUs vest ______ this Award Agreement.",
    "target": "",
    "options": [
      "prior to",
      "without regard to",
      "in lieu of",
      "pursuant to"
    ],
    "answer": 3,
    "explanations": [
      "该介词表示时间上的提前，若填在横线处会变成协议尚未生效就先完成归属，在交易逻辑上不通。",
      "该短语表示无视或不顾及，与单位必须按照既定协议条件完成归属的要求相悖。",
      "该介词短语表示以某物替代另一物，而单位的归属行为在逻辑上不可能替代协议文本本身。",
      "pursuant to 表示“依据、按照”，指 RSU 若按照本奖励协议完成归属，即可用于确定股份数量。"
    ],
    "summaryZh": "pursuant to 是合同文本中表示依据某条款或协议行事的正式连接短语。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section 2",
      "heading": "RSUs",
      "locator": "C001#s2p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：pursuant to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA020",
    "type": "connector_cloze",
    "category": "雇佣与高管",
    "tags": [
      "notwithstanding",
      "passive investments"
    ],
    "prompt": "句中横线处需要填入表达让步与优先效力的逻辑连接词是？",
    "sentence": "______ the above, nothing herein shall limit or preclude Executive from managing any passive investments made by Executive.",
    "target": "",
    "options": [
      "Notwithstanding",
      "Pursuant to",
      "In addition to",
      "Because of"
    ],
    "answer": 0,
    "explanations": [
      "notwithstanding 表示“尽管有……仍然”，用于引出对上文一般限制的让步与例外，使被动投资不受限制。",
      "pursuant to 表示“依据”，而本句是在突破上文限制而非执行上文限制。",
      "in addition to 表示“除……之外增加”，空格后直接跟名词短语 the above 但逻辑上需要的是让步而非叠加。",
      "because of 表示因果原因，“由于上文所以不限制”逻辑不通，因为上文正是限制条款。"
    ],
    "summaryZh": "notwithstanding 用于让步转折，表示“尽管有上述规定，本条例外仍然成立”。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 1.3",
      "heading": "Other Responsibilities",
      "locator": "C002#s3p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：nsibilities under this Employment Agreement. Notwithstanding",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA021",
    "type": "connector_cloze",
    "category": "雇佣与高管",
    "tags": [
      "notwithstanding the foregoing",
      "cooperation"
    ],
    "prompt": "句中横线处最恰当的固定过渡短语（连接前句义务与后句限制）是？",
    "sentence": "______, such cooperation requirement shall not unreasonably interfere with his then current employment or business activities.",
    "target": "",
    "options": [
      "By reason of the foregoing",
      "Pursuant to the foregoing",
      "In addition to the foregoing",
      "Notwithstanding the foregoing"
    ],
    "answer": 3,
    "explanations": [
      "该短语表示由于前述原因而引出后果，没有体现出后句对前句广泛合作义务进行限缩的例外语气。",
      "pursuant to the foregoing 意为“根据前述规定”，而横线后句子是在限制前述广泛合作义务。",
      "in addition to the foregoing 表示额外叠加，下句却是在缩减合作要求的干扰程度。",
      "notwithstanding the foregoing 是衔接上文广泛义务与下句限缩但书的固定让步短语，意为“尽管有前述规定”。"
    ],
    "summaryZh": "Notwithstanding the foregoing 是法律文本在给出宽泛义务后引入限制性但书的高频让步连接语。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 12,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 12,
      "paraIndex": 1,
      "sectionLabel": "Section 3.4",
      "heading": "Duties Upon Termination",
      "locator": "C002#s12p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA022",
    "type": "connector_cloze",
    "category": "雇佣与高管",
    "tags": [
      "for the avoidance of doubt",
      "clarification"
    ],
    "prompt": "句中横线处用于澄清规则歧义的功能短语是？",
    "sentence": "______, Executive does not have to be employed by Employer on the date such bonus is approved or paid by Employer to receive such bonus.",
    "target": "",
    "options": [
      "For the avoidance of doubt",
      "Subject to the foregoing",
      "Without prejudice to claims",
      "In lieu of the foregoing"
    ],
    "answer": 0,
    "explanations": [
      "for the avoidance of doubt 意为“为免疑义”，用于对可能产生歧义的规则作出明确澄清或补充确认。",
      "subject to the foregoing 意为“受前述规定约束”，横线后句子是强化高管权利而非限制权利。",
      "without prejudice to claims 意为“不影响相关索赔权利”，语法后须接名词短语 claims，语义亦偏离澄清功能。",
      "in lieu of the foregoing 意为“替代前述规定”，本句只是澄清说明并未取代前文奖金条款。"
    ],
    "summaryZh": "for the avoidance of doubt 在法律合同中用于“为免疑义”式澄清，不改变原有义务分配而强调特定理解。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 6,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 6,
      "paraIndex": 0,
      "sectionLabel": "Section 2.2",
      "heading": "Additional Compensation",
      "locator": "C002#s6p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA023",
    "type": "connector_cloze",
    "category": "雇佣与高管",
    "tags": [
      "without regard to",
      "Applicable Law"
    ],
    "prompt": "句中横线处最恰当的功能短语，能体现“排除法律冲突规范”的意图是？",
    "sentence": "This Employment Agreement shall be governed by and construed in accordance with the laws of the Commonwealth of Pennsylvania applicable to contracts made and to be wholly performed therein ______ its conflicts or choice of law provisions.",
    "target": "",
    "options": [
      "without regard to",
      "in light of",
      "pursuant to",
      "by reference to"
    ],
    "answer": 0,
    "explanations": [
      "without regard to 意为“不考虑、不参照”，用于排除冲突法或法律选择规则的适用。",
      "in light of 意为“鉴于、考虑到”，放进排除冲突法的语境会得出相反含义。",
      "pursuant to 意为“依照”，若填入会变成依照冲突法选择法律，直接违背排除冲突法的意图。",
      "参照冲突规范同样意味着把冲突法纳入法律选择的考量范围，而不是像原文一样将其明确排除。"
    ],
    "summaryZh": "without regard to its conflicts or choice of law provisions 是准据法条款排除反致的标准套语。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 23,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 23,
      "paraIndex": 0,
      "sectionLabel": "Section 5.6",
      "heading": "Applicable Law",
      "locator": "C002#s23p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：without regard to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA024",
    "type": "connector_cloze",
    "category": "雇佣与高管",
    "tags": [
      "in accordance with",
      "plans"
    ],
    "prompt": "句中横线处表达“依据计划条款作出认定”的连接短语是？",
    "sentence": "All matters of eligibility for coverage or benefits under any benefit plan shall be determined ______ the provisions of such plan.",
    "target": "",
    "options": [
      "in lieu of",
      "prior to",
      "in accordance with",
      "without regard to"
    ],
    "answer": 2,
    "explanations": [
      "以其他事物替代的含义无法表达按照既定计划条款进行资格认定的规范依据关系。",
      "该词是单纯表示时间先后的介词，放在此处会变成在计划条款之前作认定，与规范依据无关。",
      "该介词短语后接计划条款，表示所有保障资格与福利认定均应严格按照该计划自身文本办理。",
      "without regard to 意为“无视计划条款”，与本条服从计划管理的本意相反。"
    ],
    "summaryZh": "in accordance with 引导规范依据，表示遵循计划文本的具体规定。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 7,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 7,
      "paraIndex": 2,
      "sectionLabel": "Section 2.3",
      "heading": "Executive Benefits",
      "locator": "C002#s7p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in accordance with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA025",
    "type": "connector_cloze",
    "category": "咨询服务",
    "tags": [
      "unless",
      "prior written consent"
    ],
    "prompt": "句中横线处最恰当的完整条件功能短语是？",
    "sentence": "______, Consultant is prohibited from entering into a contract with or otherwise utilizing (on behalf of the Company and/or Executive) any agents, contractors, or other third-parties in order to fulfill the Consulting Services.",
    "target": "",
    "options": [
      "Notwithstanding the prior written consent of the Company",
      "Unless otherwise agreed by both parties orally",
      "Unless otherwise approved by the Company in writing",
      "Provided that the Company receives no written notice"
    ],
    "answer": 2,
    "explanations": [
      "notwithstanding 填入后意为“尽管有公司事先书面同意仍被禁止”，直接颠倒了审批豁免逻辑。",
      "oral（口头）协议与合同对正式授权要求的通常书面形式不符，且下句主句明确为禁止规则。",
      "unless otherwise approved... in writing 构成“除非公司另有书面批准”的例外条件，授权书面批准后顾问方可签约。",
      "若填入会变成“公司未收到书面通知时顾问被禁止签约”，因果条件完全混乱。"
    ],
    "summaryZh": "unless otherwise approved... 以“除非……否则”结构设定主禁令的书面例外授权条件。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 3,
      "paraIndex": 3
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 3,
      "paraIndex": 3,
      "sectionLabel": "Section 3",
      "heading": "Relationship of Parties",
      "locator": "C003#s3p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA026",
    "type": "connector_cloze",
    "category": "咨询服务",
    "tags": [
      "in accordance with",
      "Consulting Services"
    ],
    "prompt": "句中横线处最恰当的固定介词连接短语是？",
    "sentence": "WHEREAS , the Company desires to engage Consultant for consulting services to the Company, and Consultant agrees to provide such consulting services ______ the terms and conditions of this Consulting Agreement.",
    "target": "",
    "options": [
      "in accordance with",
      "in conflict with",
      "without regard to",
      "in lieu of"
    ],
    "answer": 0,
    "explanations": [
      "in accordance with 在此表示顾问同意按照本协议条款与条件提供咨询服务，与 provide services 搭配自然。",
      "表示相互冲突的含义与顾问明确同意向公司提供咨询服务的正面合同义务直接矛盾。",
      "不顾及本协议条款条件的填法会使整句变成无视条款履约，与承诺依约提供服务的本意相反。",
      "in lieu of 意为“替代咨询服务”，后文宾语是条款而非服务本身，搭配不当。"
    ],
    "summaryZh": "in accordance with the terms and conditions of 是承诺依约履行的标准搭配。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 0,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 0,
      "paraIndex": 2,
      "sectionLabel": "Section 导言",
      "heading": "",
      "locator": "C003#s0p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in accordance with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA027",
    "type": "connector_cloze",
    "category": "咨询服务",
    "tags": [
      "including but not limited to",
      "survive"
    ],
    "prompt": "句中横线处最恰当的功能短语，能准确表达非穷尽列举含义的是？",
    "sentence": "Any provisions of this Consulting Agreement which by their terms impose continuing obligations on the parties, ______ Sections 3, 6, 7, and 9 shall survive the expiration or termination of this Consulting Agreement.",
    "target": "",
    "options": [
      "restricted in scope to",
      "by way of contrast with",
      "limited strictly to",
      "including but not limited to"
    ],
    "answer": 3,
    "explanations": [
      "restricted in scope to 同样表达封闭限制，与本条保护继续性义务的目的不符。",
      "by way of contrast with 意为“与……形成对比”，前后是包含与被包含关系而非对比关系。",
      "limited strictly to 意为“严格仅限于”，将非穷尽列举变成排他封闭列举，缩小了存续范围。",
      "including but not limited to 是非穷尽列举标志，意为“包括但不限于”，说明存续条款不止所列四条。"
    ],
    "summaryZh": "including but not limited to 是合同中防止列举条款被解释为穷尽式封闭的必备限定语。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 5,
      "paraIndex": 5
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 5,
      "paraIndex": 5,
      "sectionLabel": "Section 5",
      "heading": "Termination",
      "locator": "C003#s5p5"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：including but not limited to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA028",
    "type": "connector_cloze",
    "category": "知识产权许可",
    "tags": [
      "in the event of",
      "conflict"
    ],
    "prompt": "句中横线处最恰当的功能短语（引导冲突发生时适用的条件）是？",
    "sentence": "______ any conflict between the provisions of this IP License Agreement and the provisions of the Separation Agreement or any other Ancillary Agreements, the terms and conditions of this IP License Agreement will control.",
    "target": "",
    "options": [
      "Prior to",
      "On behalf of",
      "In the event of",
      "Instead of"
    ],
    "answer": 2,
    "explanations": [
      "prior to 表示“在……之前”，文件冲突尚未发生时讨论冲突优先规则逻辑不通。",
      "表示代表某人或某方行事的短语在语义上与不同合同文件之间发生冲突没有任何逻辑关联。",
      "in the event of 后接名词表示“若发生……（某事件）”，引导冲突发生时的规则适用条件。",
      "表示替代关系的词组会让句意变成用本协议代替冲突现象，而不是规定冲突发生时的适用优先级。"
    ],
    "summaryZh": "in the event of 后接名词性事件短语，是合同冲突优先级条款的标准条件引导词。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 38,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 38,
      "paraIndex": 0,
      "sectionLabel": "Section 10.01",
      "heading": "Entire Agreement",
      "locator": "C004#s38p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA029",
    "type": "connector_cloze",
    "category": "知识产权许可",
    "tags": [
      "on or prior to",
      "Distribution Date"
    ],
    "prompt": "句中横线处最恰当的时间范围功能短语是？",
    "sentence": "WHEREAS, pursuant to the Separation Agreement, Parent and SpinCo have agreed to deliver, or cause to be delivered, executed copies of this IP License Agreement ______ the Distribution Date (as defined in the Separation Agreement);",
    "target": "",
    "options": [
      "on or prior to",
      "immediately following",
      "pursuant to",
      "on or after"
    ],
    "answer": 0,
    "explanations": [
      "on or prior to 表示“在……当日或之前”，是分离协议交割文件交付的典型截止期限表达。",
      "紧随分配日之后的时间含义同样把文件交付时点推到了分配之后，违背了在分配前完成交割的约定。",
      "pursuant to 意为“依据……”，本句需要的是时间节点限定而非法律依据。",
      "on or after 意为“在……当日或之后”，将交付截止期限变成了起始时间，与原意相反。"
    ],
    "summaryZh": "on or prior to 精确界定包含截止日当日在内的期限终点，常见于交割交付义务。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 0,
      "paraIndex": 3
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 0,
      "paraIndex": 3,
      "sectionLabel": "Section 导言",
      "heading": "",
      "locator": "C004#s0p3"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：on or prior to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA030",
    "type": "connector_cloze",
    "category": "知识产权许可",
    "tags": [
      "by virtue of",
      "presumption"
    ],
    "prompt": "句中横线处最恰当的功能介词短语是？",
    "sentence": "In the event that an ambiguity or question of intent or interpretation arises, this IP License Agreement shall be construed as if drafted jointly by the Parties, and no presumption or burden of proof shall arise favoring or disfavoring any Party ______ the authorship of any provisions hereof.",
    "target": "",
    "options": [
      "other than",
      "by virtue of",
      "without regard to",
      "in lieu of"
    ],
    "answer": 1,
    "explanations": [
      "表示排除在范围之外的介词短语放在原因状语位置上会造成句法逻辑混乱，无法成立。",
      "by virtue of 意为“凭借、由于（某种身份或原因）”，指不得因起草作者身份产生有利或不利推定。",
      "without regard to 意为“不考虑”，填入后会变成“在不考虑起草者的情况下产生举证责任”，否定对象错位。",
      "in lieu of 意为“替代”，不能表达因作者身份而产生举证责任的原因关系。"
    ],
    "summaryZh": "by virtue of 在法律文本中表示凭借某事实、身份或权威依据而产生特定后果。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 41,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 41,
      "paraIndex": 0,
      "sectionLabel": "Section 10.04",
      "heading": "Interpretation",
      "locator": "C004#s41p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：by virtue of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA031",
    "type": "connector_cloze",
    "category": "知识产权许可",
    "tags": [
      "mutatis mutandis",
      "incorporated"
    ],
    "prompt": "句中横线处最恰当的拉丁法律修饰短语是？",
    "sentence": "(c) Article XI of the Separation Agreement is hereby incorporated into this IP License Agreement ______ .",
    "target": "",
    "options": [
      "automatically without conditions",
      "only in part and pro rata",
      "verbatim without alteration",
      "mutatis mutandis"
    ],
    "answer": 3,
    "explanations": [
      "automatically without conditions 强调自动无条件，未体现拉丁短语“细节作必要改变”的核心含义。",
      "pro rata 是按比例之意，而 mutatis mutandis 是调整细节后整体适用，不是按比例部分并入。",
      "verbatim without alteration 意为“一字不改原样照搬”，与并入另一份协议需适配主体语境的实际相反。",
      "mutatis mutandis 是拉丁法律术语，意为“经必要调整后”，指并入外部条款时作必要适配而非逐字照搬。"
    ],
    "summaryZh": "mutatis mutandis 意为“经必要调整后”，是合同援引并入外部协议条款时最常用的拉丁语限定词。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 36,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 36,
      "paraIndex": 2,
      "sectionLabel": "Section 9.01",
      "heading": "Other Separation Agreement Provisions",
      "locator": "C004#s36p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：mutatis mutandis",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QA032",
    "type": "logic",
    "category": "股权激励",
    "tags": [
      "active service",
      "leave of absence"
    ],
    "prompt": "通读该条款，关于“积极服务（active service）”时间计算条件的理解哪项准确？",
    "sentence": "For purposes of this Award Agreement, active service shall include (a) the duration of an approved leave of absence (other than a personal leave of absence) and (b) the first thirty (30) days of an approved personal leave of absence, in each case as approved by the Company, in its sole discretion.",
    "target": "",
    "options": [
      "个人事假从第31天起不仅不计入，还会撤销此前已归属奖励",
      "经批准的非个人休假计入积极服务，个人事假仅前30天计入且须经公司酌情批准",
      "只要员工申请休假，就无需公司批准即可累计归属期",
      "所有类型的休假（含无限期个人事假）均自动视为积极服务"
    ],
    "answer": 1,
    "explanations": [
      "本条只规定积极服务时间的计算边界，未规定没收已归属部分。",
      "条文明确把 approved leave（非个人事假）全部计入，而个人事假只给前30天，并统一加上由公司全权批准的前提。",
      "把公司单方酌情批准的条件错读为自动生效，违背 in its sole discretion 的限定。",
      "遗漏公司批准前提且忽略了个人事假仅限最初30天的明文限制。"
    ],
    "summaryZh": "理解休假归属条款需同时把握休假类别区分与公司的批准裁量权两个要件。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 4,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 4,
      "paraIndex": 0,
      "sectionLabel": "Section 4",
      "heading": "Continuance of Employment",
      "locator": "C001#s4p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA033",
    "type": "logic",
    "category": "股权激励",
    "tags": [
      "Retirement",
      "unless"
    ],
    "prompt": "关于第8(b)条退休延续在“授予未满一年”情形下的适用逻辑，哪项准确？",
    "sentence": "In the event the Participant’s Termination of Service occurs prior to the first anniversary of the Award Date, this Section 8(b) shall not apply, unless the Committee shall otherwise determine in its sole discretion.",
    "target": "",
    "options": [
      "授予满一年后离职的，仍须委员会逐一批准才能适用退休延续",
      "只要员工退休，无论何时终止服务都自动继续归属",
      "授予未满一年退休的，必须由董事会三分之二多数特批才可归属",
      "授予未满一年即发生服务终止原则上不适用退休归属延续，除非委员会酌情另行决定"
    ],
    "answer": 3,
    "explanations": [
      "满一年属于正常适用第8(b)条的默认规则，但书例外只针对未满一年的情形。",
      "忽略了授予日第一周年之前的时间限制门槛，也忽视了主句中明确规定的原则上不适用否定规则。",
      "原文授权对象是 Committee 的 sole discretion（酌情决定），未规定三分之二表决门槛。",
      "本句主规则是奖励授予日一周年之前终止服务则不适用第8(b)条退休延续，但书为委员会全权酌情豁免。"
    ],
    "summaryZh": "unless 引导例外授权，默认规则是否定适用，裁量权归委员会且为全权酌情。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 8,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 8,
      "paraIndex": 1,
      "sectionLabel": "Section 8",
      "heading": "Effect of Termination of Service",
      "locator": "C001#s8p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA034",
    "type": "logic",
    "category": "股权激励",
    "tags": [
      "waiver",
      "entire agreement"
    ],
    "prompt": "关于公司单方弃权（waiver）的条件与效力边界，下列哪项概括准确？",
    "sentence": "The Company may, however, unilaterally waive any provision hereof in writing to the extent such waiver does not materially and adversely affect the interests of the Participant hereunder, but no such waiver shall operate as or be construed to be a subsequent waiver of the same provision or a waiver of any other provision hereof.",
    "target": "",
    "options": [
      "公司可书面单方面弃权，但前提是对参与人利益无重大不利影响，且不构成后续或其他条款的弃权",
      "任何一次弃权都会被自动解释为放弃协议中所有类似规定",
      "公司可以随时口头放弃任何条款，且视为永久放弃该权利",
      "公司的单方弃权必须事先获得参与人书面同意才能生效"
    ],
    "answer": 0,
    "explanations": [
      "句子包含单方弃权的书面形式要求、不重大不利影响的范围限制，以及 but 后防止默示扩张的反扩大解释条款。",
      "与 but 后明确否定后续或同类弃权推定的规定直接冲突。",
      "原文要求书面形式（in writing），并明确后续不得推定弃权，口头与永久推定均错误。",
      "原文允许 unilaterally（单方面）弃权，并未要求参与人同意作为生效前提。"
    ],
    "summaryZh": "弃权条款常通过范围限制与禁止推定后续弃权来保护守约方的权利。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 16,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 16,
      "paraIndex": 0,
      "sectionLabel": "Section 16",
      "heading": "Entire Agreement",
      "locator": "C001#s16p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA035",
    "type": "logic",
    "category": "股权激励",
    "tags": [
      "Severability",
      "enforceable"
    ],
    "prompt": "关于本可分割性条款的法律效果，下列哪项理解正确？",
    "sentence": "The provisions of this Award Agreement are severable and if any one or more provisions are determined to be illegal or otherwise unenforceable, in whole or in part, the remaining provisions shall nevertheless be binding and enforceable.",
    "target": "",
    "options": [
      "只有全部条款均被认定违法时，法院才可剔除无效部分",
      "任一核心条款被认定违法，整份奖励协议即自动全部失效",
      "部分不可执行时，剩余条款是否有效须由双方重新协商决定",
      "若一项或多项条款全部或部分违法或不可执行，其余条款仍具约束力与可执行性"
    ],
    "answer": 3,
    "explanations": [
      "条文原文明确允许针对任意一项或多项规定适用可分割规则，并未要求全部条款同时无效才可剔除。",
      "原文明确规定剩余条款仍应具有约束力并可强制执行，该选项宣称整份协议失效与之直接相反。",
      "条文直接规定剩余条款继续有效，并未要求双方事后重新协商一致才维持其效力。",
      "if 引导部分无效假设，主句用 nevertheless 强调剩余条款继续有效，体现可分割性（severability）原则。"
    ],
    "summaryZh": "可分割性条款确保局部无效不波及其余条款，维持合同剩余部分的履行。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 21,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 21,
      "paraIndex": 0,
      "sectionLabel": "Section 22",
      "heading": "Severability",
      "locator": "C001#s21p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA036",
    "type": "logic",
    "category": "雇佣与高管",
    "tags": [
      "Good Reason",
      "cure",
      "unless"
    ],
    "prompt": "关于高管以“正当理由”终止的适用条件与程序门槛，哪项概括准确？",
    "sentence": "Notwithstanding the foregoing, none of the events described in clauses (i) through (iv) above shall constitute Good Reason unless Executive shall have notified Employer in writing describing the event which constitute Good Reason within thirty (30) days after Executive first becomes aware of such event and then only if Employer shall have failed to reasonably cure such events, if curable, within thirty (30) days after Employer’s receipt of such written notice and Executive elects to terminate his employment as a result within thirty (30) days following the end of such thirty (30) day period (assuming, for the avoidance of doubt, that Employer does not elect to cure).",
    "target": "",
    "options": [
      "上述通知与补救程序同样严格适用于第(v)项其他重大违约情形",
      "第(i)至(iv)项须依次满足知悉后30天内书面通知、雇主30天内未补救、补救期满后30天内终止三个条件才构成正当理由",
      "只要雇主发生第(i)至(iv)项情形之一，高管无须通知即可立即辞职并获遣散费",
      "高管发出书面通知后，雇主享有六十天补救期，补救失败后高管才可辞职"
    ],
    "answer": 1,
    "explanations": [
      "但书原文明确限定为第(i)至(iv)款情形，并未把这套三重程序同样强加于第(v)项其他违约情形。",
      "unless 与 then only if 串联起三个连续30天窗口，条件缺一不可，否则(i)-(iv)事件不成立 Good Reason。",
      "该选项忽略了本款最核心的书面通知、补救期限与后续辞职期限三道前置程序门槛。",
      "原文补救期为雇主收到书面通知后30天，而非60天，混淆了两个30天期间。"
    ],
    "summaryZh": "Good Reason 条款常以通知期、补救期、辞职期三个递进期限限制高管获得遣散费的资格。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 9,
      "paraIndex": 12
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 9,
      "paraIndex": 12,
      "sectionLabel": "Section 3.1",
      "heading": "Events of Termination",
      "locator": "C002#s9p12"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA037",
    "type": "logic",
    "category": "雇佣与高管",
    "tags": [
      "preclude",
      "Affiliates"
    ],
    "prompt": "关于兼职限制例外（especially 持股豁免）的范围，哪项理解准确？",
    "sentence": "This restriction shall not, however, preclude Executive (x) from owning less than one percent (1%) of the total outstanding shares of a publicly traded company, or (y) from employment or service in any capacity with Affiliates of Employer.",
    "target": "",
    "options": [
      "持有非上市公司100%股权也属于本条明确列出的豁免范围",
      "关联方工作必须事前经董事会逐一批准，否则不受豁免保护",
      "高管不得持有任何上市公司股票，否则一律视为违约兼职",
      "兼职禁止规定不阻止高管持有上市公司不超过总流通股1%的股份，或在雇主关联方任职"
    ],
    "answer": 3,
    "explanations": [
      "原文仅豁免 publicly traded company（上市公司）低于1%的股份及关联方服务，未豁免控股非上市公司。",
      "本句直接将雇主关联方服务列为豁免项，未附加董事会逐项事先批准条件。",
      "原文明确豁免低于1%的少数股权持有，绝对禁止说法错误。",
      "本句以 shall not preclude 引出两项例外：(x) 持股少于1%的上市公司股份；(y) 在雇主 Affiliates 工作或服务。"
    ],
    "summaryZh": "被动持股豁免通常限定为低比例上市公司股权，与服务性兼职应区分处理。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 2,
      "paraIndex": 2
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 2,
      "paraIndex": 2,
      "sectionLabel": "Section 1.2",
      "heading": "Authority and Duties",
      "locator": "C002#s2p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA038",
    "type": "logic",
    "category": "雇佣与高管",
    "tags": [
      "Only if",
      "Excise Tax",
      "280G"
    ],
    "prompt": "根据 Only if 引导的条件结构，关于第280G条款项削减机制哪项准确？",
    "sentence": "Only if the amount calculated under clause (i) above is less than the amount under clause (ii) above will the Covered Payments be reduced to the minimum extent necessary to ensure that no portion of the Covered Payments is subject to the Excise Tax.",
    "target": "",
    "options": [
      "当全额领取的税后净收益更高时，公司应把款项削减到免税线",
      "只要款项达到消费税门槛就必须削减至免税额，无需比较净收益",
      "仅当“全额领取并缴税后的净收益”小于“削减款项后的净收益”时，才削减涵盖款项至免税最低限度",
      "削减款项后无论高管是否获益，公司都须退还差额税款"
    ],
    "answer": 2,
    "explanations": [
      "该选项把大小比较条件颠倒了：全额税后净收益更高时恰恰不应削减，而应维持全额支付。",
      "忽略 Only if 引入的比较测试，把附条件削减误读为自动强制削减。",
      "Only if 将第(i)项净额小于第(ii)项净额设为削减的必要条件，体现最大化高管税后净得的 best-net 原则。",
      "本句只规定涵盖款项本身的削减，未规定公司退税义务。"
    ],
    "summaryZh": "280G 最佳净收益条款通过比较税后净现值决定是否削减付款，兼顾合规与高管利益最大化。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 30,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 30,
      "paraIndex": 0,
      "sectionLabel": "Section 5.13",
      "heading": "Section 280G",
      "locator": "C002#s30p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA039",
    "type": "logic",
    "category": "咨询服务",
    "tags": [
      "unless",
      "cure",
      "written notice"
    ],
    "prompt": "关于认定顾问违约所需的公司程序义务，哪项理解符合 unless 条件句？",
    "sentence": "Consultant shall not be deemed to have breached this Agreement or the Release Agreement unless the Company has provided Consultant with written notice detailing such breach and provided Consultant with a reasonable opportunity to cure such breach (if curable).",
    "target": "",
    "options": [
      "只要出现任何违约迹象，公司即可不经通知立即认定顾问违约",
      "除非公司发出详述违约的书面通知并给予合理补救机会（如可补救），否则不得认定顾问违约",
      "即使违约客观上根本无法补救，公司也必须等待固定一年补救期结束",
      "顾问收到口头提醒后十五天未回复即视为不可撤销地承认违约"
    ],
    "answer": 1,
    "explanations": [
      "unless 从句明确以书面通知和合理补救机会作为认定违约的前提。",
      "unless 后并列两个先决动作：提供书面具体违约通知与给予合理补救机会，为顾问设置了反直接终止的程序保护。",
      "原文括号注明 if curable（如果可补救），对不可补救违约不强求补救可能。",
      "条文要求书面通知（written notice）而非口头提醒，也未规定沉默视为承认。"
    ],
    "summaryZh": "合同中的认定违约条款常包含通知与补救（notice and cure）前置程序，以平衡终止权。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 5,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 5,
      "paraIndex": 0,
      "sectionLabel": "Section 5",
      "heading": "Termination",
      "locator": "C003#s5p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA040",
    "type": "logic",
    "category": "咨询服务",
    "tags": [
      "termination",
      "written notice"
    ],
    "prompt": "关于顾问主动终止咨询协议的时间门槛与通知要求，哪项准确？",
    "sentence": "Consultant may terminate this Consulting Agreement for any reason by providing the Company with 15 days written notice at any point after June 15, 2023.",
    "target": "",
    "options": [
      "顾问从协议签署日2023年4月6日起就可随时提前15天终止",
      "顾问仅能在2023年6月15日之后提前15天书面通知以任何理由终止协议",
      "顾问只需口头提出辞职意向，协议即于通知当日立即终止",
      "顾问在2023年6月15日之后终止必须证明公司存在重大违约"
    ],
    "answer": 1,
    "explanations": [
      "把起算时间从6月15日之后提前到了签署日，违反 at any point after June 15 的时间限定。",
      "条款明确设置了6月15日之后的时间起算门槛，并同时要求提前15天以书面形式通知公司方可生效。",
      "原文要求提前15天提交书面通知，并非口头提出辞职意向即可在通知当日立即终止协议。",
      "原文明确写明顾问可以出于任何理由行使终止权，不要求其事先证明公司存在违约行为。"
    ],
    "summaryZh": "解约条款的成立条件需同时审查可行权起始日期、通知形式及提前通知天数。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 5,
      "paraIndex": 2
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 5,
      "paraIndex": 2,
      "sectionLabel": "Section 5",
      "heading": "Termination",
      "locator": "C003#s5p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA041",
    "type": "logic",
    "category": "知识产权许可",
    "tags": [
      "limitation of liability",
      "confidentiality"
    ],
    "prompt": "关于本责任限制条款两类例外情形的适用范围，哪项理解准确？",
    "sentence": "THE FOREGOING LIMITATIONS DO NOT APPLY TO (A) THIRD-PARTY CLAIMS THAT ARE SUBJECT TO INDEMNIFICATION UNDER Article VIII; OR (B) LOSSES ARISING OUT OF OR RELATING TO A PARTY’S BREACH OF ITS CONFIDENTIALITY OBLIGATIONS UNDER Section 5.01.",
    "target": "",
    "options": [
      "责任限制例外只在公司破产时才触发适用",
      "仅保密违约受例外保护，第三方索赔仍完全排除在赔偿范围外",
      "责任限制的免责范围不适用于第VIII条项下第三方索赔赔偿，也不适用于违反第5.01条保密义务的损失",
      "第三方索赔赔偿与保密义务违约同样受间接损害赔偿免责保护"
    ],
    "answer": 2,
    "explanations": [
      "原文未设置破产触发条件，两类例外按行为与索赔性质直接适用。",
      "该选项遗漏了第(A)类第三方索赔赔偿例外，未能完整理解原文 (A) 与 (B) 并列除外的结构。",
      "DO NOT APPLY TO (A)... OR (B)... 列出两类例外，把第三方赔偿与保密违约排除在间接损害赔偿免责保护之外。",
      "该说法完全颠倒了原文关于例外不适用范围的指向，把应当排除在免责之外的对象错读成了被保护对象。"
    ],
    "summaryZh": "责任限制条款的但书（carve-outs）往往比免责正文更重要，保密违约与第三方赔偿是常见例外。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 25,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 25,
      "paraIndex": 0,
      "sectionLabel": "Section 6.02",
      "heading": "Limitation of Liability",
      "locator": "C004#s25p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA042",
    "type": "logic",
    "category": "知识产权许可",
    "tags": [
      "termination",
      "cure"
    ],
    "prompt": "关于第7.02(a)条许可终止权的触发条件与补救期限，哪项准确？",
    "sentence": "(a) Either Parent Licensors or Parent Licensee may terminate this IP License Agreement on written notice to SpinCo Licensors or SpinCo Licensee if SpinCo Licensors or SpinCo Licensee materially breaches this IP License Agreement and fails to cure such breach within ninety (90) days after receiving written notice thereof.",
    "target": "",
    "options": [
      "任何轻微违约一旦发生，对方无须事先通知即可立即终止协议",
      "对方收到重大违约书面通知后只需30天未补救即可终止",
      "补救期满前已提出补救计划即可阻止终止，无须实际完成补救",
      "一方重大违约且在收到书面通知后90天内未补救时，对方方可书面通知终止本协议"
    ],
    "answer": 3,
    "explanations": [
      "忽略了违约须达到重大程度这一实质门槛，也省略了书面通知与长达九十日的补救等待期要求。",
      "擅自把原文明文规定的九十天补救期限缩短为三十天，直接改变了条款明确约定的数字要件。",
      "原文写的是未能在期限内 cure（补救完成）该违约，而仅提交计划不等于已补救。",
      "if 从句并列“重大违约（materially breaches）”与“90天未补救（fails to cure）”两个累积要件，缺一不可。"
    ],
    "summaryZh": "违约终止须同时满足重大性标准、书面通知以及补救期届满未治愈三重要件。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 29,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 29,
      "paraIndex": 0,
      "sectionLabel": "Section 7.02",
      "heading": "Termination",
      "locator": "C004#s29p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA043",
    "type": "logic",
    "category": "知识产权许可",
    "tags": [
      "Termination",
      "revert",
      "survive"
    ],
    "prompt": "关于第7.02(b)条协议因违约终止后双方许可权利的存续效果，哪项准确？",
    "sentence": "(b) In the event of termination of this IP License Agreement under Section 7.02(a): (i) the breaching Party shall, and shall cause its Subsidiaries, Affiliates, and sublicensees, promptly cease all use of the Licensed IP; (ii) all rights and licenses granted to such breaching Party and its Subsidiaries, Affiliates, and sublicensees under this IP License Agreement will immediately revert to the non-breaching Party; and (iii) the rights and licenses granted by the breaching Party to the non-breaching Party and its Subsidiaries and Affiliates will survive such termination but remain subject to the terms and conditions of this IP License Agreement.",
    "target": "",
    "options": [
      "协议终止后双方互授的全部许可均对等失效，任何一方不得再使用",
      "违约方在终止后只需停止使用三个月，之后可自动恢复许可",
      "守约方除保留许可外，还可自动取得违约方全部专利的所有权",
      "违约方丧失其获授的全部许可并停止使用，但违约方此前授予守约方的许可在终止后继续有效"
    ],
    "answer": 3,
    "explanations": [
      "把双向对称失效的直觉套用到本条，忽略了第(iii)款守约方许可的存续。",
      "第(i)款要求 promptly cease all use 且无期限恢复机制，第(ii)款规定权利立即复归。",
      "原条款仅规定授予出去的使用许可权回归原权利人，并未约定将专利所有权本身转移给对方。",
      "本款三项后果分别针对违约方使用权终止（i）、违约方获授权利复归（ii）和守约方获授权利存续（iii），高度不对称。"
    ],
    "summaryZh": "理解交叉许可终止条款必须逐项区分违约方获授许可与守约方获授许可的不同命运。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 29,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 29,
      "paraIndex": 1,
      "sectionLabel": "Section 7.02",
      "heading": "Termination",
      "locator": "C004#s29p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA044",
    "type": "logic",
    "category": "知识产权许可",
    "tags": [
      "No Challenge",
      "infringement dispute"
    ],
    "prompt": "关于“不质疑”义务及其侵权/合同争议例外的边界，哪项理解准确？",
    "sentence": "However, notwithstanding the above, each Parent Licensee shall be free to challenge any SpinCo Licensor’s title to or ownership of the SpinCo Licensed IP or in any rights therein in the event of any infringement dispute or contractual dispute, in each case, regarding the scope of such Parent Licensee’s rights as between such SpinCo Licensor and such Parent Licensee.",
    "target": "",
    "options": [
      "只要双方发生合同争议，被许可方即可在全世界宣告本许可协议自始无效",
      "被许可方在任何场合都可以无条件挑战专利有效性，不质疑条款无效",
      "原则上禁止质疑权属与专利有效性，但在侵权或合同争议涉及被许可方自身权利范围时可自由挑战权属",
      "任何第三方提出专利无效诉讼时，被许可方负有协助许可方举证的义务"
    ],
    "answer": 2,
    "explanations": [
      "例外仅允许在涉及被许可方自身权利范围的争议中挑战权属，并不授权被许可方直接宣告整个许可协议无效。",
      "但书允许的挑战对象主要是 title/ownership（权属），且须限于特定争议，且前段整体禁止仍然有效。",
      "However, notwithstanding the above 引出一个有限例外，限于涉及被许可方权利范围的侵权或合同争议，而非全面取消不质疑义务。",
      "本句讨论被许可方何时“可以自由挑战”，未给被许可方设定协助举证义务。"
    ],
    "summaryZh": "不质疑条款的限制范围与例外场景须结合对价关系和争议标的一并判断。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 15,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 15,
      "paraIndex": 0,
      "sectionLabel": "Section 3.03",
      "heading": "No Challenge",
      "locator": "C004#s15p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA045",
    "type": "logic",
    "category": "雇佣与高管",
    "tags": [
      "COBRA",
      "in lieu of",
      "provided that"
    ],
    "prompt": "关于COBRA保费支付与现金替代但书（proviso）的触发逻辑，哪项准确？",
    "sentence": "(iii) So long as Executive is eligible, and so long as Executive remains eligible, for and upon his timely election of coverage under the Consolidated Omnibus Budget Reconciliation Act of 1985, or, if applicable, state or local insurance laws (“ COBRA ”), Employer will continue to pay, directly to the healthcare provider when due, Employer’s portion of the medical, vision and dental coverage premiums (and Executive will be responsible for Executive’s portion) for a period of twelve (12) months after the effective date of Executive’s termination (the “ COBRA Payment Period ”); provided that, if at any time Employer determines, in its sole discretion, that the payment of the COBRA premiums would result in a violation of the nondiscrimination rules of Section 105(h)(2) of the Code or any statute or regulation of similar effect (including but not limited to the 2010 Patient Protection and Affordable Care Act, as amended by the 2010 Health Care and Education Reconciliation Act), then in lieu of providing the COBRA premiums for the remainder of the COBRA Payment Period, Employer will instead pay Executive on the first day of each month of the remainder of the COBRA Payment Period, a fully taxable cash payment equal to the COBRA premiums for that month, subject to applicable tax withholdings, for the remainder of the COBRA Payment Period; and",
    "target": "",
    "options": [
      "高管未按期选择COBRA保障时，雇主仍须强制为其购买同等保险并垫付保费",
      "若保费引发非歧视违规，雇主改为以不计税免税福利形式继续提供保险",
      "若雇主酌情认定支付COBRA保费会违反税法非歧视规则，剩余期间改为每月支付等额应税现金替代",
      "一旦高管离职满六个月，公司即永久停止支付任何医疗保险相关款项"
    ],
    "answer": 2,
    "explanations": [
      "雇主持续支付保费的前提条件是高保持参保资格并在规定时间内主动选择参加延续保险计划。",
      "触发例外后的替代方案是金额相等但须全额纳税的现金补贴，而不是继续提供免税性质的医疗福利。",
      "provided that 后设置了一个触发条件（保费导致违反第105(h)(2)条等反歧视规定），法律后果是 in lieu of（以现金替代保费）。",
      "原文持续期为12个月，且触发条件是非歧视税法违规而非时间过半。"
    ],
    "summaryZh": "员工福利续保条款常以防税法的非歧视违规作为切换为应税现金补贴的触发器。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 10,
      "paraIndex": 4
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 10,
      "paraIndex": 4,
      "sectionLabel": "Section 3.2",
      "heading": "",
      "locator": "C002#s10p4"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA046",
    "type": "logic",
    "category": "咨询服务",
    "tags": [
      "confidentiality",
      "trade secret",
      "Notwithstanding"
    ],
    "prompt": "关于普通保密信息与商业秘密保护期限差异的理解，哪项准确？",
    "sentence": "Notwithstanding the foregoing, any Confidential Information that qualifies as a “trade secret” under applicable law shall remain subject to obligations of confidentiality for so long as such information retains its status as a trade secret.",
    "target": "",
    "options": [
      "商业秘密只有在书面登记备案后才能享受超出三年的保护",
      "一般保密义务终止后持续三年或信息提前不再保密（取较早者），但商业秘密在其保持秘密地位期间持续受保护",
      "三年期限是从本协议生效日开始起算，而非从终止日开始",
      "所有保密信息（包括商业秘密）在协议终止三年后一律不再保密"
    ],
    "answer": 1,
    "explanations": [
      "原文以信息依法构成商业秘密并保持其秘密地位为标准，并未设定必须经过行政登记备案才能延长保护的条件。",
      "前句用 whichever is earlier 设定双重截止点，后句 Notwithstanding 但书为商业秘密设定不受三年期限制的特殊保护。",
      "原文明确写明三年期限从咨询协议终止之日起算，而不是从协议最初生效日或签署日往前倒推起算。",
      "忽视了后句 Notwithstanding the foregoing 对商业秘密作出的无限期优先保护规定。"
    ],
    "summaryZh": "保密期限条款普遍采用“固定年限一般保护 + 商业秘密状态存续例外”的双层结构。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 6,
      "paraIndex": 4
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 6,
      "paraIndex": 4,
      "sectionLabel": "Section 6",
      "heading": "Confidentiality",
      "locator": "C003#s6p4"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA047",
    "type": "synonym",
    "category": "知识产权许可",
    "tags": [
      "indemnify",
      "hold harmless"
    ],
    "prompt": "句中横线处填入哪个动词，与 defend 和 hold harmless 构成标准法律搭配？",
    "sentence": "(a) Parent (the “ Indemnifying Parent Party ”) shall ______, defend, and hold harmless SpinCo Licensee and its Affiliates and its and their officers, directors, employees, agents, successors, and assigns (collectively, “ Indemnified SpinCo Parties ”) from and against any and all Losses arising out of, relating to, or resulting from (a) breach of this IP License Agreement by Parent or its Affiliates; or (b) use of the Licensed IP by or on behalf of the Indemnifying Parent Party or its Affiliates or sublicensees after the Effective Date.",
    "target": "",
    "options": [
      "reimburse",
      "reward",
      "indemnify",
      "compensate"
    ],
    "answer": 2,
    "explanations": [
      "reimburse 仅指报销已经垫付的具体开支，不能涵盖主动抗辩与抵御索赔的整体保护。",
      "reward 意为奖励报酬，与保护受偿方免受第三方索赔损失的法律义务无关。",
      "indemnify, defend, and hold harmless 是英美合同赔偿义务的标准三件套搭配，意为赔偿损失、代为抗辩并使其免受损害。",
      "compensate 侧重对损失或劳动的一般补偿，不构成与 defend、hold harmless 并列的标准赔偿三件套术语。"
    ],
    "summaryZh": "indemnify, defend, and hold harmless 是赔偿条款的固定三连动词结构，indemnify 意为赔偿并使免受损失。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 32,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 32,
      "paraIndex": 0,
      "sectionLabel": "Section 8.01",
      "heading": "Indemnification",
      "locator": "C004#s32p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA048",
    "type": "synonym",
    "category": "雇佣与高管",
    "tags": [
      "reimburse",
      "expenses"
    ],
    "prompt": "句中横线处最恰当表示“凭据报销员工已发生费用”的动词是？",
    "sentence": "Employer will promptly ______ Executive for expenses he reasonably incurs in connection with the performance of his duties (including business travel and entertainment expenses), in accordance with Employer’s standard expense reimbursement policy, as the same may be modified by Employer from time to time; provided, however, that Executive has provided Employer with documentation of such expenses in accordance with the Employer’s expense reimbursement policies and applicable tax requirements.",
    "target": "",
    "options": [
      "endow",
      "indemnify",
      "reward",
      "reimburse"
    ],
    "answer": 3,
    "explanations": [
      "endow 意为捐赠或赋予基金，常用于设立基金或天赋才能语境，与费用报销完全不相关。",
      "indemnify 针对第三方索赔或损害赔偿责任提供赔偿，而非报销员工差旅招待等日常履职费用。",
      "reward 是基于奖励目的支付报酬，而本句是凭据返还员工已垫付的成本。",
      "本词在此指报销员工为履职垫付的实际费用，与后文费用报销政策形成直接呼应，是财务报销的准确用语。"
    ],
    "summaryZh": "reimburse 强调偿还已垫付的具体费用，区别于 indemnity（赔偿损害）与 salary（报酬）。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 7,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 7,
      "paraIndex": 1,
      "sectionLabel": "Section 2.3",
      "heading": "Executive Benefits",
      "locator": "C002#s7p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA049",
    "type": "synonym",
    "category": "股权激励",
    "tags": [
      "supersede",
      "entire agreement"
    ],
    "prompt": "句中横线处最恰当表达“取代此前全部口头和书面协议”的动词是？",
    "sentence": "This Award Agreement and the Plan together constitute the entire agreement and ______ all prior understandings and agreements, written or oral, of the parties hereto with respect to the subject matter hereof.",
    "target": "",
    "options": [
      "amend",
      "survive",
      "supersede",
      "execute"
    ],
    "answer": 2,
    "explanations": [
      "amend 仅修改部分条款但保留旧协议整体，而本句是将 prior agreements 全部取代。",
      "survive 意为继续存续有效，若填入会表示旧协议与新协议并存，违背整合条款本意。",
      "supersede 在完整协议条款中指新协议取代并在效力上替代此前的所有谅解与协议。",
      "execute 意为签署或执行合同，不能表达替代在先协议的法律效果。"
    ],
    "summaryZh": "supersede 是完整协议（entire agreement）条款的标志性动词，表示取代在先约定。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 16,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 16,
      "paraIndex": 0,
      "sectionLabel": "Section 16",
      "heading": "Entire Agreement",
      "locator": "C001#s16p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA050",
    "type": "synonym",
    "category": "咨询服务",
    "tags": [
      "assign",
      "license",
      "delegate"
    ],
    "prompt": "句中横线处最恰当表达“将工作成果全部权利转让给公司”的动词是？",
    "sentence": "All Work Product shall be considered “work made for hire” for the Company and Consultant irrevocably ______ and transfers to the Company all right, title and interest it may have in such Work Product.",
    "target": "",
    "options": [
      "licenses",
      "waives",
      "assigns",
      "delegates"
    ],
    "answer": 2,
    "explanations": [
      "license 是许可他人使用而保留所有权，句中明确转移 all right, title and interest（全部权利、所有权与利益），范围远超许可。",
      "waive 是放弃权利使其消灭，而本句是把权利转移给公司而非让权利消灭。",
      "该动词在知识产权条款中专指权利所有权的转让，与后文一并转移全部权利、所有权和利益的范围完全匹配。",
      "delegate 通常指委托他人代行职责或义务（delegation of duties），不用于转移权利所有权归属。"
    ],
    "summaryZh": "assign 针对权利转让，与 delegate（义务委托）、license（许可使用）有明确法律界限。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 7,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 7,
      "paraIndex": 2,
      "sectionLabel": "Section 7",
      "heading": "Ownership of Information",
      "locator": "C003#s7p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA051",
    "type": "synonym",
    "category": "知识产权许可",
    "tags": [
      "reservation of rights",
      "licensed"
    ],
    "prompt": "句中横线处最恰当表达“未授予权利由许可方自行保留”的动词是？",
    "sentence": "All rights not expressly granted by a Party hereunder are ______ by such Party.",
    "target": "",
    "options": [
      "reserved",
      "licensed",
      "assigned",
      "waived"
    ],
    "answer": 0,
    "explanations": [
      "reservation of rights（权利保留）条款标准表述：未明确授予的权利由授予方保留（reserved）。",
      "已经许可他人使用的含义与本句所述尚未明示授予出去的前提自相矛盾，不能同时成立。",
      "assigned 意为转让给接收方，本句恰恰是说没给出去的权利仍留在原权利人手中。",
      "waived 意为放弃，若填入会变成未授予的权利反而被放弃，逻辑正好相反。"
    ],
    "summaryZh": "权利保留条款（Reservation of Rights）固定表述为未明示授予的权利由授予方 reserved。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 6,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 6,
      "paraIndex": 0,
      "sectionLabel": "Section 2.04",
      "heading": "Reservation of Rights",
      "locator": "C004#s6p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA052",
    "type": "synonym",
    "category": "股权激励",
    "tags": [
      "prevail",
      "conflict"
    ],
    "prompt": "句中横线处最恰当表示“冲突时优先适用”的动词是？",
    "sentence": "To the extent that the terms of this Award Agreement and any Company recoupment policy conflict, the terms of the recoupment policy shall ______.",
    "target": "",
    "options": [
      "recede",
      "expire",
      "prevail",
      "cease"
    ],
    "answer": 2,
    "explanations": [
      "后退退去属于描述位置或趋势的日常动词，不具备在法律冲突条款中表示规范优先适用的含义。",
      "expire 指期限届满而失效，此处处理的是规范冲突而非时间到期问题。",
      "prevail 在冲突规则条款中意为“优先适用、占优势”，指协议条款与公司追回政策冲突时以追回政策为准。",
      "cease 意为停止生效，与条文明言追回政策条款优先适用的结论相反。"
    ],
    "summaryZh": "当两份文件条款冲突时，规定某一方 prevail 即赋予其优先适用效力。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 9,
      "paraIndex": 4
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 9,
      "paraIndex": 4,
      "sectionLabel": "Section 9",
      "heading": "Recoupment",
      "locator": "C001#s9p4"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA053",
    "type": "synonym",
    "category": "咨询服务",
    "tags": [
      "null and void",
      "voidable"
    ],
    "prompt": "句中横线处最恰当表达“协议自始无效、不具任何效力”的法律短语是？",
    "sentence": "For the avoidance of doubt, if Consultant does not enter into the Release Agreement, Consultant will not receive any of the pay or benefits set forth in this Consulting Agreement, and this Consulting Agreement will be ______ and of no further force and effect.",
    "target": "",
    "options": [
      "unenforceable",
      "voidable",
      "revocable",
      "null and void"
    ],
    "answer": 3,
    "explanations": [
      "unenforceable 仅指在诉讼上不可强制执行，不必然等于合同自始自始不产生任何效力。",
      "voidable 指“可撤销的”，即在被依法撤销前合同仍属有效，不等于自始无效。",
      "revocable 指有权单方撤销的（如可撤销授权），与宣告自始无效的严厉后果不同。",
      "该固定短语表示自始无效且不具有法律效力，与句末关于不再具有任何法律约束力与效力的表述完全对应。"
    ],
    "summaryZh": "null and void 表示绝对自始无效，区别于可撤销（voidable）与不可执行（unenforceable）。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 5,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 5,
      "paraIndex": 0,
      "sectionLabel": "Section 5",
      "heading": "Termination",
      "locator": "C003#s5p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA054",
    "type": "collocation",
    "category": "股权激励",
    "tags": [
      "condition precedent",
      "settlement"
    ],
    "prompt": "句中横线处最恰当的法律固定搭配（与后文 that 从句结合）是？",
    "sentence": "The Company’s obligation to deliver Shares or otherwise settle vested RSUs is subject to the ______ that the Participant or other person entitled under the Plan to receive any Shares with respect to the vested RSUs deliver to the Company any representations or other documents or assurances required pursuant to Section 13(c) of the Plan.",
    "target": "",
    "options": [
      "statute of limitations",
      "condition precedent",
      "subsequent condition",
      "permissive proviso"
    ],
    "answer": 1,
    "explanations": [
      "诉讼时效是指权利人可以向法院请求保护的法定期间，绝不是公司交付股份义务的先决前提条件。",
      "condition precedent 是合同法固定术语“先决条件”，指交付股份义务须以员工先交付声明文件为前提。",
      "subsequent condition（后决条件）在义务发生之后才触发，而先决条件发生在履行之前，法律时序不符。",
      "permissive proviso 指许可性但书，本条要求必须交付文件方可发股，属强制前提而非许可。"
    ],
    "summaryZh": "condition precedent 指合同履行的先决条件，是英美合同条件理论的核心术语。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 7,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 7,
      "paraIndex": 0,
      "sectionLabel": "Section 7",
      "heading": "Timing and Manner of Settlement of RSUs",
      "locator": "C001#s7p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA055",
    "type": "collocation",
    "category": "雇佣与高管",
    "tags": [
      "counterparts",
      "Execution"
    ],
    "prompt": "句中横线处填入哪个词与 execute in 构成“分份签署合同”的标准法律搭配？",
    "sentence": "This Employment Agreement may be executed in one or more ______, and by the different parties hereto in separate counterparts, each of which shall be deemed to be an original but all of which taken together shall constitute one and the same agreement (and all signatures need not appear on any one counterpart), and this Employment Agreement shall become effective when one or more counterparts has been signed by each of the parties hereto and delivered to each of the other parties hereto.",
    "target": "",
    "options": [
      "originals",
      "drafts",
      "counterparts",
      "duplicates"
    ],
    "answer": 2,
    "explanations": [
      "original 指正本，一句内说签署在一份或多份“正本”上虽直觉相似，但无法构成 counterparts 的专门合同术语。",
      "drafts 指草稿，合同正式生效依赖的是签署后的正式副本（counterparts）而非草稿。",
      "execute in counterparts 是英美合同“分份签署/副本签署”固定搭配，指多方可在不同副本签字而合为同一协议。",
      "duplicate 强调完全相同的复制品，虽可偶用，但英美合同分签条款标题及固定用语均为 counterparts。"
    ],
    "summaryZh": "execution in counterparts 指当事人分别签署不同副本而共同构成一份有约束力的合同。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 19,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 19,
      "paraIndex": 0,
      "sectionLabel": "Section 5.2",
      "heading": "Execution in Counterparts",
      "locator": "C002#s19p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA056",
    "type": "collocation",
    "category": "咨询服务",
    "tags": [
      "fair market value",
      "consideration"
    ],
    "prompt": "句中横线处与 at 构成“按公允价值”含义的标准搭配是？",
    "sentence": "The Parties further agree that the monthly consulting fee is reasonable and at ______.",
    "target": "",
    "options": [
      "par value",
      "fair market value",
      "book value",
      "liquidation value"
    ],
    "answer": 1,
    "explanations": [
      "par value 指股票票面金额，公司注册资本概念，与顾问月费是否合理公允无关。",
      "at fair market value 是税法与关联交易审查标准搭配，意为“按公平市场价值/公允价值”。",
      "book value 指账面净值，月度咨询服务费定价公允性判断参照的是市场公允价值而非账面价值。",
      "liquidation value 指破产清算折价价值，顾问持续提供服务的月费定价不以清算变现为前提。"
    ],
    "summaryZh": "at fair market value 用于证明交易定价合理、不存在不当利益输送的常用表述。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 2,
      "paraIndex": 3
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 2,
      "paraIndex": 3,
      "sectionLabel": "Section 2",
      "heading": "Consulting Consideration",
      "locator": "C003#s2p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA057",
    "type": "collocation",
    "category": "知识产权许可",
    "tags": [
      "reasonable care",
      "trade secrets"
    ],
    "prompt": "句中横线处与 at least the same standard of care 呼应的最佳搭配是？",
    "sentence": "Without limiting the foregoing, each Licensee shall, and shall ensure that its Affiliates: (i) use at least the same standard of care to protect and safeguard the confidentiality of all Trade Secrets of a Licensor or its Affiliates included in the Licensed IP received by such Licensee or its Affiliates as they use to protect their own Trade Secrets (but no less than ______); and (ii) not use or disclose, or permit to be used or accessed, such licensed Trade Secrets except in accordance with the license granted in Section 2.01 or Section 2.02, as applicable.",
    "target": "",
    "options": [
      "reasonable foreseeability",
      "reasonable doubt",
      "reasonable care",
      "reasonable accommodation"
    ],
    "answer": 2,
    "explanations": [
      "reasonable foreseeability 虽可组成名词短语，但保密标准比较的是 care（注意程度）高低而非可预见性。",
      "reasonable doubt 指刑事证明标准中的“合理怀疑”，用于定罪而非保护商业秘密的谨慎标准。",
      "standard of care（注意标准）与 reasonable care（合理注意/合理谨慎）是侵权与保密义务的核心搭配。",
      "reasonable accommodation 指残障或宗教就业中的“合理便利”，常用于反歧视法而非保密义务。"
    ],
    "summaryZh": "保护商业秘密的注意义务以合理注意（reasonable care）为法定与合同上的底线标准。",
    "sourceRef": {
      "docId": "C004",
      "secIndex": 22,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "知识产权许可",
    "principleSource": {
      "docId": "C004",
      "docTitle": "Intellectual Property Cross-License Agreement (BorgWarner / PHINIA)",
      "secIndex": 22,
      "paraIndex": 0,
      "sectionLabel": "Section 5.01",
      "heading": "Confidentiality",
      "locator": "C004#s22p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA058",
    "type": "collocation",
    "category": "股权激励",
    "tags": [
      "exclusive jurisdiction",
      "Choice of Venue"
    ],
    "prompt": "句中横线处与 submit to 搭配构成“排他司法管辖”的短语是？",
    "sentence": "For purposes of litigating any dispute that arises directly or indirectly from the relationship of the parties evidenced by this grant or this Award Agreement, the parties hereby submit to the ______ of the State of California and agree that such litigation shall be conducted only in the courts of Santa Clara County, California, or the federal courts for the Northern District of California, and no other courts, where this grant is made or to be performed.",
    "target": "",
    "options": [
      "exclusive agency",
      "exclusive jurisdiction",
      "exclusive license",
      "exclusive possession"
    ],
    "answer": 1,
    "explanations": [
      "独家代理权是商业分销或代理授权概念，与本句约定诉讼案件由哪一法院排他管辖毫无关系。",
      "submit to the exclusive jurisdiction of 是排他性司法管辖条款固定搭配，意为接受某法院的专属管辖。",
      "exclusive license 是知识产权“独占许可”，本句处理的是诉讼法院选择而非专利许可。",
      "exclusive possession 指不动产法上的“独占占有”，不能作为法院管辖的对象。"
    ],
    "summaryZh": "exclusive jurisdiction 专指对争议案件的排他审判管辖权，与专属许可或代理不同。",
    "sourceRef": {
      "docId": "C001",
      "secIndex": 19,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "股权激励",
    "principleSource": {
      "docId": "C001",
      "docTitle": "Apple Inc. 2022 Employee Stock Plan — Restricted Stock Unit Award Agreement",
      "secIndex": 19,
      "paraIndex": 0,
      "sectionLabel": "Section 20",
      "heading": "Choice of Venue",
      "locator": "C001#s19p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA059",
    "type": "collocation",
    "category": "雇佣与高管",
    "tags": [
      "injunctive relief",
      "remedies"
    ],
    "prompt": "句中横线处最符合上文“金钱赔偿不充分”逻辑的救济类型搭配是？",
    "sentence": "Executive acknowledges and agrees that (a) Employer will be irreparably injured in the event of a breach by Executive of any of his obligations under this Article 4; (b) monetary damages will not be an adequate remedy for any such breach; and (c) in the event of any such breach, the Employer will be entitled to ______, in addition to any other remedy which it may have, and Executive shall not oppose such injunctive relief based upon the extent of the harm or the adequacy of monetary damages.",
    "target": "",
    "options": [
      "consequential damages",
      "punitive damages",
      "liquidated damages",
      "injunctive relief"
    ],
    "answer": 3,
    "explanations": [
      "consequential damages 指间接或后果性损害赔偿，也是金钱赔偿的一种形式。",
      "punitive damages 指惩罚性赔偿，同样属于金钱损害范畴，不能回应 money damages 不足的问题。",
      "liquidated damages 是约定违约金，属于金钱给付救济，与上句否定金钱赔偿充分性直接冲突。",
      "该搭配意为禁令救济，承接上一句金钱损害赔偿不足以弥补损害的论断，指向非金钱性质的衡平法救济。"
    ],
    "summaryZh": "禁令救济（injunctive relief）是非金钱衡平救济，常用于保密和竞业违约以制止持续侵害。",
    "sourceRef": {
      "docId": "C002",
      "secIndex": 17,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "雇佣与高管",
    "principleSource": {
      "docId": "C002",
      "docTitle": "Employment Agreement (Aclaris Therapeutics, Inc. and Douglas Manion)",
      "secIndex": 17,
      "paraIndex": 0,
      "sectionLabel": "Section 4.2",
      "heading": "Remedies",
      "locator": "C002#s17p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QA060",
    "type": "collocation",
    "category": "咨询服务",
    "tags": [
      "hold in confidence",
      "Confidential Information"
    ],
    "prompt": "句中横线处最恰当表达“对保密信息负有保密义务”的固定搭配是？",
    "sentence": "Consultant shall ______ and shall not, except in the course of performing hereunder, at any time during or after termination of Consultant’s relationship with the Company, (a) directly or indirectly reveal, report, publish, disclose or transfer the Company’s Confidential Information to any person or entity or (b) use any Confidential Information for any purpose other than for the benefit of the Company.",
    "target": "",
    "options": [
      "hold in confidence",
      "hold in trust",
      "hold in reserve",
      "hold in common"
    ],
    "answer": 0,
    "explanations": [
      "hold (information) in confidence 是保密义务固定搭配，意为“对信息予以保密”，与后句不得披露不得外传直接衔接。",
      "hold in trust 指以信托方式持有财产所有权，本句仅要求保密而不转移财产信托权益。",
      "hold in reserve 指留存备用或储备，常用于资金储备或军队预备队，非保密义务用语。",
      "hold in common 指共有某物所有权，与后句保密信息归公司专有所有（exclusive property）的规定矛盾。"
    ],
    "summaryZh": "hold in confidence 是保密条款中与 reveal/disclose 相对的核心义务搭配。",
    "sourceRef": {
      "docId": "C003",
      "secIndex": 6,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "咨询服务",
    "principleSource": {
      "docId": "C003",
      "docTitle": "Consulting Services Agreement (Molson Coors)",
      "secIndex": 6,
      "paraIndex": 2,
      "sectionLabel": "Section 6",
      "heading": "Confidentiality",
      "locator": "C003#s6p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB001",
    "type": "context_meaning",
    "category": "软件许可",
    "tags": [
      "consideration"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "for good and valuable consideration, the receipt of which is hereby acknowledged, Licensor is willing to license the Software and any Software Changes to Licensee; and",
    "target": "consideration",
    "options": [
      "对价（合同交换利益）",
      "预付款（预付价款）",
      "押金（履约担保金）",
      "补偿金（事后赔付）"
    ],
    "answer": 0,
    "explanations": [
      "此处 consideration 为合同法核心术语“对价”，指双方相互交换的法律利益，合同中“good and valuable”是其固定修饰语。",
      "预付款强调在履行前支付的部分价款，本句未涉及支付时间先后，且 receipt acknowledged 是对“对价收讫”的标准表述。",
      "押金是担保债务履行的保证金性质款项，本句说的是许可方授予许可的交换依据，与担保性质无关。",
      "补偿金指损害发生后弥补损失的款项，本句处于鉴于条款中描述许可方愿意授予许可的交换基础，并非事后赔付。"
    ],
    "summaryZh": "consideration 在合同法中表示“对价”，是合同具有法律约束力的基本交换要件，而非补偿金或押金。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 0,
      "paraIndex": 4
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 0,
      "paraIndex": 4,
      "sectionLabel": "Section 导言",
      "heading": "导言与鉴于条款",
      "locator": "C005#s0p4"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB002",
    "type": "context_meaning",
    "category": "软件许可",
    "tags": [
      "execute"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "None of the terms of this Agreement may be amended or otherwise modified except by an instrument in writing executed by Licensor and Licensee.",
    "target": "executed",
    "options": [
      "实际履行完毕",
      "政府登记备案",
      "正式签署（签立）",
      "法院强制执行"
    ],
    "answer": 2,
    "explanations": [
      "本词虽有“履行”义项，但此处宾语是书面法律文件、由双方执行，法律固定用法指“签署”该文件，而非履行合同义务。",
      "登记备案强调向政府机关呈报存档，execute an instrument 在英美合同法中固定指签署和交付法律文件。",
      "executed 与 an instrument in writing（书面文书）搭配表示“签署、签立”该法律文件，合同经双方签署后方可修改条款。",
      "强制执行通常以法院为执行主体、以生效判决为对象，本句宾语是双方签署的“书面文件”，主体为双方当事人。"
    ],
    "summaryZh": "executed 在修饰合同或书面文件时表示“签署、签立”，须与表示履行义务的执行义项区分。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 34,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 34,
      "paraIndex": 0,
      "sectionLabel": "Section 9.1",
      "heading": "完整协议、书面修改、可分割性与标题（含无第三方受益人）",
      "locator": "C005#s34p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB003",
    "type": "context_meaning",
    "category": "软件许可",
    "tags": [
      "estoppel",
      "waiver"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Except as expressly provided herein, Licensor grants no Intellectual Property Rights to Licensee or its Affiliates by implication, estoppel, or otherwise.",
    "target": "estoppel",
    "options": [
      "禁止反言原则",
      "默示许可制度",
      "明示转让规则",
      "权利抛弃制度"
    ],
    "answer": 0,
    "explanations": [
      "estoppel 是英美法重要原则“禁止反言”，指一方先前言行使他人产生合理信赖后，不得再作相反主张，常与 implication 并列。",
      "默示许可在句中已由前面的 by implication 表达，estoppel 与其并列用逗号分隔，不可能指同一概念。",
      "明示转让对应 expressly provided 的正面情形，而本句主句说“不授予权利”，estoppel 也不可能指导示书面转让。",
      "权利抛弃通常用 waiver 或 relinquishment 表示，estoppel 侧重阻止一方否认先前事实或立场，而非主动放弃权利。"
    ],
    "summaryZh": "estoppel 译为“禁止反言”，与默示（implication）并列构成非明示授权情形的排除对象。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 2.2",
      "heading": "所有权保留与权利保留",
      "locator": "C005#s3p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB004",
    "type": "context_meaning",
    "category": "软件许可",
    "tags": [
      "contemplate",
      "Confidential Information"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The Receiving Party will not use any Confidential Information for any purpose other than to carry out the activities contemplated by this Agreement.",
    "target": "contemplated",
    "options": [
      "已经完成的",
      "法律禁止的",
      "预期、拟开展的",
      "明文废止的"
    ],
    "answer": 2,
    "explanations": [
      "contemplate 指向未来的设想与计划，而非已经完成的既成事实，受限于“by this Agreement”的筹划含义。",
      "被法律禁止的活动常用 prohibited 表示，若解释为禁止活动则句意变成“不得用于非禁止活动”，逻辑完全颠倒。",
      "该词在法律文本中意为“预期、设想、筹划”，与后面的协议搭配即指本协议所预期开展的业务活动范围。",
      "废止或废除通常用 abrogate 或 terminate 表达，本句限制信息用途，绝不可能是允许用于协议已废止的活动。"
    ],
    "summaryZh": "contemplate 在法律合同中意为“预期、设想”，activities contemplated 即协议预期开展的活动。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 27,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 27,
      "paraIndex": 0,
      "sectionLabel": "Section 7.1",
      "heading": "保密义务及允许披露范围",
      "locator": "C005#s27p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB005",
    "type": "connector_cloze",
    "category": "软件许可",
    "tags": [
      "subject to",
      "notwithstanding"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______ the terms and conditions of this Agreement, Licensor hereby grants to Licensee and its Affiliates, and Licensee and its Affiliates hereby accept from Licensor, a non-exclusive, nontransferable, royalty-free, fully paid-up license to use both the Software and any Software Changes in executable code form during the Term within the United States.",
    "target": "",
    "options": [
      "Subject to",
      "In lieu of",
      "In addition to",
      "Notwithstanding"
    ],
    "answer": 0,
    "explanations": [
      "Subject to 表示“受……条款和条件的约束/限制”，明确许可的授予附属于协议各项限制条件之下，符合许可条款限定逻辑。",
      "In lieu of 意为“代替……”，填入后表示以合同条款取代许可内容，与后文授予许可的句意完全冲突。",
      "In addition to 表示“除……之外（还）”，用于累加事项，不能表达许可权利受制于合同条款的从属限制关系。",
      "Notwithstanding 意为“尽管……仍然”，引导让步且压倒前述限制，若填入则变成许可不受合同条件约束，颠倒风险分配。"
    ],
    "summaryZh": "subject to 用于表达权利或许可受合同条件限制，与表示让步压倒限制的 notwithstanding 构成经典对立。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section 2.1",
      "heading": "许可授予（非独占、不可转让、免许可费）",
      "locator": "C005#s2p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：2.1 Subject to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB006",
    "type": "connector_cloze",
    "category": "软件许可",
    "tags": [
      "provided that"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Licensee shall not use the Software or Software Changes to offer private label banking services that directly compete with Licensor’s business existing as of the Effective Date; ______ , nothing herein shall prevent Licensee from using the Software or Software Changes in private label banking arrangements in cooperation with Licensor.",
    "target": "",
    "options": [
      "except that",
      "so that",
      "in that",
      "provided that"
    ],
    "answer": 3,
    "explanations": [
      "except that 意为“除了……之外”，强调对主句事实陈述的局部修正，其后通常接具体例外事实而非“本协议不妨碍……”这类但书。",
      "so that 引导目的或结果从句，后接“nothing herein shall prevent...”将变成“禁止竞争以便于此处不阻止……”，目的逻辑不通。",
      "in that 表示“在于、因为”，用于解释原因或限定方面，填入后无法表达紧接禁止条款之后的合作许可但书功能。",
      "provided that 在合同中引导“但书/条件”，此处把限制句从禁止自有品牌竞争平滑过渡到允许与许可方合作开展业务的例外。"
    ],
    "summaryZh": "provided that 在合同义务条款中常引导但书或例外，用于在一般禁止之后划定被允许的具体范围。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 13,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 13,
      "paraIndex": 0,
      "sectionLabel": "Section 4.6",
      "heading": "自有品牌竞争限制及合作但书",
      "locator": "C005#s13p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：provided that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB007",
    "type": "connector_cloze",
    "category": "软件许可",
    "tags": [
      "notwithstanding",
      "terminate"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______ anything to the contrary set forth herein, Licensee may terminate the Agreement at any time, without notice, and without penalty, and for any reason or no reason at all.",
    "target": "",
    "options": [
      "Subject to",
      "Notwithstanding",
      "By virtue of",
      "In lieu of"
    ],
    "answer": 1,
    "explanations": [
      "Subject to 意为“受……约束”，填入后变成被许可方解除权受相反规定限制，恰好与其随时无罚金解除的本意相反。",
      "该短语意为“尽管本协议有任何相反规定”，是压倒前文十年许可期限限制、赋予任意解除权的标志性让步措辞。",
      "By virtue of 表示“凭借、由于……的权力或效力”，后接“任何相反规定”无法构成赋予解除权的依据来源，逻辑不通。",
      "In lieu of 意为“代替”，填入后变成以“相反规定”代替解除权，与后句肯定授予解除权的陈述自相矛盾。"
    ],
    "summaryZh": "Notwithstanding anything to the contrary 是优先适用条款，用于排除协议中其他相反约定的限制。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 21,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 21,
      "paraIndex": 0,
      "sectionLabel": "Section 5.4",
      "heading": "被许可方无理由无罚金随时解除权",
      "locator": "C005#s21p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：5.4 Notwithstanding",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB008",
    "type": "connector_cloze",
    "category": "软件许可",
    "tags": [
      "in the case of",
      "notices"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "All notices and other communications required or permitted under this Agreement shall be effective upon the earlier of actual receipt thereof by the person to whom notice is directed or, ______ notices and communications sent by United States mail, three (3) Business Days after such notice or communication shall have been deposited in the United States mail.",
    "target": "",
    "options": [
      "in lieu of",
      "by virtue of",
      "in the case of",
      "in excess of"
    ],
    "answer": 2,
    "explanations": [
      "in lieu of 意为“代替”，而邮寄方式在这里是与实际收到并列的另一种送达场景，并非用邮寄替代实际收到。",
      "by virtue of 表示“凭借、根据某权力或法律规定”，填入后变成“凭借邮寄通知三日生效”，无法表达按寄送情形区分规则的逻辑。",
      "in the case of 引导特定情形说明，此处精确切入“通过美国邮政寄送”这一特定通知方式，对应后面的特殊三日推定生效规则。",
      "in excess of 意为“超过（数量或金额）”，其后须接数值量词短语，不能接“notices and communications”这一具体事物名词。"
    ],
    "summaryZh": "in the case of 用于引出特定适用情形或例外场景，在通知生效条款中区分不同送达方式的规则。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 42,
      "paraIndex": 26
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 42,
      "paraIndex": 26,
      "sectionLabel": "Section 9.9",
      "heading": "通知方式、送达地址与生效时间",
      "locator": "C005#s42p26"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in the case of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB009",
    "type": "logic",
    "category": "软件许可",
    "tags": [
      "limitation of liability",
      "consequential damages"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "NOTWITHSTANDING ANY FAILURE OF ESSENTIAL PURPOSE OF ANY LIMITED REMEDY OR LIMITATION OF LIABILITY, NEITHER PARTY WILL BE LIABLE TO THE OTHER PARTY FOR CONSEQUENTIAL, PUNITIVE OR EXEMPLARY DAMAGES OF ANY KIND (INCLUDING, WITHOUT LIMITATION, LOST REVENUES OR PROFITS, LOSS OF USE, OR LOSS OF GOODWILL OR REPUTATION) WITH RESPECT TO ANY CLAIMS ARISING FROM OR RELATING TO THIS AGREEMENT OR THE SOFTWARE, WHETHER BASED ON CONTRACT, TORT OR OTHERWISE (INCLUDING NEGLIGENCE AND STRICT LIABILITY), REGARDLESS OF WHETHER SUCH PARTY WAS ADVISED, HAD OTHER REASON TO KNOW, OR IN FACT KNEW OF THE POSSIBILITY THEREOF.",
    "target": "",
    "options": [
      "一方只有在事先未被告知损害可能性时才免责，若已知悉可能性则须赔偿全部间接损失。",
      "双方仅在合同请求权下互免间接损失，若基于侵权或过失起诉则仍可主张惩罚性赔偿。",
      "即使有限救济未能实现基本目的，双方仍互不承担后果性、惩罚性或惩戒性损害赔偿。",
      "只要有限救济未能实现基本目的，受损方即可突破后果性损害赔偿的排除限制。"
    ],
    "answer": 2,
    "explanations": [
      "句末明确不论该方是否被告知、有理由知悉或实际知悉损害可能性均排除责任，该项擅自添加了知情例外。",
      "原句明文写明不论基于合同、侵权还是其他依据，并特别点名包括过失和严格责任在内，请求权基础全覆盖。",
      "句首让步短语明确压倒“基本目的落空”抗辩，即使有限救济失败，责任排除条款依然有效，覆盖三类特定损害。",
      "该选项把 notwithstand 后的“尽管有限救济失败仍排除责任”读成相反的触发条件，属于对让步结构的典型颠倒误读。"
    ],
    "summaryZh": "本条以双重压倒措辞阻断“基本目的落空”与“已知损害风险”两条突破间接损失排除的常见路径。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 26,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 26,
      "paraIndex": 0,
      "sectionLabel": "Section 6.4",
      "heading": "后果性、惩罚性损害赔偿的排除",
      "locator": "C005#s26p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB010",
    "type": "logic",
    "category": "软件许可",
    "tags": [
      "unless",
      "in writing"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Unless otherwise agreed in writing by the parties, Licensor shall not charge, and Licensee shall not be responsible to pay, any additional fees, costs, or expenses for Updates, Upgrades, or other Software Changes made by Licensor.",
    "target": "",
    "options": [
      "双方事后以口头方式达成合意即可收取升级费，一旦许可方实际提供升级服务即产生付款义务。",
      "只要许可方事先单方通知被许可方，即可就重大升级额外收费，仅日常小更新不得收费。",
      "除非双方另有书面约定，许可方不得就更新、升级或其他软件变更额外收费，被许可方也无须支付。",
      "被许可方仅在软件基本功能得到提升时才需支付更新费，单纯的安全补丁修复不得收费。"
    ],
    "answer": 2,
    "explanations": [
      "原文明定 written（书面）形式，排除口头合意；同时明确禁止额外收费，不存在“实际提供服务即产生付费义务”的推定。",
      "原句例外要求双方“书面约定”，并非许可方单方通知即可；且原文不分重大升级与小更新，一概包含在免费范围内。",
      "Unless otherwise agreed in writing 是明确的双方法定例外前提，且并列否定许可方收费权与被许可方付款责任，范围覆盖所有软件变更。",
      "该款并未设置“基本功能提升”才收费的标准，而是将所有 Updates、Upgrades 均纳入免费范围，属于无中生有的分类条件。"
    ],
    "summaryZh": "收费排除条款中的 unless 例外要求“双方书面约定”，单方通知或口头承诺均不能突破免费更新义务。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 5,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 5,
      "paraIndex": 0,
      "sectionLabel": "Section 2.4",
      "heading": "更新与升级（免费与最低功能保障）",
      "locator": "C005#s5p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB011",
    "type": "logic",
    "category": "软件许可",
    "tags": [
      "warranty",
      "merchantability"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Except as otherwise stated in Section 3.1 above, Licensor makes no other warranties with respect to the Software or the Software Changes, including but not limited to warranties of merchantability or fitness for a particular purpose.",
    "target": "",
    "options": [
      "除第 3.1 条明确规定的保证外，许可方不作其他保证，连适销性和特定用途适用性保证也被排除。",
      "许可方不作任何保证，即便第 3.1 条已明确写明的知识产权保证与缺陷修复承诺也一并失效。",
      "许可方仅排除普通法上的默示保证，但成文法或行业惯例下的其他默示保证不受本条影响。",
      "除第 3.1 条外许可方仍默认承担适销性保证，仅排除特定用途适用性这一单项默示保证。"
    ],
    "answer": 0,
    "explanations": [
      "句首除外从句严格保留了第 3.1 条已列明的保证，主句的概括否定再配合举例排除适销性等其他一切默示保证。",
      "句首 Except as otherwise stated in Section 3.1 清楚保留了第 3.1 条项下全部明示保证，并未使 3.1 条保证失效。",
      "makes no other warranties 是不设例外的概括否定，加上 including 列举示例并非限定只有普通法默示保证被排除，解释过窄。",
      "原文明确举例点名适销性保证也在被排除之列，该项恰恰把它保留下来，读反了列举排除范围。"
    ],
    "summaryZh": "保证免责声明中 except 限定除外范围、including but not limited to 防止举例被解释为穷尽列举。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 7,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 7,
      "paraIndex": 0,
      "sectionLabel": "Section 3.2",
      "heading": "其他保证的排除（第 4 条标题并入）",
      "locator": "C005#s7p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB012",
    "type": "logic",
    "category": "软件许可",
    "tags": [
      "unless",
      "Intellectual Property Rights"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "The Parties shall not develop any Intellectual Property Rights that will be deemed jointly owned unless they have agreed, in advance and in a separate writing, that such Intellectual Property Rights will be jointly owned.",
    "target": "",
    "options": [
      "双方只有在合作终止后才能另行约定知识产权归属，开发过程中不得提前约定共同所有。",
      "双方共同开发的知识产权默认归先完成开发的一方所有，除非另一方事先书面提出异议。",
      "双方不得开发会被视为共同所有的知识产权，除非双方事先以单独书面文件约定共同所有。",
      "只要双方事先口头同意共有知识产权，即可共同开发，事后再补签书面文件确认即可。"
    ],
    "answer": 2,
    "explanations": [
      "原文鼓励的是事先（in advance）书面约定以避免共有，而非禁止在开发期间约定，该项把事先条件误读成了禁止时点。",
      "本句并未规定任何“默认归先完成者所有”的归属规则，核心结构是禁止产生共同所有结果，而非设计发明归属优先级。",
      "unless 后接两个累积条件：in advance（事先）和 in a separate writing（单独书面文件），缺一不可地排除默认共有结果。",
      "unless 引导的例外明确要求 in advance and in a separate writing，口头同意且事后补签同时违背了事先性和书面性两项条件。"
    ],
    "summaryZh": "unless 引导的先决例外须完整满足时间与形式双重要件（事先+单独书面），缺一不可。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 15,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 15,
      "paraIndex": 0,
      "sectionLabel": "Section 4.8",
      "heading": "知识产权共同所有的限制",
      "locator": "C005#s15p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB013",
    "type": "synonym",
    "category": "软件许可",
    "tags": [
      "amend",
      "modify"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "None of the terms of this Agreement may be ______ or otherwise modified except by an instrument in writing executed by Licensor and Licensee.",
    "target": "",
    "options": [
      "executed",
      "amended",
      "extended",
      "enforced"
    ],
    "answer": 1,
    "explanations": [
      "executed 虽在同句后半部分修饰书面文件，但表示“签署”，而主语条款不会与修改并列地被“签署”以产生变更效果。",
      "amended 意为“修订、修改（条款内容）”，与后文 or otherwise modified 并列构成合同文本变更的同义强调。",
      "extended 指延长（期限、有效期）或扩展（范围），不能与后面的 modified 形成并列同义，且主语不限于期限。",
      "enforced 意为“强制执行”，本句讨论的是变更条款内容的程序要求，不是要求强制履行既有条款。"
    ],
    "summaryZh": "amended（修改文本）与 modified 构成合同变更固定并列，与 extended（延长）及 enforced（执行）有别。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 34,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 34,
      "paraIndex": 0,
      "sectionLabel": "Section 9.1",
      "heading": "完整协议、书面修改、可分割性与标题（含无第三方受益人）",
      "locator": "C005#s34p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB014",
    "type": "collocation",
    "category": "软件许可",
    "tags": [
      "entire agreement"
    ],
    "prompt": "根据法律英语固定搭配，横线处填入下列哪个表达最恰当？",
    "sentence": "This Agreement (including all exhibits, attachments, and amendments hereto) constitutes the ______ and understanding of the parties as to the subject matter hereof and supersedes and replaces in its entirety any prior discussions or agreements, all of which are merged herein.",
    "target": "",
    "options": [
      "entire agreement",
      "oral agreement",
      "informal arrangement",
      "bilateral promise"
    ],
    "answer": 0,
    "explanations": [
      "完整协议是合同合并条款的标准术语，与后文取代此前一切讨论以及“全部并入本协议”的措辞紧密呼应。",
      "oral agreement 指口头协议，本条恰恰是书面完整协议条款，作用在于排除先前口头或书面协商文件的优先效力。",
      "informal arrangement 意为“非正式安排”，与下文明文取代先前非正式讨论、将一切合并于书面协议的完整协议目的相反。",
      "bilateral promise 指双边允诺，是合同成立的要素描述，不能表达“合并先前全部谈判文件、以本文件为唯一依据”的含义。"
    ],
    "summaryZh": "完整协议（entire agreement）是合同合并条款标准术语，常与取代先前协议及并入本协议的表述同现。",
    "sourceRef": {
      "docId": "C005",
      "secIndex": 34,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "软件许可",
    "principleSource": {
      "docId": "C005",
      "docTitle": "Software License Agreement (Customers Bank / BM Technologies)",
      "secIndex": 34,
      "paraIndex": 0,
      "sectionLabel": "Section 9.1",
      "heading": "完整协议、书面修改、可分割性与标题（含无第三方受益人）",
      "locator": "C005#s34p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB015",
    "type": "context_meaning",
    "category": "主服务协议",
    "tags": [
      "Liabilities",
      "indemnify"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Contractor shall be responsible and liable for and shall release, defend, and indemnify Company Group from and against any and all Liabilities incurred by, in favor of or on behalf of Contractor Group.",
    "target": "Liabilities",
    "options": [
      "劳动合同下的考勤义务",
      "会计账面的应付贷款债务",
      "行政许可项下的申报义务",
      "广义索赔、赔偿与损失责任"
    ],
    "answer": 3,
    "explanations": [
      "考勤或劳务管理义务属于雇员管理事项，与 release, defend and indemnify 的风险兜底结构毫无关联。",
      "该词日常会计义虽可指负债，但此处出现在赔偿担保及第三方索赔语境中，指侵权或合同赔偿责任而非借款。",
      "申报义务是行政合规程序要求，通常用 filing obligations 表述，无法被 indemnify 这一赔偿动词支配。",
      "根据第 1 条定义，Liabilities 涵盖索赔、判决、责任、和解款、损失、费用及人身伤亡等，在此指油田赔偿语境下的广义法律责任与损失。"
    ],
    "summaryZh": "油田 MSA 中大写的 Liabilities 是定义性法律术语，涵盖索赔、和解、损害赔偿与费用而非会计负债。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 7,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 7,
      "paraIndex": 0,
      "sectionLabel": "Section 7",
      "heading": "LIABILITIES AND INDEMNITIES",
      "locator": "C006#s7p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB016",
    "type": "context_meaning",
    "category": "主服务协议",
    "tags": [
      "wear and tear",
      "risk"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Notwithstanding any of the foregoing to the contrary, any damage due to the wear and tear of normal operations will be at Contractor’s risk.",
    "target": "wear and tear",
    "options": [
      "极端腐蚀导致的金属脆断",
      "正常使用产生的自然磨损",
      "井内高压引发的管柱爆裂",
      "故意破坏造成的撕裂伤痕"
    ],
    "answer": 1,
    "explanations": [
      "前句单独把腐蚀磨损交给公司承担，本句转而将正常作业的自然损耗划回承包商，突发腐蚀脆断不在其内。",
      "wear and tear 是固定法律与保险搭配，指设备在正常使用过程中不可避免产生的逐渐损耗和自然磨损，区别于意外事故或过失损坏。",
      "高压爆裂属于突发性灾难事故（blowout/explosion），属于突发物理事件，与长期渐进的 wear and tear 性质不同。",
      "故意破坏英文为 vandalism 或 malicious damage，属于外部人为侵害，并非 wear and tear 的正常使用内涵。"
    ],
    "summaryZh": "wear and tear 指正常作业产生的渐进自然磨损，在保险与设备风险条款中通常区别于突发事故损坏。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 7,
      "paraIndex": 7
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 7,
      "paraIndex": 7,
      "sectionLabel": "Section 7",
      "heading": "LIABILITIES AND INDEMNITIES",
      "locator": "C006#s7p7"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB017",
    "type": "context_meaning",
    "category": "主服务协议",
    "tags": [
      "abandonment",
      "Nuclear Incident"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Contractor shall be entitled to observe at its sole cost, any such recovery or abandonment efforts.",
    "target": "abandonment",
    "options": [
      "各方放弃保险索赔权利的和解",
      "对落井放射源的封存弃置（放弃回收）",
      "公司放弃放射源所有权的公证",
      "承包商主动放弃合同权利的声明"
    ],
    "answer": 1,
    "explanations": [
      "放弃保险索赔权通常用 waiver of subrogation 等表述，与 recovery efforts 并列的只能是现场放射源处置行为。",
      "前文要求公司遵守核监管规则进行回收，并在必要时对卡井放射源进行处置；此处指井下永久封存放射源。",
      "放弃所有权可通过转让或弃置实现，但本段围绕井中落源的技术回收与监管处置展开，而非产权登记的放弃公证。",
      "该词虽有放弃权利的一般义项，但此处与回收作业努力并列，指向现场具体的物理处置工程而非抽象权利。"
    ],
    "summaryZh": "在核放射源落井语境中，abandonment 指无法回收时按规定对放射源进行永久封存弃置的工程处置。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 7,
      "paraIndex": 9
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 7,
      "paraIndex": 9,
      "sectionLabel": "Section 7",
      "heading": "LIABILITIES AND INDEMNITIES",
      "locator": "C006#s7p9"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB018",
    "type": "context_meaning",
    "category": "主服务协议",
    "tags": [
      "collection",
      "attorney fees"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "In the event Contractor employs an attorney for collection of any account, Company agrees to pay reasonable and necessary attorney fees, plus all collection and court costs.",
    "target": "collection",
    "options": [
      "邮件信件的领取接收",
      "税金收入的国库征收",
      "（逾期账款的）催收追收",
      "样品数据的收集整理"
    ],
    "answer": 2,
    "explanations": [
      "信件接收与聘请律师无关，collection 接账户名词 account 作宾语时指收取欠账而非物理领取邮件。",
      "政府征税权属于国家税务机关，私人承包商聘请律师只能进行民事债权追收，不可能进行国库税款征收。",
      "账户催收在商事合同中固定指追收欠款，因此后文紧接聘请律师并承担合理律师费和法院诉讼成本。",
      "数据收集通常用 data collection，且数据整理不会聘请律师追索并产生诉讼费用，与 employs an attorney 的目的不符。"
    ],
    "summaryZh": "collection of account 指逾期应收账款的追收催收，常与律师费及诉讼成本转嫁条款搭配出现。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 12,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 12,
      "paraIndex": 0,
      "sectionLabel": "Section 12",
      "heading": "PRICING AND PAYMENT",
      "locator": "C006#s12p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB019",
    "type": "connector_cloze",
    "category": "主服务协议",
    "tags": [
      "governing law",
      "exclusive of"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "The validity, interpretation and construction of the terms and conditions of this Agreement shall be construed, interpreted and enforced in accordance with the laws of the State of Texas, ______ conflict of laws principles, provided however, any activity performed pursuant to these terms and conditions that is maritime in nature shall be governed by Federal maritime law.",
    "target": "",
    "options": [
      "exclusive of",
      "dependent upon",
      "resulting from",
      "inclusive of"
    ],
    "answer": 0,
    "explanations": [
      "该短语意为“不包括、排除……”，排除冲突法原则是准据法条款中防止法律重定向的标准措辞。",
      "dependent upon 意为“取决于……”，填入后变成合同解释取决于冲突法原则，破坏了准据法条款的确定性功能。",
      "resulting from 表示“源于、产生于”，通常接原因事件，不能说法律的解释“产生于”冲突法原则，搭配逻辑生硬不当。",
      "inclusive of 意为“包括……在内”，填入后变成适用德州法律连同其冲突法原则，与选择单一州实体法排除重定向的立法目的相反。"
    ],
    "summaryZh": "准据法条款惯用 exclusive of 排除冲突法原则，以免法院通过冲突规则转引其他法域法律。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 23,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 23,
      "paraIndex": 0,
      "sectionLabel": "Section 23",
      "heading": "GOVERNING LAW",
      "locator": "C006#s23p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：exclusive of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB020",
    "type": "connector_cloze",
    "category": "主服务协议",
    "tags": [
      "to the extent",
      "indemnity"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Contractor shall be responsible for and shall indemnify the Company Group from and against any and all Liabilities incurred by, in favor of or on behalf of a third party but only ______ such Liabilities are caused by the fault, breach of contract or statute, or negligence of any member of Contractor Group.",
    "target": "",
    "options": [
      "for the purpose",
      "to the extent",
      "in the event",
      "at the time"
    ],
    "answer": 1,
    "explanations": [
      "该目的短语后须接介词宾语或完整引导词，不能直接裸接陈述从句，且“为了过错的目的”语义明显不通。",
      "to the extent (that) 表示“在……范围内/程度上”，此处与 but only 连用将赔偿严格限定于承包商方过错所造成的比例范围。",
      "事件引导词只问某事件是否发生，无法搭配前面的“仅限于”来精确限定按过错比例分担的份额范围。",
      "at the time 表示时间点（在该时刻），填入后变成仅按事故发生时点的责任而非按过错因果范围分担，背离本句程度限定的结构。"
    ],
    "summaryZh": "to the extent that 用于限定责任或义务的比例范围，在按比例过错赔偿条款中不可或缺。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 7,
      "paraIndex": 3
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 7,
      "paraIndex": 3,
      "sectionLabel": "Section 7",
      "heading": "LIABILITIES AND INDEMNITIES",
      "locator": "C006#s7p3"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：to the extent",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB021",
    "type": "connector_cloze",
    "category": "主服务协议",
    "tags": [
      "provided that",
      "confidentiality"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "If the Party (the “Receiving Party”) that is in possession of the confidential information of the other Party (the “Disclosing Party”) is compelled by applicable law, regulation, securities exchange rule, or legal process to disclose the Disclosing Party’s confidential information, then the Receiving Party shall promptly notify the Disclosing Party in writing of such requirement and will cooperate fully, at the Disclosing Party’s cost and expense, with the Disclosing Party’s efforts to seek an appropriate protective order or other confidential protection, ______ the Receiving Party will always comply with its legal obligations.",
    "target": "",
    "options": [
      "in that",
      "even though",
      "provided that",
      "except that"
    ],
    "answer": 2,
    "explanations": [
      "in that 意为“因为、在于”，用于解释原因；遵守法律不是前面通知披露方的原因，而是附加约束条件，不能用因果连接词。",
      "even though 引导让步从句（尽管……），填入后变成“尽管接收方会遵守法律”，把法定义务当成不利例外来让步，逻辑颠倒。",
      "provided that 引导但书/限制性条件，此处为接收方被强制披露时的配合义务设定不可逾越的底线——始终遵守法定义务。",
      "except that 表示“除了……情况外”的对比例外，后面“始终遵守法定义务”并非对前面义务的排除，反而是义务加强。"
    ],
    "summaryZh": "provided that 在保密强制披露条款中用于附加限制条件，确保保密让步不突破法定强制义务。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 15,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 15,
      "paraIndex": 1,
      "sectionLabel": "Section 15",
      "heading": "CONFIDENTIALITY",
      "locator": "C006#s15p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：provided that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB022",
    "type": "connector_cloze",
    "category": "主服务协议",
    "tags": [
      "in the event that",
      "termination"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Fees paid in advance, net of any amount due to Contractor by Customer, will be refunded to Customer on a pro rata basis ______ Services or any portion thereof are terminated for any reason other than non-payment of contracted amounts.",
    "target": "",
    "options": [
      "so that",
      "in the event that",
      "in order that",
      "now that"
    ],
    "answer": 1,
    "explanations": [
      "so that 引导目的或结果从句，填入后变成“预付费退款是为了让服务因任何原因终止”，因果目的完全颠倒。",
      "in the event that 表示“在……发生的情况下、如果”，引导预付费按比例退还的假设触发情形——非因欠款原因而终止服务。",
      "in order that 专门表达积极目的（“为了……”），且主句是被动退款结果而非实施主体行为目的，语法与逻辑均不匹配。",
      "now that 表示“既然”，预设该事实已经发生且为双方确知的既成现实，而本条是在订立合同时对未来不确定终止情形的预先约定。"
    ],
    "summaryZh": "in the event that 引导合同未来不确定事件的触发条件，与表原因既成事实的 now that 严格区分。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 17,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 17,
      "paraIndex": 0,
      "sectionLabel": "Section 17",
      "heading": "TERM OF AGREEMENT",
      "locator": "C006#s17p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in the event that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB023",
    "type": "logic",
    "category": "主服务协议",
    "tags": [
      "limitation of liability",
      "indemnify"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Except for indemnity obligations specifically assumed by Contractor hereunder and for breaches of Articles 10 and 15, Contractor’s Group maximum aggregate liability with respect to, arising from or in connection with this Agreement, whether in contract or tort (including negligence and breach of statutory duty), or otherwise at law or in equity is limited to $5,000,000 and Company will indemnify Contractor Group in excess thereof.",
    "target": "",
    "options": [
      "承包商集团所有赔偿责任（含专门赔偿与第 10、15 条违约）一律以 500 万美元封顶，超出部分由承包商自担。",
      "只要索赔金额未超过 500 万美元公司即免责，一旦超过该额度，全部损失均改由公司独自承担。",
      "承包商集团累计责任以 500 万美元封顶，但专门赔偿义务及违反第 10、15 条不受此限，超额部分由公司赔偿。",
      "500 万美元上限仅约束一般合同违约，侵权过失索赔不受上限约束，但超额部分须由公司先行垫付后追偿。"
    ],
    "answer": 2,
    "explanations": [
      "该项忽略了句首 Except for 的两类例外，把专门赔偿义务和第 10、15 条违约也错误纳入 500 万美元封顶范围，且颠倒了超额赔付方向。",
      "本条是给承包商设定责任上限、超额由公司补给承包商，绝非公司在前 500 万美元内“免责”——原文主语承担责任的是承包商集团。",
      "句首除外短语把明确承担的赔偿义务和违反保密、知产条款排除在封顶之外，末句再规定超额部分由公司赔偿。",
      "原文明确写 whether in contract or tort（无论合同还是侵权），侵权与过失均被纳入上限基础范围，只是被 but 例外排除的除外。"
    ],
    "summaryZh": "责任上限条款的例外（except for）直接决定封顶保护范围，超额由对方回填（indemnify in excess thereof）更是关键。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 7,
      "paraIndex": 16
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 7,
      "paraIndex": 16,
      "sectionLabel": "Section 7",
      "heading": "LIABILITIES AND INDEMNITIES",
      "locator": "C006#s7p16"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB024",
    "type": "logic",
    "category": "主服务协议",
    "tags": [
      "warranty",
      "provided that"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Contractor’s liability concerning defective Services and/or elimination of defective Services shall be limited to their re-performance within thirty (30) days of completion; provided that, Contractor’s liability shall not exceed an amount equal to the cost of the respective defective Services performed.",
    "target": "",
    "options": [
      "缺陷服务一律只能免费重做，若未在 30 天内重做完成，公司可主张全部间接利润损失赔偿。",
      "承包商须在完成后 30 天内退还全部合同服务费，并按缺陷服务成本的双倍支付惩罚性违约金。",
      "重新履行义务的 30 天期限自公司提出书面索赔之日起算，且责任上限为合同总金额的 100%。",
      "缺陷服务的责任限于完成后 30 天内重新履行，且责任总额不超过该缺陷服务的对应成本金额。"
    ],
    "answer": 3,
    "explanations": [
      "责任上限为成本金额且救济限定于重新履行，并未授权受损方主张间接利润损失（第 7(P) 条亦排除间接损失）。",
      "原文明确责任限于“重新履行”（re-performance）而非退还全款，且明确上限等于成本金额，绝无双倍惩罚性赔偿规定。",
      "30 天起算点原文写明 of completion（服务完成之日），而非公司索赔通知日；上限是缺陷服务自身成本而非合同总价。",
      "分号前把责任限定为完成后三十天内重新履行，分号后的但书再加一道金额上限，即不超过缺陷服务对应成本。"
    ],
    "summaryZh": "该保证责任有双重封顶：救济方式限于限期重新履行，赔偿金额又不得超过缺陷服务自身成本。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 8,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 8,
      "paraIndex": 0,
      "sectionLabel": "Section 8",
      "heading": "WARRANTY",
      "locator": "C006#s8p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB025",
    "type": "logic",
    "category": "主服务协议",
    "tags": [
      "provided that",
      "withhold payment"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Company will have the right to withhold payment on any disputed portion of an invoice presented by Contractor for reasonable verification thereof; provided however, should Company exercise a right of withholding, Company shall advise Contractor in writing within twenty (20) days of the date of the invoice of its reasons for withholding.",
    "target": "",
    "options": [
      "公司暂扣争议款项无须说明理由，但暂扣部分须在发票开出后 90 天内自动转为逾期欠款计息。",
      "公司可无条件暂扣整张发票全部金额，只要在发票日后 20 个工作日内口头通知承包商即可。",
      "只要承包商提交发票公司即须全额先付再核实；核实发现问题后只能在 20 天内提起诉讼追讨。",
      "公司有权暂扣有争议部分款项用于合理核实，但若行使暂扣权，须在发票日起 20 天内书面告知理由。"
    ],
    "answer": 3,
    "explanations": [
      "但书明确要求告知暂扣理由，原文并未规定自动转为逾期计息的九十日规则，该款时限混淆了其他条款。",
      "原文仅限暂扣“有争议的部分”（disputed portion）而非整张发票全额，且形式为 in writing（书面）、期限是日历天数而非工作日。",
      "本条正是赋予公司在支付前的“暂扣权”（right to withhold），与必须先全额支付再起诉的逻辑背道而驰。",
      "主句赋予 disputed portion（争议部分）的暂扣权以合理核实，分号后 provided however 附加行使条件：书面理由及二十（20）天期限。"
    ],
    "summaryZh": "付款暂扣权虽被授予买方/委托方，但受“仅限争议部分+限期书面说明理由”的严格但书约束。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 12,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 12,
      "paraIndex": 0,
      "sectionLabel": "Section 12",
      "heading": "PRICING AND PAYMENT",
      "locator": "C006#s12p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB026",
    "type": "logic",
    "category": "主服务协议",
    "tags": [
      "force majeure",
      "negligence"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Neither Party shall be considered in breach of the Agreement (excluding any obligation by Company to pay Contractor for the Services) if prevented from performing by any condition of force majeure which is beyond the control and without the negligence of the Party so affected.",
    "target": "",
    "options": [
      "不可抗力只要超出受影响方控制即可免责，无论其自身是否存在疏忽，付款义务同样中止。",
      "发生不可抗力时双方所有合同义务立即永久免除，仅承包商已完工尾款可保留请求权。",
      "一方因不可抗力不能履约即构成预期违约，但其可向另一方主张约定的违约罚金赔偿。",
      "不可抗力须超出受影响方控制且非因其疏忽才构成免责，且公司支付服务费义务不被排除。"
    ],
    "answer": 3,
    "explanations": [
      "原文明确要求 without the negligence（无疏忽），若因自身疏忽未能防灾不能免责；同时付款义务被括号明文排除在中止范围外。",
      "不可抗力效果是“不被视为违反协议”（shall not be considered in breach），属于暂时阻却违约认定，而非永久免除双方一切义务。",
      "主句开宗明义说发生不可抗力时不构成违约（Neither Party shall be considered in breach），正好与“即构成预期违约”相反。",
      "免责须满足 beyond its control and without the negligence 双重条件，括号内明确将公司付款义务排除在免责之外。"
    ],
    "summaryZh": "不可抗力免责以无过错和不可控为要件，且通过括号例外保留金钱支付义务、通过不构成违约维持合同效力。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 11,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 11,
      "paraIndex": 0,
      "sectionLabel": "Section 11",
      "heading": "FORCE MAJEURE",
      "locator": "C006#s11p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB027",
    "type": "synonym",
    "category": "主服务协议",
    "tags": [
      "construe",
      "severability"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "If any provision (whole or part) of this Agreement shall be held to be invalid, void, or of no effect for any reason, the remainder shall not be affected, and this Agreement shall be ______ as if the invalid provision (in whole or part) did not exist.",
    "target": "",
    "options": [
      "extended",
      "discharged",
      "construed",
      "executed"
    ],
    "answer": 2,
    "explanations": [
      "extended 指延长期限或扩大适用范围，可分割性条款处理的是无效条款剔除后的文义解释，不是延长期限。",
      "discharged 指解除（债务或合同义务），可分割性规则恰恰是要保留其余条款效力，而不是把剩余协议全部解除。",
      "construed 与 interpreted 同义，指法院对合同条款进行法律解释；construed as if 意为“按……来解释（视同不存在）”。",
      "executed 意为“签署”或“执行”，合同剩余部分不会因为某个条款无效而被“签署”，与 as if 虚拟解释结构不合。"
    ],
    "summaryZh": "construe 是法律文本解释专业动词（construed as if 视同……解释），不同于签署、延长或解除。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 20,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 20,
      "paraIndex": 0,
      "sectionLabel": "Section 20",
      "heading": "SEVERABILITY",
      "locator": "C006#s20p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB028",
    "type": "collocation",
    "category": "主服务协议",
    "tags": [
      "due diligence",
      "standard of performance"
    ],
    "prompt": "根据法律英语固定搭配，横线处填入下列哪个表达最恰当？",
    "sentence": "Contractor shall perform the Services designated in any work order accepted by Contractor with ______ and in a good and workmanlike manner to completion, subject, however to Article 11 hereto.",
    "target": "",
    "options": [
      "due diligence",
      "due process",
      "due course",
      "due regard"
    ],
    "answer": 0,
    "explanations": [
      "勤勉搭配是合同履行标准固定术语，意为以应有的审慎态度，常与专业娴熟地履行这一短语连用。",
      "正当程序是宪法与诉讼程序概念，不与介词搭配作服务履行方式的状语，属于概念误植。",
      "固定成语是 in due course（在适当时候、按部就班地），介词用 in 而非 with；with due course 不是法律英语搭配。",
      "due regard 的固定搭配是 with due regard to...（充分顾及……），后面必须带介词 to 及宾语，此处没有 to，句法不完整。"
    ],
    "summaryZh": "with due diligence（以应有勤勉）是服务履约标准固定搭配，注意与 due process / in due course 的介词框架区别。",
    "sourceRef": {
      "docId": "C006",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "主服务协议",
    "principleSource": {
      "docId": "C006",
      "docTitle": "Standard Master Service Agreement (Halliburton U.S. Oilfield Services)",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 3",
      "heading": "STANDARD OF PERFORMANCE ",
      "locator": "C006#s3p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB029",
    "type": "context_meaning",
    "category": "供应与采购",
    "tags": [
      "ab initio",
      "assignment"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Any attempted assignment of this Agreement in contravention of this Section 6.08 shall be null and void ab initio.",
    "target": "ab initio",
    "options": [
      "溯及至法院判决之日",
      "自书面通知送达之日",
      "自合同期满终止之时",
      "自始、从行为开始之时"
    ],
    "answer": 3,
    "explanations": [
      "法院判决之日强调事后裁判时点，ab initio 恰恰相反，否定行为的原始效力，不以法院何时宣判为起算点。",
      "通知送达之日是从外部程序通知才生效的时点概念，与拉丁短语“自始”的溯及原点含义完全不同。",
      "期满终止指向未来某个结束时间点，ab initio 指向起点而非终点，时间方向完全相反。",
      "ab initio 是拉丁法律术语，意为“自始、从一开始”，null and void ab initio 指转让自作出之时起即无效，而非自始有效后中途失效。"
    ],
    "summaryZh": "ab initio 为拉丁法律短语“自始”，与 void 连用表示合同或行为从一开始就不具有法律效力。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 22,
      "paraIndex": 1
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 22,
      "paraIndex": 1,
      "sectionLabel": "Section 6.08",
      "heading": "Assignment",
      "locator": "C007#s22p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB030",
    "type": "context_meaning",
    "category": "供应与采购",
    "tags": [
      "suspend",
      "force majeure"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "If either of the Parties is rendered unable, wholly or in part, by a Force Majeure Event to perform or comply with any obligation or condition of this Agreement, then the Party so prevented shall not be liable to the other Party for the resulting failure to carry out its obligations hereunder and any such obligations, so far as may be necessary, shall be suspended during the period of such prevention, and such Party shall not be liable for any alleged loss or damages resulting from such failure to perform, in each case, only if such Party is in compliance with the terms and conditions of Section 5.02(b) .",
    "target": "suspended",
    "options": [
      "永久解除并消灭义务",
      "转让第三方代为履行",
      "经修改后降低履行标准",
      "暂时中止履行（效力暂停）"
    ],
    "answer": 3,
    "explanations": [
      "永久解除通常用 discharged 或 terminated，suspended 明确带有暂时性、期间性，与后句不可抗力持续期限直接对应。",
      "代为履行是委托第三人替代履行义务，主语 obligations 只能“被中止/暂停”，不能被 suspension 解释为转包给第三方。",
      "降低履行标准属于合同变更内容范畴，本条只说未履行方在妨碍期间不就未履约担责，并未修改合同义务本身的质量标准。",
      "本词与后文“在受妨碍期间内”的时间限定呼应，指不可抗力持续期间义务暂时中止履行，事件结束后即恢复。"
    ],
    "summaryZh": "合同义务被 suspended 指暂时中止履行而非解除消灭，障碍消除后通常应恢复履行。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 14,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 14,
      "paraIndex": 0,
      "sectionLabel": "Section 5.02",
      "heading": "Force Majeure",
      "locator": "C007#s14p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB031",
    "type": "context_meaning",
    "category": "供应与采购",
    "tags": [
      "waive",
      "waiver"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The failure of any Party to require strict performance by the other Party of any provision in this Agreement will not waive or diminish that Party’s right to demand strict performance thereafter of that or any other provision hereof.",
    "target": "waive",
    "options": [
      "转让既有合同权利",
      "推迟合同生效日期",
      "减轻违约赔偿数额",
      "放弃既有合同权利"
    ],
    "answer": 3,
    "explanations": [
      "权利转让用 assign 或 transfer，waive 是使权利消灭或不再主张，受让方不会从 waiver 中获得任何权利。",
      "推迟生效日期通常用 postpone 或 defer，宾语一般接时间或日期，而不是直接接表示权利抽象概念的宾语。",
      "减轻赔偿数额在侵权法中用 reduce damages 表达，waive 强调对权利本身的放弃而非裁量减少赔偿数目。",
      "waive 在法律文本中核心义项为“（自愿）放弃权利”，本句是不弃权条款：未坚持严格履约不等于放弃今后要求严格履约的权利。"
    ],
    "summaryZh": "waive 表示放弃权利，no waiver 条款的核心是防止沉默或未立即追责被视为放弃后续权利。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 25,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 25,
      "paraIndex": 0,
      "sectionLabel": "Section 6.11",
      "heading": "Waivers and Consents",
      "locator": "C007#s25p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB032",
    "type": "context_meaning",
    "category": "供应与采购",
    "tags": [
      "survive",
      "termination"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The following provisions shall survive the termination or expiration of this Agreement pursuant to Section 1.02 : Article III (with respect to payment obligations arising prior to the termination or expiration of this Agreement), Section 4.02 , Section 4.03 , Article VI (except with respect to Section 6.09 ) and Article VII .",
    "target": "survive",
    "options": [
      "比他人活得更长久",
      "竞争中胜出超过对手",
      "灾害后生理存活下来",
      "终止后继续有效存续"
    ],
    "answer": 3,
    "explanations": [
      "寿命比他人长久多用于遗产继承语境下比较自然人生存先后，条款与条款之间不存在寿命长短比较。",
      "竞争胜出虽可用 survive 比喻，但此处后文紧跟 termination or expiration（协议终止或期满），明确限定为时间效力延续。",
      "灾害后生理存活虽为 survive 日常本义，但此处施事与受事均为合同条文（provisions），不能发生生理意义上的存活。",
      "survive 在合同条款中指“（协议期满或终止后）继续有效存续”，下句主语为各合同条款而非自然人或生物，法律语境唯一明确。"
    ],
    "summaryZh": "survival clause（存续条款）中的 survive 指合同部分条款在终止或期满后仍保持法律效力。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 18,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 18,
      "paraIndex": 0,
      "sectionLabel": "Section 6.04",
      "heading": "Survival",
      "locator": "C007#s18p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB033",
    "type": "connector_cloze",
    "category": "供应与采购",
    "tags": [
      "in the event that"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Notwithstanding the foregoing, ______ the Buyer requests the negotiation of a Supply Agreement under this Agreement and the Agent is unable to fulfill such request, the Agent will give prompt written notice to the Buyer of such inability, and following such notice, Buyer will be allowed to engage other third-party agents in the negotiation of a supply agreement for such request.",
    "target": "",
    "options": [
      "now that",
      "in order that",
      "in the event that",
      "so that"
    ],
    "answer": 2,
    "explanations": [
      "now that 表“既然”，暗示事实已经发生并被双方确认，此处描述合同履行中尚未确定的未来假设触发场景，时态预设不符。",
      "in order that 引导目的从句（“为了……”），填入后变成代理人“为了无法完成请求而发出通知”，目的逻辑荒谬。",
      "in the event that 引导假设性触发情形，准确描述买方提出请求且代理人无法完成这一具体事件发生后的处理程序。",
      "so that 表结果或目的，后句说代理人发出通知是买方获准另聘代理人的前提步骤，不是该事件发生的结果。"
    ],
    "summaryZh": "in the event that 引导合同中的具体触发事件，区别于表目的（in order that）与表结果（so that）的连接词。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section 1.03",
      "heading": "Exclusivity",
      "locator": "C007#s2p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in the event that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB034",
    "type": "connector_cloze",
    "category": "供应与采购",
    "tags": [
      "provided that",
      "Confidential Information"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Furthermore, notwithstanding the foregoing, either Party may disclose the Confidential Information of the other Party in order to comply with applicable law, or in response to any summons, subpoena or other legal process or formal or informal investigative demand issued to such Party in the course of any litigation, investigation or administrative proceeding; ______, such Party (to the extent legally permitted) shall provide the other Party with prompt prior written notice of such requirement, and, to the extent reasonably practicable, cooperate with the other Party (at such other Party’s expense) to obtain a protective order or similar remedy to cause such Confidential Information not to be disclosed.",
    "target": "",
    "options": [
      "in that",
      "provided that",
      "so that",
      "except that"
    ],
    "answer": 1,
    "explanations": [
      "in that 表示“因为、在于”，披露方提供事先通知不是法律允许披露的原因，而是行使披露权须遵循的程序限制。",
      "provided that 引导但书条件，要求披露方在行使强制披露权利时必须满足事先通知和配合取得保护令等附带约束。",
      "so that 引导目的从句，若解释为“披露保密信息以便让对方取得保护令”，把披露目的与限制披露的保护机制混淆。",
      "except that 表示对前句陈述的事实修正，而这里是在前句授予披露权之后叠加披露方必须履行的义务条件。"
    ],
    "summaryZh": "provided that 常接在法律许可或授权之后，规定权利行使方须遵守的附带义务和条件限制。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 21,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 21,
      "paraIndex": 1,
      "sectionLabel": "Section 6.07",
      "heading": "Confidentiality",
      "locator": "C007#s21p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：provided that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB035",
    "type": "connector_cloze",
    "category": "供应与采购",
    "tags": [
      "notwithstanding",
      "governing law"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "This Agreement shall be governed by and interpreted according to laws of the State of Delaware, United States of America, ______ the residence or principal place of business of either Party, the place where this Agreement may be executed by either Party or the provisions of any jurisdiction’s conflict-of-laws principles, provided , however , that each Supply Agreement shall be governed by the governing law set forth in such Supply Agreement.",
    "target": "",
    "options": [
      "notwithstanding",
      "pursuant to",
      "in lieu of",
      "in addition to"
    ],
    "answer": 0,
    "explanations": [
      "notwithstanding 在此意为“尽管、不受……影响”，排除一方住所地、签约地及冲突法原则对本协议准据法选择的干扰。",
      "pursuant to 意为“依据……”，若填入则变成“依据一方住所地法律选择特拉华法”，削弱了排除住所地影响的明确意图。",
      "in lieu of 意为“代替”，此处不能说“代替住所地而选择特拉华法”，因为住所地本来就不是被指定适用的法律本身。",
      "in addition to 表示“除……之外还”，住所地与签约地在准据法选择中是被排除的干扰因素，不能与适用法律相叠加。"
    ],
    "summaryZh": "准据法条款中的 notwithstanding 用于排除住所地、签署地等连接因素的干扰，强化选法确定性。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 19,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 19,
      "paraIndex": 0,
      "sectionLabel": "Section 6.05",
      "heading": "Applicable Law",
      "locator": "C007#s19p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：notwithstanding",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB036",
    "type": "logic",
    "category": "供应与采购",
    "tags": [
      "force majeure",
      "only if"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "If either of the Parties is rendered unable, wholly or in part, by a Force Majeure Event to perform or comply with any obligation or condition of this Agreement, then the Party so prevented shall not be liable to the other Party for the resulting failure to carry out its obligations hereunder and any such obligations, so far as may be necessary, shall be suspended during the period of such prevention, and such Party shall not be liable for any alleged loss or damages resulting from such failure to perform, in each case, only if such Party is in compliance with the terms and conditions of Section 5.02(b) .",
    "target": "",
    "options": [
      "只要发生不可抗力事件，未履约方无须发出任何通知即可永久免除后续义务。",
      "不可抗力一旦发生即免除全部合同义务，包括此前已到期的发票货款支付责任。",
      "不可抗力免责以遵守通知和减损条款为前提，且到期应付未结发票款仍须照付。",
      "未履约方仅在履行通知义务后可中止部分义务，已到期发票在事件中止期间暂缓支付。"
    ],
    "answer": 2,
    "explanations": [
      "原句义务中止限于妨碍期间且以遵守 5.02(b) 为前提，并非无须通知即可永久免除，混淆了中止与永久免除。",
      "末句明文规定未结到期发票（due and payable outstanding invoice）仍须付款，不可抗力绝不豁免已经到期的金钱债务。",
      "原文以 only if 把免责与 5.02(b) 条挂钩，并在末句用 Notwithstanding 强调无论是否存在不可抗力，到期应付发票款仍须支付。",
      "末句恰恰规定已到期发票不受不可抗力影响仍须支付，没有“事件中止期间暂缓支付已到期发票”的宽限。"
    ],
    "summaryZh": "不可抗力条款的典型双层限定：程序合规是免责前提，且已到期金钱给付义务原则上不被豁免。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 14,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 14,
      "paraIndex": 0,
      "sectionLabel": "Section 5.02",
      "heading": "Force Majeure",
      "locator": "C007#s14p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB037",
    "type": "logic",
    "category": "供应与采购",
    "tags": [
      "exclusivity",
      "Affiliates"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "During the Initial Term, the Buyer shall not, and shall cause its Affiliates (as defined in the Transaction Agreement) (“ Affiliates ”) not to, engage, or permit to be engaged on its behalf, any third party other than the Agent to enter into supply agreements with international suppliers for the purchase of the Product to be imported into the Territory, for the benefit of, or otherwise servicing, the Buyer or its Affiliates.",
    "target": "",
    "options": [
      "初始期限内，买方既不得自行聘请也不得允许关联方聘请代理人以外的第三方订立此类供应协议。",
      "初始期限内仅限制买方自身不得聘请第三方代理，买方关联方不受本条排他义务的任何约束。",
      "在协议整个有效期内，买方及其关联方在任何地区采购任何原材料均不得与国际供应商接触。",
      "只要买方不支付额外费用，其关联方即可自由聘请任何第三方就相同产品与国际供应商签约。"
    ],
    "answer": 0,
    "explanations": [
      "原文采用买方自身不得聘请、并应促使其关联方亦不得聘请的并列结构，通过促使义务将排他限制延伸至关联方。",
      "原文专门把 cause its Affiliates not to 列入买方义务，关联方不仅受限，且买方对关联方违反排他负有合同责任。",
      "限制时间仅限 Initial Term（初始期限），地域仅限 Territory（区域），产品仅限 Product（特定产品），范围三重限定不可扩张。",
      "本条是排他代理（Exclusivity）条款，并未设定“支付额外费用即可豁免”的买断机制，免费另聘恰恰是被禁止的核心行为。"
    ],
    "summaryZh": "排他条款的主体范围常通过“不得自行及促使关联方不得”的措辞扩及集团关联方。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section 1.03",
      "heading": "Exclusivity",
      "locator": "C007#s2p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB038",
    "type": "logic",
    "category": "供应与采购",
    "tags": [
      "governing law",
      "provided that"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "This Agreement shall be governed by and interpreted according to laws of the State of Delaware, United States of America, notwithstanding the residence or principal place of business of either Party, the place where this Agreement may be executed by either Party or the provisions of any jurisdiction’s conflict-of-laws principles, provided , however , that each Supply Agreement shall be governed by the governing law set forth in such Supply Agreement.",
    "target": "",
    "options": [
      "本协议适用买方住所地法律；若任一方主要营业地不在特拉华州，则改适用营业地法律。",
      "本协议适用特拉华州法，且双方冲突法规则可将部分争议引导至其他司法辖区实体法。",
      "本协议适用特拉华州法且排除冲突法，但各供应协议仍受各自载明的准据法管辖。",
      "本协议与所有供应协议统一强制适用特拉华州法，供应协议中的其他法律选择条款无效。"
    ],
    "answer": 2,
    "explanations": [
      "主句用 notwithstanding 明确排除了任何一方住所地和主要营业地的影响，并不因营业地不在特拉华州而改变选法。",
      "原句明文排除冲突法原则（conflict-of-laws principles）的适用，正是为了防止冲突规则把争议重定向到其他司法辖区。",
      "主句确定本协议适用特拉华法并排除冲突法原则，句末 provided, however, that 但书将供应协议切割给各自准据法，逻辑分明。",
      "句末 provided that 但书恰恰允许供应协议适用其自身约定的准据法，并未宣布供应协议中的法律选择条款无效。"
    ],
    "summaryZh": "多层交易合同中主协议准据法可通过 provided that 但书对从属合同作切割安排。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 19,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 19,
      "paraIndex": 0,
      "sectionLabel": "Section 6.05",
      "heading": "Applicable Law",
      "locator": "C007#s19p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB039",
    "type": "synonym",
    "category": "供应与采购",
    "tags": [
      "mitigate",
      "reasonable efforts"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "Furthermore, such Party shall use commercially reasonable efforts to ______ the effects of such Force Majeure Event and to promptly resume the performance of its obligations hereunder.",
    "target": "",
    "options": [
      "mitigate",
      "ignore",
      "eliminate",
      "aggravate"
    ],
    "answer": 0,
    "explanations": [
      "mitigate 在法律语境中专指“减轻、缓解（损失或影响）”，减损义务要求当事人采取合理措施降低不可抗力影响，而非保证消除。",
      "ignore 意为“忽视、无视”，本句要求采取积极措施应对不可抗力影响，忽视后果恰是违约行为。",
      "消除是彻底根除的意思，外部不可抗力往往难以根除，与尽合理努力搭配的减轻影响在程度拿捏上更准确。",
      "aggravate 意为“加重、使恶化”，与商业合理努力和尽快复工的积极减损方向完全相反。"
    ],
    "summaryZh": "mitigate（减轻影响）是减损义务（duty to mitigate）核心动词，强度上弱于彻底消除的 eliminate。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 14,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 14,
      "paraIndex": 1,
      "sectionLabel": "Section 5.02",
      "heading": "Force Majeure",
      "locator": "C007#s14p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB040",
    "type": "collocation",
    "category": "供应与采购",
    "tags": [
      "electronic funds transfer"
    ],
    "prompt": "根据法律英语固定搭配，横线处填入下列哪个表达最恰当？",
    "sentence": "The Buyer shall pay each such invoice received by ______ within thirty (30) calendar days of the date on which such invoice was received.",
    "target": "",
    "options": [
      "electronic funds exchange",
      "electronic data interchange",
      "electronic funds transfer",
      "electronic mail transfer"
    ],
    "answer": 2,
    "explanations": [
      "后一个词容易让人联想到外汇兑换，而银行资金划转的标准术语是转账（transfer）而非兑换（exchange）。",
      "electronic data interchange（EDI）指“电子数据交换”，用于传输标准化商业单证数据本身，不是资金划转支付手段。",
      "electronic funds transfer（EFT）是“电子资金转账”标准金融法律术语，指通过电子网络划转资金支付发票款项。",
      "electronic mail transfer 字面接近“电子邮件传输”，邮件传输的是文件信息，合同付款条款支付货款的标准术语是资金转账。"
    ],
    "summaryZh": "electronic funds transfer（EFT，电子资金转账）是货款与佣金支付方式的固定搭配，注意与 EDI 区分。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 8,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 8,
      "paraIndex": 0,
      "sectionLabel": "Section 3.03",
      "heading": "Invoices",
      "locator": "C007#s8p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB041",
    "type": "collocation",
    "category": "供应与采购",
    "tags": [
      "counterparts"
    ],
    "prompt": "根据法律英语固定搭配，横线处填入下列哪个表达最恰当？",
    "sentence": "This Agreement may be executed in one or more counterparts, each of which shall be deemed an original, but all of which together shall constitute ______ Agreement.",
    "target": "",
    "options": [
      "one or more",
      "one and the same",
      "one by one",
      "one another"
    ],
    "answer": 1,
    "explanations": [
      "one or more 虽在句首修饰 counterparts 出现，但其后要求接复数名词，此处宾语为单数 Agreement，填入后单复数语法错误。",
      "one and the same 是英文法律固定表达，意为“同一个、同一份”，用以强调多份副本合并构成同一法律文件而非各自独立的合同。",
      "one by one 意为“逐一、一个接一个”，不能修饰单数名词 Agreement 表达多副本合为同一契约的含义。",
      "one another 是互代词“彼此”，后面不能直接接名词 Agreement 作定语，语法结构不成立。"
    ],
    "summaryZh": "one and the same 在法律文本中起强调同一性的作用，是副本合并条款（counterparts）的常见搭配。",
    "sourceRef": {
      "docId": "C007",
      "secIndex": 20,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "供应与采购",
    "principleSource": {
      "docId": "C007",
      "docTitle": "Master Purchase Agreement (Argos USA)",
      "secIndex": 20,
      "paraIndex": 0,
      "sectionLabel": "Section 6.06",
      "heading": "Counterparts",
      "locator": "C007#s20p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB042",
    "type": "context_meaning",
    "category": "解除与责任豁免",
    "tags": [
      "discharge",
      "non-dischargeable"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Ingevity agrees and admits that the amounts owed to Georgia-Pacific under this Agreement qualify as non-dischargeable under 11 U.S.C. §§ 523(a)(19)(B)(ii).",
    "target": "non-dischargeable",
    "options": [
      "不可解除冻结的",
      "不可转让给他人的",
      "不可提前清偿的",
      "破产中不可免除清偿的"
    ],
    "answer": 3,
    "explanations": [
      "解除冻结资产在破产语境用 stay relief（解除自动中止），discharge 针对的是人的债务责任消灭，而非财产冻结状态。",
      "不可转让用 non-transferable 或 non-assignable，11 U.S.C. 标题属于美国破产法典，核心议题是债务免责而非债权转让限制。",
      "不可提前清偿用 non-prepayable，破产法第 523 条列举的是不可通过破产程序免除的各类债务，与能否提前还款无关。",
      "discharge 在破产法语境中专指“免除债务人的剩余债务”，non-dischargeable 指该笔债务不适用破产免责，债权人可继续追讨。"
    ],
    "summaryZh": "discharge 在破产法中特指“免除债务”，non-dischargeable 债务即使债务人破产也不能一笔勾销。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 6,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 6,
      "paraIndex": 0,
      "sectionLabel": "Section 6",
      "heading": "Right to Enforce Agreement",
      "locator": "C008#s6p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB043",
    "type": "context_meaning",
    "category": "解除与责任豁免",
    "tags": [
      "liquidated damages",
      "penalty"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The Parties further agree that the Liquidated Damages Payment is not a penalty and represents a reasonable and fair estimate of the damages that will be incurred by Georgia-Pacific upon breach of the Agreement by Ingevity.",
    "target": "penalty",
    "options": [
      "补偿性损害赔偿金",
      "惩罚性罚金（非补偿性）",
      "履约保证金（押金）",
      "行政罚款（公法性质）"
    ],
    "answer": 1,
    "explanations": [
      "合理公平的损害预估正是预定损害赔偿金的性质，两者被否定词对立起来，说明惩罚性款项不是补偿性款项。",
      "penalty 在违约金法理中特指“惩罚性罚金”，英美法院不支持过高惩罚性违约金，故当事人声明 liquidated damages 不是 penalty。",
      "履约保证金或押金是预先缴存用于担保履行的资金（deposit/security），而此处违约赔偿金是在违约发生后支付的预定赔偿额。",
      "行政罚款是行政机关作出的公法制裁，本句主语是平等民事主体之间的合同约定款项，属于私法范畴。"
    ],
    "summaryZh": "合同争议解决条款中 penalty 常指不被法律支持的“惩罚性违约金”，以区别于补偿性的预定损害赔偿。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 3,
      "paraIndex": 3
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 3,
      "paraIndex": 3,
      "sectionLabel": "Section 3",
      "heading": "Missed Payments",
      "locator": "C008#s3p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB044",
    "type": "context_meaning",
    "category": "解除与责任豁免",
    "tags": [
      "compromise",
      "settlement"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The Parties agree that they have entered into this Agreement in compromise of disputed claims to avoid further expense and litigation, and that such compromise is not an admission of liability or wrongdoing by any Party.",
    "target": "compromise",
    "options": [
      "危害损害（危及安全利益）",
      "折中方案（各打五十大板）",
      "共同担保（连带保证责任）",
      "和解妥协（让步了结纠纷）"
    ],
    "answer": 3,
    "explanations": [
      "compromise 日常虽有“损害、危及（声誉/安全）”义项，但宾语若是 claims（索赔）且目的为避免诉讼费用，只能是和解了结。",
      "“各打五十大板”是中文俗语比喻，虽然带折中意味，但法律专业表达应为和解让步，且后半句直接以 not an admission 说明其和解属性。",
      "连带担保责任是合同法上的保证制度概念，与通过让步避免诉讼开支的纠纷解决目的完全无关。",
      "该词在法律和解条款中专指“相互让步了结争议”，与后文的避免进一步费用和诉讼目的直接对应，即争议和解。"
    ],
    "summaryZh": "compromise 在争议解决合同中意为“和解妥协”，双方以让步换和平且不构成责任承认。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 7,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 7,
      "paraIndex": 0,
      "sectionLabel": "Section 7",
      "heading": "No Admission of Liability",
      "locator": "C008#s7p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB045",
    "type": "connector_cloze",
    "category": "解除与责任豁免",
    "tags": [
      "provided that",
      "confidentiality"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Notwithstanding the foregoing, each Party may disclose this Agreement and its terms to its respective lawyers, accountants, or tax preparers, ______ they agree to maintain the confidentiality of such information, or as is otherwise required by law or court or regulatory body.",
    "target": "",
    "options": [
      "provided that",
      "in that",
      "except that",
      "so that"
    ],
    "answer": 0,
    "explanations": [
      "provided that 引导附加条件，允许向律师和会计师披露秘密的前提是“他们同意对该等信息保密”，保密链条不断裂。",
      "in that 表示“在于、因为”，同意保密是获得信息披露的前提条件而非原因理由，逻辑关系不符。",
      "except that 用于对事实命题作除外修正，顾问同意保密是披露方须确保满足的条件，而非对主句事实的例外说明。",
      "so that 引导目的从句，若解释为“向对方顾问披露本协议，以便让他们同意保密”，披露动作变成了促成对方同意的手段，逻辑生硬。"
    ],
    "summaryZh": "向专业顾问披露保密信息时惯用 provided that 设定“对方须同意保密”的附随条件。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 9",
      "heading": "Non-Disparagement and Confidentiality",
      "locator": "C008#s9p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：provided that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB046",
    "type": "connector_cloze",
    "category": "解除与责任豁免",
    "tags": [
      "in the event that",
      "Covenant Not to Sue"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "In addition, ______ the Supply Agreement is not terminated in accordance with this Agreement, this Covenant Not to Sue shall terminate effective immediately.",
    "target": "",
    "options": [
      "in the event that",
      "so that",
      "in order that",
      "now that"
    ],
    "answer": 0,
    "explanations": [
      "in the event that 引导假设发生的情形，准确表达“如果供应协议最终未能依本协议终止”这一触发条件，其后承诺立即失效。",
      "so that 表目的或结果，填入后变成“不提起诉讼以便让供应协议终止”，严重混淆了前后条款的因果方向。",
      "in order that 引导行为主体刻意追求的目的，本句描述协议法律后果自动触发的条件，不存在主体故意追求该结果的目的。",
      "now that 意为“既然”，预设该事实已成定局，此处是双方在签约时对将来是否终止的不确定性安排，不宜用已发生事实预设词。"
    ],
    "summaryZh": "联动失效条款惯用事件触发引导短语，引出导致合同承诺自动失效或终止的具体条件情形。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 5,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 5,
      "paraIndex": 0,
      "sectionLabel": "Section 5",
      "heading": "Covenant Not to Sue",
      "locator": "C008#s5p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in the event that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB047",
    "type": "connector_cloze",
    "category": "解除与责任豁免",
    "tags": [
      "in accordance with",
      "governing law"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "The Agreement shall be construed ______ the laws of the State of Delaware independent of the application of any principles of conflict of or choice of laws.",
    "target": "",
    "options": [
      "in contrast to",
      "in addition to",
      "in response to",
      "in accordance with"
    ],
    "answer": 3,
    "explanations": [
      "in contrast to 意为“与……形成对照”，解释合同与适用法律是依据关系而非对照比较关系。",
      "in addition to 意为“除……之外还”，法律解释依据需要明确唯一来源，说“除法律外还加上法律”不符合准据法指定逻辑。",
      "in response to 意为“作为对……的回应”，通常接外部请求、事件或刺激，不能接 laws（法律）作为合同解释的规范依据。",
      "in accordance with 是准据法条款最标准的连接短语，表示“按照、依据……（法律）进行解释”，与 construed 固定搭配。"
    ],
    "summaryZh": "in accordance with 是合同解释与法律适用条款中表示“依据、按照”的标准搭配。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 16,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 16,
      "paraIndex": 0,
      "sectionLabel": "Section 16",
      "heading": "Construction and Choice of Law",
      "locator": "C008#s16p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in accordance with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB048",
    "type": "connector_cloze",
    "category": "解除与责任豁免",
    "tags": [
      "except",
      "modification"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Neither this Agreement nor any provision of this Agreement may be changed, waived, discharged, or terminated, ______ by a subsequently executed instrument in writing signed by the Party against whom enforcement of the change, waiver, discharge, or termination is sought.",
    "target": "",
    "options": [
      "except",
      "beyond",
      "including",
      "without"
    ],
    "answer": 0,
    "explanations": [
      "except by 引导唯一例外方式，与主句 Neither... nor... may...（任何条款均不得变更）构成完整的“禁止+例外”结构。",
      "beyond 表示“超出……之外”，beyond by 同样介词连用不通；即便改为 beyond a document 也是指超出文件范围，逻辑不通。",
      "including 表示“包括”，若填入则变成“包括由签署书面文件作出”，主句是禁止条款，用 including 会把书面修改也纳入禁止对象。",
      "若填入介词无，后面紧跟方式介词引导的短语会造成两个介词直接叠用的语法错误，句法完全不能成立。"
    ],
    "summaryZh": "except by 与前置否定（Neither/Never/No...）搭配，精确限定唯一被允许的行为方式。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 15,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 15,
      "paraIndex": 0,
      "sectionLabel": "Section 15",
      "heading": "Modification Only in Writing",
      "locator": "C008#s15p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：except",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB049",
    "type": "logic",
    "category": "解除与责任豁免",
    "tags": [
      "liquidated damages",
      "Reinstatement"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "If Ingevity completes the first Installment Payment and fails to make a full and complete second Installment Payment to Georgia-Pacific by October 15, and Georgia-Pacific elects to pursue Reinstatement as a remedy, Ingevity shall pay to Georgia-Pacific a liquidated damages payment in the amount of $25 million (the “ Liquidated Damages Payment ” remedy).",
    "target": "",
    "options": [
      "首期和第二期均未支付时触发该笔违约赔偿金，且该款项将直接抵充第二期应付本金。",
      "须首期已付、第二期未按期足额支付且 GP 选择恢复履行救济时，Ingevity 才须支付约定违约赔偿金。",
      "GP 未选择恢复履行而仅主张利息时，仍可额外获得该笔违约赔偿金，两项救济可自动叠加。",
      "只要第二期分期款未按期付清，无论首期是否支付、GP 选择何种救济，Ingevity 均须立即支付违约赔偿金。"
    ],
    "answer": 1,
    "explanations": [
      "原文设想的恰是首期已付、仅尾款违约的场景，若两期都没付则落在 3(a)/3(b) 救济框架而非本款路径，也无抵充本金规定。",
      "条件从句包含三项累积要件：首期已付清、第二期未按期足额支付，且卖方选择恢复履行救济，三者缺一不可。",
      "原文触发前提是 GP elects to pursue Reinstatement（选择恢复履行），且第 3 条各项救济并非无条件自动叠加。",
      "原文把第二期未付条件明确放在首期已付之后，漏掉首期条件等于擅自扩大了违约赔偿金的触发范围。"
    ],
    "summaryZh": "违约赔偿金条款的 If 复合条件必须逐项核对，遗漏任一前提（如守约方救济选择权）都会导致误读。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 3,
      "paraIndex": 3
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 3,
      "paraIndex": 3,
      "sectionLabel": "Section 3",
      "heading": "Missed Payments",
      "locator": "C008#s3p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB050",
    "type": "logic",
    "category": "解除与责任豁免",
    "tags": [
      "Covenant Not to Sue",
      "termination"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "In addition, in the event that the Supply Agreement is not terminated in accordance with this Agreement, this Covenant Not to Sue shall terminate effective immediately.",
    "target": "",
    "options": [
      "不提起诉讼的承诺永久有效，即使《供应协议》因违约被恢复履行也不再受影响。",
      "《供应协议》未按约终止时一般豁免立即失效，但不提起诉讼承诺须等三十天后才失效。",
      "不提起诉讼的承诺附条件存续：一旦《供应协议》未按本协议约定终止，该禁诉承诺立即失效。",
      "只要《供应协议》暂停履行超过一个月，不提起诉讼承诺便自动终止，无须考察是否终止。"
    ],
    "answer": 2,
    "explanations": [
      "末句正是设定不诉承诺在供应协议未按约终止时立即终止，并非永久不可推翻的绝对承诺。",
      "本句仅针对 Covenant Not to Sue 设定失效后果，并未在此规定一般豁免三十天规则；原文为立即（immediately）而非三十天。",
      "从句设定的触发条件是供应协议未按本协议约定终止，主句对应的法律后果则是禁诉承诺立即失效终止。",
      "触发条件是供应协议“未按本协议约定终止”这一法律状态，而非暂停履行满一个月的时长指标。"
    ],
    "summaryZh": "和解禁诉承诺常与主合同终止状态联动，主合同未按约终止时禁诉承诺自动解除以保护守约方。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 5,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 5,
      "paraIndex": 0,
      "sectionLabel": "Section 5",
      "heading": "Covenant Not to Sue",
      "locator": "C008#s5p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB051",
    "type": "logic",
    "category": "解除与责任豁免",
    "tags": [
      "confidentiality",
      "notice"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "Each Party agrees, to the extent permitted by law, to provide notice to the other Party within 30 days upon receiving notification from a court or other entity purporting to require disclosure of this Agreement or its terms pursuant to court order or otherwise required by law.",
    "target": "",
    "options": [
      "在法律允许范围内，一方收到要求强制披露本协议的法院或机构通知后，应在三十天内通知对方。",
      "收到强制披露要求后，一方可不经通知对方直接拒绝向法院或监管机构提交协议内容。",
      "任何一方在向律师或会计师披露本协议前，均须提前至少三十天书面通知对方并征得同意。",
      "一方只要向政府机关披露了本协议，无论是否在法律允许范围内，均构成对保密义务的违反。"
    ],
    "answer": 0,
    "explanations": [
      "句首限定 to the extent permitted by law（法律允许范围内），核心义务为收到强制披露通知后三十天内告知对方，与原文要素一一对应。",
      "本句要求的是“通知对方”而非“拒绝向机关披露”，且披露义务来自法院命令或法律要求，当事人无权以此拒绝服从。",
      "向律师或会计师披露适用前一句的专业顾问保密承诺例外，三十天通知义务针对的是法院或实体强制披露的通知，适用对象被混淆。",
      "法律或法院强制要求披露在保密条款中属于明示允许的例外，且 to the extent permitted by law 也说明法律允许披露并不构成违约。"
    ],
    "summaryZh": "保密条款的强制披露例外通常附带及时通知对方的程序性义务，但须受“法律允许”前提约束。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 9",
      "heading": "Non-Disparagement and Confidentiality",
      "locator": "C008#s9p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB052",
    "type": "synonym",
    "category": "解除与责任豁免",
    "tags": [
      "admission",
      "liability"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "Nothing in this Agreement is to be construed as, or deemed to be, an ______ by any of the Parties with respect to any claims asserted, or which could have been asserted, under the Supply Agreement.",
    "target": "",
    "options": [
      "permission",
      "impression",
      "submission",
      "admission"
    ],
    "answer": 3,
    "explanations": [
      "permission 意为“许可、准许”，不能说协议不构成对索赔的“许可”，搭配和语义均不通。",
      "impression 意为“印象、感想”，属于主观心理感受，不构成合同法上具有证据效力的责任表示。",
      "submission 指提交（文件、仲裁）或主张，本句空格后是 of 所属关系，承担责任方作出的是 admission（承认）而非 submission。",
      "admission 在法律争议解决语境中固定指“承认（责任、事实或主张）”，本句标题即为 No Admission of Liability（不承认责任）。"
    ],
    "summaryZh": "admission（承认）与 submission（提交/主张）、permission（许可）形近义异，责任承认固定用 admission。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 7,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 7,
      "paraIndex": 0,
      "sectionLabel": "Section 7",
      "heading": "No Admission of Liability",
      "locator": "C008#s7p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB053",
    "type": "synonym",
    "category": "解除与责任豁免",
    "tags": [
      "disparage",
      "confidentiality"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "In further consideration of the payment of the Termination Payment and other valuable consideration stated in this Agreement, the Parties, on behalf of their respective present and former officers, directors, partners, stockholders, employees, representatives, agents, affiliates, predecessors, attorneys, parents, subsidiaries, successors, heirs, insurers and assigns hereby covenant and agree that they will not ______ or otherwise defame or slander the other Party, or its respective subsidiaries, affiliates, successors, assigns, or officers related to this Agreement or the Supply Agreement.",
    "target": "",
    "options": [
      "distribute",
      "disparage",
      "default",
      "disclose"
    ],
    "answer": 1,
    "explanations": [
      "distribute 意为“分发、分销”，不用于描述对他人言论上的攻击性评价，不能与 defame 构成同类并列。",
      "该词意为贬低诋毁他人名誉商誉，与紧随其后的诽谤及口头诋毁构成同义并列，本条小标题也直接点明了这一点。",
      "default 作动词指“违约、未按期履行义务”，不能说“违约另一方”来表达损害名誉的含义，宾语搭配不当。",
      "disclose 意为“披露（信息）”，本句紧接着才进入保密披露主题，此处修饰名誉侵权的并列结构是 disparage，两者不可混同。"
    ],
    "summaryZh": "disparage 指名誉上的贬低诋毁，与 defame/slander 并列；注意与披露信息的 disclose 区分。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 9",
      "heading": "Non-Disparagement and Confidentiality",
      "locator": "C008#s9p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB054",
    "type": "collocation",
    "category": "解除与责任豁免",
    "tags": [
      "force and effect",
      "further assurances"
    ],
    "prompt": "根据法律英语固定搭配，横线处填入下列哪个表达最恰当？",
    "sentence": "Ingevity and Georgia-Pacific agree to cooperate fully and execute any and all further documents and to take all further action that may be necessary or appropriate to give full ______ to this Agreement.",
    "target": "",
    "options": [
      "rights and duties",
      "strength and power",
      "terms and conditions",
      "force and effect"
    ],
    "answer": 3,
    "explanations": [
      "权利与义务搭配的动词通常是尊重或履行，不能说“赋予一份协议完整的权利和义务”，动宾语义搭配不当。",
      "strength and power 泛指“力气与权力”，并非法律文书赋予文件法律效力的标准术语，属于字面直译陷阱。",
      "条款与条件通常搭配履行或执行动词，不能搭配赋予完整效力的固定短语结构，属于搭配不当。",
      "give full force and effect to... 是法律固定搭配，意为“使……具有完全法律效力并得以充分执行”，常见于进一步保证条款。"
    ],
    "summaryZh": "效力固定搭配常与赋予动词连用，构成使合同或文件具有完全法律效力并充分执行的标准法律表达。",
    "sourceRef": {
      "docId": "C008",
      "secIndex": 11,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "解除与责任豁免",
    "principleSource": {
      "docId": "C008",
      "docTitle": "Confidential Termination Agreement and Release (Ingevity)",
      "secIndex": 11,
      "paraIndex": 0,
      "sectionLabel": "Section 11",
      "heading": "Further Assurances",
      "locator": "C008#s11p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB055",
    "type": "context_meaning",
    "category": "和解与争议",
    "tags": [
      "waiver",
      "No Waiver"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The failure of any Party to this Settlement Agreement at any time to enforce any provision of this Settlement Agreement will in no way constitute or be construed as a waiver of such provision or of any other provision hereof, or in any way affect the validity of, or the right thereafter to enforce, each and every provision of this Settlement Agreement.",
    "target": "waiver",
    "options": [
      "合同权利的放弃",
      "债务的本金削减",
      "税款的行政减免",
      "合同义务的推迟"
    ],
    "answer": 0,
    "explanations": [
      "waiver 在此意为“（对合同权利或条款的）放弃、弃权”，本条是典型 No Waiver 条款，禁止把未执行权利解释为放弃权利。",
      "削减债务本金用 reduction of principal，waiver 针对的是抽象权利与条款执行权，与金额本金削减不是同一概念。",
      "税款减免通常用 tax exemption 或 tax relief，本条主语是合同当事人，客体是本和解协议的条款权利，并非税务机关行为。",
      "合同义务推迟履行常用 extension 或 deferral，waiver 是永久放弃对该条款的执行权，而非单纯延迟执行的时间安排。"
    ],
    "summaryZh": "waiver 是合同弃权条款核心词，指权利人对自身权利的放弃，与 release（豁免索赔）及 discharge（解除）不同。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 13,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 13,
      "paraIndex": 0,
      "sectionLabel": "Section 16",
      "heading": "No Waiver for Failure to Enforce",
      "locator": "C012#s13p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB056",
    "type": "context_meaning",
    "category": "和解与争议",
    "tags": [
      "charge",
      "administrative agency"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "It is understood and agreed that the release of claims set forth in this Section 3(a) does not serve to waive any claims, actions, or rights arising under or to enforce the terms of this Settlement Agreement, the Settlement Note, or any claims, actions, or rights that, pursuant to law, cannot be waived or subject to a release of this kind or the right to file a charge with an administrative agency or participate in an agency investigation, provided, however, that the GHS Releasors hereby waive their rights if any to recover any money in connection with a charge or investigation before or by an administrative agency, except as provided in Section 17 below.",
    "target": "charge",
    "options": [
      "向电池充入电能的物理过程",
      "向行政机关提出的申诉或控告",
      "购买商品应付的价格费用",
      "旅馆房间的住宿押金"
    ],
    "answer": 1,
    "explanations": [
      "电池充电是 charge 的物理义项，不能与 file...with an administrative agency（向行政机构正式递交）的公文动作搭配。",
      "向行政机构提交申诉是行政程序固定表达，在劳动与反歧视语境下特指向行政监管机构正式提出的权利控告。",
      "价格费用义项下 charge 是可数名词单指一笔收费，而 file a charge 中 file（提交、备案）固定搭配的是法律文书或指控申诉。",
      "住宿押金通常用 security deposit，旅馆收费也不需要向行政机构正式 file，语境与排除条款中的法定不可放弃权利完全不符。"
    ],
    "summaryZh": "charge 在行政程序搭配 file a charge with an agency 中指正式申诉或控告，是豁免条款常见保留权利。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 1,
      "paraIndex": 3
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 1,
      "paraIndex": 3,
      "sectionLabel": "Section 3",
      "heading": "General Releases of Claims",
      "locator": "C012#s1p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB057",
    "type": "context_meaning",
    "category": "和解与争议",
    "tags": [
      "substantially",
      "execute"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Cardiff will execute and deliver to GHS a promissory note substantially in the form attached hereto as Exhibit 1 (the “Settlement Note” ) no later than 5:00 P.M. U.S. Pacific time on the first business day following the later of either the Effective Date or the date the last Party signs and delivers this Settlement Agreement to the other Party.",
    "target": "substantially",
    "options": [
      "极大地、大幅度地增长",
      "实质上、大体上（基本相符）",
      "坚固地、结实地制作",
      "经济上极有价值地"
    ],
    "answer": 1,
    "explanations": [
      "表示数量程度大增时 substantially 确实可解作“大幅度地”，但此处位于 in the form of（在……形式方面）结构中，限定的是符合程度。",
      "substantially in the form of 是合同起草惯用语，意为“大体上/实质上采用该格式”，允许个别非实质细节调整而不必逐字分毫不差。",
      "坚固结实地制作属于 physical 含义联想，本句修饰的是 promissory note 的“格式（form）”而非本票的纸张材质。",
      "本句并未讨论本票面额的货币价值，而是规定交付票据应当符合附件 1 格式的严格程度，与价值高低无关。"
    ],
    "summaryZh": "substantially in the form of 是格式遵从标准语，表示实质符合附件格式但容许非实质性细节微调。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 0,
      "paraIndex": 6
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 0,
      "paraIndex": 6,
      "sectionLabel": "Section 导言",
      "heading": "导言、鉴于条款与和解基础条款（第 1、2 条：签发和解本票与原证券永久注销）",
      "locator": "C012#s0p6"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB058",
    "type": "context_meaning",
    "category": "和解与争议",
    "tags": [
      "venue",
      "forum selection"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Unless otherwise provided in this Settlement Agreement, the exclusive forum and venue for the resolution of any Controversy (as defined below) shall be the state or federal courts whose jurisdictional territory includes Las Vegas, Nevada.",
    "target": "venue",
    "options": [
      "当事人户籍所在地址",
      "诉讼审判地（地理辖区）",
      "演唱会举办的体育场馆",
      "合同签署仪式的酒店"
    ],
    "answer": 1,
    "explanations": [
      "户籍地址属于当事人属人管辖连接点，而 venue 在本句明确指向法院管辖区域覆盖的地理范围（拉斯维加斯）。",
      "venue 在法律程序语境中与 forum 并列，指“审判地点/审判地”（案件具体由哪个地理辖区的法院审理），区别于场馆日常义。",
      "体育馆或活动场馆是 venue 的商业日常用法，本句谓语为法院管辖区域，其前又并列 exclusive forum（专属法院），司法含义明确。",
      "签署仪式酒店属于 contract execution venue 的非正式字面联想，本条规范的是发生纠纷后由哪里的法院解决，而非签约仪式地点。"
    ],
    "summaryZh": "forum 与 venue 并列时均指审判机构与审判地（地理辖区），venue 强调诉讼在何地的法院审理。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 7,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 7,
      "paraIndex": 0,
      "sectionLabel": "Section 9",
      "heading": "Forum Selection",
      "locator": "C012#s7p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB059",
    "type": "connector_cloze",
    "category": "和解与争议",
    "tags": [
      "to the extent",
      "confidentiality"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Neither Party may disclose the existence of this Settlement Agreement or its contents to anyone, except: (a) to its attorneys, accountants, or licensed tax advisors, provided they agree to keep it confidential, (b) to government authorities, but only ______ necessary or required, (c) as part of a filing or filings with a foreign, federal, or state securities regulatory agency, but only to the extent necessary or required, or (d) to its shareholders, but only to the extent necessary or required.",
    "target": "",
    "options": [
      "in the event",
      "at the time",
      "for the purpose",
      "to the extent"
    ],
    "answer": 3,
    "explanations": [
      "in the event 后接从句通常需 that 或 of 短语，直接裸接形容词短语 necessary 语法不完整，无法表达披露程度的限定。",
      "at the time 用于限定时间点而非披露范围程度，本条四个例外并列的都是控制披露“数量边界”的限定，时间限制不合语境。",
      "该目的短语后面必须接介词宾语或完整的引导从句，不能直接后接形容词短语作宾语，语法结构不完整。",
      "to the extent 与 necessary or required 构成省略关系分句的惯用结构，表示“仅在必要或被要求的限度内”披露，严格限制披露边界。"
    ],
    "summaryZh": "only to the extent necessary or required 是保密例外中最经典的“最小必要披露范围”限定语。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 5",
      "heading": "Confidentiality",
      "locator": "C012#s3p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：to the extent",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB060",
    "type": "connector_cloze",
    "category": "和解与争议",
    "tags": [
      "without regard to",
      "conflict of laws"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "This Settlement Agreement shall be deemed to have been made and delivered in the State of Nevada and shall be governed as to validity, interpretation, construction, effect and in all other respects by the internal laws of the State of Nevada ______ principles of conflicts of law thereof.",
    "target": "",
    "options": [
      "without regard to",
      "by virtue of",
      "in accordance with",
      "in addition to"
    ],
    "answer": 0,
    "explanations": [
      "without regard to 意为“不考虑、不理会”，排除冲突法原则（conflicts of law）对本州内部法律适用的重定向，是准据法标准措辞。",
      "by virtue of 意为“凭借……的效力”，法律的适用不能“凭借冲突法原则”来约束本协议，否则就变成冲突法指引优先。",
      "in accordance with 意为“按照……”，填入后变成按照冲突法原则适用内华达法，与当事人选定内华达实体法、排除冲突规则的意图相反。",
      "in addition to 表示“除……之外还”，冲突法原则不能作为实体准据法与内华达州内部法叠加适用。"
    ],
    "summaryZh": "排除冲突法原则的重定向是准据法条款的高频写法，核心短语表示不考虑或不参照冲突法规则。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 6,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 6,
      "paraIndex": 0,
      "sectionLabel": "Section 8",
      "heading": "Governing Law",
      "locator": "C012#s6p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：without regard to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB061",
    "type": "connector_cloze",
    "category": "和解与争议",
    "tags": [
      "based on",
      "Covenant Not to Sue"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "GHS, for itself and the other GHS Releasors, hereby agree not to file or cause to be filed any lawsuit, claim, or action against Cardiff or any of the other Cardiff Releasees that is ______ any of the GHS Released Claims.",
    "target": "",
    "options": [
      "prior to",
      "contrary to",
      "devoid of",
      "based on"
    ],
    "answer": 3,
    "explanations": [
      "时间介词表示在某事发生之前，而索赔是一个持续存在的权利主张状态，以它来界定诉讼先后顺序逻辑不明。",
      "contrary to 意为“违反”，禁止提起违反已豁免索赔的诉讼语义不通，诉讼是权利主张方式而非对索赔事实的违背。",
      "devoid of 意为“毫无、缺乏”，填入后变成禁止提起“与豁免索赔毫无关联”的诉讼，把禁诉范围恰好限定反了。",
      "based on 意为“基于……”，此处限制不提起诉讼承诺的范围——仅限于“以任何被豁免索赔为基础”提起的诉讼，排除执行本协议之诉。"
    ],
    "summaryZh": "based on 用于界定诉因来源，将不提起诉讼承诺精确锚定在已被豁免的具体索赔之上。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 1,
      "paraIndex": 4
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 1,
      "paraIndex": 4,
      "sectionLabel": "Section 3",
      "heading": "General Releases of Claims",
      "locator": "C012#s1p4"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：based on",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QB062",
    "type": "logic",
    "category": "和解与争议",
    "tags": [
      "release",
      "provided that"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "It is understood and agreed that the release of claims set forth in this Section 3(a) does not serve to waive any claims, actions, or rights arising under or to enforce the terms of this Settlement Agreement, the Settlement Note, or any claims, actions, or rights that, pursuant to law, cannot be waived or subject to a release of this kind or the right to file a charge with an administrative agency or participate in an agency investigation, provided, however, that the GHS Releasors hereby waive their rights if any to recover any money in connection with a charge or investigation before or by an administrative agency, except as provided in Section 17 below.",
    "target": "",
    "options": [
      "只要向行政机构提出申诉，豁免方就当然有权从行政调查中获得任何经济赔偿或返还全部款项。",
      "执行本协议、法定不可放弃权及行政申诉权不被豁免，但放弃行政调查金钱求偿（第 17 条除外）。",
      "一般豁免没有任何例外，即使为执行和解本票或依法举报，豁免方也绝对不得提起任何程序。",
      "第 17 条授权豁免方可以针对本和解协议本身的效力提起行政申诉，并从中追回所有历史欠款。"
    ],
    "answer": 1,
    "explanations": [
      "but 书部分恰恰规定豁免方放弃收回任何金钱的权利，仅保留第 17 条特定情形，故不是提出申诉就当然能拿回款项。",
      "本句先用否定句式列出三类不被放弃的权利，紧接着用但书收回行政调查中的金钱求偿权，并给后续特别条款留了例外。",
      "主句明确说该豁免 does not serve to waive 执行协议的权利及法定不可放弃的权利，并非没有任何例外，忽略了大段保留措辞。",
      "第 17 条在本文中被引用为例外保留范围，原文并未赋予通过行政申诉推翻和解协议或追讨全部历史欠款的权限。"
    ],
    "summaryZh": "一般豁免中的权利保留须与 provided, however 但书结合读：程序性参与权可保留，金钱求偿可能被另行放弃。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 1,
      "paraIndex": 3
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 1,
      "paraIndex": 3,
      "sectionLabel": "Section 3",
      "heading": "General Releases of Claims",
      "locator": "C012#s1p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB063",
    "type": "logic",
    "category": "和解与争议",
    "tags": [
      "representation",
      "reliance"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "GHS represents, acknowledges, and warrants to Cardiff that neither Cardiff nor any agent or attorney of Cardiff has made any representation, promise, or warranty whatsoever, express or implied, written or oral, not contained in this Settlement Agreement concerning the subject matter hereof to induce GHS to execute this Settlement Agreement, and GHS represents, acknowledges, and warrants that it has not executed this Settlement Agreement in reliance on any representation, promise, or warranty not contained herein.",
    "target": "",
    "options": [
      "GHS 承认所有口头陈述均视为并入本协议，但对书面附录中的承诺则一概不承担法律责任。",
      "只要对方律师曾作出口头解释，无论是否写入合同，GHS 均可依此主张额外合同权利。",
      "GHS 若曾受到对方任何口头陈述的影响而签约，则有权据此撤销本和解协议的全部条款。",
      "GHS 确认无合同外陈述诱导其签约，并保证未依赖任何未写入本和解协议的陈述、承诺或保证。"
    ],
    "answer": 3,
    "explanations": [
      "本句否定未写入合同的陈述，而不是把口头陈述全部并入合同；书面文件反而属于合同内容，选项后半句逻辑混乱。",
      "原文明确排除对合同外（not contained in this Settlement Agreement）陈述的依赖，额外合同权利主张被该条款预先阻断。",
      "本句恰恰通过 non-reliance（未依赖）保证切断合同外口头陈述作为撤销合同依据的效力，结论与选项主张正好相反。",
      "句中既包含未作出任何合同外陈述的客观确认，也包含签署时未依赖任何合同外陈述的主观保证，两方面叠加。"
    ],
    "summaryZh": "non-reliance 非依赖保证与完整协议条款互补，核心用于防御欺诈性诱导或合同外口头承诺抗辩。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 4,
      "paraIndex": 2
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 4,
      "paraIndex": 2,
      "sectionLabel": "Section 6",
      "heading": "Representations and Warranties",
      "locator": "C012#s4p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB064",
    "type": "logic",
    "category": "和解与争议",
    "tags": [
      "waiver",
      "enforcement"
    ],
    "prompt": "通读该条款，关于其适用条件、例外与法律效果，下列哪项理解准确？",
    "sentence": "The failure of any Party to this Settlement Agreement at any time to enforce any provision of this Settlement Agreement will in no way constitute or be construed as a waiver of such provision or of any other provision hereof, or in any way affect the validity of, or the right thereafter to enforce, each and every provision of this Settlement Agreement.",
    "target": "",
    "options": [
      "一方首次未执行某条款时仅构成临时弃权，但若连续两次未执行则视为永久放弃该条款。",
      "一方未及时执行某条款不构成对该条款或其他条款的弃权，也不影响条款效力与日后执行权。",
      "未及时执行任何条款不影响本协议整体效力，但被放弃的单一条款此后不得再执行。",
      "弃权仅适用于本协议明确列出的违约赔偿条款，对保密义务和法院管辖条款一律不适用。"
    ],
    "answer": 1,
    "explanations": [
      "原文没有任何“首次临时弃权、两次永久弃权”的次数累计规则，属于虚构例外的理解，任何时点不执行都不构成弃权。",
      "原文明确以绝不构成弃权覆盖本条款或其他任何条款，并后接不影响条款效力以及此后继续强制执行该条款的权利。",
      "原文明文规定本协议的每一项条款均保持有效且此后有权执行，恰恰保护了继续执行权，并非不得再执行。",
      "本条是一般性 No Waiver 总则，适用于 any provision（本协议任何条款），并未把保密或管辖条款排除在保护之外。"
    ],
    "summaryZh": "No Waiver 条款保护未立即行权方的后续权利，既保全条款效力又保全日后强制执行的权利。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 13,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 13,
      "paraIndex": 0,
      "sectionLabel": "Section 16",
      "heading": "No Waiver for Failure to Enforce",
      "locator": "C012#s13p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB065",
    "type": "synonym",
    "category": "和解与争议",
    "tags": [
      "discharge",
      "terminate"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "As of the Effective Date, each of the Transaction Agreements, including, without limitation, all of the GHS Securities, are hereby forever and irrevocably cancelled, all amount, either in cash, securities, or in kind, that may be owed by Cardiff under the Transaction Agreements and all obligations, if any, of Cardiff under the Transaction Agreements are forever ______.",
    "target": "",
    "options": [
      "discharged",
      "executed",
      "extended",
      "increased"
    ],
    "answer": 0,
    "explanations": [
      "discharged 与 obligations 搭配指“解除、清偿（债务或义务）”，与前面 cancelled（注销）呼应，彻底消灭旧债责任。",
      "签署虽也能使义务最终履行消灭，但本句主语是被永久处置的合同义务，被动结构下义务被正式解除最贴切。",
      "extended 意为延长，填入后义务被永久“延长”与和解注销目的完全相反。",
      "increased 意为增加，和解的目的是消灭旧债而非扩大 Cardiff 的付款义务，语义方向相反。"
    ],
    "summaryZh": "discharge 指债务与义务的正式解除（for ever discharged 永久免除），与 execute（签署）和 extend（延长）不同。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 0,
      "paraIndex": 7
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 0,
      "paraIndex": 7,
      "sectionLabel": "Section 导言",
      "heading": "导言、鉴于条款与和解基础条款（第 1、2 条：签发和解本票与原证券永久注销）",
      "locator": "C012#s0p7"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB066",
    "type": "synonym",
    "category": "和解与争议",
    "tags": [
      "construction",
      "headings"
    ],
    "prompt": "根据本句法律语境，横线处填入下列哪个词最恰当？",
    "sentence": "The section headings and subheadings used in this Settlement Agreement are inserted for convenience only and shall be ______ in construing this Settlement Agreement.",
    "target": "",
    "options": [
      "emphasized",
      "disregarded",
      "enforced",
      "amended"
    ],
    "answer": 1,
    "explanations": [
      "emphasized 意为“强调”，与 inserted for convenience only（仅为方便插入）的弱化功能相反，标题恰恰不能被特别强调权重。",
      "disregarded 意为“不予考虑、忽略”，标题仅为方便而设（inserted for convenience only），解释协议时应不予考虑。",
      "enforced 指强制执行，解释合同时讨论的是是否采信标题作为解释依据，而非是否强制执行标题本身。",
      "amended 意为修改，法院在 construing（解释）协议时不能擅自修改当事人起草的标题内容。"
    ],
    "summaryZh": "disregarded 表示解释合同时不予考虑标题，符合标题仅供参考的解释规则惯例。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 12,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 12,
      "paraIndex": 0,
      "sectionLabel": "Section 15",
      "heading": "Construction",
      "locator": "C012#s12p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QB067",
    "type": "collocation",
    "category": "和解与争议",
    "tags": [
      "emotional distress",
      "tort"
    ],
    "prompt": "根据法律英语固定搭配，横线处填入下列哪个表达最恰当？",
    "sentence": "Without limiting the generality of the foregoing, GHS, for itself and the other GHS Releasors, hereby release, waive, and forever discharge each of the Cardiff Releasees from: (1) any and all claims related to the Transaction Agreements; (2) any and all claims for slander, libel, defamation, negligent or intentional infliction of ______, personal injury, prima facie tort, negligence, compensatory or punitive damages, or any other claim for damages or injury of any kind whatsoever; and (3) any and all claims for monetary recovery, including, without limitation, monetary recovery or awards as may be provided by statute, attorneys’ fees, experts’ fees, medical fees or expenses, costs and disbursements and the like.",
    "target": "",
    "options": [
      "mental pressure",
      "economic hardship",
      "emotional distress",
      "financial distress"
    ],
    "answer": 2,
    "explanations": [
      "mental pressure 泛指心理压力，虽然日常能懂，但法律上对应的规范侵权术语是 emotional distress 而非 pressure。",
      "economic hardship 指“经济困难”，通常用于不可抗力或情势变更免责语境（hardship clause），不是侵权法精神损害诉因搭配。",
      "该搭配是美国侵权法中造成精神痛苦的固定诉因名称，与并列的口头和书面诽谤等人格侵权类型完全一致。",
      "财务困境是公司金融领域的常用词，把它塞进造成精神损害的侵权诉因框架中不能构成标准侵权法诉因。"
    ],
    "summaryZh": "emotional distress 与 infliction 构成侵权法固定搭配（造成精神痛苦），区别于财务困境 financial distress。",
    "sourceRef": {
      "docId": "C012",
      "secIndex": 1,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "和解与争议",
    "principleSource": {
      "docId": "C012",
      "docTitle": "Settlement Agreement and Release of Claims",
      "secIndex": 1,
      "paraIndex": 1,
      "sectionLabel": "Section 3",
      "heading": "General Releases of Claims",
      "locator": "C012#s1p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC001",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "merger consideration",
      "consideration"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Subject to the terms and conditions of this Agreement, the purchase price for Alt5 shall be valued at US$16,000,000.00 (the “Merger Consideration”) paid at Closing to the stockholders of Alt5 (the “Alt5 Stockholders”), on a pro rata basis, as follows:",
    "target": "Merger Consideration",
    "options": [
      "定金罚则",
      "违约赔偿",
      "合并对价",
      "清算分配"
    ],
    "answer": 2,
    "explanations": [
      "定金罚则是违约定金的双倍返还规则，本句只是规定购买价格估值与支付方式，与定金无关。",
      "违约赔偿以发生违约行为为前提，而合并对价是取得目标公司股份本身应付的正常交易价格。",
      "此处指 1,600 万美元总估值的整体交易对价，由普通股和 B 系列优先股组成，并非保证金或违约赔偿。",
      "清算分配是在公司解散清算时向股东分配剩余财产，本句明确是向 Alt5 股东支付的合并购买价格。"
    ],
    "summaryZh": "Merger Consideration 在并购协议中指合并交易对价，须与违约责任或清算分配严格区分。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 3,
      "paraIndex": 1
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 3,
      "paraIndex": 1,
      "sectionLabel": "Section 1.3",
      "heading": "合并对价",
      "locator": "C009#s3p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC002",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "closing",
      "closing date"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The closing of this Agreement (the “Closing”) shall occur on the second (2 nd ) business day after satisfaction or waiver of all of the conditions set forth below in Articles IV, V, and VI below (the “Closing Date”) at 12:00 noon, Eastern Time, at the offices of Cyruli, Shanks & Zizmor, L.L.P., or such other time or location as the parties hereto shall agree.",
    "target": "closing",
    "options": [
      "公司解散",
      "交易交割",
      "破产清算",
      "账户关闭"
    ],
    "answer": 1,
    "explanations": [
      "公司解散指法人主体资格消灭，而本句约定交割完成后 Alt5 或存续公司仍作为法人继续存在。",
      "closing 在并购合同中指满足先决条件后双方交换文件并完成交易的交割行为，本句还据此定义交割日。",
      "破产清算是企业无力偿债时的司法程序，与本句约定正常商业并购的交割时点毫无关系。",
      "账户关闭虽也是 closing 的日常词义之一，但此处主语是本协议的交割，指交易行为的完成。"
    ],
    "summaryZh": "Closing 在并购交易文件中特指双方完成交割这一法律行为，而不能简单理解为日常语义的关闭、关门或公司解散程序。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 2,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 2,
      "paraIndex": 1,
      "sectionLabel": "Section 1.2",
      "heading": "交割；合并的生效日期与时间",
      "locator": "C009#s2p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC003",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "material",
      "representations and warranties"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The representations and warranties of Alt5 contained herein (including applicable Exhibits or Schedules) and in the Operative Documents shall have been true in all material respects when made and shall be true as of the Closing Date as though made on that date, except as affected by transactions contemplated hereby and except to the extent that such representations and warranties are made as of a specified date, in which case such representations and warranties shall be true as of the specified date.",
    "target": "material",
    "options": [
      "物质的",
      "原料的",
      "有形的",
      "重大的"
    ],
    "answer": 3,
    "explanations": [
      "物质的是 material 的物理学或哲学义项，不能用于修饰陈述与保证的真实准确程度。",
      "原料的是 material 作名词引申出的工业义项，与陈述保证的准确性标准无关。",
      "有形的主要对应 tangible，与句中修饰 respects（方面）的形容词 material 在搭配上不通。",
      "in all material respects 是法律文本固定短语，意为在所有重大方面，指足以影响交易判断的重要偏差。"
    ],
    "summaryZh": "material 在陈述保证条款中表示“重大的、实质性的”，in all material respects 限定重大性门槛。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 54,
      "paraIndex": 1
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 54,
      "paraIndex": 1,
      "sectionLabel": "Section 4.1",
      "heading": "陈述与保证的准确性",
      "locator": "C009#s54p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC004",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "dissenting shares",
      "appraisal rights"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Notwithstanding anything in this Agreement to the contrary, shares of Alt5 Common Stock that are issued and outstanding immediately prior to the Effective Time and that are held by stockholders properly exercising appraisal rights available under Section 262 of the Delaware Law (the “Dissenting Shares”) shall not be exchanged for Merger Consideration, unless and until such holders shall have failed to perfect or shall have effectively withdrawn or lost their rights to appraisal under the Delaware Law.",
    "target": "Dissenting Shares",
    "options": [
      "库存股份",
      "优先股份",
      "限制股份",
      "异议股份"
    ],
    "answer": 3,
    "explanations": [
      "库存股份是公司回购后留存库中的股份（treasury shares），本句明确指外部股东持有的股份。",
      "优先股份对应 preferred shares，而此处明确修饰的是 Alt5 普通股（Common Stock）中的异议部分。",
      "限制股份通常指转让受限的股份或限制性股票，与股东行使法定评估权产生的异议股份不同。",
      "Dissenting Shares 指股东依法行使评估权、不同意按合并对价换股而要求公允价值回购的股份。"
    ],
    "summaryZh": "Dissenting Shares 指异议股东为行使评估权而保留的股份，不受普通换股程序约束。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 8,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 8,
      "paraIndex": 1,
      "sectionLabel": "Section 1.8",
      "heading": "异议股东",
      "locator": "C009#s8p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC005",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "appraisal rights",
      "dissenting stockholders"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "shares of Alt5 Common Stock that are issued and outstanding immediately prior to the Effective Time and that are held by stockholders properly exercising appraisal rights available under Section 262 of the Delaware Law (the “Dissenting Shares”) shall not be exchanged for Merger Consideration, unless and until such holders shall have failed to perfect or shall have effectively withdrawn or lost their rights to appraisal under the Delaware Law.",
    "target": "appraisal rights",
    "options": [
      "表决权",
      "评估权",
      "否决权",
      "分红权"
    ],
    "answer": 1,
    "explanations": [
      "表决权是股东在股东大会上投票决定公司事项的权利，行使异议股东权利恰恰是不满合并决议。",
      "appraisal rights 指异议股东请求法院或依公司法评估并回购其股份公允价值的权利，常译为评估权。",
      "否决权指阻止特定决议通过的权利，本句讨论的是股东不阻止合并而要求公司回购其股份的救济。",
      "分红权是请求分配公司利润的权利，与股东反对合并时退出公司的法定回购救济无关。"
    ],
    "summaryZh": "Appraisal rights 是公司法上异议股东请求公允价值回购股份的评估权（回购请求权）。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 8,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 8,
      "paraIndex": 1,
      "sectionLabel": "Section 1.8",
      "heading": "异议股东",
      "locator": "C009#s8p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC006",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "nonassessable",
      "capital stock"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "All issued and outstanding shares of Alt5 Common Stock are validly issued, fully paid, and nonassessable.",
    "target": "nonassessable",
    "options": [
      "不可评估的",
      "不得转让的",
      "免予补缴的",
      "不可质押的"
    ],
    "answer": 2,
    "explanations": [
      "不可评估的是对 nonassessable 按字面 assess（评估）的误解，此处 assess 指征收或追加摊派股款。",
      "不得转让的对应 non-transferable，而本句讨论的是股份发行后股东是否仍负有缴资责任。",
      "fully paid and nonassessable 是股本固定搭配：已足额缴付且股东不再被追缴任何额外股本款项。",
      "不可质押的对应 non-pledgeable，与股东是否须向公司补缴出资的法律性质完全不同。"
    ],
    "summaryZh": "Nonassessable 指已足额缴付股份不再承担追加缴资摊派义务，是公司资本制度常用术语。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 12,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 12,
      "paraIndex": 1,
      "sectionLabel": "Section 2.3",
      "heading": "法定股本",
      "locator": "C009#s12p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC007",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "good standing",
      "organization"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Alt5 is a corporation duly incorporated, validly existing, and in good standing under the laws of the State of Delaware, and has all requisite corporate power and authority to own, operate and lease its properties and assets and to carry on its business as now conducted.",
    "target": "good standing",
    "options": [
      "营利良好",
      "信誉良好",
      "关系良好",
      "分红良好"
    ],
    "answer": 1,
    "explanations": [
      "营利良好指公司经营盈利，good standing 纯粹是法定合规存续状态，不保证企业一定盈利。",
      "good standing 在公司法语境中指公司已合法注册并持续履行年审等法定义务的良好存续状态。",
      "关系良好是日常口语理解，此处描述公司相对于州政府的法人登记状态，而非人际关系。",
      "分红良好涉及股息分配记录，与公司在州务卿处的登记合规及存续资格无关。"
    ],
    "summaryZh": "Good standing 指法人在注册地依法存续、合规状态良好，常由州务卿出具证明书确认。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 10,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 10,
      "paraIndex": 1,
      "sectionLabel": "Section 2.1",
      "heading": "组织与良好存续",
      "locator": "C009#s10p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC008",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "specific performance",
      "injunctive relief"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Each party agrees that the other parties shall be entitled to equitable relief, including injunction and specific performance, in the event of any breach of the provisions of clause (a), (b), (c), or (e) of this Section 7.7.",
    "target": "specific performance",
    "options": [
      "舞台演出",
      "业绩考核",
      "绩效奖励",
      "实际履行"
    ],
    "answer": 3,
    "explanations": [
      "舞台演出是 performance 的艺术表演义项，本句与 injunction 并列，显然属于司法救济范畴。",
      "业绩考核对应 performance review 或 appraisal，本句主语是当事人寻求法院救济的权利。",
      "绩效奖励是企业人力资源管理概念，本句处于违约救济语境，与员工激励毫无关联。",
      "specific performance 是合同法与衡平法救济术语，指请求法院命令违约方按约定实际履行合同义务。"
    ],
    "summaryZh": "Specific performance 指强制实际履行这一衡平法救济，常与 injunction 并列出现在保密条款中。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 79,
      "paraIndex": 9
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 79,
      "paraIndex": 9,
      "sectionLabel": "Section 7.7",
      "heading": "保密",
      "locator": "C009#s79p9"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC009",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "conditions precedent",
      "satisfaction"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The obligations of JanOne to perform and observe the covenants, agreements, and conditions hereof to be performed and observed by it at or prior to the Closing Date shall be subject to the satisfaction of the following conditions on or prior to the Closing Date, which condition may be expressly waived in writing by JanOne.",
    "target": "satisfaction",
    "options": [
      "心情愉悦",
      "债务抵销",
      "条件满足",
      "安抚赔偿"
    ],
    "answer": 2,
    "explanations": [
      "心情愉悦是 satisfaction 的日常情绪含义，本句宾语是交割条件，属于典型法律隐喻的固定搭配。",
      "债务抵销对应 set-off，指双方互负债务相互冲抵，本句并未涉及任何债务清算或抵销机制。",
      "satisfaction of conditions 是合同法固定搭配，意为先决条件得到满足，满足后买方才负有交割义务。",
      "安抚赔偿指对损害的抚慰性补偿，此处讨论的是交割义务是否触发，而非违约后的救济。"
    ],
    "summaryZh": "Satisfaction 与先决条件（conditions）搭配时表示“条件获得满足、成就”，与表示条件豁免的 waiver 概念相对。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 53,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 53,
      "paraIndex": 1,
      "sectionLabel": "Section IV",
      "heading": "CONDITIONS PRECEDENT TO OBLIGATIONS",
      "locator": "C009#s53p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC010",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "closing",
      "instruments"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "At the Closing, each of the parties hereto shall deliver all such documents, instruments, certificates, and other items as may be required under this Agreement or the Operative Documents (as defined in Section 2.2 hereof) or otherwise.",
    "target": "instruments",
    "options": [
      "乐器器材",
      "精密仪器",
      "医疗器具",
      "法律文书"
    ],
    "answer": 3,
    "explanations": [
      "乐器器材是 instrument 的日常义项之一，但本句列举交割时需交付的文件物品，语境不符。",
      "精密仪器是 instrument 的科技工程义项，此处被 documents 和 certificates 包围，无物理设备含义。",
      "医疗器具同样是 instrument 的具体行业义项，与本协议交割时交付证书和文件的语境无关。",
      "在 documents、certificates 并列列举中，instruments 指具有法律效力的正式文书或契据文件。"
    ],
    "summaryZh": "Instruments 与 documents、certificates 并列出现时指正式的法律文件或契据文书，而非日常工具仪器。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 2,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 2,
      "paraIndex": 1,
      "sectionLabel": "Section 1.2",
      "heading": "交割；合并的生效日期与时间",
      "locator": "C009#s2p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC011",
    "type": "context_meaning",
    "category": "合并收购",
    "tags": [
      "taxes",
      "tax returns"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Alt5 has (a) duly and timely filed, with the appropriate governmental agencies (domestic and foreign), all tax returns, information returns, and reports for all Taxes (as defined below) required to have been filed with respect to Alt5 and (b) paid in full or provided for all Taxes, interest, and other governmental charges that are shown to be due on such returns or reports.",
    "target": "tax returns",
    "options": [
      "纳税申报表",
      "退回的货物",
      "投资回报额",
      "退回保证金"
    ],
    "answer": 0,
    "explanations": [
      "tax returns 是税务法律固定术语，指向税务机关提交的纳税申报表，本句要求其按时向政府机构提交。",
      "退回的货物对应 sales returns（销售退货），虽然 returns 有退货之意，但前面修饰语是税务相关语境。",
      "投资回报对应 investment returns，本句动词是 filed（提交）且对象是与政府机构相关的表格。",
      "退回保证金也不是 tax returns 的法定含义，此处紧随 information returns and reports 可证其表格属性。"
    ],
    "summaryZh": "Tax returns 指纳税申报表，不能与表示退货或投资收益的普通 returns 混淆。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 17,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 17,
      "paraIndex": 1,
      "sectionLabel": "Section 2.8",
      "heading": "税务",
      "locator": "C009#s17p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC012",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "by virtue of"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "(a) Except as otherwise provided in Section 3.4(b), each share of common stock, par value $0.001 per share, of Alt5 (the “Alt5 Common Stock”) issued and outstanding immediately prior to the Agreement Date (other than shares of Alt5 Common Stock to be cancelled pursuant to Section 3.1(c) and Dissenting Shares) shall, ______ the Merger and without the requirement of any action on the part of the relevant Alt5 Stockholder, be exchanged for a pro rata portion of the Merger Consideration in accordance with Section 1.3 above.",
    "target": "",
    "options": [
      "in spite of",
      "by virtue of",
      "instead of",
      "regardless of"
    ],
    "answer": 1,
    "explanations": [
      "in spite of 表示尽管存在障碍仍做某事，本句强调合并是转换的法律依据而非需要克服的阻碍。",
      "by virtue of 意为凭借……的法律效力，此处表示股份是凭借合并本身的法定效力完成转换，无须额外行为。",
      "instead of 表示作为……的替代，若填入句中将变成不以合并而是以某种替代方式转换，逻辑错误。",
      "regardless of 意为不管、不顾，代入后表示不管合并法律效力如何，与后半句无须行动相辅相成的关系不符。"
    ],
    "summaryZh": "By virtue of 表示“凭借、由于……的法定权力或效力”，是连接法律行为依据的核心短语。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 4,
      "paraIndex": 3
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 4,
      "paraIndex": 3,
      "sectionLabel": "Section 1.4",
      "heading": "股份的转换",
      "locator": "C009#s4p3"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：by virtue of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC013",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "in lieu of"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______ any such fractional securities, each holder of Alt5 Common Stock who would otherwise have been entitled to a fraction of a share of Merger Consideration Common Stock or a fraction of a share of Merger Consideration Preferred Stock upon surrender of certificates representing Alt5 Common Stock for cancellation pursuant to this Article I will be paid cash upon such surrender for an amount equal to such fraction multiplied by the per-share value of (a) one share of JanOne Common Stock [calculated in accordance with, and on the date of, the Nasdaq OCPD (as set forth in Section 1.3 above)] for the Merger Consideration Common Stock and (b) the Stated Value of one share of the Merger Consideration Preferred Stock multiplied by $250.00.",
    "target": "",
    "options": [
      "In addition to",
      "In lieu of",
      "In spite of",
      "In case of"
    ],
    "answer": 1,
    "explanations": [
      "In addition to 表示在零碎证券之外额外支付，与前句明确不发行零碎证券的规定直接矛盾。",
      "前句已明确禁止发行零碎股份证书，本句用 In lieu of（作为替代）引出以现金支付零碎权益的方案。",
      "In spite of 表示尽管有零碎证券仍做某事，但前文规则是没有零碎证券，逻辑前提不成立。",
      "In case of 表示以防发生某事，不能连接主句中关于替代结算方式的规定，句法关系不当。"
    ],
    "summaryZh": "In lieu of 意为“代替、作为……的替代”，常用于约定现金替代或替代履行方式。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 4,
      "paraIndex": 12
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 4,
      "paraIndex": 12,
      "sectionLabel": "Section 1.4",
      "heading": "股份的转换",
      "locator": "C009#s4p12"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC014",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "subject to"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______ the terms and conditions of this Agreement, the purchase price for Alt5 shall be valued at US$16,000,000.00 (the “Merger Consideration”) paid at Closing to the stockholders of Alt5 (the “Alt5 Stockholders”), on a pro rata basis, as follows:",
    "target": "",
    "options": [
      "Notwithstanding",
      "Regardless of",
      "Instead of",
      "Subject to"
    ],
    "answer": 3,
    "explanations": [
      "Notwithstanding 表示尽管有后述规定仍执行主句，若填入将导致合并对价不受协议条件约束，与本意相反。",
      "Regardless of 同样表示不考虑后述限制，会架空协议中的条件保护机制，不能用于此处。",
      "Instead of 表示以条件代替购买价格估值，句子成分逻辑混乱，不符合主句语义。",
      "Subject to 置于句首表示受后述条款条件约束，准确界定了支付合并对价受协议整体条件限制的从属关系。"
    ],
    "summaryZh": "Subject to 引导让步式从属限定关系，中文通常译为“在……的约束或限制下”或“以……为生效条件”。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 3,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 3,
      "paraIndex": 1,
      "sectionLabel": "Section 1.3",
      "heading": "合并对价",
      "locator": "C009#s3p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：Subject to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC015",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "in respect of"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "(m) issued any capital stock or other securities or declared, paid or set aside for payment any dividend or other distribution ______ its capital stock or redeemed, purchased, or otherwise acquired, directly or indirectly, any shares of capital stock or other securities of Alt5, or otherwise permitted the withdrawal by any of the holders of capital stock of Alt5 of any cash or other assets (real, personal, or mixed, tangible or intangible), in compensation, indebtedness, or otherwise, other than payments of compensation in the ordinary course of business and consistent with past practice;",
    "target": "",
    "options": [
      "in view of",
      "in lieu of",
      "in respect of",
      "in favor of"
    ],
    "answer": 2,
    "explanations": [
      "in view of 表示鉴于某种考虑或事实，不能用来限定股息或分配所指向的股本对象。",
      "in lieu of 意为代替某物，填入后会变成用股息替代股本，与本条禁止擅自分配股本的逻辑不符。",
      "in respect of 意为就……而言、关于，此处指就其股本而宣告或支付的股息或分配，属于固定搭配。",
      "in favor of 表示有利于某人，股息分配是给股东的，但本空后接的是 its capital stock 而非人，须用表示关联对象的介词短语。"
    ],
    "summaryZh": "In respect of 是正式法律介词短语，表示“关于、就……方面”，常用来限定分配或权利所指标的。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 16,
      "paraIndex": 18
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 16,
      "paraIndex": 18,
      "sectionLabel": "Section 2.7",
      "heading": "无某些变动或事件",
      "locator": "C009#s16p18"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in respect of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC016",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "other than"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Alt5 owns no real property ______ the leasehold interests described herein.",
    "target": "",
    "options": [
      "including",
      "other than",
      "especially",
      "concerning"
    ],
    "answer": 1,
    "explanations": [
      "including 填入后表示不拥有包括租赁权益在内的不动产，会使后文确认租赁权益的内容自相矛盾。",
      "no... other than... 是经典否定排除结构，意为除文中所述租赁权益外 Alt5 不拥有任何其他不动产。",
      "especially 填入后表示尤其是不拥有文中所述的租赁权益，语气与下句列举租赁财产的事实冲突。",
      "concerning 表示关于某事项，本句是在界定不动产所有权的范围边界，而非说明话题范围。"
    ],
    "summaryZh": "Other than 用于否定句或排除结构中，表示“除……以外”，是界定资产范围边界的常用词。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 18,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 18,
      "paraIndex": 1,
      "sectionLabel": "Section 2.9",
      "heading": "财产",
      "locator": "C009#s18p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：other than",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC017",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "in accordance with"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "(c) The financial statements of JanOne (including any related notes and schedules thereto) contained in or incorporated by reference into the JanOne SEC Filings (the “JanOne Financial Statements”) have been, or if contained in the JanOne SEC Filings that have not yet been filed or furnished, will be, prepared ______ USGAAP applied on a consistent basis (except as may be indicated in the notes thereto and, in the case of unaudited interim financial statements, as may be permitted by the rules and regulations of the SEC applicable to Quarterly Reports on Form 10-Q).",
    "target": "",
    "options": [
      "in conflict with",
      "in comparison with",
      "in accordance with",
      "in combination with"
    ],
    "answer": 2,
    "explanations": [
      "in conflict with 意为与……冲突，若填入则表示财务报表故意违反公认会计原则，违背陈述保证目的。",
      "in comparison with 仅表示与 USGAAP 进行对比，不能表达编制依据或会计准则的强制性约束关系。",
      "in accordance with 表示依据、按照，财务报表按照 USGAAP 编制是会计信息披露的标准合规表述。",
      "in combination with 意为与……结合，通常需说明结合的对象共同发挥作用，而非单指编制遵循的标准。"
    ],
    "summaryZh": "In accordance with 表示“按照、依据”，是表达遵守法律、合同或会计准则的固定介词短语。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 49,
      "paraIndex": 3
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 49,
      "paraIndex": 3,
      "sectionLabel": "Section 3.8",
      "heading": "JanOne 的 SEC 备案文件；未披露负债；财务报表等",
      "locator": "C009#s49p3"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in accordance with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC018",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "to the extent that"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "This Agreement has been, and each Operative Document to which Alt5 is a party will be, on the Closing Date, duty executed and delivered by Alt5, and this Agreement is, and each Operative Document to which Alt5 is a party will be, on the Closing Date, a legal, valid and binding obligation of each of Alt5 enforceable against it in accordance with the respective terms of this Agreement and each such Operative Document, except ______ the enforceability thereof may be limited by: (i) applicable bankruptcy, insolvency, fraudulent conveyance, reorganization, moratorium or similar laws from time to time in effect affecting generally the enforcement of creditors’ rights and remedies;",
    "target": "",
    "options": [
      "in the event that",
      "on condition that",
      "to the extent that",
      "so that"
    ],
    "answer": 2,
    "explanations": [
      "in the event that 仅引出假设事件，无法表达“在何种程度和范围内可执行性受限”这一精确限度限定。",
      "so that 表示结果，填入后会将破产法限制说成合同强制可执行所追求的结果，逻辑完全颠倒。",
      "except to the extent that... 限定合同可执行性仅在破产法等法律施加限制的“范围内”受限，超出部分仍可执行。",
      "on condition that 表示“以……为条件”，侧重于约定条件交换而非限定法定限制的适用范围和程度。"
    ],
    "summaryZh": "To the extent that 用于限定法律后果或权利适用的范围与程度，表示“在……的范围或限度内”。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 11,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 11,
      "paraIndex": 1,
      "sectionLabel": "Section 2.2",
      "heading": "授权",
      "locator": "C009#s11p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：to the extent that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC019",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "as though"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "The representations and warranties of Alt5 contained herein (including applicable Exhibits or Schedules) and in the Operative Documents shall have been true in all material respects when made and shall be true as of the Closing Date ______ made on that date, except as affected by transactions contemplated hereby and except to the extent that such representations and warranties are made as of a specified date, in which case such representations and warranties shall be true as of the specified date.",
    "target": "",
    "options": [
      "now that",
      "as though",
      "so that",
      "in case"
    ],
    "answer": 1,
    "explanations": [
      "now that 表示既然现在已是交割日，不能传达法律上“视同于该日重新作出”这一拟制假设的含义。",
      "as though 在此引出假设性比较：交割日检查陈述保证时，须将其视同于交割日当天新作出的一样来检验。",
      "so that 引导结果状语，填入后使“如同在该日作出”变成陈述真实的目的，因果逻辑混乱。",
      "in case 表示以防万一或在某种情况下，不能表达协议明确设定的法律拟制（视同）规则。"
    ],
    "summaryZh": "As though（如同、就好像）引导法律拟制状态，常用于交割时重述保证（bring-down）机制。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 54,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 54,
      "paraIndex": 1,
      "sectionLabel": "Section 4.1",
      "heading": "陈述与保证的准确性",
      "locator": "C009#s54p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：as though",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC020",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "pursuant to"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Each share of Alt5 Common Stock exchanged for Merger Consideration ______ Section 1.4.1(a) above shall be automatically cancelled and shall cease to exist and the certificates that, immediately prior to the Effective Time, represented shares of Alt5 Common Stock (the “Certificates”) registered and beneficial holders thereof shall cease to have any rights with respect thereto other than the right to receive, upon delivery of such Certificates, and any other documentation required by JanOne, a right to receive a pro rata portion of the Merger Consideration in accordance with Section 1.3 above.",
    "target": "",
    "options": [
      "irrespective of",
      "pursuant to",
      "in lieu of",
      "prior to"
    ],
    "answer": 1,
    "explanations": [
      "irrespective of 表示不论、不顾，代入后变成不顾 1.4.1(a) 条的规定进行转换，违背协议体系解释。",
      "pursuant to 表示根据、依照某条款规定，此处说明换取合并对价的股份转换行为是依据 1.4.1(a) 条实施的。",
      "in lieu of 表示代替某物，股份转换本身正是 1.4.1(a) 条设定的内容，不存在代替该条款的关系。",
      "prior to 仅表示时间先于某条款（条款无法作为时间点），在时间逻辑上明显不成立。"
    ],
    "summaryZh": "Pursuant to 意为“根据、依照（法律、合同条款）”，用于建立具体行为的规范依据。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 4,
      "paraIndex": 5
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 4,
      "paraIndex": 5,
      "sectionLabel": "Section 1.4",
      "heading": "股份的转换",
      "locator": "C009#s4p5"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：pursuant to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC021",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "in the event that"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______ a receiving party or any of its representatives is requested or becomes legally compelled (by written or oral interrogatories, subpoena, civil investigative demand, or similar process) to disclose any of the Confidential Information for purposes not permitted by this Agreement, the receiving party will provide the supplying party with prompt written notice so that the supplying party may seek a protective order or other appropriate remedy and/or waive compliance with the provisions of this Agreement.",
    "target": "",
    "options": [
      "In the event that",
      "As long as",
      "Even though",
      "Now that"
    ],
    "answer": 0,
    "explanations": [
      "In the event that 引导条件状语从句，说明接收方负有通知义务的前提是发生了被法律强制披露的情形。",
      "As long as 表示只要满足持续条件，若填入则变成只要一直被要求披露就持续通知，未抓住事件触发性质。",
      "Even though 引导让步关系，填入后变成即使被法律强制要求披露也仍要按一般规则处理，句内缺乏主句对照而不通。",
      "Now that 表示既然某事已发生，强调已既成的事实原因，而本条处理的是或然性未来的法律强制事件。"
    ],
    "summaryZh": "In the event that 是引导假设条件从句的正式法律表达，语义接近 if 但更严谨正式。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 79,
      "paraIndex": 8
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 79,
      "paraIndex": 8,
      "sectionLabel": "Section 7.7",
      "heading": "保密",
      "locator": "C009#s79p8"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：(e) In the event that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC022",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "unless"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Notwithstanding anything in this Agreement to the contrary, shares of Alt5 Common Stock that are issued and outstanding immediately prior to the Effective Time and that are held by stockholders properly exercising appraisal rights available under Section 262 of the Delaware Law (the “Dissenting Shares”) shall not be exchanged for Merger Consideration, ______ such holders shall have failed to perfect or shall have effectively withdrawn or lost their rights to appraisal under the Delaware Law.",
    "target": "",
    "options": [
      "unless and until",
      "if and when",
      "so that",
      "in case"
    ],
    "answer": 0,
    "explanations": [
      "unless and until 表示除非且直至权利完善失败、撤回或丧失，准确锁定异议股份暂不交换的持续时间与解除条件。",
      "if and when 仅表示如果和当某事发生时，虽然后接权利丧失也能读通，但主句说“不应交换”需用否定条件才符合逻辑方向。",
      "so that 引导目的或结果，填入后会变成不交换股份的目的是让股东失去权利，因果严重颠倒。",
      "in case 表示以防发生某事，后接的却是解除不交换状态的条件，放入后句意与前后保护机制相反。"
    ],
    "summaryZh": "Unless and until 同时包含例外触发条件与截止时间界限，常用于限定权利恢复或义务解除的精确时点。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 8,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 8,
      "paraIndex": 1,
      "sectionLabel": "Section 1.8",
      "heading": "异议股东",
      "locator": "C009#s8p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：unless and until",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC023",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "thereunder",
      "hereunder"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "Alt5 has performed all material obligations imposed upon it ______;",
    "target": "",
    "options": [
      "thereunder",
      "hereunder",
      "therein",
      "hereby"
    ],
    "answer": 0,
    "explanations": [
      "本句主语是租赁不动产租约中的义务，thereunder 回指上文租约（lease），意为“在该租约项下”。",
      "hereunder 指本协议（即本合并协议）项下，把租约产生的履约义务错误地指向了合并协议本身。",
      "therein 意为在其中或文本内部，而义务由租约设定须用表示法律约束关系的 under 一词。",
      "hereby 指通过本文件这一行为，租约中的义务并非由本合并协议直接设定，指代对象错位。"
    ],
    "summaryZh": "Thereunder 指“在上述文件/合同项下”，须与 hereunder（本合同项下）严格按回指对象区分。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 18,
      "paraIndex": 5
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 18,
      "paraIndex": 5,
      "sectionLabel": "Section 2.9",
      "heading": "财产",
      "locator": "C009#s18p5"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：thereunder",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC024",
    "type": "connector_cloze",
    "category": "合并收购",
    "tags": [
      "by reason of"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "except as set forth on Schedule 2.21, will not in any way be affected by, or terminate or lapse ______, the transactions contemplated by this Agreement.",
    "target": "",
    "options": [
      "by means of",
      "by reason of",
      "by way of",
      "by order of"
    ],
    "answer": 1,
    "explanations": [
      "by means of 表示通过某种工具或手段达到目的，主语是保单失效而非主动使用某工具的行为，搭配不当。",
      "by reason of 表示由于、因为，此处说明保险单失效或终止的原因不能是本次并购交易本身（附表披露除外）。",
      "by way of 表示经由某途径或作为一种方式，不能用来表达导致保险合同失效的原因事由。",
      "by order of 表示根据某人的命令，后接“交易”这一抽象法律行为不能发出行政或司法命令。"
    ],
    "summaryZh": "By reason of 是正式法律文书中常用的因果介词短语，表示“由于、因为”，在合同因果逻辑上与 because of 相当。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 30,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 30,
      "paraIndex": 2,
      "sectionLabel": "Section 2.21",
      "heading": "保险",
      "locator": "C009#s30p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：by reason of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC025",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "conditions precedent",
      "waiver"
    ],
    "prompt": "通读该条款，关于先决条件未满足时的法律后果与豁免方式，下列哪项理解准确？",
    "sentence": "The obligations of JanOne to perform and observe the covenants, agreements, and conditions hereof to be performed and observed by it at or prior to the Closing Date shall be subject to the satisfaction of the following conditions on or prior to the Closing Date, which condition may be expressly waived in writing by JanOne.",
    "target": "",
    "options": [
      "Alt5 可主动书面豁免对己不利的条件，促使 JanOne 提前交割",
      "JanOne 的沉默或继续谈判即构成对未满足条件的默示豁免",
      "JanOne 可不履行交割义务，但豁免其条件须以书面明示作出",
      "所有条件一经书面豁免，即同时免除相关方的违约赔偿责任"
    ],
    "answer": 2,
    "explanations": [
      "第四条保护的是 JanOne 的利益，豁免权人亦只能是 JanOne，Alt5 无权替对方放弃交割保护条件。",
      "条文明确要求 expressly waived in writing，排除了默示推定豁免或口头放弃的适用空间。",
      "正确概括了总括条款：条件未满足时 JanOne 无交割义务，且豁免方式严格限定为 JanOne 明示书面豁免。",
      "条件豁免仅解除 JanOne 的交割义务前提，条文并未约定豁免同时构成对既往违约责任的免责。"
    ],
    "summaryZh": "先决条件未满足赋予受益方不履行交割义务的权利，其豁免须由该受益方以明示书面方式作出。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 53,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 53,
      "paraIndex": 1,
      "sectionLabel": "Section IV",
      "heading": "CONDITIONS PRECEDENT TO OBLIGATIONS",
      "locator": "C009#s53p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC026",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "conditions precedent",
      "material"
    ],
    "prompt": "通读该条款，关于陈述与保证在交割日的准确性标准，下列哪项理解准确？",
    "sentence": "The representations and warranties of Alt5 contained herein (including applicable Exhibits or Schedules) and in the Operative Documents shall have been true in all material respects when made and shall be true as of the Closing Date as though made on that date, except as affected by transactions contemplated hereby and except to the extent that such representations and warranties are made as of a specified date, in which case such representations and warranties shall be true as of the specified date.",
    "target": "",
    "options": [
      "只须核对签约日是否真实，交割日即使发生重大不实陈述也不影响",
      "原则上须在交割日视同重述般在所有重大方面真实，特定日期保证除外",
      "任何细微文字笔误在交割日都构成先决条件不成就，不设重大性门槛",
      "特定日期作出的保证仍须每日重检，不能按原定基准日期判断真实性"
    ],
    "answer": 1,
    "explanations": [
      "本句明确 shall be true as of the Closing Date，说明交割日须再次满足真实性，并非仅核对签约时点。",
      "正确整合了三层规则：交割日重述（bring-down）、所有重大方面的门槛以及特定日期保证按原定日判断的但书。",
      "条文明确写有 true in all material respects，设有重大性限定，细微非重大笔误不会触发条件失败。",
      "后半句明确就特定日期作出的保证只须在该特定日期真实，不能忽略该但书而要求每日更新。"
    ],
    "summaryZh": "交割重述条件须结合重大性限定语与特定日期例外一并理解，不可孤立断章取义。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 54,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 54,
      "paraIndex": 1,
      "sectionLabel": "Section 4.1",
      "heading": "陈述与保证的准确性",
      "locator": "C009#s54p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC027",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "conditions precedent",
      "waiver"
    ],
    "prompt": "通读该条款，关于 Alt5 先决条件的豁免权限归属，下列哪项理解准确？",
    "sentence": "The obligations of Alt5 to perform and observe the covenants, agreements, and conditions hereof to be performed and observed by it at or prior to the Closing Date shall be subject to the satisfaction of the following conditions on or prior to the Closing Date, which conditions may be expressly waived in writing on behalf of Alt5, solely by the President of Alt5.",
    "target": "",
    "options": [
      "JanOne 和 Alt5 的总裁均有权单方面豁免第五条的任何条件",
      "仅 Alt5 总裁可以代表 Alt5 以书面形式明示豁免相关条件",
      "Alt5 的任何董事会成员均可不经公司授权单独口头豁免",
      "第五条的所有先决条件一律禁止豁免，必须严格完成方可交割"
    ],
    "answer": 1,
    "explanations": [
      "第五条是保护 Alt5 的条件，JanOne 不是该等条件的受益人，且条文明确排除了他人代为豁免的资格。",
      "条文末尾明确规定豁免可由 Alt5 总裁（solely by the President）代表公司以书面形式明示作出。",
      "条款要求书面形式且将权限专属总裁一人，普通董事个人既无专属授权也不得以口头形式豁免。",
      "条文明确允许明示书面豁免，只是对有权代表 Alt5 作出豁免的人员身份作了严格限定。"
    ],
    "summaryZh": "第五条先决条件的豁免主体被专属限定为 Alt5 总裁，且必须采用书面明示形式。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 63,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 63,
      "paraIndex": 1,
      "sectionLabel": "Section V",
      "heading": "CONDITIONS PRECEDENT TO OBLIGATIONS",
      "locator": "C009#s63p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC028",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "conditions precedent",
      "legal proceedings"
    ],
    "prompt": "通读该条款，关于共同先决条件中的法律程序限制，下列哪项理解准确？",
    "sentence": "No order of any court or administrative agency shall be in effect which enjoins, restrains, conditions, or prohibits consummation of this Agreement or any Operative Document, and no litigation, investigation or administrative proceeding shall be pending or threatened which would enjoin, restrain, condition, or prevent consummation of this Agreement or any Operative Document.",
    "target": "",
    "options": [
      "只有法院已作出正式生效禁令时才禁止交割，收到诉讼威胁通知不影响交割义务",
      "不仅生效的禁止命令会阻碍交割，悬而未决或受威胁的阻碍性诉讼亦可使条件不成就",
      "只要禁令由行政机关而非法院作出，双方仍负有不可推迟的强制交割义务",
      "任何与双方有关的商业纠纷诉讼，无论诉求为何都会触发本条交割禁止条件"
    ],
    "answer": 1,
    "explanations": [
      "后半句明确把 pending or threatened（悬而未决或威胁提起）的诉讼纳入限制，不以前置正式判决为限。",
      "条文并列规定：不得有生效的法院或行政命令，且不得有悬而未决或威胁提起的阻碍合并诉讼或程序。",
      "首句明确并列了 any court or administrative agency，行政机构作出的限制命令同样能阻止交割。",
      "限制对象须为 enjoin, restrain, condition or prevent 完成交易的程序，并非一切无关的商业纠纷都适用。"
    ],
    "summaryZh": "第六条法律程序先决条件同时防范已生效的命令与未决或威胁中的阻碍性程序，范围较宽。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 71,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 71,
      "paraIndex": 1,
      "sectionLabel": "Section 6.1",
      "heading": "法律程序",
      "locator": "C009#s71p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC029",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "conditions precedent",
      "consents"
    ],
    "prompt": "通读该条款，关于政府审批、许可与等待期对交割的影响，下列哪项理解准确？",
    "sentence": "All transfers of permits or licenses, all approvals, applications, or notices to public agencies, federal, state, local or foreign, the granting or delivery of which is necessary for the consummation of the transactions contemplated hereby shall have been obtained, and all waiting periods specified by law shall have passed. All other consents, approvals and notices referred to in this Agreement shall have been obtained or delivered.",
    "target": "",
    "options": [
      "只要提交了全部审批申请，即使法定等待期尚未届满，也不影响按期交割",
      "仅外国政府机构的审批属于先决条件，州和地方公共机构的许可不在此列",
      "交易必需的许可转让、审批申请和通知须已完成，且法定等待期均已届满方可交割",
      "法定等待期只适用于证券发行审批，许可执照转让完成后无须考虑任何等待期"
    ],
    "answer": 2,
    "explanations": [
      "条文明确 all waiting periods specified by law shall have passed，仅递交申请而未过等待期不满足条件。",
      "原文明确列举 federal, state, local or foreign（联邦、州、地方或外国），四个层级均被涵盖而非仅限外国。",
      "准确概括了第一句的两个累积条件：必要审批与通知手续完成，加上法律规定的一切等待期全部届满。",
      "条文未将等待期限于证券发行，而是规定法律规定的一切等待期均须通过，属于普遍适用的条件。"
    ],
    "summaryZh": "监管类交割先决条件通常要求“手续完成＋法定等待期届满”双达标，缺一不可。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 72,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 72,
      "paraIndex": 1,
      "sectionLabel": "Section 6.2",
      "heading": "批准与同意",
      "locator": "C009#s72p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC030",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "termination",
      "merger sub"
    ],
    "prompt": "通读该条款，关于因违约行使终止权的规定，下列哪项理解准确？",
    "sentence": "(b) by either Alt5 or JanOne if the other party shall have breached its agreements hereunder; provided , however , that JanOne may not terminate this Agreement for a breach by Merger Sub; or",
    "target": "",
    "options": [
      "只要合并子公司发生任何违约，JanOne 即可立即单方终止本协议并要求赔偿",
      "Alt5 违反协议时仅 JanOne 有权终止，而 JanOne 违约时 Alt5 无权解除合同",
      "一方违反协议时另一方可终止，但 JanOne 不得以合并子公司的违约作为终止理由",
      "违约终止无需任何前提条件，任何一方董事辞职也自动导致本协议立即终止"
    ],
    "answer": 2,
    "explanations": [
      "该选项恰好踩中了但书排除的例外：Merger Sub 是 JanOne 的全资子公司，协议专门禁止以此为由终止。",
      "条文开头写的是 by either Alt5 or JanOne，赋予双方对等权利，并未剥夺 Alt5 因 JanOne 违约而终止的权利。",
      "本条 (b) 款主句赋予双方对等的违约终止权，但书但明确排除了 JanOne 因 Merger Sub 违约而终止的权利。",
      "终止触发条件是 breach its agreements（违反本协议项下协议），并非与公司无关的普通人事变动。"
    ],
    "summaryZh": "违约终止权虽表面双向对等，但书却禁止 JanOne 利用自己控制的子公司违约来退出交易。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 83,
      "paraIndex": 2
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 83,
      "paraIndex": 2,
      "sectionLabel": "Section VIII",
      "heading": "TERMINATION",
      "locator": "C009#s83p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC031",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "termination",
      "closing date"
    ],
    "prompt": "通读该条款，关于 2024 年 5 月 31 日这一时间节点对协议效力的影响，下列哪项理解准确？",
    "sentence": "(c) by either Alt5 or JanOne if the Closing has not occurred by May 31, 2024.",
    "target": "",
    "options": [
      "到 2024 年 5 月 31 日午夜协议无需任何通知即自动失效，双方权利义务一律清零",
      "只有目标公司 Alt5 有权援引最后期限退出，买方 JanOne 须无限期等待交割",
      "该日期是交割完成的强制性法律期限，逾期交割本身构成刑事违法行为",
      "若截至该日交割仍未发生，Alt5 或 JanOne 均可据此行使单方终止权，但须依后段书面通知"
    ],
    "answer": 3,
    "explanations": [
      "协议文本用的是 may be terminated（可以终止），属于选择性权利，不会届期自动失效，且后段明确要求书面通知。",
      "条文同样写明 by either Alt5 or JanOne，双方在最后期限未交割时享有对等的退出选择权。",
      "本条规定的是合同约定的最后期限（Outside Date）及退出机制，完全属于私法自治范畴而非刑事责任规范。",
      "(c) 款赋予的是形成权而非自动终止：逾期后 Alt5 或 JanOne 均可选择终止，并须依第八条后段发书面通知。"
    ],
    "summaryZh": "最后期限（Outside Date）条款赋予一方届期未交割时的选择权，通常须配合书面通知行使而非自动终止。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 83,
      "paraIndex": 3
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 83,
      "paraIndex": 3,
      "sectionLabel": "Section VIII",
      "heading": "TERMINATION",
      "locator": "C009#s83p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC032",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "due diligence",
      "representations and warranties"
    ],
    "prompt": "通读该条款，关于 JanOne 尽职调查的法律效果，下列哪项理解准确？",
    "sentence": "Subject to JanOne’s compliance with Section 7.7 below, Alt5 shall afford JanOne and its respective accountants, counsel, and other representatives full access during normal business hours throughout the period prior to the Effective Date to all of Alt5’s properties, books, contracts, commitments, and records (including, but not limited to, tax returns), and, during such period, Alt5 shall furnish promptly to JanOne all information concerning Alt5’s business, properties, and personnel as JanOne may reasonably request; provided , however , that no investigation pursuant to this Section 7.2 shall affect any representations or warranties made herein or the conditions to the obligations of JanOne to consummate the Merger.",
    "target": "",
    "options": [
      "JanOne 行使查阅权须遵守保密条款，且其调查发现不会减免陈述保证或交割条件",
      "JanOne 一旦查阅过相关账簿，即视为放弃因未发现瑕疵而主张先决条件未满足的权利",
      "Alt5 可随时以商业秘密为由拒绝 JanOne 在正常营业时间查阅任何税务申报表",
      "JanOne 只有在完成合并交割之后才享有对 Alt5 合同与财产记录的全面查阅权"
    ],
    "answer": 0,
    "explanations": [
      "但书明确规定根据 7.2 条所作的任何调查均不影响陈述保证或交割义务条件，且查阅本身以遵守 7.7 保密条款为前提。",
      "该理解正好与 proviso 但书完全相反：协议明确否定了“调查即视为接受或放弃权利”的逻辑。",
      "条文要求 Alt5 在正常营业时间提供全面查阅，明确包括纳税申报表，仅以 JanOne 遵守保密义务为限。",
      "条文明确赋予在生效日期之前期间内的查阅权，属于交割前的尽调安排而非交割后的权限。"
    ],
    "summaryZh": "先决条件语境下的尽调查阅权受保密条款约束，且协议明示尽调行为不影响陈述保证及交割条件。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 74,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 74,
      "paraIndex": 1,
      "sectionLabel": "Section 7.2",
      "heading": "查阅与信息",
      "locator": "C009#s74p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC033",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "confidentiality",
      "provided that"
    ],
    "prompt": "通读该但书条款，关于保密信息的使用限制与例外，下列哪项理解准确？",
    "sentence": "provided , however , that, upon the execution of this Agreement by JanOne, Merger Sub and Alt5 and their representatives will be free to use the Confidential Information to the extent required by law in any subsequent filings with federal or state authorities relating to the Merger.",
    "target": "",
    "options": [
      "协议一旦签署，双方即可将保密信息自由用于任何商业宣传和产品营销活动而无须同意",
      "保密信息在任何情况下均不得出现在 SEC 备案中，即使证券法律强制要求披露也不行",
      "协议签署后，双方可在法律要求的范围内于其后向联邦或州机关提交的合并备案中使用保密信息",
      "只有 JanOne 单方有权在内部员工邮件中使用保密信息，Alt5 及其代表完全不享有该权利"
    ],
    "answer": 2,
    "explanations": [
      "例外严格限定在 to the extent required by law（法律要求的范围）及监管备案场景，绝非放开一切商业用途。",
      "向联邦或州机关备案明确包括 SEC 披露场景，且该但书本身就是为法定披露开的口子，并非绝对禁止。",
      "但书准确划定了保密限制的例外通道：签署后法律要求的政府监管备案可以使用，超出法律要求范围则仍须保密。",
      "条文主语明确包含各方及其代表（and their representatives），且限定用途是法定备案而非日常内部邮件。"
    ],
    "summaryZh": "保密义务中的监管披露但书按“法律强制要求”的范围放行，并未普遍豁免保密义务。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 79,
      "paraIndex": 2
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 79,
      "paraIndex": 2,
      "sectionLabel": "Section 7.7",
      "heading": "保密",
      "locator": "C009#s79p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC034",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "expenses",
      "attorneys fees"
    ],
    "prompt": "通读该条款，关于交易费用与诉讼费用的承担规则，下列哪项理解准确？",
    "sentence": "Whether or not the transactions contemplated by this Agreement are consummated, each party shall pay its own fees and expenses incident to the negotiation, preparation, and carrying out of this Agreement and the Operative Documents (including legal and accounting fees and expenses), provided that, should any action be brought hereunder, the attorneys’ fees and expenses of the prevailing party shall be paid by the other party to such action.",
    "target": "",
    "options": [
      "只要合并交易最终未能交割，Alt5 就必须承担 JanOne 谈判阶段发生的全部律师费和会计费",
      "所有诉讼费用一律由原告先行垫付且最终不得向败诉方追偿，与胜败结果无关",
      "一般情形下无论交易是否交割各方均自付谈判履约费用，但若提起诉讼则由败诉方承担胜诉方律师费",
      "律师费转移条款仅适用于行政调解程序，在法院正式诉讼中不能适用"
    ],
    "answer": 2,
    "explanations": [
      "主句明确 whether or not the transactions are consummated 各方仍付自己的费用，交易失败并不触发费用转嫁。",
      "但书恰恰规定了诉讼中胜诉方律师费由另一方支付，直接否定了原告永远不能追偿的说法。",
      "主句确立普遍自付规则（无论交易成败），provided that 但书专门就提起诉讼的情形引入胜诉方律师费追偿机制。",
      "条文明确写 should any action be brought hereunder（依据本协议提起任何诉讼），正指正式诉讼程序。"
    ],
    "summaryZh": "费用条款先立“各自承担”的一般规则，再以条件但书确立诉讼胜诉方的律师费追偿特权。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 87,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 87,
      "paraIndex": 1,
      "sectionLabel": "Section 10.1",
      "heading": "费用",
      "locator": "C009#s87p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC035",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "assignment",
      "third party"
    ],
    "prompt": "通读该条款，关于合同转让及非当事方权利，下列哪项理解准确？",
    "sentence": "All the terms and provisions of this Agreement shall be binding upon and inure to the benefit of and be enforceable by the respective successors and permitted assigns of the parties hereto, whether herein so expressed or not, but neither this Agreement nor any of the rights, interests, or obligations hereunder of any party hereto shall be assigned without the prior written consent of each other party (which consent shall not be unreasonably withheld, delayed, denied, or conditioned). This Agreement is not intended, nor shall it be construed, to confer any enforceable rights on any Person not a party hereto.",
    "target": "",
    "options": [
      "任何一方可自由将其权利义务转让给任意第三方，无须通知其他方且其他方不得提出异议",
      "合同权利义务转让须取得其他各方事先书面同意（不得无理拒绝），且非当事第三人不得强制执行本协议",
      "非本协议当事方的供应商或客户只要声称受益，即可直接起诉要求强制执行本协议",
      "转让一经取得一方口头同意即生效，无须其他各方以任何形式同意，也不受合理性限制"
    ],
    "answer": 1,
    "explanations": [
      "条文明确禁止未经其他每一方事先书面同意的转让，且未说通知即可，与本项描述正好相反。",
      "准确概括了转让限制（其他每一方事先书面同意＋不得无理拒绝等）与第三人权利排除（confer no enforceable rights）两项规则。",
      "末句明文规定本协议无意亦不得被解释为向非当事方授予任何可强制执行的权利，直接否定第三人诉权。",
      "同意形式须为事先书面（prior written consent），同意方是其他每一方，而非任意一方的口头许可。"
    ],
    "summaryZh": "转让限制条款兼顾防止主体任意变更与防止同意权滥用，并与第三人受益权排除规则配套。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 92,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 92,
      "paraIndex": 1,
      "sectionLabel": "Section 10.6",
      "heading": "利害关系方",
      "locator": "C009#s92p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC036",
    "type": "logic",
    "category": "合并收购",
    "tags": [
      "dissenting stockholders",
      "appraisal rights"
    ],
    "prompt": "通读该条款，关于异议股东未能保住评估权时的处理，下列哪项理解准确？",
    "sentence": "If any such holder shall have failed to perfect or shall have effectively withdrawn or lost such right to appraisal, such holder’s Shares shall thereupon be converted into and become exchangeable only for the right to receive, as of the later of the Effective Time and the time that such right to appraisal shall have been irrevocably lost, withdrawn, or expired, the Merger Consideration, without interest thereon.",
    "target": "",
    "options": [
      "其股份转换回收取合并对价的权利，不计利息，且起算时间为生效时间与评估权终局丧失时间中较晚者",
      "其股份立即按原协议外高价回购，并自签约之日起加计法定利息作为惩罚性补偿",
      "即使评估权已被股东主动撤回，其股份仍将永久被排除在合并对价分配之外",
      "其只能获得一半合并对价，另一半归存续公司所有，且仍须支付法院罚金"
    ],
    "answer": 0,
    "explanations": [
      "本句明确了权利回复机制：未完善、撤回或丧失评估权的股份仅换得合并对价权利，不计息且时点是两者中较晚者。",
      "条文明确约定恢复收取合并对价且不附利息，因此既不存在额外高价回购，也没有利息补偿。",
      "条件正是实际撤回或丧失评估权，一旦满足即恢复取得合并对价的权利，不会永久剥夺其合并对价份额。",
      "条文规定全额恢复收取按比例合并对价的权利，没有任何没收一半或惩罚性扣款的安排。"
    ],
    "summaryZh": "异议股东评估权失效后恢复普通合并对价请求权，但无利息且起算点采用较晚时点以防拖延套利。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 8,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 8,
      "paraIndex": 1,
      "sectionLabel": "Section 1.8",
      "heading": "异议股东",
      "locator": "C009#s8p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC037",
    "type": "collocation",
    "category": "合并收购",
    "tags": [
      "good standing",
      "collocation"
    ],
    "prompt": "根据法律英语固定搭配，横线处最恰当的词组是？",
    "sentence": "Alt5 is a corporation duly incorporated, validly existing, and ______ under the laws of the State of Delaware, and has all requisite corporate power and authority to own, operate and lease its properties and assets and to carry on its business as now conducted.",
    "target": "",
    "options": [
      "in good standing",
      "in good order",
      "in good condition",
      "in good name"
    ],
    "answer": 0,
    "explanations": [
      "in good standing 是公司注册与存续状态的固定法律搭配，意为依法存续且信誉良好、合规状态正常。",
      "in good order 多用来形容机器运转正常或文件排列井然有序，不是描述法人合规登记状态的固定术语。",
      "in good condition 一般形容物品或建筑物理状况良好，虽在口语偶尔误用于公司，但非公司法的规范搭配。",
      "in good name 不是描述企业法人存续资格的英语固定法律短语，属于生硬拼凑的搭配。"
    ],
    "summaryZh": "描述公司合法存续且信誉状态良好须用固定搭配 in good standing，常与 validly existing 并列。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 10,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 10,
      "paraIndex": 1,
      "sectionLabel": "Section 2.1",
      "heading": "组织与良好存续",
      "locator": "C009#s10p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC038",
    "type": "collocation",
    "category": "合并收购",
    "tags": [
      "pro rata",
      "consideration"
    ],
    "prompt": "根据句中拉丁法律术语的含义与搭配，横线处最恰当的短语是？",
    "sentence": "the purchase price for Alt5 shall be valued at US$16,000,000.00 (the “Merger Consideration”) paid at Closing to the stockholders of Alt5 (the “Alt5 Stockholders”), on a ______ basis, as follows:",
    "target": "",
    "options": [
      "pro rata",
      "pro forma",
      "de facto",
      "de jure"
    ],
    "answer": 0,
    "explanations": [
      "pro rata 意为按比例、按份额，on a pro rata basis 是分配合并对价时典型的固定搭配。",
      "pro forma 意为备考的或形式上的，如 pro forma financial statements（备考财务报表），不能表达按比例分配。",
      "de facto 意为事实上、实际存在的（与法律上相对），如 de facto controller，与按持股比例分配无关。",
      "de jure 意为法律上的、依权利规定的，本句后接 basis 构成“按……基础”分配，须用表示比例之意者。"
    ],
    "summaryZh": "Pro rata（按比例）常用于合并对价或股息分配，须与 pro forma、de facto、de jure 等其他拉丁法律词严格区分。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 3,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 3,
      "paraIndex": 1,
      "sectionLabel": "Section 1.3",
      "heading": "合并对价",
      "locator": "C009#s3p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC039",
    "type": "collocation",
    "category": "合并收购",
    "tags": [
      "breach of",
      "collocation"
    ],
    "prompt": "根据法律英语固定搭配，横线处最恰当的词组是？",
    "sentence": "result in a default (with or without the giving of notice or lapse of time, or both) under, acceleration, or termination of, or the creation in any party of the right to accelerate, terminate, modify, or cancel, any agreement, lease, note, or other restriction, encumbrance, obligation, or liability to which Alt5 is a party or is bound or to which any of its assets is subject, (d) result in the creation of any lien or encumbrance upon the assets of Alt5 or upon the Alt5 Common Stock, (e) conflict with or result in a ______ or constitute a default under any provision of the Certificate of Incorporation or By-Laws of Alt5, or (f) invalidate or adversely affect any permit, license, authorization, or status used in the conduct of the business of Alt5.",
    "target": "",
    "options": [
      "break of",
      "breach on",
      "breached by",
      "breach of"
    ],
    "answer": 3,
    "explanations": [
      "break 是动词或物理断裂名词，表达违约、违反义务的概念时须用名词 breach 而非 break。",
      "breach on 不是表示“违反某项条款”的规范介词搭配，后接协议、租约或票据时固定用介词 of。",
      "breached by 是被动语态结构，本空位于 result in a breach of 这一名词结构中，填入后语法不通。",
      "breach of 是表示“违反（合同、法律或义务）”的名词固定搭配，result in a breach of 为合同范本高频用语。"
    ],
    "summaryZh": "在法律文本中表示违反合同、票据或法定义务时须用名词固定搭配 breach of，日常动词 break 不能替代其中的名词形式。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 14,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 14,
      "paraIndex": 1,
      "sectionLabel": "Section 2.5",
      "heading": "无须批准或通知；与文书无冲突",
      "locator": "C009#s14p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC040",
    "type": "synonym",
    "category": "合并收购",
    "tags": [
      "waiver",
      "conditions precedent"
    ],
    "prompt": "根据条款上下文，横线处填入最恰当的英文单词是？",
    "sentence": "which condition may be expressly ______ in writing by JanOne.",
    "target": "",
    "options": [
      "canceled",
      "annulled",
      "revoked",
      "waived"
    ],
    "answer": 3,
    "explanations": [
      "canceled 意为取消整个安排或文件，侧重于消灭条件本身而非受益人放弃对其有利的条件保护。",
      "annulled 指宣告合同或法律行为自始无效，带有司法或权力机关撤销色彩，不用于受益人放弃条件利益。",
      "revoked 通常指撤回要约、授权或已发出的许可，强调撤回先前作出的单方意思表示。",
      "waive 指权利或条件受益人自愿放弃对条件的要求，与先决条件搭配最精准，故用 waived。"
    ],
    "summaryZh": "在先决条件条款中放弃权利须用表示放弃权利之意的动词；取消整体安排或撤销先前授权所用动词均不相同。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 53,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 53,
      "paraIndex": 1,
      "sectionLabel": "Section IV",
      "heading": "CONDITIONS PRECEDENT TO OBLIGATIONS",
      "locator": "C009#s53p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC041",
    "type": "synonym",
    "category": "合并收购",
    "tags": [
      "enforceable",
      "warranties"
    ],
    "prompt": "根据法律英语固定三件套结构，横线处最恰当的英文形容词是？",
    "sentence": "each lease of any portion of the Leased Real Property is valid, binding and ______ in accordance with its terms against the parties thereto and against any other Person with an interest in such Leased Real Property.",
    "target": "",
    "options": [
      "executable",
      "effective",
      "enforceable",
      "operative"
    ],
    "answer": 2,
    "explanations": [
      "executable 多指判决可执行、程序代码可运行或命令可执行，描述合同对当事人的可诉执行性惯用 enforceable。",
      "effective 侧重“生效”，本句已有 valid（有效）与 binding（具约束力），并列三项须指向强制执行维度。",
      "valid, binding and enforceable 是合同效力陈述的法定三件套：有效、具约束力且可依约强制执行。",
      "operative 意为生效运作中，常用于描述财产转让文书开始生效，但本句明确指向按约条款对当事人强制执行的效力。"
    ],
    "summaryZh": "合同效力经典三连表述为 valid, binding and enforceable，强调可按约对当事人强制执行。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 18,
      "paraIndex": 5
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 18,
      "paraIndex": 5,
      "sectionLabel": "Section 2.9",
      "heading": "财产",
      "locator": "C009#s18p5"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC042",
    "type": "synonym",
    "category": "合并收购",
    "tags": [
      "amendment"
    ],
    "prompt": "根据合同修改条款的固定搭配与近义词辨析，横线处最恰当的英文动词是？",
    "sentence": "JanOne, Merger Sub, and Alt5 may ______, modify, or supplement this Agreement at any time, but only in writing duly executed on behalf of each of the parties to be bound thereby.",
    "target": "",
    "options": [
      "abolish",
      "repeal",
      "suspend",
      "amend"
    ],
    "answer": 3,
    "explanations": [
      "abolish 意为彻底废除、取消制度或机构，若填入会与后面的修改、补充并列关系不协调，且本句允许的是修订合同。",
      "repeal 多用于立法机关废止法律法规，不用于合同当事人协商修改合同条款的常规表述。",
      "suspend 意为暂停执行或中止效力，只是暂时停止适用而非对文本内容进行修订，与 supplement 不构成同类并列。",
      "amend, modify, or supplement 是合同修改条款的经典三件套，amend 指正式修订合同条款，语义与 modify 递进并列。"
    ],
    "summaryZh": "Amend, modify, or supplement 是合同修订标准三连动词，repeal 废止法律、abolish 废除制度均不适用。",
    "sourceRef": {
      "docId": "C009",
      "secIndex": 88,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "合并收购",
    "principleSource": {
      "docId": "C009",
      "docTitle": "Agreement and Plan of Merger (JanOne / Alt 5 Sigma)",
      "secIndex": 88,
      "paraIndex": 1,
      "sectionLabel": "Section 10.2",
      "heading": "修订",
      "locator": "C009#s88p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC043",
    "type": "context_meaning",
    "category": "保密协议",
    "tags": [
      "survive",
      "term"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "The obligations of each receiving party hereunder shall survive until such time as all Confidential Information of the other party disclosed hereunder becomes publicly known and made generally available through no action or inaction of the receiving party, or five years from disclosure, whichever is later.",
    "target": "survive",
    "options": [
      "幸免于难",
      "继续有效",
      "留存实物",
      "延命存活"
    ],
    "answer": 1,
    "explanations": [
      "幸免于难强调人或生命在事故中存活下来，本句主语是 obligations（义务），指法律约束力的存续。",
      "在合同终止或期满语境中，survive 是固定法律动词，表示特定条款或义务在期满或终止后继续有效。",
      "留存实物指保留物品本身，本句讨论的是保密义务的持续时间，而不是有形物品是否保留。",
      "延命存活是把生命延续的词义直接套到法律义务上，不如“继续有效”准确表达合同存续力。"
    ],
    "summaryZh": "Survive 在合同语言中专指义务或条款在协议到期或终止后继续有效，必须与表示生物存活的本义相区分。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 10",
      "heading": "Term",
      "locator": "C010#s9p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC044",
    "type": "context_meaning",
    "category": "保密协议",
    "tags": [
      "material non-public information",
      "standstill"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Candidate acknowledges that it is aware that the United States securities laws prohibit any person who has material, non-public information concerning the matters which are the subject of this Agreement from purchasing or selling securities of a company which may be a party to a transaction of the type contemplated hereby or from communicating such information to any other person under circumstances in which it is reasonably foreseeable that such person is likely to purchase or sell such securities.",
    "target": "material, non-public information",
    "options": [
      "重大公开信息",
      "重大非公开信息",
      "一般财务信息",
      "内部培训资料"
    ],
    "answer": 1,
    "explanations": [
      "重大公开信息已在市场公开披露，内幕交易禁令正是针对未公开信息，一旦公开即丧失内幕信息属性。",
      "material, non-public information 即内幕交易法上的重大非公开信息：对股价有重大影响且尚未向市场公开。",
      "一般财务信息未必达到 material（对投资者决策有重大影响）的程度，且本句核心限定是非公开性。",
      "内部培训资料指用于员工学习的一般材料，本句定义的是触发证券法禁止交易条件的信息类型。"
    ],
    "summaryZh": "Material non-public information（MNPI）指重大非公开信息，是证券法内幕交易规则与静止期条款的核心概念。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 13,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 13,
      "paraIndex": 0,
      "sectionLabel": "Section 14",
      "heading": "Standstill",
      "locator": "C010#s13p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC045",
    "type": "connector_cloze",
    "category": "保密协议",
    "tags": [
      "provided that"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "In addition, the receiving party may disclose Confidential Information of the disclosing party that is required by law to be disclosed by the receiving party, ______ the receiving party gives the disclosing party prompt written notice of such requirement prior to such disclosure and uses diligent reasonable efforts to limit disclosure and assist the disclosing party in obtaining an order protecting the information from public disclosure.",
    "target": "",
    "options": [
      "provided that",
      "so that",
      "now that",
      "except that"
    ],
    "answer": 0,
    "explanations": [
      "provided that 在此引出接收方进行法定披露须满足的两个前提条件：提前书面通知披露方并尽力限制披露范围。",
      "so that 表示目的或结果，填入后变成法律强制披露的目的就是发通知，而通知只是附加义务条件，逻辑错位。",
      "now that 表示既然情况已经如此，本句主句是授权性规定，需要用条件限定连词而非原因连词衔接。",
      "except that 表示除了某一事实外，常引导对前面整句的例外修正，而本空后面罗列的是允许披露的行为条件。"
    ],
    "summaryZh": "Provided that 连接授权主句与行使该授权须满足的条件，相当于“但以……为条件”。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 1,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 1,
      "paraIndex": 2,
      "sectionLabel": "Section 1",
      "heading": "Purpose",
      "locator": "C010#s1p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：provided that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC046",
    "type": "connector_cloze",
    "category": "保密协议",
    "tags": [
      "unless"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "The receiving party shall not make any copies of extracts of the Confidential Information ______ the same are previously approved in writing by a duly authorized representative of the disclosing party.",
    "target": "",
    "options": [
      "while",
      "unless",
      "since",
      "once"
    ],
    "answer": 1,
    "explanations": [
      "while 表示在……期间或虽然，填入后语义变成复制与批准同时进行，与“事先批准”的时间与条件逻辑不符。",
      "unless 表示除非，准确表达原则禁止复制、经披露方正式授权代表事先书面批准方为例外的否定条件关系。",
      "since 表示自从或既然，用于时间或原因衔接，本句需要的是对一般禁止性义务设定例外的条件词。",
      "once 表示一旦，填入后变成一旦批准就不得复制，恰好把允许复制变成禁止复制的相反规则。"
    ],
    "summaryZh": "Unless 在禁止性条款后引出允许例外条件，等价于 if... not，逻辑方向须仔细核对。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 4",
      "heading": "Maintenance of Confidentiality",
      "locator": "C010#s3p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：unless",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC047",
    "type": "logic",
    "category": "保密协议",
    "tags": [
      "term",
      "survive"
    ],
    "prompt": "通读该条款，关于本协议期限与保密义务存续时间的关系，下列哪项理解准确？",
    "sentence": "10. Term . The term of this Agreement is 12 months. The obligations of each receiving party hereunder shall survive until such time as all Confidential Information of the other party disclosed hereunder becomes publicly known and made generally available through no action or inaction of the receiving party, or five years from disclosure, whichever is later.",
    "target": "",
    "options": [
      "协议 12 个月期满时所有保密义务立即自动终止，接收方无须继续承担保密责任",
      "保密义务一律固定为协议生效后五年，与具体信息何时公开或何时披露无关",
      "协议有效期为五年，12 个月只是候选人不得终止本协议的锁定期",
      "协议期为 12 个月，但保密义务持续至信息非因接收方行为公开或披露满五年，以较晚者为准"
    ],
    "answer": 3,
    "explanations": [
      "条文专门规定保密义务 shall survive until...，说明其在协议 12 个月届满后仍继续存在，并未同步消灭。",
      "保密义务从每次披露起算五年而非统一从生效日起算，且若届时仍未公开则以公开时点为界，并非固定不变。",
      "条文明确 The term of this Agreement is 12 months，五年只是保密义务的一项下限基准，不是协议有效期。",
      "本条清晰区分了 12 个月的协议期限与保密义务的存续期，并以“两者中较晚者”为界，确保至少五年的保护期。"
    ],
    "summaryZh": "保密协议须区分合同有效期与保密条款存续期（survival），后者按披露时点起算且以后者条件为界。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 10",
      "heading": "Term",
      "locator": "C010#s9p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC048",
    "type": "logic",
    "category": "保密协议",
    "tags": [
      "due diligence",
      "confidentiality"
    ],
    "prompt": "通读该条款，关于接收方保护保密信息的注意标准与复制规则，下列哪项理解准确？",
    "sentence": "4. Maintenance of Confidentiality . The receiving party agrees that it shall take reasonable measures to protect the secrecy of and avoid disclosure and unauthorized use of the Confidential Information. Without limiting the foregoing, the receiving party shall take at least those measures that it takes to protect its own confidential information of like kind, but in no event less than due diligence and care. The receiving party shall not make any copies of extracts of the Confidential Information unless the same are previously approved in writing by a duly authorized representative of the disclosing party. Candidate shall reproduce MGO’s proprietary rights notices on any such approved copies or extracts, in the same manner in which such notices were set forth in or on the original.",
    "target": "",
    "options": [
      "保护标准须至少不低于保护自身同类信息且不得低于应有注意，未经事先书面批准不得复制",
      "只要接收方平时对自己保密信息不管不顾，也可以同等低标准保护对方的保密信息",
      "接收方无需任何批准即可自由复制保密信息，只要在复制件上写明来源即可",
      "接收方的注意义务以“高于行业最高标准”为唯一尺度，即使保护自身信息更严也无须参考"
    ],
    "answer": 0,
    "explanations": [
      "正确结合了保护标准的双底线（比照自身标准但不得低于勤勉注意）以及复制的严格事先书面批准规则。",
      "条文后半句明确规定 in no event less than due diligence and care，否定了以自身低标准降低义务的可能。",
      "条文禁止在未经披露方授权代表事先书面批准前制作副本或摘录，写来源声明是获准复制后的附加义务而非复制条件。",
      "条文设定的是参照自身标准的底线规则而非绝对的“行业最高标准”，后者在文中并无依据。"
    ],
    "summaryZh": "保密维护义务常设“不低于自身保护标准且不违反应有注意”的双重底线，并对复制另加事前审批。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section 4",
      "heading": "Maintenance of Confidentiality",
      "locator": "C010#s3p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC049",
    "type": "synonym",
    "category": "保密协议",
    "tags": [
      "diligent",
      "reasonable efforts"
    ],
    "prompt": "根据句中固定搭配与形近词辨析，横线处最恰当的英文形容词是？",
    "sentence": "In addition, the receiving party may disclose Confidential Information of the disclosing party that is required by law to be disclosed by the receiving party, provided that the receiving party gives the disclosing party prompt written notice of such requirement prior to such disclosure and uses ______ reasonable efforts to limit disclosure and assist the disclosing party in obtaining an order protecting the information from public disclosure.",
    "target": "",
    "options": [
      "dilatory",
      "negligent",
      "diligent",
      "indifferent"
    ],
    "answer": 2,
    "explanations": [
      "dilatory 是 diligent 的常见形近干扰词，但其含义恰好相反，意为“拖延的、故意迟缓的”，放入句意自相矛盾。",
      "negligent 意为疏忽大意的，属于需要避免的过错状态，若用尽责努力来搭配则与法律要求的谨慎标准相悖。",
      "diligent reasonable efforts 是法律文本中的固定搭配，表示“勤勉合理的努力”，修饰接收方协助限制披露的行为。",
      "indifferent 意为冷漠不关心的，cannot 与 reasonable efforts 构成正面的合规努力表述。"
    ],
    "summaryZh": "Diligent 意为勤勉尽责的，构成勤勉努力的固定搭配；形近词 dilatory 却意为拖延迟缓的，二者法律效果完全相反。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 1,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 1,
      "paraIndex": 2,
      "sectionLabel": "Section 1",
      "heading": "Purpose",
      "locator": "C010#s1p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC050",
    "type": "collocation",
    "category": "保密协议",
    "tags": [
      "prior written consent"
    ],
    "prompt": "根据法律英语固定搭配，横线处最恰当的形容词是？",
    "sentence": "In this regard, except with the ______ written consent of MGO in its sole discretion, the Candidate shall not purchase, offer to purchase, contract to purchase, sell, offer for sale, contract to sell, transfer, distribute, grant any option, right or warrant to purchase, pledge, hypothecate or otherwise acquire or dispose of, directly or indirectly, any securities of MGO during the term of this Agreement and for a period of 90 days thereafter.",
    "target": "",
    "options": [
      "prior",
      "preceding",
      "preliminary",
      "preferential"
    ],
    "answer": 0,
    "explanations": [
      "prior written consent 是合同中最常见的固定搭配，意为“事先书面同意”，强调同意须发生在相关行为之前。",
      "preceding 通常指文本或时间上“紧接前面所述的”，如 preceding paragraph（前一段），不用于表达行为之前取得许可。",
      "preliminary 意为初步的、预备性的（如 preliminary hearing 预审），与正式书面同意搭配时不如 prior 准确规范。",
      "preferential 意为优惠的、优先待遇的（如 preferential rights 优先权），与同意在时间上先于行为的含义无关。"
    ],
    "summaryZh": "Prior written consent（事先书面同意）是许可条件的固定法律搭配，prior 突出在行为发生前取得。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 13,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 13,
      "paraIndex": 0,
      "sectionLabel": "Section 14",
      "heading": "Standstill",
      "locator": "C010#s13p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC051",
    "type": "collocation",
    "category": "保密协议",
    "tags": [
      "prevailing party"
    ],
    "prompt": "根据法律英语固定搭配，横线处最恰当的形容词是？",
    "sentence": "The ______ party in any action to enforce this Agreement shall be entitled to costs and attorneys’ fees.",
    "target": "",
    "options": [
      "presiding",
      "prevailing",
      "preceding",
      "prominent"
    ],
    "answer": 1,
    "explanations": [
      "presiding 意为主持庭审的（如 presiding judge 审判长），presiding party 不是胜诉方的法律表达。",
      "prevailing party 是诉讼法与合同费用条款的固定术语，指在诉讼或争议中胜诉的一方。",
      "preceding 指前文的、在先的，用来描述诉讼程序或文件顺序，不能用来表示哪一方在案件中获胜。",
      "prominent 意为著名的、显赫的，诉讼是否产生费用转移取决于胜败结果而非当事人的社会地位。"
    ],
    "summaryZh": "Prevailing party 特指“胜诉方”，常与 attorney’s fees 搭配构成胜诉方费用补偿条款；勿与 presiding 混淆。",
    "sourceRef": {
      "docId": "C010",
      "secIndex": 10,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "保密协议",
    "principleSource": {
      "docId": "C010",
      "docTitle": "Non-Disclosure Agreement (MGO Global)",
      "secIndex": 10,
      "paraIndex": 0,
      "sectionLabel": "Section 11",
      "heading": "Remedies and Fees",
      "locator": "C010#s10p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC052",
    "type": "context_meaning",
    "category": "集团内部服务",
    "tags": [
      "independent contractor"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Each Party is acting in performance of this Agreement as an independent contractor and shall be solely responsible for the payment of compensation of personnel assigned to perform the Services.",
    "target": "independent contractor",
    "options": [
      "独家代理人",
      "独立承包商",
      "隶属雇员",
      "授权经销商"
    ],
    "answer": 1,
    "explanations": [
      "独家代理人对应 exclusive agent，条文明确双方独立且各自承担人员薪酬，恰恰排除了代理隶属属性。",
      "independent contractor 指独立承包商，在法律上独立于委托方，不形成雇佣或代理隶属关系。",
      "隶属雇员即员工（employee），合同专门通过独立承包商身份排除劳动法上的雇主雇员关系。",
      "授权经销商指获得产品销售授权的 reseller 或 distributor，本句强调履约身份和人员薪酬责任而非转售商品。"
    ],
    "summaryZh": "Independent contractor 与 employee 相对，指自负人员报酬与经营责任的独立合同主体。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 17,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 17,
      "paraIndex": 0,
      "sectionLabel": "Section 7",
      "heading": "Independent Contractors",
      "locator": "C011#s17p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC053",
    "type": "context_meaning",
    "category": "集团内部服务",
    "tags": [
      "null and void",
      "assignment"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "Any unauthorized assignment or delegation shall be null and void.",
    "target": "null and void",
    "options": [
      "可撤销的",
      "效力待定",
      "暂时中止",
      "自始无效"
    ],
    "answer": 3,
    "explanations": [
      "可撤销的行为在未被撤销前仍暂时有效，须经权利人行使撤销权才溯及失效，与自始无效的直接性不同。",
      "效力待定指行为已成立但效力须待第三人追认才确定（如无权代理），而本条直接宣告未经授权转让无效。",
      "暂时中止只是法律效果在特定期间暂停，过后恢复，本句明确否定转让行为的效力基础。",
      "null and void 是固定拉丁语源法律词组，意为“自始无效、不产生任何法律效力”，强调法律效果从未发生。"
    ],
    "summaryZh": "Null and void 在法律上表示自始绝对无效、自始不产生约束力，须与可撤销的合同效力状态以及效力待定状态严格区分。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 24,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 24,
      "paraIndex": 0,
      "sectionLabel": "Section 12",
      "heading": "Assignment",
      "locator": "C011#s24p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC054",
    "type": "context_meaning",
    "category": "集团内部服务",
    "tags": [
      "waiver",
      "forbearance"
    ],
    "prompt": "句中 highlighted 部分在本条款中的法律含义是？",
    "sentence": "15.1. No failure, delay of forbearance of either party in exercising any power or right hereunder shall in any way restrict or diminish such party’s rights and powers under this Agreement, or operate as a waiver of any breach or nonperformance by either party of any terms of conditions hereof.",
    "target": "forbearance",
    "options": [
      "克制行权",
      "延期偿债",
      "放弃债权",
      "转让权利"
    ],
    "answer": 0,
    "explanations": [
      "本句写 forbearance in exercising any power or right（克制行使权力或权利），指当事人暂未坚持行使权利而不构成弃权。",
      "延期偿债是 forbearance 在金融债务催收中的具体含义，本句宾语明确是行使权利和权力而非偿还债务。",
      "放弃债权对应 waiver of debt，条文核心恰是“不放弃（no waiver）”，与弃权含义形成对照。",
      "转让权利指 assign rights，本句并未发生权利主体的转移，只是权利暂未行使。"
    ],
    "summaryZh": "Forbearance 结合 in exercising 指对权利行使的克制容忍，并与 waiver（弃权）概念相区分。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 27,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 27,
      "paraIndex": 0,
      "sectionLabel": "Section 15.1",
      "heading": "不弃权",
      "locator": "C011#s27p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC055",
    "type": "connector_cloze",
    "category": "集团内部服务",
    "tags": [
      "notwithstanding"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______ any provision of this Agreement to the contrary, to the extent not prohibited by applicable law, ENDEXX may, in its sole dissolution, which may be exercised for any reason or for no reason whatsoever, terminate this Agreement or any one or more provisions thereof effective as of a date specified by ENDEXX in a written notice given to the HYLA at least 30 days prior to such specified termination date.",
    "target": "",
    "options": [
      "Subject to",
      "Pursuant to",
      "Except for",
      "Notwithstanding"
    ],
    "answer": 3,
    "explanations": [
      "Subject to 表示受后述规定约束，填入后变成 ENDEXX 的终止权反而受“相反条款”限制，与条款优先意图正相反。",
      "Pursuant to 表示根据或依照后述条款行使权利，而本条恰恰要突破任何相反条款的限制，依据方向不符。",
      "Except for 表示除具体对象以外，不能表达在效力上优先于相反条款的规范含义。",
      "Notwithstanding 表示尽管存在……仍然，此处说明即使协议别处规定了相反条款（如长期限），本条终止权仍优先适用。"
    ],
    "summaryZh": "Notwithstanding 用于设定优先适用的“压倒性条款”，与表示从属约束的 Subject to 方向正好相反。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 21,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 21,
      "paraIndex": 0,
      "sectionLabel": "Section 10.2",
      "heading": "Termination Upon Notice",
      "locator": "C011#s21p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：10.2. Termination Upon Notice. Notwithstanding",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QC056",
    "type": "connector_cloze",
    "category": "集团内部服务",
    "tags": [
      "notwithstanding the foregoing"
    ],
    "prompt": "根据条款上下文，横线处最恰当的连接表达是？",
    "sentence": "______, the Receiving Party may disclose such Confidential Information to the extent required or requested by any court of competent jurisdiction or by any government or government agency having jurisdiction over the Receiving Party, but only after giving written notice to Disclosing Party of such request and requirement sufficiently in advance to allow Disclosing Party to determine whether to contest or limit such disclosure and, if so, to take steps to prevent or limit such disclosure.",
    "target": "",
    "options": [
      "Subject to the foregoing",
      "By virtue of the foregoing",
      "In light of the foregoing",
      "Notwithstanding the foregoing"
    ],
    "answer": 3,
    "explanations": [
      "Subject to the foregoing 表示受前述规定约束，若填入则该例外仍被前文绝对禁止所束缚，无法形成有效例外。",
      "By virtue of the foregoing 表示凭借上述规则产生权利，但法定披露权来源于法院或政府命令而非前述保密禁令本身。",
      "In light of the foregoing 意为鉴于上述情况，仅表理由背景，缺乏“优先突破上文一般禁止”的规范转折力度。",
      "Notwithstanding the foregoing 意为“尽管有前述规定”，在此承接上文三项禁止义务，引出法院或政府强制要求披露的例外。"
    ],
    "summaryZh": "Notwithstanding the foregoing 是例外条款引出的标准开场短语，用于突破前文刚设定的一般禁止。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 34,
      "paraIndex": 25
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 34,
      "paraIndex": 25,
      "sectionLabel": "Section 15.8",
      "heading": "标题（后附签署栏、附件 A 服务清单与附件 B 保密协议）",
      "locator": "C011#s34p25"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC057",
    "type": "logic",
    "category": "集团内部服务",
    "tags": [
      "termination",
      "non-renewal"
    ],
    "prompt": "通读该条款，关于协议期限、自动续展与不续展通知，下列哪项理解准确？",
    "sentence": "10.1. Unless earlier terminated by HYLA, this Agreement shall continue and remain in effect for a period of 108 months from the Effective Date and shall be automatically renewed thereafter for successive additional 12-month periods, unless either Party shall give the other Party notice of non-renewal not less than 90 days prior to the end of the original term or of any such renewal period.",
    "target": "",
    "options": [
      "初始期固定为 108 个月且任何一方在期内均绝对不得终止本协议",
      "一方若想终止续展，在当期最后一天口头通知即可阻止自动续展",
      "本协议自生效后每 12 个月自动终止一次，双方须重新签约继续",
      "初始期 108 个月、按 12 个月自动续展，届满前 90 天通知可不续展"
    ],
    "answer": 3,
    "explanations": [
      "条款开头明确写了 Unless earlier terminated by HYLA，并非绝对不可提前终止，且续展周期为 12 个月而非五年。",
      "条文要求通知至少提前九十天发出，最后一天才通知已经错过时限，且应正式通知而非口头。",
      "条文明确 automatically renewed（自动续展），无需双方重新签署新协议即可延续。",
      "准确概括了 108 个月初始期、12 个月自动续展机制、提前不少于 90 天通知不续展以及开头 HYLA 提前终止的但书。"
    ],
    "summaryZh": "长期服务合同常见“长期初始期＋短期滚动自动续展＋提前通知窗口”结构，须核对通知期限与形式。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 20,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 20,
      "paraIndex": 0,
      "sectionLabel": "Section 10.1",
      "heading": "协议期限与自动续展",
      "locator": "C011#s20p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC058",
    "type": "logic",
    "category": "集团内部服务",
    "tags": [
      "limitation of liability",
      "reasonable control"
    ],
    "prompt": "通读该条款，关于未交付服务及超可控原因所致后果的责任划分，下列哪项理解准确？",
    "sentence": "EACH PARTY UNDERSTANDS AND AGREES THAT, WITH RESPECT TO THE SERVICES: (A) NEITHER PARTY WILL BE LIABLE, WHETHER IN CONTRACT, TORT, OR STRICT LIABILITY, TO CUSTOMERS OR SUBSIDIARIES OF THE OTHER PARTY FOR ANY SERVICE NOT DELIVERED, REGARDLESS OF THE REASON FOR NON-DELIVERY; AND (B) NEITHER PARTY WILL BE LIABLE TO CUSTOMERS OR SUBSIDIARIES FOR ACTS OR OMISSIONS OR FOR INFORMATION PROVIDED THROUGH THE SERVICE, OR FOR CAUSES BEYOND THEIR REASONABLE CONTROL.",
    "target": "",
    "options": [
      "只要服务未交付系因不可抗力所致，服务方就须全额赔偿对方终端客户与子公司的一切损失",
      "未交付服务无论原因为何均不向对方客户或子公司担责；对超合理控制原因所致事项亦不向客户或子公司担责",
      "任何一方均须向对方员工个人承担因服务中任何信息不准确产生的惩罚性赔偿责任",
      "双方仅对自身故意违约免责，而对过失导致的未交付行为仍须向终端客户全额赔偿"
    ],
    "answer": 1,
    "explanations": [
      "本段整体是在排除而非扩大对终端客户及子公司的赔偿责任，A 款的“regardless of the reason”直接否定按原因归责。",
      "(A) 款明文规定未交付无论原因为何均不对客户或子公司担责；(B) 款进一步豁免超合理控制原因、行为不作为及信息责任。",
      "本段保护对象是服务方免于向对方客户或子公司担责，并未约定向对方员工支付惩罚性赔偿的义务。",
      "A 款明确把责任限定在双方对客户/子公司的关系上且不管原因为何，不能曲解为仅故意免责、过失仍赔客户。"
    ],
    "summaryZh": "本段通过“无论未交付原因”及“超出合理控制原因”等措辞，将客户与子公司风险挡在服务方责任之外。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 23,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 23,
      "paraIndex": 1,
      "sectionLabel": "Section 11",
      "heading": "Limitation of Liability",
      "locator": "C011#s23p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC059",
    "type": "collocation",
    "category": "集团内部服务",
    "tags": [
      "by reference",
      "entire agreement"
    ],
    "prompt": "根据法律英语固定搭配，横线处最恰当的短语是？",
    "sentence": "12. The notice provisions of the ISA are incorporated herein ______ as if set forth herein in full.",
    "target": "",
    "options": [
      "by rote",
      "by memory",
      "by reference",
      "by default"
    ],
    "answer": 2,
    "explanations": [
      "by rote 意为机械地死记硬背（如 learn by rote），属于教育学固定搭配，与法律文件并入毫无关系。",
      "by memory 表示凭记忆行事，法律文件的并入须依明确援引而非靠人的记忆复述。",
      "incorporate... by reference 是合同起草的固定术语，指“通过援引方式并入”，使其他文件条款视同写入本协议。",
      "by default 意为在违约情况下或系统默认状态下，不能表达将另一合同通知条款正式纳入本协议的方式。"
    ],
    "summaryZh": "Incorporate by reference 指合同通过援引并入外部文件条款，使未全文抄写的条款同样具有约束力。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 34,
      "paraIndex": 34
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 34,
      "paraIndex": 34,
      "sectionLabel": "Section 15.8",
      "heading": "标题（后附签署栏、附件 A 服务清单与附件 B 保密协议）",
      "locator": "C011#s34p34"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QC060",
    "type": "synonym",
    "category": "集团内部服务",
    "tags": [
      "restore",
      "quality standards"
    ],
    "prompt": "根据句中搭配与近义动词辨析，横线处最恰当的英文动词是？",
    "sentence": "If HYLA notifies ENDEXX that any of the Services provided hereunder falls below the established quality standards, ENDEXX shall, at its expense and as soon as practicable but in any event within 30 days, take such corrective action as is necessary to ______ its quality and usage to the required standard.",
    "target": "",
    "options": [
      "restore",
      "recover",
      "repair",
      "renovate"
    ],
    "answer": 0,
    "explanations": [
      "使某物恢复到既定标准状态是 restore 的典型用法，本句空格后宾语为服务质量与用途。",
      "recover 作及物动词主要指收回或找回失去的财物，表达把质量恢复至既定标准时不如 restore 恰当。",
      "repair 侧重修补有裂缝或故障的具体器物，虽可修理设备，但与抽象的服务质量（quality）恢复到标准的搭配不如 restore。",
      "renovate 意为翻新、装修或彻底革新使焕然一新，强调焕然一新而非恢复至原有既定标准。"
    ],
    "summaryZh": "Restore 指将质量恢复至既定标准状态；recover 侧重找回失物，repair 则侧重修补损坏物件。",
    "sourceRef": {
      "docId": "C011",
      "secIndex": 18,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "集团内部服务",
    "principleSource": {
      "docId": "C011",
      "docTitle": "Intercompany Services Agreement (ENDEXX and HYLA)",
      "secIndex": 18,
      "paraIndex": 0,
      "sectionLabel": "Section 8",
      "heading": "Quality Control",
      "locator": "C011#s18p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK001",
    "type": "context_meaning",
    "category": "商事仲裁",
    "tags": [
      "saving clause",
      "arbitration agreement"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "This saving clause permits agreements to arbitrate to be invalidated by \"generally applicable contract defenses, such as fraud, duress, or unconscionability,\" but not by defenses that apply only to arbitration or that derive their meaning from the fact that an agreement to arbitrate is at issue.",
    "target": "saving clause",
    "options": [
      "保留一般合同撤销抗辩仍可适用的条款",
      "允许当事人随时撤回仲裁请求的条款",
      "授权仲裁庭扩张自身管辖范围的条款",
      "排除一切州合同法适用于仲裁的条款"
    ],
    "answer": 0,
    "explanations": [
      "saving clause 指成文法中的保留或但书条款，此处特指 FAA 第2条保留一般合同法撤销理由适用的但书。",
      "该短语与当事人是否撤回仲裁申请无关，原文讨论的是仲裁协议在何种实体法理由下可被宣告无效。",
      "saving clause 并不授予仲裁庭自裁管辖权，它是关于法院或法律何时可不执行仲裁约定的限制条款。",
      "恰恰相反，saving clause 的作用正是保留普通法与衡平法上的一般合同抗辩，而非排除州合同法。"
    ],
    "summaryZh": "考点：FAA 第2条 saving clause 是保留一般合同撤销理由的但书，仅允许非专门针对仲裁的抗辩。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 2,
      "paraIndex": 3
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 2,
      "paraIndex": 3,
      "sectionLabel": "Section II",
      "heading": "Part II",
      "locator": "K001#s2p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK002",
    "type": "context_meaning",
    "category": "商事仲裁",
    "tags": [
      "exculpatory",
      "unconscionability"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "The Concepcions opposed the motion, contending that the arbitration agreement was unconscionable and unlawfully exculpatory under California law because it disallowed classwide procedures.",
    "target": "exculpatory",
    "options": [
      "明确要求双方必须提起集体诉讼",
      "旨在免除一方本应承担的法律责任",
      "授权法院重新审理全部合同争议",
      "约定由败诉一方承担全部诉讼费用"
    ],
    "answer": 1,
    "explanations": [
      "exculpatory 与集体诉讼程序是否存在无直接语义关联，句中“排除集体程序”只是被指控免责的具体表现。",
      "此处“免除责任的”是日常罕见但合同法常见的义项；exculpatory 指试图免除自身依法应负责任。",
      "该词修饰仲裁协议的性质（显失公平且违法免责），不涉及授权法院对案件进行复审。",
      "exculpatory 指免除实体或法律责任本身，不是分配诉讼费用或律师费负担的条款。"
    ],
    "summaryZh": "考点：exculpatory clause 是“免责条款”，在消费者合同法中常与显失公平及违反公共政策抗辩相连。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 1,
      "paraIndex": 3
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 1,
      "paraIndex": 3,
      "sectionLabel": "Section I",
      "heading": "Part I",
      "locator": "K001#s1p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK003",
    "type": "connector_cloze",
    "category": "商事仲裁",
    "tags": [
      "Federal Arbitration Act",
      "saving clause"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "shall be valid, irrevocable, and enforceable, ______ such grounds as exist at law or in equity for the revocation of any contract.",
    "target": "",
    "options": [
      "regardless of",
      "because of",
      "save upon",
      "contrary to"
    ],
    "answer": 2,
    "explanations": [
      "regardless of 意为“不考虑、无论”，填入后表示不论有何撤销理由协议均有效，与条文保留例外的本意完全相反。",
      "because of 表示因果关系“由于……理由”，此处条文要表达的是撤销的例外依据，而非仲裁协议有效的因果原因。",
      "save upon 是古雅正式的法律连接表达，相当于 except upon，意为“除……理由外”，引出仲裁协议可撤销的例外条件。",
      "contrary to 意为“与……相反”，其后接规范或事实标准，不能表达“除某种法定理由外”的但书关系。"
    ],
    "summaryZh": "考点：save upon such grounds as ... 是 FAA 第2条经典但书结构，功能等同 except on such grounds as。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 2,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 2,
      "paraIndex": 1,
      "sectionLabel": "Section II",
      "heading": "Part II",
      "locator": "K001#s2p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：save upon",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK004",
    "type": "connector_cloze",
    "category": "商事仲裁",
    "tags": [
      "arbitration agreement",
      "Federal Rules of Civil Procedure"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "Parties could agree to arbitrate ______ the Federal Rules of Civil Procedure, or pursuant to a discovery process rivaling that in litigation.",
    "target": "",
    "options": [
      "pursuant to",
      "in lieu of",
      "irrespective of",
      "on account of"
    ],
    "answer": 0,
    "explanations": [
      "pursuant to 意为“依据、按照”，此处说明当事人可约定按照《联邦民事诉讼规则》或类似的查明程序进行仲裁。",
      "in lieu of 意为“代替、取代”，若填入则表示不按规则而用规则替代仲裁，与后文 or pursuant to 的平行列举不符。",
      "irrespective of 意为“不考虑、不受……约束”，放入后表示无视联邦诉讼规则，恰好颠倒作者想要举例说明的逻辑。",
      "on account of 意为“由于……的原因”，用于表示原因而非行为所遵循的规则或法律依据。"
    ],
    "summaryZh": "考点：pursuant to 引出程序依据；原句以 or pursuant to ... 平行列举两种当事人可合意选择的程序框架。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 4,
      "paraIndex": 13
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 4,
      "paraIndex": 13,
      "sectionLabel": "Section III.B",
      "heading": "Part III.B",
      "locator": "K001#s4p13"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：pursuant to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK005",
    "type": "logic",
    "category": "商事仲裁",
    "tags": [
      "classwide arbitration",
      "Discover Bank rule"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "Although the rule does not require classwide arbitration, it allows any party to a consumer contract to demand it ex post.",
    "target": "",
    "options": [
      "该规则直接规定所有消费者合同争议都必须以集体仲裁方式加以解决。",
      "只要消费者提出集体仲裁请求，仲裁机构就必须直接裁决企业败诉。",
      "企业在争议发生后有权单方否决消费者提出的集体仲裁程序要求。",
      "该规则本身不强制集体仲裁，但允许消费者一方在事后要求适用集体程序。"
    ],
    "answer": 3,
    "explanations": [
      "误把 Although 后的让步从句当成主句结论；原文主句恰恰强调消费者可以在事后单方要求启动集体仲裁。",
      "本句仅涉及程序形式的选择权归属，完全没有规定实体争议中仲裁机构必须作出何种胜败裁决。",
      "句中主语为“任何一方（any party）”，在适用语境下实际指消费者可单方要求，而非赋予企业否决权。",
      "Although 引导让步状语，准确区分了规则文本（不直接强制）与实际赋权效果（任何一方可事后要求集体仲裁）。"
    ],
    "summaryZh": "考点：让步结构 Although ... 强调间接效果：州法规则未直接强制集体仲裁，却赋予当事人事后强制转换程序的能力。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 4,
      "paraIndex": 6
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 4,
      "paraIndex": 6,
      "sectionLabel": "Section III.B",
      "heading": "Part III.B",
      "locator": "K001#s4p6"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK006",
    "type": "logic",
    "category": "商事仲裁",
    "tags": [
      "saving clause",
      "pre-emption"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "Although § 2's saving clause preserves generally applicable contract defenses, nothing in it suggests an intent to preserve state-law rules that stand as an obstacle to the accomplishment of the FAA's objectives.",
    "target": "",
    "options": [
      "只要州法抗辩在名义上普遍适用于所有合同，就绝对不会受到联邦法排除。",
      "保留条款允许一般合同抗辩，但州法若阻碍 FAA 目的实现仍可被优先排除。",
      "FAA 的优先适用仅以州立法机关明示宣布禁止仲裁协议为前提条件。",
      "保留条款赋予了各州为维护自身公共政策而改写联邦仲裁规则的权限。"
    ],
    "answer": 1,
    "explanations": [
      "把“名义上普遍适用”误当作绝对豁免条件；多数意见明确指出 saving clause 并不保护阻碍 FAA 目的的规则。",
      "正确把握 Although 的转折：保留一般合同抗辩不等于保留一切州法规则，阻碍 FAA 宗旨的障碍规则仍可被排除。",
      "本段并未把优先适用限于“明示禁止仲裁”这一种情形，后文恰恰讨论的是表面一般适用的规则如何被排除。",
      "主客关系颠倒；saving clause 是对联邦法抗辩范围的界定，绝不是授权州法去改写联邦仲裁政策。"
    ],
    "summaryZh": "考点：区分“一般适用”的形式标准与“不阻碍 FAA 目的”的实质标准，后者是优先适用审查的最终防线。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 3,
      "paraIndex": 5
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 3,
      "paraIndex": 5,
      "sectionLabel": "Section III.A",
      "heading": "Part III.A",
      "locator": "K001#s3p5"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK007",
    "type": "synonym",
    "category": "商事仲裁",
    "tags": [
      "interfere with",
      "pre-emption"
    ],
    "prompt": "根据本句法律语境与词义辨析，横线处最恰当的词或短语是哪一项？",
    "sentence": "California's Discover Bank rule similarly ______ with arbitration.",
    "target": "",
    "options": [
      "coincides",
      "harmonizes",
      "complies",
      "interferes"
    ],
    "answer": 3,
    "explanations": [
      "coincide with 意为“与……同时发生或恰好一致”，不能表达法院所认定的州法规则对联邦仲裁制度的负面干预。",
      "harmonize with 意为“与……协调一致”，放入后语义与全文认为 Discover Bank 规则阻碍仲裁的立场正相反。",
      "comply with 意为“遵守”，其逻辑主语通常应为受规则约束的主体行为，而本段论点是规则对仲裁机制的干扰。",
      "interfere with 表示“干预、妨碍”，句中 similarly 承接前文对仲裁目的的讨论，指出该州法规则同样干扰仲裁运行。"
    ],
    "summaryZh": "考点：interfere with 在法律语境中常表示“干预、妨碍”某项制度或权利；注意与表示一致的近形短语区分。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 4,
      "paraIndex": 6
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 4,
      "paraIndex": 6,
      "sectionLabel": "Section III.B",
      "heading": "Part III.B",
      "locator": "K001#s4p6"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK008",
    "type": "collocation",
    "category": "商事仲裁",
    "tags": [
      "contract of adhesion",
      "unconscionability"
    ],
    "prompt": "根据法律英语的固定搭配与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "[W]hen the waiver is found in a consumer ______ in a setting in which disputes between the contracting parties predictably involve small amounts of damages, and when it is alleged that the party with the superior bargaining power has carried out a scheme to deliberately cheat large numbers of consumers out of individually small sums of money, then... the waiver becomes in practice the exemption of the party 'from responsibility for [its] own fraud, or willful injury to the person or property of another.' Under these circumstances, such waivers are unconscionable under California law and should not be enforced.",
    "target": "",
    "options": [
      "privity of contract",
      "breach of contract",
      "contract of adhesion",
      "freedom of contract"
    ],
    "answer": 2,
    "explanations": [
      "privity of contract 指“合同相对性”，描述合同仅在缔约方之间产生约束力的原则，与强弱谈判力结构无关。",
      "breach of contract 指“违约”，原句讨论的是合同中弃权条款在何种合同形态下不可执行，并非讨论违约事实。",
      "contract of adhesion 是“附合合同”的固定术语，句中优势谈判力（superior bargaining power）正是其典型特征。",
      "freedom of contract 指“合同自由”，而附合合同的核心特征恰恰是一方缺乏实际协商空间，与该概念形成对照。"
    ],
    "summaryZh": "考点：contract of adhesion 指附合（格式）合同，常与优势谈判力和显失公平原则共现。",
    "sourceRef": {
      "docId": "K001",
      "secIndex": 2,
      "paraIndex": 6
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K001",
      "docTitle": "AT&T Mobility LLC v. Concepcion",
      "secIndex": 2,
      "paraIndex": 6,
      "sectionLabel": "Section II",
      "heading": "Part II",
      "locator": "K001#s2p6"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK009",
    "type": "context_meaning",
    "category": "国际投资仲裁",
    "tags": [
      "observe",
      "umbrella clause"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "The Claimant invokes yet another ground on which the protection and guarantees of the Treaty have been breached by the Respondent, as under Article II(2)(c) of the Treaty which provides that each party \"shall observe any obligation it may have entered into with regard to investments.",
    "target": "observe",
    "options": [
      "遵守并履行（所承担的义务）",
      "仔细观察并记录投资的经营状况",
      "派观察员列席公司董事会会议",
      "注意到并评论东道国的新法律"
    ],
    "answer": 0,
    "explanations": [
      "observe 在法律文本中接 obligation（义务）时是正式用语，意为“遵守、履行义务”，此处对应条约保护伞条款。",
      "observe 的日常义“观察”在此不适用；条约义务不能用“观察义务”来搭配，投资保护条款规定的是行为约束。",
      "“派观察员列席会议”是公司治理或外交实践含义，observe 本身也不带“派代表出席”的及物动词用法。",
      "“注意到并评论法律”混淆了 observe 表示“评论说”的口语引申义；在 shall observe any obligation 结构中只能指履约。"
    ],
    "summaryZh": "考点：法律英语中 observe an obligation / treaty 意为“遵守、履行义务”，是 umbrella clause 的典型措辞。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section ¶¶ 296–303",
      "heading": "The Umbrella Clause",
      "locator": "K002#s3p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK010",
    "type": "context_meaning",
    "category": "国际投资仲裁",
    "tags": [
      "engage",
      "treaty protection"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "The standard of protection of the treaty will be engaged only when there is a specific breach of treaty rights and obligations or a violation of contract rights protected under the treaty.",
    "target": "engaged",
    "options": [
      "（投资者）正式受聘成为公司员工",
      "（条约保护标准）被触发并开始适用",
      "（仲裁庭）正忙于审理其他未决案件",
      "（当事人）公开宣布订婚或合作意向"
    ],
    "answer": 1,
    "explanations": [
      "“受聘成为员工”是 engage 在商业雇佣语境下的常见义项，但本句主语是 the standard of protection 而非自然人。",
      "engage 此处用于抽象法律标准作主语的被动表达，意为“被触发、被援引适用”，说明保护伞条款启动的门槛。",
      "“忙于处理事务”多指人 be engaged in activities，且后接 only when 的具体违约条件表明此处讨论适用要件。",
      "“订婚”是 engage 的名词 engagement 所对应的日常含义之一，与国际投资法上的条约保护标准毫无关系。"
    ],
    "summaryZh": "考点：法律英语中标准、条款或机制 be engaged 表示“被触发、被适用”，常以 only when 限定触发条件。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 3,
      "paraIndex": 3
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 3,
      "paraIndex": 3,
      "sectionLabel": "Section ¶¶ 296–303",
      "heading": "The Umbrella Clause",
      "locator": "K002#s3p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK011",
    "type": "connector_cloze",
    "category": "国际投资仲裁",
    "tags": [
      "differentiation",
      "to the extent that"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "Be that as it may, the fact is that ______ the measures persisted beyond the crisis, the differentiation between various categories or groups of businesses becomes more difficult to explain.",
    "target": "",
    "options": [
      "in the event that",
      "on condition that",
      "notwithstanding that",
      "to the extent that"
    ],
    "answer": 3,
    "explanations": [
      "in the event that 表示“如果发生某事”的单纯假设；原文并非假设危机后持续，而是说明持续越久越难解释。",
      "on condition that 意为“以……为条件”，把解释难度难倒的原因表述成一种人为约定的条件，逻辑关系不符。",
      "notwithstanding that 意为“尽管……”，表示让步关系，与句中随程度加深而问题加剧的正向逻辑相反。",
      "to the extent that 表示“在……持续的范围或程度上”，强调差别待遇解释难度随措施超出危机持续程度而增加。"
    ],
    "summaryZh": "考点：to the extent that 限定因果或程度范围，区别于假设（in the event that）与条件（on condition that）。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 2,
      "paraIndex": 9
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 2,
      "paraIndex": 9,
      "sectionLabel": "Section ¶¶ 285–295",
      "heading": "Arbitrariness and/or Discrimination",
      "locator": "K002#s2p9"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：to the extent that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK012",
    "type": "connector_cloze",
    "category": "国际投资仲裁",
    "tags": [
      "insofar as",
      "fair and equitable treatment"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "Under this provision, the Claimant asserts that Argentina has breached the fair and equitable treatment standard and has not ensured full protection and security to the investment, particularly ______ it has profoundly altered the stability and predictability of the investment environment, an assurance that was key to its decision to invest.",
    "target": "",
    "options": [
      "even though",
      "insofar as",
      "provided that",
      "so long as"
    ],
    "answer": 1,
    "explanations": [
      "even though 表示“尽管、即使”的让步关系，放入后会把申请人主张违约的具体方面误写成对违约事实的让步。",
      "insofar as 意为“在……的范围内、就……而言”，此处说明阿根廷在“改变投资环境稳定性与可预见性”这一特定方面违反 FET。",
      "provided that 表示“只要、以……为条件”，常用于规定义务前提，而本句是在指出对方违约行为所涉的具体范围。",
      "so long as 既可表“只要”也可表“在……期间”，均未准确传达申请人把指控限定于特定损害侧面的含义。"
    ],
    "summaryZh": "考点：insofar as 在法律论证中限定主张或规则的适用范围（在何方面成立），不等同于单纯条件或让步连接词。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 1,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 1,
      "paraIndex": 1,
      "sectionLabel": "Section ¶¶ 266–284",
      "heading": "Fair and Equitable Treatment",
      "locator": "K002#s1p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：insofar as",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK013",
    "type": "logic",
    "category": "国际投资仲裁",
    "tags": [
      "necessity",
      "International Law Commission"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "The International Law Commission's comment to the effect that the plea of necessity is \"excluded if there are other (otherwise lawful) means available, even if they may be more costly or less convenient,\" is persuasive in assisting this Tribunal in concluding that the measures adopted were not the only steps available.",
    "target": "",
    "options": [
      "只要存在其他本身合法的手段，即便成本更高或较不方便，必要抗辩的“唯一办法”要件仍不成立。",
      "只有当其他替代手段的成本低于所采取措施时，必要抗辩才会被国际法排除。",
      "其他手段若在实施上较不方便，可被视为不存在替代方案从而支持必要抗辩。",
      "仲裁庭的职责是在各种政策替代方案中选出成本最低且最便利的一种措施。"
    ],
    "answer": 0,
    "explanations": [
      "准确还原 even if 让步内含的极值规则：成本更高、较不方便并不排除替代手段的存在，因而击破“唯一办法”要件。",
      "错误地把成本比较当作门槛；even if they may be more costly 明确排除了“替代方案必须更便宜”这一推论。",
      "漏掉括号内 otherwise lawful 及 even if 的限定，把“较不方便”误读成可以视为无替代手段的理由。",
      "本段明确说仲裁庭任务是确定是否存在多条途径，而非评判哪种政策更好，这正是 ¶323 强调的职责边界。"
    ],
    "summaryZh": "考点：必要性“唯一办法”要件中，其他合法手段即使成本更高或较不方便，也足以排除必要抗辩。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 5,
      "paraIndex": 9
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 5,
      "paraIndex": 9,
      "sectionLabel": "Section ¶¶ 315–331",
      "heading": "State of Necessity: Findings of the Tribunal under Customary International Law",
      "locator": "K002#s5p9"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK014",
    "type": "logic",
    "category": "国际投资仲裁",
    "tags": [
      "stability and predictability",
      "specific commitments"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "It is not a question of whether the legal framework might need to be frozen as it can always evolve and be adapted to changing circumstances, but neither is it a question of whether the framework can be dispensed with altogether when specific commitments to the contrary have been made.",
    "target": "",
    "options": [
      "法律框架一旦建立就必须永久冻结，任何演进或适应变化的修改都不被允许。",
      "只要法律框架能够适应变化，国家即可不受约束地废除所有具体投资承诺。",
      "法律框架可以演进适应变化，但在已作出相反的具体承诺时不能被整体抛弃。",
      "特定承诺的存在意味着法律框架的任何局部调整都会自动构成条约违约。"
    ],
    "answer": 2,
    "explanations": [
      "把第一个分句“框架可以演进”误读为“必须冻结”，恰好是原文明确否定（not a question of freezing）的观点。",
      "只保留前半句的可演进性而删掉后半句 but neither 的转折限制，误以为国家可不受具体承诺约束。",
      "本句以两个对称否定纠正两种极端：既不要求冻结法律，也反对在作出具体相反承诺时彻底废弃该框架。",
      "错误推出“任何局部调整都违约”，原文禁止的是在有具体承诺时整体抛弃（dispensed with altogether）框架。"
    ],
    "summaryZh": "考点：理解双重否定的对称结构：FET 稳定性既非永久冻结，也非允许国家在有具体承诺时彻底废弃法律框架。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 1,
      "paraIndex": 11
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 1,
      "paraIndex": 11,
      "sectionLabel": "Section ¶¶ 266–284",
      "heading": "Fair and Equitable Treatment",
      "locator": "K002#s1p11"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK015",
    "type": "synonym",
    "category": "国际投资仲裁",
    "tags": [
      "elude",
      "international obligations"
    ],
    "prompt": "根据本句法律语境与词义辨析，横线处最恰当的词或短语是哪一项？",
    "sentence": "If strict and demanding conditions are not required or are loosely applied, any State could invoke necessity to ______ its international obligations.",
    "target": "",
    "options": [
      "undertake",
      "discharge",
      "elude",
      "assume"
    ],
    "answer": 2,
    "explanations": [
      "undertake obligations 指“承担义务”，是表态愿意受约束的正面行为，放入后会使滥用例外逃避义务的逻辑颠倒。",
      "discharge obligations 指“履行、清偿义务”，属于依法完成履约的正式术语，与通过借口逃避义务语义相反。",
      "elude 在此处指“巧妙地逃避、规避”国际义务，与前文“任何国家都可援引必要”的滥用情形完全契合。",
      "assume obligations 意为“承担（假设）义务”，强调把义务加于自身，而本句批评的是国家逃避既有义务。"
    ],
    "summaryZh": "考点：elude 表示“逃避（义务）”，区别于 undertake、assume、discharge 等承担或履行义务的搭配。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 5,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 5,
      "paraIndex": 2,
      "sectionLabel": "Section ¶¶ 315–331",
      "heading": "State of Necessity: Findings of the Tribunal under Customary International Law",
      "locator": "K002#s5p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK016",
    "type": "collocation",
    "category": "国际投资仲裁",
    "tags": [
      "preclusion of wrongfulness",
      "state of necessity"
    ],
    "prompt": "根据法律英语的固定搭配与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "It follows that the relative effect that can be reasonably attributed to the crisis does not allow for a finding on ______ of wrongfulness.",
    "target": "",
    "options": [
      "exclusion",
      "preclusion",
      "prevention",
      "prohibition"
    ],
    "answer": 1,
    "explanations": [
      "exclusion 虽也可译为“排除”，但通常指把某物或某人从群体、范围中排除出去（如管辖排除），不用于不法性评价。",
      "preclusion of wrongfulness 是国际责任法固定术语，对应中文“排除（行为）不法性”，指阻却行为违法性的法律事由。",
      "prevention 强调在事件发生前“预防、防止”其发生；排除不法性是对已发生行为法律性质的评价而非事前阻止。",
      "prohibition 指“禁止、禁令”（如条约禁止某行为），与被违反义务的不法性评价不是同一概念。"
    ],
    "summaryZh": "考点：preclusion of wrongfulness 是国际法委员会与国家责任判例的固定术语，专指“排除行为的不法性”。",
    "sourceRef": {
      "docId": "K002",
      "secIndex": 5,
      "paraIndex": 6
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际投资仲裁",
    "principleSource": {
      "docId": "K002",
      "docTitle": "CMS Gas Transmission Company v. The Argentine Republic",
      "secIndex": 5,
      "paraIndex": 6,
      "sectionLabel": "Section ¶¶ 315–331",
      "heading": "State of Necessity: Findings of the Tribunal under Customary International Law",
      "locator": "K002#s5p6"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK017",
    "type": "context_meaning",
    "category": "国际贸易争端",
    "tags": [
      "chapeau",
      "Article XX"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "We commence the second tier of our analysis with an examination of the ordinary meaning of the words of the chapeau.",
    "target": "chapeau",
    "options": [
      "法语法律文书中用于列明税率的附件目录",
      "上诉机构报告末尾附具的专家个人意见",
      "GATT 第XX条开头的引言条款及其限制标准",
      "各成员在关税谈判中提交的减让清单"
    ],
    "answer": 2,
    "explanations": [
      "把 chapeau 当作普通法语词汇直译为某类“帽子/目录附件”属于望文生义，它在 WTO 法中有高度固定的技术含义。",
      "本句明确说审查 chapeau 的 ordinary meaning（通常含义），说明它是有正式法律文本的条款而非个人意见部分。",
      "chapeau 源自法语“帽子”，在 WTO 法语和英文判例中专指 GATT 第XX条开头对所有具体款项共同适用的引言限制条款。",
      "chapeau 与关税减让谈判清单无关，它是争端解决中审查例外措施实施方式合法性的解释对象。"
    ],
    "summaryZh": "考点：WTO 法语借词 chapeau 特指 GATT 第XX条开头的引言部分，是第XX条例外两步分析法的第二步依据。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 2,
      "paraIndex": 4
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 2,
      "paraIndex": 4,
      "sectionLabel": "Section ¶¶ 146–160",
      "heading": "The Article XX Chapeau: General Considerations",
      "locator": "K003#s2p4"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK018",
    "type": "context_meaning",
    "category": "国际贸易争端",
    "tags": [
      "colour",
      "interpretation"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "As this preambular language reflects the intentions of negotiators of the WTO Agreement, we believe it must add colour, texture and shading to our interpretation of the agreements annexed to the WTO Agreement, in this case, the GATT 1994.",
    "target": "colour",
    "options": [
      "使法律文本在印刷装帧上更加美观悦目的颜料色彩",
      "为条约解释增添的丰富背景内涵与意蕴层次",
      "为不同缔约方的贸易配额所作的彩色图表标记",
      "条约在签署生效后每隔若干年更换一次的封面颜色"
    ],
    "answer": 1,
    "explanations": [
      "将 colour 按字面物理义理解为印刷颜料，忽视了它与 interpretation（解释）及 texture、shading 构成的一组文学隐喻。",
      "colour 与 texture（肌理）、shading（明暗层次）并列作隐喻，指序言为解释成员权利义务赋予的背景色彩与丰富内涵。",
      "彩色图表标记同样是对“颜色”词义的具象化误读；本句讨论的是《WTO协定》序言如何影响法律解释。",
      "更换封面颜色属于对文本物质载体的想象，脱离了原句“序言意图—解释 WTO 附件协定”的语法和逻辑结构。"
    ],
    "summaryZh": "考点：add colour, texture and shading 是上诉机构的解释隐喻，指赋予法律解释背景内涵与层次。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 2,
      "paraIndex": 7
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 2,
      "paraIndex": 7,
      "sectionLabel": "Section ¶¶ 146–160",
      "heading": "The Article XX Chapeau: General Considerations",
      "locator": "K003#s2p7"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK019",
    "type": "connector_cloze",
    "category": "国际贸易争端",
    "tags": [
      "in conjunction with",
      "Article XX(g)"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "Accordingly, we hold that Section 609 is a measure made effective ______ the restrictions on domestic harvesting of shrimp, as required by Article XX(g).",
    "target": "",
    "options": [
      "in contrast with",
      "in disregard of",
      "in conjunction with",
      "in exchange for"
    ],
    "answer": 2,
    "explanations": [
      "in contrast with 意为“与……形成对照”，把措施与国内限制的关系说成对比对立，违背了条文要求的结合关系。",
      "in disregard of 意为“不顾、无视”，放入后表示美国措施完全不顾国内捕捞限制，与原段论证公平对等的结论相反。",
      "in conjunction with 意为“与……相结合（共同）”，准确对应 GATT 第XX条(g)项“与国内限制相结合而有效实施”的要求。",
      "in exchange for 意为“作为交换……的代价”，表达交易对价关系，此处措施与国内限制之间不存在互换交易。"
    ],
    "summaryZh": "考点：in conjunction with 对应第XX条(g)项“与国内限制相结合而有效实施”的固定措辞。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 1,
      "paraIndex": 10
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 1,
      "paraIndex": 10,
      "sectionLabel": "Section ¶¶ 135–145",
      "heading": "Article XX(g): \"Relating to\" Conservation and Domestic Restrictions",
      "locator": "K003#s1p10"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in conjunction with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK020",
    "type": "connector_cloze",
    "category": "国际贸易争端",
    "tags": [
      "subject to",
      "chapeau"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "In our view, the language of the chapeau makes clear that each of the exceptions in paragraphs (a) to (j) of Article XX is a limited and conditional exception from the substantive obligations contained in the other provisions of the GATT 1994, that is to say, the ultimate availability of the exception is ______ the compliance by the invoking Member with the requirements of the chapeau.",
    "target": "",
    "options": [
      "prior to",
      "contrary to",
      "pursuant to",
      "subject to"
    ],
    "answer": 3,
    "explanations": [
      "prior to 仅表示时间先后“在……之前”，例外适用与遵守引言不是谁先谁后的时间顺序，而是条件依存关系。",
      "contrary to 意为“与……相反”，填入后表示例外适用与遵守引言相冲突，与条款限制例外适用的本意不符。",
      "pursuant to 意为“依据、按照”，通常引出程序所遵循的规则；此处强调“取决于遵守情况”的条件性而非单纯依据。",
      "be subject to 在此表示“取决于、以……为条件/前提”，说明例外最终能否适用取决于援引成员是否遵守引言要求。"
    ],
    "summaryZh": "考点：be subject to 是条件与限制关系的核心表达（“以……为条件/取决于……”），区别于时间与依据表达。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 2,
      "paraIndex": 11
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 2,
      "paraIndex": 11,
      "sectionLabel": "Section ¶¶ 146–160",
      "heading": "The Article XX Chapeau: General Considerations",
      "locator": "K003#s2p11"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：subject to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK021",
    "type": "logic",
    "category": "国际贸易争端",
    "tags": [
      "provisional justification",
      "two-tier analysis"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "If the measure is not held provisionally justified under Article XX(g), it cannot be ultimately justified under the chapeau of Article XX.",
    "target": "",
    "options": [
      "只要措施在第XX条(g)项下获得初步正当化，就必然自动满足引言并最终获得正当化。",
      "措施在第XX条(g)项下未获初步正当化时，仍可由第XX条引言单独赋予其终局正当化。",
      "引言审查可以替代第XX条具体款项审查，只要政策目标正当即可直接跳过(g)项。",
      "未在第XX条(g)项下获得初步正当化是终局正当化的否定条件，即无法再在引言下获得最终正当化。"
    ],
    "answer": 3,
    "explanations": [
      "犯了把必要条件当充分条件的错误；初步正当化只是第一步，后句马上指出落入(g)项并不保证符合引言。",
      "直接颠倒了条件否定方向；原文明言未在(g)项下初步正当化的措施“cannot”在引言下最终正当化。",
      "混淆了两个审查层次的先后顺序；政策目标正当性恰在(g)项审查，引言不能补救(g)项层面的失败。",
      "本句表达必要条件逻辑：在(g)项初步正当化是最终正当化的必要前提（无之则必无），并非充分条件。"
    ],
    "summaryZh": "考点：两步分析中，第XX条(g)项初步正当化是引言下终局正当化的必要条件而非充分条件。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 2,
      "paraIndex": 3
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 2,
      "paraIndex": 3,
      "sectionLabel": "Section ¶¶ 146–160",
      "heading": "The Article XX Chapeau: General Considerations",
      "locator": "K003#s2p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK022",
    "type": "logic",
    "category": "国际贸易争端",
    "tags": [
      "1996 Guidelines",
      "certification"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "However, any flexibility that may have been intended by Congress when it enacted the statutory provision has been effectively eliminated in the implementation of that policy through the 1996 Guidelines promulgated by the Department of State and through the practice of the administrators in making certification determinations.",
    "target": "",
    "options": [
      "因为国会立法已明文禁止任何裁量，所以1996年《指南》只是照章办事而未改变弹性。",
      "1996年《指南》为出口国新增了国会立法时未曾设想的额外政策选择空间。",
      "行政机关在认证决定中完全不受1996年《指南》约束，始终依据当地具体条件灵活裁量。",
      "国会在法条中可能保留的灵活性，被国务院1996年《指南》及行政认证实践实际消除了。"
    ],
    "answer": 3,
    "explanations": [
      "把弹性来源错误归于国会明文禁止裁量，且忽略了原句明确指出弹性是在实施过程中被 eliminate 的。",
      "因果方向完全颠倒；原句说的是消除灵活性（eliminated flexibility），而不是新增政策选择空间。",
      "与段落后文矛盾；本段及 ¶162–163 恰恰批评行政官员僵硬只认 TEDs 方案，而非灵活考虑当地条件。",
      "正确对应主句核心判断：法定层面看似存在的裁量或灵活性，在具体实施层面（指南+实践）被有效消除。"
    ],
    "summaryZh": "考点：区分“纸面上的法定裁量”与“实施指南和行政实践形成的实际刚性”，这是认定 chapeau 违规的关键。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 3,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 3,
      "paraIndex": 0,
      "sectionLabel": "Section ¶¶ 161–165",
      "heading": "The Article XX Chapeau: \"Unjustifiable Discrimination\"",
      "locator": "K003#s3p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK023",
    "type": "synonym",
    "category": "国际贸易争端",
    "tags": [
      "erode",
      "substantive treaty rights"
    ],
    "prompt": "根据本句法律语境与词义辨析，横线处最恰当的词或短语是哪一项？",
    "sentence": "Exercise by one Member of its right to invoke an exception, such as Article XX(g), if abused or misused, will, to that extent, ______ or render naught the substantive treaty rights in, for example, Article XI:1, of other Members.",
    "target": "",
    "options": [
      "fortify",
      "safeguard",
      "erode",
      "entrench"
    ],
    "answer": 2,
    "explanations": [
      "fortify 意为“加强、加固”，属于权利受损的反向动作；滥用例外在逻辑上不可能起到巩固其他成员权利的作用。",
      "safeguard 意为“保护、捍卫”，同样是正面维护含义；句子语境是滥用或误用（abused or misused）权利的恶果。",
      "erode 本义为“侵蚀、逐渐削弱”，与后文 render naught（使化为乌有）构成程度递进，准确描述滥用例外对实体权利的损害。",
      "entrench 意为“牢固确立、强化”，常用于制度或权利得到巩固，与原句侵蚀、取消实体权利的负面语义链相反。"
    ],
    "summaryZh": "考点：erode 在法律修辞中表示权利或原则被“逐渐侵蚀削弱”，常与 render naught / nullify or impair 并列。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 2,
      "paraIndex": 10
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 2,
      "paraIndex": 10,
      "sectionLabel": "Section ¶¶ 146–160",
      "heading": "The Article XX Chapeau: General Considerations",
      "locator": "K003#s2p10"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK024",
    "type": "collocation",
    "category": "国际贸易争端",
    "tags": [
      "provisional justification",
      "abuse of exceptions"
    ],
    "prompt": "根据法律英语的固定搭配与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "We address, in other words, whether the application of this measure constitutes an abuse or misuse of the provisional ______ made available by Article XX(g).",
    "target": "",
    "options": [
      "certification",
      "ratification",
      "justification",
      "codification"
    ],
    "answer": 2,
    "explanations": [
      "certification 在本报告中指美国对出口国的“认证”程序，不能与 provisional 搭配表达例外条款下的初步正当化。",
      "ratification 指国际条约的“批准”（如国内立法机关批准公约），对象是条约本身而非一项贸易措施的抗辩地位。",
      "provisional justification 是 WTO 上诉机构固定术语，指措施在第XX条具体款项（如(g)项）下获得的“初步正当化”。",
      "codification 指法律或习惯规则的“成文化、编纂”，如国际法委员会编纂国家责任规则，与措施正当性无关。"
    ],
    "summaryZh": "考点：provisional justification（初步正当化）与最终正当化相对，是 GATT 第XX条两步分析法的标准术语。",
    "sourceRef": {
      "docId": "K003",
      "secIndex": 2,
      "paraIndex": 14
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际贸易争端",
    "principleSource": {
      "docId": "K003",
      "docTitle": "United States – Import Prohibition of Certain Shrimp and Shrimp Products (US – Shrimp), Appellate Body Report",
      "secIndex": 2,
      "paraIndex": 14,
      "sectionLabel": "Section ¶¶ 146–160",
      "heading": "The Article XX Chapeau: General Considerations",
      "locator": "K003#s2p14"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK025",
    "type": "context_meaning",
    "category": "国际管辖权",
    "tags": [
      "amenable to suit",
      "jurisdiction in personam"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "Appellant having rendered itself amenable to suit upon obligations arising out of the activities of its salesmen in Washington, the state may maintain the present suit in personam to collect the tax laid upon the exercise of the privilege of employing appellant's salesmen within the state.",
    "target": "amenable to suit",
    "options": [
      "乐于主动与对方达成庭外和解协议",
      "已经承诺放弃上诉及再审的权利",
      "可依法被提起并受制于该类诉讼管辖",
      "因其良好信誉而免于缴纳诉讼费用"
    ],
    "answer": 2,
    "explanations": [
      "把 amenable 的日常性格义“温顺、乐于接受建议”直接套入，忽略了后面搭配的 to suit（诉讼）这一法律语境。",
      "amenable 不含“放弃上诉或再审承诺”之义；原文讨论的是州法院对公司行使属人管辖权的宪法正当性。",
      "amenable to suit 是管辖法固定表达，意为“可受诉的、受法院管辖的”，在此说明公司可被该州起诉。",
      "“免缴诉讼费”属于诉讼费用豁免制度，与公司对诉讼管辖的服从（amenability）完全是两个概念。"
    ],
    "summaryZh": "考点：amenable to suit / amenable to jurisdiction 意为“可受诉、受……管辖”，是属人管辖权分析的关键术语。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 2,
      "paraIndex": 3
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 2,
      "paraIndex": 3,
      "sectionLabel": "Section I.C",
      "heading": "Application of the Standard and Judgment",
      "locator": "K004#s2p3"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK026",
    "type": "context_meaning",
    "category": "国际管辖权",
    "tags": [
      "presence",
      "minimum contacts"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "Appellant also insists that its activities within the state were not sufficient to manifest its 'presence' there and that in its absence the state courts were without jurisdiction, that consequently it was a denial of due process for the state to subject appellant to suit.",
    "target": "presence",
    "options": [
      "公司法定代表人亲自出席法庭庭审的行为",
      "公司在一州法律意义上构成管辖基础的“存在”（营业在场状态）",
      "公司注册证书在华盛顿州政府档案馆的存档",
      "公司股东集体迁往密苏里州以外的居住事实"
    ],
    "answer": 1,
    "explanations": [
      "原文明确讨论的是公司（corporation）在州内的活动是否形成 presence，而非某位自然人是否亲自出庭。",
      "此处 presence 加引号表明它是被界定的法律概念，指公司通过持续系统活动在某州形成的可管辖“存在”状态。",
      "company 的存档登记属于正式的注册拟制事实，而上诉人主张的恰是除注册外还须有实际活动形成的“在场”。",
      "股东个人居住事实与公司自身在华盛顿州的 presence 是不同法律主体的问题，且公司主要营业地本就在圣路易斯。"
    ],
    "summaryZh": "考点：International Shoe 语境中 company presence 是隐喻性法律概念，取决于实际活动而非单纯物理或登记在场。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 1,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 1,
      "paraIndex": 1,
      "sectionLabel": "Section I.B",
      "heading": "Due Process, Minimum Contacts and Corporate Presence",
      "locator": "K004#s1p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK027",
    "type": "connector_cloze",
    "category": "国际管辖权",
    "tags": [
      "privilege",
      "to the extent that"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "But ______ a corporation exercises the privilege of conducting activities within a state, it enjoys the benefits and protection of the laws of that state.",
    "target": "",
    "options": [
      "as long as",
      "on the ground that",
      "to the extent that",
      "in the event that"
    ],
    "answer": 2,
    "explanations": [
      "as long as 侧重时间持续或严格条件（只要……就一直），未体现原句按特权行使范围成比例享有的精细程度含义。",
      "on the ground that 表示理由依据“因为……”，填入后变成把享受法律保护当作行使特权的理由，因果关系颠倒。",
      "to the extent that 在此限定特权行使与法律利益享受的对应程度：在多大范围内行使州内经营特权，就在相应意义上享有该州法律保护。",
      "in the event that 仅表示“如果发生某事”的纯假设，弱化了原文在权利特权与法律保护之间建立的程度对应关系。"
    ],
    "summaryZh": "考点：to the extent that 表达比例与程度对应关系，是连接“经营特权”与“法律保护”的精密连接语。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 1,
      "paraIndex": 8
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 1,
      "paraIndex": 8,
      "sectionLabel": "Section I.B",
      "heading": "Due Process, Minimum Contacts and Corporate Presence",
      "locator": "K004#s1p8"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：to the extent that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK028",
    "type": "logic",
    "category": "国际管辖权",
    "tags": [
      "privilege",
      "obligations"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "The exercise of that privilege may give rise to obligations; and, so far as those obligations arise out of or are connected with the activities within the state, a procedure which requires the corporation to respond to a suit brought to enforce them can, in most instances, hardly be said to be undue.",
    "target": "",
    "options": [
      "只有与州内活动相关或由此产生的义务，才使要求公司应诉的程序在多数情况下难以被认定为不当。",
      "只要公司在州内行使过任何经营特权，其在全球任何地方产生的所有义务均可由该州法院强制执行。",
      "公司一旦在某州享有法律保护，就永远不得以程序负担过重为由对任何诉讼提出抗辩。",
      "州内活动与义务之间的关联程度无关紧要，只要法院完成送达即可对任何债务作出判决。"
    ],
    "answer": 0,
    "explanations": [
      "精确抓住 so far as（在……范围内）与 arise out of or are connected with（源于或关联于州内活动）的限定条件。",
      "错误地把“与州内活动相关联的义务”无限扩张为“全球任何地方的所有义务”，忽略了原文最关键的范围限定语。",
      "原文结论是程序“在多数情况下难以称为不当（hardly be said to be undue）”，并非任何情况下都不可抗辩。",
      "完全无视句中明文规定的义务关联性前提；正当程序要求的正是联系（contacts）与具体义务之间的实质关联。"
    ],
    "summaryZh": "考点：so far as 限定权利义务关联范围；属人管辖的合理性仅及于源于或与州内活动相连接的相关义务。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 1,
      "paraIndex": 8
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 1,
      "paraIndex": 8,
      "sectionLabel": "Section I.B",
      "heading": "Due Process, Minimum Contacts and Corporate Presence",
      "locator": "K004#s1p8"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK029",
    "type": "logic",
    "category": "国际管辖权",
    "tags": [
      "sufficient contacts",
      "fair play"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "It is evident that these operations establish sufficient contacts or ties with the state of the forum to make it reasonable and just according to our traditional conception of fair play and substantial justice to permit the state to enforce the obligations which appellant has incurred there.",
    "target": "",
    "options": [
      "只要企业在某州获得了商业利润，法院就无须考虑程序是否公正即可强制执行全部债务。",
      "经营活动与本州联系、法律保护及在此发生义务相结合，使州法院强制履行该义务符合公平交易传统观念。",
      "企业的州际业务规模越大，宪法正当程序对其提供的程序保障就相应地越少。",
      "公平交易观念只要求被告在该州注册，与其在该州承担了何种义务毫无关系。"
    ],
    "answer": 1,
    "explanations": [
      "把多要素综合判断简化为单一“盈利”指标，并且删掉 fair play and substantial justice 的公正性约束，属于机械理解。",
      "本句串联了三项要素：与本州形成足够联系（sufficient contacts）、享有法律保护、在此发生义务，得出程序公正结论。",
      "原句体现的是联系越多保护越多则管辖越合理，而不是商业规模越大被告程序保障越少，逻辑方向相反。",
      "本段明确指出联系与义务的关联（incurred there），并没有把“在本州注册”设为唯一标准，反而开篇反对机械标准。"
    ],
    "summaryZh": "考点：sufficient contacts 判断是综合性公平衡量：活动联系、法律保护利益与义务发生地共同支撑管辖正当性。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section I.C",
      "heading": "Application of the Standard and Judgment",
      "locator": "K004#s2p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK030",
    "type": "connector_cloze",
    "category": "国际管辖权",
    "tags": [
      "consent to be sued",
      "minimum contacts"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "'Presence' in the state in this sense has never been doubted when the activities of the corporation there have not only been continuous and systematic, but also give rise to the liabilities sued on, ______ no consent to be sued or authorization to an agent to accept service of process has been given.",
    "target": "",
    "options": [
      "even though",
      "provided that",
      "so long as",
      "now that"
    ],
    "answer": 0,
    "explanations": [
      "even though 引导让步状语，强调即使公司未曾同意受诉或指定诉讼文书代理人，其州内系统活动仍可确立管辖“存在”。",
      "provided that 表示“只要……为条件”，把“未经同意受诉”这一让步事实错置为管辖成立的必要条件，逻辑关系不符。",
      "so long as 表示“只要”的条件关系，与后句“未经同意仍受管辖”的本意相冲突，原文恰恰否定以同意为前提。",
      "now that 意为“既然、由于现在已经”，引出已知原因；句中讨论的是与管辖判断相反的假设让步情形。"
    ],
    "summaryZh": "考点：even though 引导让步从句，说明公司活动形成管辖存在不以明示同意受诉或指定代理人为前提。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 1,
      "paraIndex": 4
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 1,
      "paraIndex": 4,
      "sectionLabel": "Section I.B",
      "heading": "Due Process, Minimum Contacts and Corporate Presence",
      "locator": "K004#s1p4"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：even though",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK031",
    "type": "synonym",
    "category": "国际管辖权",
    "tags": [
      "render judgment",
      "jurisdiction in personam"
    ],
    "prompt": "根据本句法律语境与词义辨析，横线处最恰当的词或短语是哪一项？",
    "sentence": "Historically the jurisdiction of courts to ______ judgment in personam is grounded on their de facto power over the defendant's person.",
    "target": "",
    "options": [
      "render",
      "execute",
      "enforce",
      "receive"
    ],
    "answer": 0,
    "explanations": [
      "render judgment 是英美法律固定用语，意为法院“作出、作出并宣告判决”；属人管辖权首先指向裁判作出权。",
      "execute judgment 指判决后的“执行（执行令/执行行为）”，通常不是直接接 judgment 表作出裁判，而是执行程序阶段的行为。",
      "enforce judgment 指“强制实施判决”（如强制执行判决内容），发生在判决已经作出之后，与行使初审裁判权作出判决不同。",
      "receive judgment 指当事人“收到或接受判决”，主语应是诉讼当事人，而此处不定式逻辑主语是 courts（法院）。"
    ],
    "summaryZh": "考点：render judgment 是法院“作出判决”的固定搭配；区分 execute/enforce（执行判决）等不同程序阶段用词。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 1,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 1,
      "paraIndex": 2,
      "sectionLabel": "Section I.B",
      "heading": "Due Process, Minimum Contacts and Corporate Presence",
      "locator": "K004#s1p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK032",
    "type": "collocation",
    "category": "国际管辖权",
    "tags": [
      "minimum contacts",
      "due process"
    ],
    "prompt": "根据法律英语的固定搭配与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "due process requires only that in order to subject a defendant to a judgment in personam, if he be not present within the territory of the forum, he have certain ______ with it such that the maintenance of the suit does not offend 'traditional notions of fair play and substantial justice.'",
    "target": "",
    "options": [
      "minimal burdens",
      "minimum contacts",
      "mutual assents",
      "meritorious claims"
    ],
    "answer": 1,
    "explanations": [
      "minimal burdens（最小负担）虽然描述被告便利性考量，但它不是与 due process 和 fair play 并列的经典固定术语搭配。",
      "minimum contacts（最低限度联系）是 International Shoe 案确立的国际公认法律术语，指外州被告与法院地州之间构成管辖底线的联系。",
      "mutual assents 指“双方相互同意”，对应合同成立中的合意，而正当程序管辖恰恰不以被告明示同意受诉为唯一基础。",
      "meritorious claims 指“有实体胜诉理由的请求”，决定的是案件胜负可能性，而非被告能否被法院合法管辖的先决联系。"
    ],
    "summaryZh": "考点：minimum contacts（最低限度联系）是属人管辖权的核心术语，常与 fair play 等传统观念共现。",
    "sourceRef": {
      "docId": "K004",
      "secIndex": 1,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际管辖权",
    "principleSource": {
      "docId": "K004",
      "docTitle": "International Shoe Co. v. Washington",
      "secIndex": 1,
      "paraIndex": 2,
      "sectionLabel": "Section I.B",
      "heading": "Due Process, Minimum Contacts and Corporate Presence",
      "locator": "K004#s1p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK033",
    "type": "context_meaning",
    "category": "商事仲裁",
    "tags": [
      "arbitration agreement",
      "scope of arbitrable issues"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "In sum, the Court of Appeals correctly conducted a two-step inquiry, first determining whether the parties' agreement to arbitrate reached the statutory issues, and then, upon finding it did, considering whether legal constraints external to the parties' agreement foreclosed the arbitration of those claims.",
    "target": "reached",
    "options": [
      "仲裁协议的适用范围涵盖或触及该类法定请求",
      "当事人亲自抵达仲裁开庭地点参加审理",
      "仲裁机构已签收当事人递交的书面证据",
      "争议双方就赔偿最高限额达成新的一致"
    ],
    "answer": 0,
    "explanations": [
      "reach 在此指协议范围“涵盖、及于”某项争议，即判断仲裁协议是否覆盖法定请求；主语是协议而非当事人。",
      "把 reach 理解为地理意义上的“到达、抵达”属于常见日常义干扰；此处主语是 agreement（协议），不是当事人。",
      "reach 没有“签收证据”的语义；本句主语为协议，讨论的是仲裁合意在争议类型上的覆盖广度。",
      "“达成最高限额一致”混淆了 reach an agreement（达成协议）搭配，而本句主语已经是 agreement 本身。"
    ],
    "summaryZh": "考点：可仲裁性审查第一步中的 reach the statutory issues 指“仲裁协议范围涵盖法定争议”，不是地理到达。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 2,
      "paraIndex": 7
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 2,
      "paraIndex": 7,
      "sectionLabel": "Section II",
      "heading": "Part II — Arbitrability and the Federal Arbitration Act",
      "locator": "K005#s2p7"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK034",
    "type": "context_meaning",
    "category": "商事仲裁",
    "tags": [
      "contract construction",
      "arbitration clause"
    ],
    "prompt": "句中高亮（target）部分在本段法律语境中的确切含义是什么？",
    "sentence": "We endorse its rejection of Soler's proposed rule of arbitration-clause construction.",
    "target": "construction",
    "options": [
      "仲裁庭办公场所的建设与土木工程施工",
      "当事人重新订立全新合同的要约过程",
      "仲裁裁决作出后向法院申请强制执行的程序",
      "对合同条款含义与适用范围的法律解释"
    ],
    "answer": 3,
    "explanations": [
      "把 construction 按日常第一联想理解为建筑“施工”，脱离了整个 Part II 围绕可仲裁性合同解释的讨论主题。",
      "construction 没有“重新订立合同或提出要约”之义；原文讨论的是既有仲裁协议解释方法是否恰当。",
      "“强制执行程序”对应 enforcement 而非 construction；本句批判的是对方关于如何解读仲裁条款范围的规则。",
      "construction 与 clause 等搭配时专指“解释”，arbitration-clause construction 即“仲裁条款解释”。"
    ],
    "summaryZh": "考点：contract/clause construction 是法律英语“合同/条款解释”固定表达，construction 在此绝非“建设”。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 2,
      "paraIndex": 7
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 2,
      "paraIndex": 7,
      "sectionLabel": "Section II",
      "heading": "Part II — Arbitrability and the Federal Arbitration Act",
      "locator": "K005#s2p7"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK035",
    "type": "connector_cloze",
    "category": "商事仲裁",
    "tags": [
      "Notwithstanding",
      "treble damages"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "______ its important incidental policing function, the treble-damages cause of action conferred on private parties by § 4 of the Clayton Act, 15 U.S.C. § 15, and pursued by Soler here by way of its third counterclaim, seeks primarily to enable an injured competitor to gain compensation for that injury.",
    "target": "",
    "options": [
      "Because of",
      "By virtue of",
      "Notwithstanding",
      "On account of"
    ],
    "answer": 2,
    "explanations": [
      "Because of 表示“因为……”的因果理由；若填入则变成“因为其监管功能所以只追求补偿”，逻辑前后矛盾且非原文。",
      "By virtue of 意为“凭借……的效力/职权”，多用于说明权力或权利的法律来源，而非引出与主句形成对照的事实。",
      "Notwithstanding 作介词表示“尽管、虽然……仍”，引导让步短语，指出三倍损害赔偿虽有监管功能但首要目的仍是补偿受害人。",
      "On account of 表示“由于……”的原因，与 notwithstanding 的让步转折方向相反，无法表达次要功能与首要功能的对比。"
    ],
    "summaryZh": "考点：Notwithstanding + 名词短语是正式法律让步结构（尽管……），用来引出与主句重点形成对照的次要因素。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 3,
      "paraIndex": 15
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 3,
      "paraIndex": 15,
      "sectionLabel": "Section III",
      "heading": "Part III — Arbitrability of Antitrust Claims in International Transactions",
      "locator": "K005#s3p15"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK036",
    "type": "connector_cloze",
    "category": "商事仲裁",
    "tags": [
      "arbitral forum",
      "remedial and deterrent function"
    ],
    "prompt": "根据本句上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "And ______ the prospective litigant effectively may vindicate its statutory cause of action in the arbitral forum, the statute will continue to serve both its remedial and deterrent function.",
    "target": "",
    "options": [
      "so long as",
      "even though",
      "as soon as",
      "now that"
    ],
    "answer": 0,
    "explanations": [
      "so long as 表示“只要”的持续条件：只要潜在诉讼人能在仲裁庭有效主张其法定诉因，该法就能继续发挥救济与威慑功能。",
      "even though 表示“即使、尽管”的让步，填入后会得出“即便无法有效维权该法仍能发挥作用”的相反结论。",
      "as soon as 表示“一……就”的时间紧接条件，强调维权动作发生的瞬间与法功能存续的因果时点，原文强调的是持续状态。",
      "now that 意为“既然、由于现在……”，引出既成事实原因；原句设定的是裁决作出前可预期的未来假设条件（prospective）。"
    ],
    "summaryZh": "考点：so long as 表达持续有效的条件（“只要”），常用于可仲裁性判断中法定权利可获实质维护的标准。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 3,
      "paraIndex": 18
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 3,
      "paraIndex": 18,
      "sectionLabel": "Section III",
      "heading": "Part III — Arbitrability of Antitrust Claims in International Transactions",
      "locator": "K005#s3p18"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：so long as",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QK037",
    "type": "logic",
    "category": "商事仲裁",
    "tags": [
      "private damages remedy",
      "arbitral forum"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "The importance of the private damages remedy, however, does not compel the conclusion that it may not be sought outside an American court.",
    "target": "",
    "options": [
      "私人损害赔偿请求权虽然重要，但不能由此必然推出它只能在美国法院提出、而不能在仲裁中主张。",
      "私人损害赔偿既然重要，法院就不得在任何情况下允许当事人通过仲裁解决相关争议。",
      "只有在美国法院提起的诉讼才具备重要性，仲裁庭作出的赔偿裁决一律不产生法律效力。",
      "请求权的重要程度越高，当事人向法院提起诉讼的权利就越会被自动转换为仲裁义务。"
    ],
    "answer": 0,
    "explanations": [
      "本句是“重要性不足以必然推出该结论”的逻辑结构：救济重要并不必然排除其通过庭外途径实现。",
      "把“不能必然推出不在美国法院外主张”误读成“绝对禁止仲裁”，重新掉回了原句所反驳的强结论。",
      "原句并未讨论仲裁裁决是否产生法律效力，而是讨论救济重要性是否逻辑蕴含“必须在法院主张”。",
      "“请求权越重要越自动转为仲裁义务”在句中毫无依据；原句讨论的是结论能否被必然推出（non sequitur 问题）。"
    ],
    "summaryZh": "考点：辨析论证中的非必然推论（A 的重要性并不逻辑蕴含 B）：重要权利仍可在仲裁机制中获得实现。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 3,
      "paraIndex": 15
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 3,
      "paraIndex": 15,
      "sectionLabel": "Section III",
      "heading": "Part III — Arbitrability of Antitrust Claims in International Transactions",
      "locator": "K005#s3p15"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK038",
    "type": "logic",
    "category": "商事仲裁",
    "tags": [
      "forum-selection clause",
      "burden of proof"
    ],
    "prompt": "通读上述英文原句，关于其中条件、例外与法律效果之间的关系，下列哪项概括准确？",
    "sentence": "But absent such a showing—and none was attempted here—there is no basis for assuming the forum inadequate or its selection unfair.",
    "target": "",
    "options": [
      "只要案件涉及反垄断争议，反对仲裁方就无须任何举证即可自动认定所选仲裁地不公正。",
      "若反对仲裁一方未能作出欺诈、胁迫或程序极端不便等具体举证，就没有依据推定所选法院不适当。",
      "只有当仲裁协议已被证明存在欺诈时，法院才有权审查当事人提出的仲裁范围异议。",
      "无论反对一方是否提出具体证据证明程序不便，法院均应主动推定国际仲裁庭缺乏公正性。"
    ],
    "answer": 1,
    "explanations": [
      "原句恰恰要求提出具体证明（a showing）作为推翻法院选择条款的前提，本项却把举证责任完全豁免了。",
      "absent such a showing（若无此类举证）是否定前提条件；such a showing 回指上文的欺诈、胁迫、极不合理不便等证明。",
      "把举证内容窄化为仅有“欺诈”，遗漏了引文中并列列举的胁迫/过度谈判力、不合理不公及极端不便等并列情形。",
      "本句结论是没有依据（no basis for assuming）推定不公平，而本项主张不问证据一律推定不公，与原文截然相反。"
    ],
    "summaryZh": "考点：absent such a showing 是无举证即无不利推定的条件句，明确推翻国际仲裁条款推定有效所需的举证门槛。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 3,
      "paraIndex": 9
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 3,
      "paraIndex": 9,
      "sectionLabel": "Section III",
      "heading": "Part III — Arbitrability of Antitrust Claims in International Transactions",
      "locator": "K005#s3p9"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK039",
    "type": "synonym",
    "category": "商事仲裁",
    "tags": [
      "ward off",
      "arbitrability"
    ],
    "prompt": "根据本句法律语境与词义辨析，横线处最恰当的词或短语是哪一项？",
    "sentence": "Next, potential complexity should not suffice to ______ arbitration.",
    "target": "",
    "options": [
      "ward off",
      "lead to",
      "bring on",
      "result in"
    ],
    "answer": 0,
    "explanations": [
      "ward off 意为“避开、防止（不利事物发生）”，句意是潜在复杂性不应足以把反垄断争议挡在仲裁程序之外。",
      "lead to 意为“导致、引向”，放入后表示复杂性会导致仲裁，与作者反驳“复杂性排除仲裁”论点的逻辑方向相反。",
      "bring on 同样表示“引起、招致（某种后果或麻烦）”，三个干扰项均指向“引发仲裁”，而原文主张复杂性不能排除仲裁。",
      "result in 也是“导致、造成”的结果表达，填入后会把 should not suffice（不应足以）误读成否定导致仲裁的理由。"
    ],
    "summaryZh": "考点：ward off 表示“防止、挡开不利后果”，在法律辩论中用于表达某项因素不应成为阻止仲裁进行的障碍。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 3,
      "paraIndex": 10
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 3,
      "paraIndex": 10,
      "sectionLabel": "Section III",
      "heading": "Part III — Arbitrability of Antitrust Claims in International Transactions",
      "locator": "K005#s3p10"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QK040",
    "type": "collocation",
    "category": "商事仲裁",
    "tags": [
      "treble damages",
      "Sherman Act"
    ],
    "prompt": "根据法律英语的固定搭配与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "First, private parties play a pivotal role in aiding governmental enforcement of the antitrust laws by means of the private action for ______.",
    "target": "",
    "options": [
      "punitive fines",
      "compensatory fees",
      "liquidated costs",
      "treble damages"
    ],
    "answer": 3,
    "explanations": [
      "punitive fines 侧重惩罚性罚款（罚金），通常属于公权力机关征收的公法制裁，而非私人诉讼（private action）请求的直接标的。",
      "compensatory fees 字面为“补偿性费用”，未表达反垄断三倍惩罚性赔偿的法定倍数特征，也不是反垄断法上的术语。",
      "liquidated costs 指“预定/确定数额的费用”，liquidated damages 才是预定损害赔偿，且同样不含 treble 的法定三倍含义。",
      "treble damages（三倍损害赔偿）是反垄断法定术语，私人原告可据此提起三倍损害赔偿之诉。"
    ],
    "summaryZh": "考点：treble damages 是反垄断三倍损害赔偿固定搭配；与私人执法（private enforcement）和公共罚金相区分。",
    "sourceRef": {
      "docId": "K005",
      "secIndex": 3,
      "paraIndex": 8
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "商事仲裁",
    "principleSource": {
      "docId": "K005",
      "docTitle": "Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.",
      "secIndex": 3,
      "paraIndex": 8,
      "sectionLabel": "Section III",
      "heading": "Part III — Arbitrability of Antitrust Claims in International Transactions",
      "locator": "K005#s3p8"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT001",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "capacity",
      "treaty"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "The parties may exclude the application of this Convention or, ______ article 12, derogate from or vary the effect of any of its provisions.",
    "target": "",
    "options": [
      "irrespective of",
      "pursuant to",
      "in lieu of",
      "subject to"
    ],
    "answer": 3,
    "explanations": [
      "irrespective of 表示“不考虑、不受……影响”，放入后会得出第12条限制可被当事人无视的相反结论。",
      "pursuant to 意为“依据、按照”，而当事人背离公约条款的权源是第6条自治，并非“依据”作为限制条款的第12条。",
      "in lieu of 表示“代替、取代”，此处是对权利的限制关系而非替代关系，不能表达第12条的优先适用。",
      "subject to 在此表示“受第12条限制、以第12条为前提”，说明当事人排除公约自治并非绝对，原文逐字匹配。"
    ],
    "summaryZh": "考点：subject to 在公约中的优先限制功能，当事人约定排除公约须受第12条书面形式保留限制。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 6,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 6,
      "paraIndex": 0,
      "sectionLabel": "Section 6",
      "heading": "",
      "locator": "T001#s6p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：subject to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT002",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "remedy",
      "breach of contract"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "If the seller has delivered goods before the date for delivery, he may, up to that date, deliver any missing part or make up any deficiency in the quantity of the goods delivered, or deliver goods in replacement of any non-conforming goods delivered or remedy any lack of conformity in the goods delivered, ______ the exercise of this right does not cause the buyer unreasonable inconvenience or unreasonable expense. However, the buyer retains any right to claim damages as provided for in this Convention.",
    "target": "",
    "options": [
      "seeing that",
      "granted that",
      "except that",
      "provided that"
    ],
    "answer": 3,
    "explanations": [
      "seeing that 是“鉴于、由于”的口语化因果表达，强调原因理由，而非卖方权利行使必须满足的限制条件。",
      "granted that 意为“姑且承认、固然”，用于让步已有事实，不能表达卖方行使补货权利所附带的法定条件。",
      "except that 意为“除了……之外”并引出例外排除，放入后会反转原句“不造成不便才可补救”的条件逻辑。",
      "provided that 在此引导限制卖方补救权的条件但书：补交货物或修补瑕疵以不给买方造成不合理不便或费用为限。"
    ],
    "summaryZh": "考点：provided that 引导限制性但书，限定卖方提前交货后的补救权不得以不合理不便或费用为代价。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 37,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 37,
      "paraIndex": 0,
      "sectionLabel": "Section 37",
      "heading": "",
      "locator": "T001#s37p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：provided that",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT003",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "damages",
      "remedy",
      "liability"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "If a party fails to pay the price or any other sum that is in arrears, the other party is entitled to interest on it, ______ any claim for damages recoverable under article 74.",
    "target": "",
    "options": [
      "without resort to",
      "without prejudice to",
      "without recourse to",
      "without reference to"
    ],
    "answer": 1,
    "explanations": [
      "without resort to 意为“不诉诸、不借助”，放入后变成不得请求损害赔偿，与原文保留第74条索赔权的含义相反。",
      "without prejudice to 是固定法律短语，意为“不妨碍、不影响”，说明取得欠息权利不妨碍另依第74条索赔损失。",
      "without recourse to 意为“不追索、不依靠”，多用于追索权语境，无法表达“不影响另行主张损害赔偿责任”。",
      "without reference to 意为“不参照、不提及”，利息与损害赔偿是两项独立请求权，原文并非表示“不提及索赔”。"
    ],
    "summaryZh": "考点：without prejudice to 表示保留其他权利救济，利息请求与损害赔偿请求并行不悖。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 78,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 78,
      "paraIndex": 0,
      "sectionLabel": "Section 78",
      "heading": "",
      "locator": "T001#s78p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：without prejudice to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT004",
    "type": "connector_cloze",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "litigation",
      "jurisdiction"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "(2) ______ the provisions of paragraph (1) of this article, the arbitral tribunal may, unless otherwise agreed by the parties, meet at any place it considers appropriate for consultation among its members, for hearing witnesses, experts or the parties, or for inspection of goods, other property or documents.",
    "target": "",
    "options": [
      "Subject to",
      "Pursuant to",
      "Instead of",
      "Notwithstanding"
    ],
    "answer": 3,
    "explanations": [
      "Subject to 表示“服从、受……限制”，若填入会与原文允许仲裁庭另选地点突破第(1)款的逻辑完全相反。",
      "Pursuant to 意为“依据、遵照”，而仲裁庭选择听证或合议地点的权限在此处是对第(1)款一般规则的偏离而非依据。",
      "Instead of 意为“代替”，条款规定的是仲裁庭议事或听证地点的例外安排，并非以第(1)款条文作为替代对象。",
      "Notwithstanding 表示“尽管有……规定、不受……妨碍”，说明仲裁庭在特定事项上可突破第(1)款开庭地点约定。"
    ],
    "summaryZh": "考点：Notwithstanding 引导让步性优先短语，允许仲裁庭在特定程序事项上不受第(1)款一般规则约束。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 31,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 31,
      "paraIndex": 1,
      "sectionLabel": "Section 20",
      "heading": "Place of arbitration",
      "locator": "T002#s31p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：Notwithstanding",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT005",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "mutual assent"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "(2) The parties are considered, ______, to have impliedly made applicable to their contract or its formation a usage of which the parties knew or ought to have known and which in international trade is widely known to, and regularly observed by, parties to contracts of the type involved in the particular trade concerned.",
    "target": "",
    "options": [
      "as otherwise agreed",
      "if otherwise agreed",
      "unless otherwise agreed",
      "when otherwise agreed"
    ],
    "answer": 2,
    "explanations": [
      "as otherwise agreed 意为“按另行约定的方式”，不能表达“只要未另行约定即推定适用惯例”的例外排除结构。",
      "if otherwise agreed 意为“如果另有约定”，放入后会变成只有另行约定才推定适用惯例，颠倒了默示推定方向。",
      "unless otherwise agreed 意为“除非当事人另有约定”，限定默示适用交易惯例的推定可被明确约定排除。",
      "when otherwise agreed 将逻辑关系变成时间状语“当另有约定时”，而条文要求的是有无约定的条件关系而非时间点。"
    ],
    "summaryZh": "考点：unless otherwise agreed 表达“除非另有约定”的反向条件，是默示推定规则的常见排除语。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 9,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 9,
      "paraIndex": 1,
      "sectionLabel": "Section 9",
      "heading": "",
      "locator": "T001#s9p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：unless otherwise agreed",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT006",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "offer",
      "acceptance"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "A contract is concluded at the moment when an acceptance of an offer becomes effective ______ the provisions of this Convention.",
    "target": "",
    "options": [
      "in disregard of",
      "in accordance with",
      "in contravention of",
      "in derogation of"
    ],
    "answer": 1,
    "explanations": [
      "in disregard of 意为“无视、不顾”，忽略公约生效规则会导致接受生效时间不确定，与原文文义相反。",
      "in accordance with 意为“依照、根据”，合同于接受按公约规定生效之时成立，是公约合同成立时间的标准表述。",
      "in contravention of 意为“违反、触犯”，接受若违背公约规定则不能产生有效接受并成立合同的法定效果。",
      "in derogation of 意为“背离、减损（公约规定）”，合同成立时点须依公约规则确定，不能写成在背离公约时成立。"
    ],
    "summaryZh": "考点：in accordance with 固定搭配表示“依照（规定）”，用于界定接受生效与合同成立的法定时点。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 23,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 23,
      "paraIndex": 0,
      "sectionLabel": "Section 23",
      "heading": "",
      "locator": "T001#s23p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in accordance with",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT007",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "offer",
      "acceptance",
      "contract"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "(3) However, if, ______ the offer or as a result of practices which the parties have established between themselves or of usage, the offeree may indicate assent by performing an act, such as one relating to the dispatch of the goods or payment of the price, without notice to the offeror, the acceptance is effective at the moment the act is performed, provided that the act is performed within the period of time laid down in the preceding paragraph.",
    "target": "",
    "options": [
      "regardless of",
      "on account of",
      "by virtue of",
      "in spite of"
    ],
    "answer": 2,
    "explanations": [
      "regardless of 意为“不管、无论”，同样表达不受发价约束的让步含义，与条文中接受权源于发价的逻辑不一致。",
      "on account of 意为“由于、因为”，侧重于原因解释；而此处强调发价为行为承诺提供法律上的依据和权源。",
      "by virtue of 在此表示“凭藉、依据（发价本身的授权或效力）”，即依发价授权受发价人可不以通知而以行为表示接受。",
      "in spite of 意为“尽管、不顾”，放入后会变成不顾发价内容反而可通过行为承诺，与授权关系不符。"
    ],
    "summaryZh": "考点：by virtue of 表示“凭藉、基于（法律授权或文件效力）”，区别于一般因果关系连词。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 18,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 18,
      "paraIndex": 2,
      "sectionLabel": "Section 18",
      "heading": "",
      "locator": "T001#s18p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：by virtue of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT008",
    "type": "connector_cloze",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "jurisdiction",
      "contract"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "(1) ______ the provisions of this Law, the parties are free to agree on the procedure to be followed by the arbitral tribunal in conducting the proceedings.",
    "target": "",
    "options": [
      "Subject to",
      "Apart from",
      "In addition to",
      "Instead of"
    ],
    "answer": 0,
    "explanations": [
      "Subject to 意为“在服从……的前提下”，确认当事人程序自治权须受示范法其他强制性或保护性规定约束。",
      "Apart from 意为“除……之外（不包括）”，放入后会把本法规定排除在仲裁程序规则之外，背离第5条等法院干预规定。",
      "In addition to 意为“除……之外还（累加）”，程序自治不是在本法之外再叠加一套规则，而是受本法约束下的约定。",
      "Instead of 意为“代替、取代”，当事人的程序约定只能在不违反本法范围内生效，不能取代本法强制性规定。"
    ],
    "summaryZh": "考点：Subject to 位于句首表示“在不违反本法规定的前提下”，划定仲裁程序自治的法定边界。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 30,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 30,
      "paraIndex": 0,
      "sectionLabel": "Section 19",
      "heading": "Determination of rules of procedure",
      "locator": "T002#s30p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：Subject to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT009",
    "type": "connector_cloze",
    "category": "条约法",
    "tags": [
      "treaty",
      "ratification"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "2. Any act of declaring invalid, terminating, withdrawing from or suspending the operation of a treaty ______ the provisions of the treaty or of paragraphs 2 or 3 of article 65 shall be carried out through an instrument communicated to the other parties. If the instrument is not signed by the Head of State, Head of Government or Minister for Foreign Affairs, the representative of the State communicating it may be called upon to produce full powers.",
    "target": "",
    "options": [
      "prior to",
      "contrary to",
      "pursuant to",
      "subject to"
    ],
    "answer": 2,
    "explanations": [
      "prior to 意为“在……之前”，将法律行为的规范依据错置成时间先后关系，无法表达条约程序与行为的授权联系。",
      "contrary to 意为“违反、与……相反”，若依违反条约程序作出的行为反而要求依本条作成通知文书，逻辑明显相悖。",
      "pursuant to 意为“依据、按照”，指依据条约规定或第65条第2、3款程序作出的失效、终止等行为，才适用本条文书规则。",
      "subject to 虽也可表示受某规则制约，但此处强调国家采取法律行动所依据的规范授权来源，原文固定用 pursuant to。"
    ],
    "summaryZh": "考点：pursuant to 表示“依据（条约条款或法定程序）”，常用于条约法关于法律行为实施依据的表述。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 67,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 67,
      "paraIndex": 1,
      "sectionLabel": "Section 67",
      "heading": "Instruments for declaring invalid, terminating, withdrawing from or suspending the operation of a treaty",
      "locator": "T003#s67p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：pursuant to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT010",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "customary international law",
      "treaty",
      "contract"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "(2) Questions concerning matters governed by this Convention which are not expressly settled in it are to be settled in conformity with the general principles on which it is based or, ______ such principles, in conformity with the law applicable by virtue of the rules of private international law.",
    "target": "",
    "options": [
      "in the midst of",
      "in the light of",
      "in the absence of",
      "in the face of"
    ],
    "answer": 2,
    "explanations": [
      "in the midst of 意为“在……中间”，属于空间或过程描述，与法律漏洞填补的层级条件毫无关联。",
      "in the light of 意为“鉴于、考虑到”，填入后会抹平“一般原则优先、准据法兜底”的先后适用层级，变成同时参考。",
      "in the absence of 意为“在没有……的情况下”，体现第(2)款漏洞填补顺序：先一般原则，缺乏一般原则时才诉诸冲突规范准据法。",
      "in the face of 意为“面对……”，多用于客观情势或挑战，不能准确描述法律渊源中“一般原则阙如”的规范状态。"
    ],
    "summaryZh": "考点：in the absence of 表达“缺乏……时”的补缺条件，对应 CISG 第7(2)条漏洞填补的二级顺位。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 7,
      "paraIndex": 1
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 7,
      "paraIndex": 1,
      "sectionLabel": "Section 7",
      "heading": "",
      "locator": "T001#s7p1"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：in the absence of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT011",
    "type": "connector_cloze",
    "category": "国际货物买卖",
    "tags": [
      "breach of contract",
      "termination",
      "remedy"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "(1) If ______ the date for performance of the contract it is clear that one of the parties will commit a fundamental breach of contract, the other party may declare the contract avoided.",
    "target": "",
    "options": [
      "contrary to",
      "pursuant to",
      "subsequent to",
      "prior to"
    ],
    "answer": 3,
    "explanations": [
      "contrary to 意为“违反、与……相反”，与日期搭配在语法和语义上均不成立，不能表达时间界限。",
      "pursuant to 意为“依据”，条文规定的是预期解约的时间窗口而非依据履行日期作出宣告，故不符合原文逻辑。",
      "subsequent to 意为“在……之后”，履行期届满后的违约属于实际违约救济范畴（第49条），并非本条的预期违约时点。",
      "prior to 意为“在……之前”，预期根本违反合同（anticipatory fundamental breach）只能发生在履行期届至前。"
    ],
    "summaryZh": "考点：prior to 表示严格时间先后关系，是识别预期违约（履行期前）与普通违约救济的关键连接词。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 72,
      "paraIndex": 0
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 72,
      "paraIndex": 0,
      "sectionLabel": "Section 72",
      "heading": "",
      "locator": "T001#s72p0"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：prior to",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT012",
    "type": "connector_cloze",
    "category": "国际商事仲裁",
    "tags": [
      "treaty",
      "arbitration",
      "contract"
    ],
    "prompt": "根据本条款的上下文与法律逻辑，横线处最恰当的功能词或连接短语是哪一项？",
    "sentence": "3. When signing, ratifying or acceding to this Convention, or notifying extension under article X hereof, any State may ______ reciprocity declare that it will apply the Convention to the recognition and enforcement of awards made only in the territory of another Contracting State. It may also declare that it will apply the Convention only to differences arising out of legal relationships, whether contractual or not, which are considered as commercial under the national law of the State making such declaration.",
    "target": "",
    "options": [
      "on the basis of",
      "at the expense of",
      "at the mercy of",
      "at the cost of"
    ],
    "answer": 0,
    "explanations": [
      "on the basis of 意为“基于、以……为依据”，指缔约国声明互惠保留是以互惠原则作为适用公约的事实与法律基础。",
      "at the expense of 意为“以……为代价、由……承担费用”，公约的互惠保留声明是权利配置，与费用负担无关。",
      "at the mercy of 意为“任凭……摆布、受……支配”，互惠保留是国家自主作出的单方限制声明，并非被动受互惠支配。",
      "at the cost of 意为“以牺牲……为代价”，与 at the expense of 含义相近，同样无法表达声明依据的原则基础。"
    ],
    "summaryZh": "考点：on the basis of 固定短语表示“以……为依据”，纽约公约第I(3)条互惠保留声明的基础是互惠原则。",
    "sourceRef": {
      "docId": "T004",
      "secIndex": 0,
      "paraIndex": 2
    },
    "errorCat": "句法",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T004",
      "docTitle": "Convention on the Recognition and Enforcement of Foreign Arbitral Awards (New York, 1958)",
      "secIndex": 0,
      "paraIndex": 2,
      "sectionLabel": "Section I",
      "heading": "",
      "locator": "T004#s0p2"
    },
    "answer_source_verified": true,
    "answer_verification_basis": "由题干挖空左右上下文在原文中定位出原词，与所选答案一致：on the basis of",
    "verification_status": "Text verified",
    "review_state": "verified"
  },
  {
    "id": "QT013",
    "type": "context_meaning",
    "category": "国际货物买卖",
    "tags": [
      "termination",
      "breach of contract",
      "remedy"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "(1) If prior to the date for performance of the contract it is clear that one of the parties will commit a fundamental breach of contract, the other party may declare the contract avoided.",
    "target": "avoided",
    "options": [
      "设法避免发生",
      "回避对方接触",
      "宣告合同无效",
      "规避适用税收"
    ],
    "answer": 2,
    "explanations": [
      "“设法避免发生”是 avoid 在日常英语中最常见的意思，但公约中违约已成事实，当事人选择的是宣告无效这一救济。",
      "“回避对方接触”是 avoid 表示避开某人的人际交往含义，与国际货物买卖合同的法律救济毫无关联。",
      "此处正确：CISG 官方术语中 declare the contract avoided 指“宣告合同无效”（解除买卖关系），对应名词 avoidance。",
      "“规避适用税收”属于税法语境中的避税含义，CISG 调整的是货物销售合同权利义务而非税收征管。"
    ],
    "summaryZh": "考点：CISG 中 avoid/avoidance 是“宣告合同无效”的专门术语，切勿按日常英语误译为“避免”。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 72,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 72,
      "paraIndex": 0,
      "sectionLabel": "Section 72",
      "heading": "",
      "locator": "T001#s72p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT014",
    "type": "context_meaning",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "offer",
      "mutual assent"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "(2) If the preceding paragraph is not applicable, statements made by and other conduct of a party are to be interpreted according to the understanding that a reasonable person of the same kind as the other party would have had in the same circumstances.",
    "target": "reasonable",
    "options": [
      "通情达理的",
      "统计平均的",
      "收费低廉的",
      "诚实合法的"
    ],
    "answer": 0,
    "explanations": [
      "此处正确：a reasonable person 是法律上的“通情达理之人／理性人”客观判断标准，用来衡量同等资格者的通常理解。",
      "“统计平均的”强调人数分布上的中间值，合理人标准追求的是理性与通情达理，而非简单算术平均。",
      "“收费低廉的”对应价格是否合理（reasonable price），本句修饰的是 person 的理解能力而非费用水平。",
      "“诚实合法的”偏向合规性评价，而本句解释的是当事人意思表示的理解基准，两者并非同一判断维度。"
    ],
    "summaryZh": "考点：reasonable 在法律文本中核心含义是“合理、通情达理”，构成理性人客观判断标准。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 8,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 8,
      "paraIndex": 1,
      "sectionLabel": "Section 8",
      "heading": "",
      "locator": "T001#s8p1"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT015",
    "type": "context_meaning",
    "category": "条约法",
    "tags": [
      "treaty",
      "ratification",
      "customary international law"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "The consent of a State to be bound by a treaty may be expressed by signature, exchange of instruments constituting a treaty, ratification, acceptance, approval or accession, or by any other means if so agreed.",
    "target": "instruments",
    "options": [
      "正式文书",
      "演奏乐器",
      "外科器械",
      "精密仪器"
    ],
    "answer": 0,
    "explanations": [
      "此处正确：exchange of instruments 指“交换构成条约的正式文书”，是国家表示同意受条约拘束的法定方式之一。",
      "“演奏乐器”是 instrument 在艺术领域的普通词义，与国家间同意受条约拘束的法定程序无关。",
      "“外科器械”属于医疗器械词义，显然不能构成条约并用于国家间的交换存放程序。",
      "“精密仪器”是 instrument 在科技与工程语境中的常见含义，国际条约缔结中交换的是外交法律文件而非设备。"
    ],
    "summaryZh": "考点：instrument 在国际公法中常指“法律文书、条约文件”，如 instrument of ratification（批准书）。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 11,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 11,
      "paraIndex": 0,
      "sectionLabel": "Section 11",
      "heading": "Means of expressing consent to be bound by a treaty",
      "locator": "T003#s11p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT016",
    "type": "context_meaning",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "warranty",
      "breach"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "(3) The seller is not liable under subparagraphs (a) to (d) of the preceding paragraph for any lack of conformity of the goods if, at the time of the conclusion of the contract, the buyer knew or could not have been unaware of such lack of conformity.",
    "target": "conformity",
    "options": [
      "一致顺从",
      "符合合同",
      "墨守成规",
      "相似相仿"
    ],
    "answer": 1,
    "explanations": [
      "“一致顺从”偏重人与人之间意见服从或权威服从，本句讨论的是货物品质规格与合同条款是否相符。",
      "此处正确：CISG 中 lack of conformity 是固定术语，指“货物不符合同（规定）”，conformity 即“符合（合同要求）”。",
      "“墨守成规”带有贬义的守旧含义，是 conformity 在社会习俗语境中的引申义，与货物检验责任无关。",
      "“相似相仿”仅指外观类似，conformity 在买卖法上强调严格达到合同约定标准而非仅仅看上去相近。"
    ],
    "summaryZh": "考点：conformity 在国际货物买卖法中特指“货物与合同相符”，lack of conformity 即不符合同。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 35,
      "paraIndex": 6
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 35,
      "paraIndex": 6,
      "sectionLabel": "Section 35",
      "heading": "",
      "locator": "T001#s35p6"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT017",
    "type": "context_meaning",
    "category": "国际货物买卖",
    "tags": [
      "specific performance",
      "remedy",
      "breach of contract"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "If, in accordance with the provisions of this Convention, one party is entitled to require performance of any obligation by the other party, a court is not bound to enter a judgement for specific performance unless the court would do so under its own law in respect of similar contracts of sale not governed by this Convention.",
    "target": "specific performance",
    "options": [
      "专门表演",
      "特定表现",
      "精确执行",
      "实际履行"
    ],
    "answer": 3,
    "explanations": [
      "“专门表演”是按 performance 的日常演出义硬译，买卖法救济中没有任何判决“表演”给守约方的意思。",
      "“特定表现”同样是把合同法救济术语当作普通表现理解，忽略了其与损害赔偿并列的法定救济地位。",
      "“精确执行”偏重于对执行精度或命令落实的描述，不是与金钱损害赔偿相对应的 specific performance 制度。",
      "此处正确：specific performance 是英美合同法的核心救济术语，指判令违约方按合同履行义务，即“实际履行／强制履行”。"
    ],
    "summaryZh": "考点：specific performance 为固定法律术语“实际履行（具体履行）”，CISG 第28条协调其与法院地法的关系。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 28,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 28,
      "paraIndex": 0,
      "sectionLabel": "Section 28",
      "heading": "",
      "locator": "T001#s28p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT018",
    "type": "context_meaning",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "litigation",
      "appeal"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "(1) Recourse to a court against an arbitral award may be made only by an application for setting aside in accordance with paragraphs (2) and (3) of this article.",
    "target": "setting aside",
    "options": [
      "暂缓送达",
      "搁置一旁",
      "预留款项",
      "撤销裁决"
    ],
    "answer": 3,
    "explanations": [
      "“暂缓送达”混淆了 set aside 与 postpone/suspend service 的程序概念，本条说的是撤销裁决之诉而非送达延期。",
      "“搁置一旁”是 set aside 在日常整理物品时的字面动作义，放入法院救济语境会误解为法院暂不处理案件。",
      "“预留款项”对应为某项预算 set aside funds 的含义，本句宾语针对的是法院程序中的仲裁裁决追诉。",
      "此处正确：application for setting aside 是国际仲裁固定表达，指当事人向法院申请“撤销仲裁裁决”。"
    ],
    "summaryZh": "考点：setting aside 在仲裁法中固定指“撤销（仲裁裁决）”，对应第34条独有的国内追诉机制。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 45,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 45,
      "paraIndex": 0,
      "sectionLabel": "Section 34",
      "heading": "Application for setting aside as exclusive recourse against arbitral award",
      "locator": "T002#s45p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT019",
    "type": "context_meaning",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "litigation",
      "treaty"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "Each Contracting State shall recognize arbitral awards as binding and enforce them in accordance with the rules of procedure of the territory where the award is relied upon, under the conditions laid down in the following articles. There shall not be imposed substantially more onerous conditions or higher fees or charges on the recognition or enforcement of arbitral awards to which this Convention applies than are imposed on the recognition or enforcement of domestic arbitral awards.",
    "target": "domestic",
    "options": [
      "家养的；驯服的",
      "家庭的；家务的",
      "国产的；本土制造的",
      "国内的；本国的"
    ],
    "answer": 3,
    "explanations": [
      "domestic 虽有“家养的”之义，但此处修饰仲裁裁决，指内国作出的裁决，与驯养动物无关。",
      "domestic 作“家庭内部的、家务的”解时多用于私人生活语境（如 domestic chores），不修饰仲裁裁决。",
      "domestic 在贸易语境可指“国产的、本国制造的”，但修饰 arbitral awards 时其法律含义是“国内的裁决”，非商品产地。",
      "此处指各缔约国国内的仲裁裁决（domestic awards 对应 non-domestic awards），公约第1条第3款正是关于适用范围的例外约定。"
    ],
    "summaryZh": "考点：domestic 在冲突法与仲裁法中意为“本国的、内国的”，domestic awards 与外国裁决相对。",
    "sourceRef": {
      "docId": "T004",
      "secIndex": 2,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T004",
      "docTitle": "Convention on the Recognition and Enforcement of Foreign Arbitral Awards (New York, 1958)",
      "secIndex": 2,
      "paraIndex": 0,
      "sectionLabel": "Section III",
      "heading": "",
      "locator": "T004#s2p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT020",
    "type": "context_meaning",
    "category": "国际商事仲裁",
    "tags": [
      "litigation",
      "arbitration",
      "appeal"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "(1) Recourse to a court against an arbitral award may be made only by an application for setting aside in accordance with paragraphs (2) and (3) of this article.",
    "target": "Recourse",
    "options": [
      "退回原处",
      "私人协商",
      "诉诸救济",
      "重新谈判"
    ],
    "answer": 2,
    "explanations": [
      "“退回原处”是 recourse 字面联想产生的误解（近 recede），法律英语中 recourse 与后退移动无关。",
      "“私人协商”对应 negotiation 或 amicable settlement，而本句明确指向 to a court，对象并非私下协商。",
      "此处正确：Recourse to a court 指“诉诸法院（寻求法律救济）”，本条限定对仲裁裁决向法院追诉只能以申请撤销为之。",
      "“重新谈判”意味着重开实体合同磋商，本条处理的是裁决作出后向法院寻求司法救济的法定途径。"
    ],
    "summaryZh": "考点：recourse 在法律英语中意为“诉诸（法院或救济途径）”，recourse to a court 即向法院起诉救济。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 45,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 45,
      "paraIndex": 0,
      "sectionLabel": "Section 34",
      "heading": "Application for setting aside as exclusive recourse against arbitral award",
      "locator": "T002#s45p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT021",
    "type": "context_meaning",
    "category": "条约法",
    "tags": [
      "treaty",
      "good faith",
      "statute"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "A party may not invoke the provisions of its internal law as justification for its failure to perform a treaty. This rule is without prejudice to article 46.",
    "target": "invoke",
    "options": [
      "祈求护佑",
      "程序调用",
      "激发情感",
      "援引依据"
    ],
    "answer": 3,
    "explanations": [
      "“祈求护佑”是 invoke 在宗教祷告语境中的本义（祈求神灵降临帮助），国家不能以国内法向神祇祈求免责。",
      "“程序调用”是 invoke 在计算机编程语境中的现代技术含义（调用函数或命令），不适用于条约条文引用。",
      "“激发情感”对应唤起记忆或情绪的含义（如 invoke memories），不能接 provisions of its internal law 作宾语。",
      "此处正确：invoke... as justification 意为“援引……规定作为理由依据”，是国际法抗辩与条约法论述中的常见表达。"
    ],
    "summaryZh": "考点：invoke 在法律文书与司法程序中核心义为“援引（条约、法条或判例作为依据）”。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 27,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 27,
      "paraIndex": 0,
      "sectionLabel": "Section 27",
      "heading": "Internal law and observance of treaties",
      "locator": "T003#s27p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT022",
    "type": "context_meaning",
    "category": "条约法",
    "tags": [
      "capacity",
      "treaty",
      "sovereignty"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "Every State possesses capacity to conclude treaties.",
    "target": "capacity",
    "options": [
      "容纳人数",
      "缔约能力",
      "容积容量",
      "生产能力"
    ],
    "answer": 1,
    "explanations": [
      "“容纳人数”指场馆或空间可接纳的人数上限，与国家对外缔约的权利能力属于完全不同的概念范畴。",
      "此处正确：capacity to conclude treaties 是国家在国际法上缔结条约的法律能力（缔约权能），属于主体资格问题。",
      "“容积容量”是 capacity 在物理容器测量中的日常含义，与国家作为国际法主体的缔约资格无关。",
      "“生产能力”多用于工厂、企业或经济体产能评估，不能用来解释 possess capacity to conclude treaties。"
    ],
    "summaryZh": "考点：capacity 在法律语境中常指“法律行为能力／主体权能”，国家缔约能力与国家代表权限应予区分。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 6,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 6,
      "paraIndex": 0,
      "sectionLabel": "Section 6",
      "heading": "Capacity of States to conclude treaties",
      "locator": "T003#s6p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT023",
    "type": "context_meaning",
    "category": "国际商事仲裁",
    "tags": [
      "jurisdiction",
      "litigation",
      "arbitration"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "3. The court of a Contracting State, when seized of an action in a matter in respect of which the parties have made an agreement within the meaning of this article, shall, at the request of one of the parties, refer the parties to arbitration, unless it finds that the said agreement is null and void, inoperative or incapable of being performed.",
    "target": "seized of",
    "options": [
      "占领领土",
      "领会要旨",
      "受理案件",
      "查封财产"
    ],
    "answer": 2,
    "explanations": [
      "“占领领土”是 seize 在国际法武力使用或军事占领语境中的含义，诉讼案件的客体不能是领土占领对象。",
      "“领会要旨”对应 seize the meaning/point 的比喻用法，此处主语是缔约国法院，行为发生在法院程序中。",
      "此处正确：be seized of an action 是法院程序固定用语，指法院“受理（一项诉讼）”或案件正在该法院系属中。",
      "“查封财产”是 seize 表示执法机关扣押、查封财物的一般法律含义，但本句宾语是 an action（诉讼）而非财产。"
    ],
    "summaryZh": "考点：be seized of an action/case 为国际诉讼常用表达，意为法院“受理案件、案件系属”。",
    "sourceRef": {
      "docId": "T004",
      "secIndex": 1,
      "paraIndex": 2
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T004",
      "docTitle": "Convention on the Recognition and Enforcement of Foreign Arbitral Awards (New York, 1958)",
      "secIndex": 1,
      "paraIndex": 2,
      "sectionLabel": "Section II",
      "heading": "",
      "locator": "T004#s1p2"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT024",
    "type": "context_meaning",
    "category": "条约法",
    "tags": [
      "treaty",
      "good faith",
      "common law"
    ],
    "prompt": "句中高亮部分在本条款语境中的精确法律含义是什么？",
    "sentence": "1. A treaty shall be interpreted in good faith in accordance with the ordinary meaning to be given to the terms of the treaty in their context and in the light of its object and purpose.",
    "target": "terms",
    "options": [
      "期限期间",
      "用语措辞",
      "任期届次",
      "学校学期"
    ],
    "answer": 1,
    "explanations": [
      "“期限期间”是 term 的单数常见法律义（如 term of office），本句中心词是解释条约时赋予意义的文字用语。",
      "此处正确：the terms of the treaty 在此指条约的“用语、措辞”（用字的通常意义 ordinary meaning 修饰 terms）。",
      "“任期届次”多用于公职人员的任职期限表达，与本句条约解释通则三要素中的文本解释毫无关联。",
      "“学校学期”是 term 在教育领域的普通词义，与条约文本的普通意义解释规则无关。"
    ],
    "summaryZh": "考点：条约解释通则中的 the terms of the treaty 指条约的“用语措辞”，ordinary meaning 修饰 text 用词。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 31,
      "paraIndex": 0
    },
    "errorCat": "法律概念",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 31,
      "paraIndex": 0,
      "sectionLabel": "Section 31",
      "heading": "General rule of interpretation",
      "locator": "T003#s31p0"
    },
    "answer_source_verified": false,
    "answer_verification_basis": "题干目标词 target 在所引原文句中出现（语义答案需人工复核）",
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT025",
    "type": "logic",
    "category": "国际货物买卖",
    "tags": [
      "offer",
      "acceptance",
      "contract"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "(2) However, a reply to an offer which purports to be an acceptance but contains additional or different terms which do not materially alter the terms of the offer constitutes an acceptance, unless the offeror, without undue delay, objects orally to the discrepancy or dispatches a notice to that effect.",
    "target": "",
    "options": [
      "答复载有非实质变更条款时虽仍构成接受，但只有发价人事后明示追认不同条款后才发生合同效力。",
      "只要答复中添加了任何条款，无论该差异是否实质改变交易条件，都应推定为拒绝原发价并构成新要约。",
      "发价人对于非实质变更提出异议不受时间约束，只要在合同实际履行完毕之前提出即可否定接受效力。",
      "答复载有的不同条款若未实质变更发价，原则上仍构成接受；但发价人在不过分迟延内提出异议的除外。"
    ],
    "answer": 3,
    "explanations": [
      "误读：原文并未规定须“发价人明示追认后才生效”，非实质变更接受不以发价人追认为生效前提，属于擅自添加条件。",
      "误读：直接套用第(1)款镜像原则而忽略 However 引导的第(2)款例外，把所有添加或不同条款一概视为反要约。",
      "误读：原文限定异议须在 without undue delay（不过分迟延）内提出，把时限延长到实际履行完毕前属于错置时间条件。",
      "正确：准确对应非实质变更仍构成接受的原则，以及发价人须在不过分迟延内提出异议的但书例外。"
    ],
    "summaryZh": "考点：CISG 第19(2)条非实质变更仍构成接受，例外是发价人在不过分迟延内提出口头或书面异议。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 19,
      "paraIndex": 1
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 19,
      "paraIndex": 1,
      "sectionLabel": "Section 19",
      "heading": "",
      "locator": "T001#s19p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT026",
    "type": "logic",
    "category": "国际货物买卖",
    "tags": [
      "damages",
      "breach of contract",
      "liability"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "Such damages may not exceed the loss which the party in breach foresaw or ought to have foreseen at the time of the conclusion of the contract, in the light of the facts and matters of which he then knew or ought to have known, as a possible consequence of the breach of contract.",
    "target": "",
    "options": [
      "只要损失是由违约行为直接引起的后果，不论违约方在订约时能否合理预见，法院均应判给完全赔偿。",
      "损害赔偿以订约时可预见或应预见的损失为上限，预见判断依据违约方当时已知或应知的事实与情势。",
      "损害赔偿以损失实际发生时的市场可预见程度为准，即便订约时无法预料的价格波动也由违约方全额承担。",
      "守约方主张利润损失赔偿时，必须证明违约方在订约时主观上已经明确意识到该项具体利润数额。"
    ],
    "answer": 1,
    "explanations": [
      "误读：忽略了 may not exceed the loss... foreseen（不得超过可预见损失）这一上限规则，把直接因果关系误当成不受限制的充分条件。",
      "正确：准确抓住“订立合同时”这一可预见性判断时点，并涵盖实际预见与理应预见的主客观双重标准。",
      "误读：原文锁定的是订约时（conclusion）而非损失实际发生时，把可预见性判断时点错后属于典型的时间条件错置。",
      "误读：条文采用 foresaw or ought to have foreseen（实际预见或理应预见）双重标准，并不要求仅证明违约方主观上明确想到。"
    ],
    "summaryZh": "考点：CISG 第74条可预见性赔偿上限的判断时点为“订立合同时”，且包含实际预见与理应预见两种标准。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 74,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 74,
      "paraIndex": 0,
      "sectionLabel": "Section 74",
      "heading": "",
      "locator": "T001#s74p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT027",
    "type": "logic",
    "category": "国际货物买卖",
    "tags": [
      "specific performance",
      "remedy",
      "jurisdiction"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "If, in accordance with the provisions of this Convention, one party is entitled to require performance of any obligation by the other party, a court is not bound to enter a judgement for specific performance unless the court would do so under its own law in respect of similar contracts of sale not governed by this Convention.",
    "target": "",
    "options": [
      "法院在决定是否判实际履行时只能适用公约本身的统一规则，而不得考虑受理法院所在地国家的国内法规定。",
      "若法院依本国法对类似合同不会判实际履行，则买方不仅不能请求实际履行，也一并丧失损害赔偿请求权。",
      "只要公约赋予一方要求对方履行义务的权利，受理法院即负有义务必须判令对方作出具体履行（实际履行）。",
      "一方虽依公约享有要求对方履行的权利，法院仅在对类似非公约销售合同依其本国法也会判履行时才判实际履行。"
    ],
    "answer": 3,
    "explanations": [
      "误读：与原文完全相反，除非条件恰恰是 under its own law（依法院自身法律）判断类似非公约合同，必须参照国内法。",
      "误读：本句仅限制具体履行判决（specific performance）这一项救济，并未剥夺或消灭当事人的损害赔偿请求权。",
      "误读：把公约赋予实体履行请求权等同于法院必然判决实际履行，漏掉了句末 unless 引导的法院地法限制条件。",
      "正确：准确对应法院“不负有判实际履行义务”的原则，以及依法院地本国法同样会判履行时才判的例外。"
    ],
    "summaryZh": "考点：CISG 第28条协调两大法系履行救济分歧，法院仅在依其本国法对类似合同亦判履行时方须判实际履行。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 28,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 28,
      "paraIndex": 0,
      "sectionLabel": "Section 28",
      "heading": "",
      "locator": "T001#s28p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT028",
    "type": "logic",
    "category": "国际货物买卖",
    "tags": [
      "force majeure",
      "breach of contract",
      "burden of proof"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "(1) A party is not liable for a failure to perform any of his obligations if he proves that the failure was due to an impediment beyond his control and that he could not reasonably be expected to have taken the impediment into account at the time of the conclusion of the contract or to have avoided or overcome it, or its consequences.",
    "target": "",
    "options": [
      "只要客观发生了超出当事人控制的障碍事件，不履行方无须另行举证即可直接免除其全部合同义务与赔偿责任。",
      "在主张障碍免责时，守约方负有证明对方本可合理避免或克服障碍的初步举证责任，否则法院直接判对方赔偿。",
      "即便障碍是在订立合同之后方可合理预见的商业风险变化，只要障碍持续存在，当事人就永远不能宣告合同无效。",
      "不履行方须自行证明障碍超出其控制、订约时无法合理预期其能考虑该障碍，且无法避免或克服障碍及其后果。"
    ],
    "answer": 3,
    "explanations": [
      "误读：漏掉 he proves that（由他证明）的举证责任要求，也忽略了客观障碍仍需满足订约时可预期性判断条件。",
      "误读：颠倒举证主体，原文明确是主张免责的不履行方（if he proves）承担证明责任，而非由守约方自证对方可避免。",
      "误读：本句仅规定“对他人不承担（损害赔偿责任）”（is not liable），未规定所有其他合同救济均被剥夺，且与可预期条件混淆。",
      "正确：完整概括 if he proves that... and... 的举证责任归属以及三项累积实体条件（控制之外、订约时不可合理预期、不可避免或克服）。"
    ],
    "summaryZh": "考点：CISG 第79(1)条障碍免责须由违约方举证并同时满足三重条件，核心免责对象是损害赔偿。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 79,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 79,
      "paraIndex": 0,
      "sectionLabel": "Section 79",
      "heading": "",
      "locator": "T001#s79p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT029",
    "type": "logic",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "jurisdiction",
      "litigation"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "(1) A court before which an action is brought in a matter which is the subject of an arbitration agreement shall, if a party so requests not later than when submitting his first statement on the substance of the dispute, refer the parties to arbitration unless it finds that the agreement is null and void, inoperative or incapable of being performed.",
    "target": "",
    "options": [
      "法院原则上应让当事人诉诸仲裁，但须由一方在提交首次实体申述前或不迟于该时提出请求，且协议不存在无效等事由。",
      "法院一旦发现诉讼标的属于仲裁协议范围，即应依职权主动让当事人诉诸仲裁，无须等待任何一方当事人提出申请。",
      "一方当事人可以在首次实体申述之后随时补充提出仲裁请求，只要仲裁协议本身有效法院仍必须让与仲裁。",
      "只要另一方当事人对仲裁协议的效力提出过争议，法院即可拒绝让与仲裁并直接对争议实体作出判决。"
    ],
    "answer": 0,
    "explanations": [
      "正确：准确涵盖一方当事人请求、不迟于首次实体申述的时限条件，以及仲裁协议三项失效事由的例外。",
      "误读：漏掉了 if a party so requests（若一方提出请求）的程序启动前提，法院让与仲裁原则上依当事人请求而非纯依职权。",
      "误读：原文要求不迟于首次实体申述时提出请求，把“首次实体申述前”这一明确的时间限制向后推迟了。",
      "误读：拒绝让与事由严格限定为仲裁协议无效、失效或不能履行三类，单纯一方提出效力争议不等于事由成立。"
    ],
    "summaryZh": "考点：示范法第8(1)条让与仲裁的三重要件：一方请求、不迟于首次实体申述、仲裁协议无三类失效瑕疵。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 8",
      "heading": "Arbitration agreement and substantive claim before court",
      "locator": "T002#s9p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT030",
    "type": "logic",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "litigation",
      "appeal"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "An application for setting aside may not be made after three months have elapsed from the date on which the party making that application had received the award or, if a request had been made under article 33, from the date on which that request had been disposed of by the arbitral tribunal.",
    "target": "",
    "options": [
      "只要三个月期限尚未届满，受理法院即应主动依职权审查仲裁裁决是否存在第(2)款事由并撤销裁决。",
      "撤销申请的统一三个月期限一律从仲裁裁决书正式作出的日期起算，收到裁决书较晚不影响期间的起算时间。",
      "撤销申请受三个月期限限制，一般从收到裁决书之日起算；若曾依第33条提出请求，则从仲裁庭处置完该请求之日起算。",
      "当事人曾依第33条提出更正请求的，仅从原裁决书送达之日起算的剩余天数继续计算，三个月总期限不作调整。"
    ],
    "answer": 2,
    "explanations": [
      "误读：本句规定的是当事人申请撤销的时间门槛（may not be made after...），撤销程序启动须依申请而非法院依职权主动进行。",
      "误读：原文起算点是 party... had received the award（当事人收到裁决书之日）而非裁决书作出日期，混淆了两个关键时点。",
      "正确：准确区分 or 连接的两种起算基准——收到裁决书之日，以及在依第33条提出请求时以仲裁庭处置完毕该请求之日为准。",
      "误读：原文在提出第33条请求时直接以 that request had been disposed of（请求被处置完毕之日）重新起算，并非沿用原送达日起算。"
    ],
    "summaryZh": "考点：示范法第34(3)条三个月撤销期限的起算点存在普通情形与第33条请求处置情形的双轨规则。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 45,
      "paraIndex": 10
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 45,
      "paraIndex": 10,
      "sectionLabel": "Section 34",
      "heading": "Application for setting aside as exclusive recourse against arbitral award",
      "locator": "T002#s45p10"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT031",
    "type": "logic",
    "category": "条约法",
    "tags": [
      "treaty",
      "customary international law",
      "jurisdiction"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "Unless a different intention appears from the treaty or is otherwise established, its provisions do not bind a party in relation to any act or fact which took place or any situation which ceased to exist before the date of the entry into force of the treaty with respect to that party.",
    "target": "",
    "options": [
      "只要某一情势在条约对当事国生效之前已经存在，即使该情势在生效后继续存在并产生影响，条约也绝不约束。",
      "条约规定原则上约束当事国在条约生效前发生的全部行为与事实，除非当事国在生效后明示发表声明排除适用。",
      "除非条约另表意图或其他情况已确定，条约不约束当事国在对其生效前发生的行为事实或生效前已终止存在的情势。",
      "无论条约是否显示相反意图，条约规定一律不得适用于缔约国加入本公约之前的任何历史事件或持续性国际情势。"
    ],
    "answer": 2,
    "explanations": [
      "误读：漏掉 ceased to exist（已终止存在）这一关键限定；若情势在生效后仍然存在，原文并未给予一律豁免。",
      "误读：颠倒了推定方向与排除方式，原文是不溯及既往为原则、相反意图可排除，而非推定溯及既往再靠声明排除。",
      "正确：准确对应 Unless...（不溯及既往的例外排除）与 which ceased to exist（在生效前已不复存在的情势）这一精确限定。",
      "误读：忽略了条约可显示另一意图或其他情况可另经确定的但书，把可被相反意图排除的规则绝对化了。"
    ],
    "summaryZh": "考点：VCLT 第28条不溯及既往原则针对生效前行为事实与生效前已终止情势，且允许条约另表不同意图。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 28,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 28,
      "paraIndex": 0,
      "sectionLabel": "Section 28",
      "heading": "Non-retroactivity of treaties",
      "locator": "T003#s28p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT032",
    "type": "logic",
    "category": "条约法",
    "tags": [
      "treaty",
      "ratification",
      "capacity"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "1. A State may not invoke the fact that its consent to be bound by a treaty has been expressed in violation of a provision of its internal law regarding competence to conclude treaties as invalidating its consent unless that violation was manifest and concerned a rule of its internal law of fundamental importance.",
    "target": "",
    "options": [
      "国家原则上不得以代表缔约时违反国内缔约权限规定为由主张同意无效，除非该违反显明且涉及具有基本重要性的国内法规则。",
      "只要国家代表在签署条约时违反了本国宪法或法律中关于批准权限的规定，该国家即有权单方宣布其同意不受拘束。",
      "国家在违反国内缔约权限规则时主张同意无效，只须证明该违反情形对其他国家而言显明可见，无须考虑规则重要程度。",
      "国家在违反国内缔约权限规则时主张同意无效，只须证明所违反的是国内基本法律，违反情形是否显明在所不问。"
    ],
    "answer": 0,
    "explanations": [
      "正确：完整把握“原则上禁止援引国内法”与“除非满足例外”的结构，且例外中的两个条件由 and 连接须同时满足。",
      "误读：漏掉整个 unless 限制的禁止援引原则，把“不得援引”误读成“只要违反国内法即可任意撤销同意”的单边权利。",
      "误读：把 and（以及）连接的累积条件当成择一条件，只满足 manifest（显明）而忽略 of fundamental importance（基本重要性）。",
      "误读：与第三项对称，只满足基本重要性而漏掉 manifest（显明）这一同样必须满足的客观门槛条件。"
    ],
    "summaryZh": "考点：VCLT 第46(1)条的撤销同意例外须“违反显明”与“规则具基本重要性”双条件同时满足，缺一不可。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 46,
      "paraIndex": 0
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 46,
      "paraIndex": 0,
      "sectionLabel": "Section 46",
      "heading": "Provisions of internal law regarding competence to conclude treaties",
      "locator": "T003#s46p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT033",
    "type": "logic",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "jurisdiction",
      "litigation"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "3. The court of a Contracting State, when seized of an action in a matter in respect of which the parties have made an agreement within the meaning of this article, shall, at the request of one of the parties, refer the parties to arbitration, unless it finds that the said agreement is null and void, inoperative or incapable of being performed.",
    "target": "",
    "options": [
      "缔约国法院一旦查明案件涉及书面仲裁协议，即应不经任何一方申请依职权主动终止诉讼并让当事人提交仲裁。",
      "只要当事人向法院起诉，即便另一方未提出任何异议或请求，法院也必须以存在仲裁协议为由裁定驳回起诉。",
      "缔约国法院受理涉仲裁协议诉讼时，应一方请求须让当事人提交仲裁，但法院查明协议无效、失效或不能履行的除外。",
      "法院让当事人提交仲裁的前提是仲裁协议不存在任何可争议之处，只要一方提出效力异议法院即应继续实体审理。"
    ],
    "answer": 2,
    "explanations": [
      "误读：忽略 at the request of one of the parties 的请求前提，让与仲裁义务在公约中是经当事人请求触发的程序义务。",
      "误读：不仅漏掉一方请求要件，还增加了条文没有的“另一方未异议”条件；法院让与义务恰恰须依一方当事人请求发动。",
      "正确：准确涵盖“依一方当事人请求让与仲裁”的程序前提，以及协议无效、失效、不能履行三项例外事由。",
      "误读：将拒绝让与事由替换为笼统的“任何效力异议”，原文只有法院查明三项特定无效或不能履行情事时才不让与。"
    ],
    "summaryZh": "考点：纽约公约第II(3)条法院让与仲裁须依一方请求，拒绝让与仅限 null and void 等三类法定事由。",
    "sourceRef": {
      "docId": "T004",
      "secIndex": 1,
      "paraIndex": 2
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T004",
      "docTitle": "Convention on the Recognition and Enforcement of Foreign Arbitral Awards (New York, 1958)",
      "secIndex": 1,
      "paraIndex": 2,
      "sectionLabel": "Section II",
      "heading": "",
      "locator": "T004#s1p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT034",
    "type": "logic",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "litigation",
      "jurisdiction"
    ],
    "prompt": "通读本句，关于其中适用条件、但书与法律效果的关系，下列哪项概括准确？",
    "sentence": "(c) The award deals with a difference not contemplated by or not falling within the terms of the submission to arbitration, or it contains decisions on matters beyond the scope of the submission to arbitration, provided that, if the decisions on matters submitted to arbitration can be separated from those not so submitted, that part of the award which contains decisions on matters submitted to arbitration may be recognized and enforced; or",
    "target": "",
    "options": [
      "被执行人能否援引超裁抗辩取决于申请人能否先证明超裁部分与交付部分不可分离，否则法院不得审查超裁主张。",
      "裁决处理未交付仲裁或超范围事项时可拒绝执行，但若可交付与未交付部分的决定能分离，交付部分仍可获承认执行。",
      "裁决只要包含任何超出仲裁协议提交范围的决定，整个仲裁裁决即必须被法院全部拒绝承认与执行，不作部分保留。",
      "只要裁决内容超裁且各部分能够分离，受理承认执行申请的法院就必须主动裁定全部裁决部分均有效并立即执行。"
    ],
    "answer": 1,
    "explanations": [
      "误读：混淆举证责任分配与超裁认定程序，但书讨论的是法院在确认超裁后可分割时的处理权限，而非给申请人增设自证不可分离的前提。",
      "正确：准确理解 provided that 引导的限制性但书，对超裁拒执规则作出“可分离部分仍可执行”（may be recognized）的缓和。",
      "误读：漏掉 provided that... can be separated... 的可分割但书，把原本允许部分执行的情形绝对化为全有全无。",
      "误读：把部分可执行偷换成“全部裁决均有效”，但书仅保留交付仲裁范围内的事项，且用 may 而非法院必须主动执行。"
    ],
    "summaryZh": "考点：纽约公约第V(1)(c)条超裁抗辩中的可分割性但书：仅超范围部分可拒，可分离的交付部分仍可执行。",
    "sourceRef": {
      "docId": "T004",
      "secIndex": 4,
      "paraIndex": 3
    },
    "errorCat": "逻辑推理",
    "difficulty": "进阶",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T004",
      "docTitle": "Convention on the Recognition and Enforcement of Foreign Arbitral Awards (New York, 1958)",
      "secIndex": 4,
      "paraIndex": 3,
      "sectionLabel": "Section V",
      "heading": "",
      "locator": "T004#s4p3"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT035",
    "type": "synonym",
    "category": "国际货物买卖",
    "tags": [
      "contract",
      "remedy",
      "breach of contract"
    ],
    "prompt": "根据本句法律语境与条约固定用语，横线处最恰当的词是哪一项？",
    "sentence": "A breach of contract committed by one of the parties is fundamental if it results in such detriment to the other party as substantially to deprive him of what he is ______ to expect under the contract",
    "target": "",
    "options": [
      "qualified",
      "licensed",
      "entitled",
      "authorized"
    ],
    "answer": 2,
    "explanations": [
      "qualified to 意为“具备资格或能力做某事”（如具备资质），强调主体自身条件合格，而非拥有合同项下的利益期待权。",
      "licensed to 意为“持有执照获准做某事”，属于特定行业或行为准入许可，与买卖方依约期待获得给付的语境不符。",
      "entitled to 在此表示“依法或依约享有权利、有权期待得到”，与合同守约方应得利益的法律请求权基础完全吻合。",
      "authorized to 侧重“被正式授权去做某事”（多指许可权限），而“期待依合同得到应得利益”是一项权利而非行政性许可。"
    ],
    "summaryZh": "考点：近义词辨析中，依合同享有期待利益的权利用 entitled to，区别于授权或许可。",
    "sourceRef": {
      "docId": "T001",
      "secIndex": 25,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际货物买卖",
    "principleSource": {
      "docId": "T001",
      "docTitle": "United Nations Convention on Contracts for the International Sale of Goods",
      "secIndex": 25,
      "paraIndex": 0,
      "sectionLabel": "Section 25",
      "heading": "",
      "locator": "T001#s25p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT036",
    "type": "synonym",
    "category": "条约法",
    "tags": [
      "treaty",
      "ratification",
      "customary international law"
    ],
    "prompt": "根据本句法律语境与条约固定用语，横线处最恰当的词是哪一项？",
    "sentence": "1. When a treaty has been ______ in two or more languages, the text is equally authoritative in each language",
    "target": "",
    "options": [
      "authenticated",
      "notarized",
      "certified",
      "legalized"
    ],
    "answer": 0,
    "explanations": [
      "authenticated 指国家间正式“认证条约约文”（确立文本为作准文本），与下文 equally authoritative（同等作准）直接呼应。",
      "notarized 指由公证员办理“公证”，属于国内民商事文书证明程序，不是国际条约正式作准文本形成的术语。",
      "certified 常用于“证明（副本与原本相符）”（如 certified copy），侧重副本真实性证明，而非确立约文本身为作准文本。",
      "legalized 指外交或领事“认证”（使领馆确认文书印章签名属实），多用于跨国文书流转，非条约约文的正式认证程序。"
    ],
    "summaryZh": "考点：条约作准文本的正式“认证”固定用 authenticated，区别于公证与副本证明。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 33,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 33,
      "paraIndex": 0,
      "sectionLabel": "Section 33",
      "heading": "Interpretation of treaties authenticated in two or more languages",
      "locator": "T003#s33p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT037",
    "type": "synonym",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "jurisdiction",
      "litigation"
    ],
    "prompt": "根据本句法律语境与条约固定用语，横线处最恰当的词是哪一项？",
    "sentence": "(1) A court before which an action is brought in a matter which is the subject of an arbitration agreement shall, if a party so requests not later than when submitting his first statement on the substance of the dispute, ______ the parties to arbitration unless it finds that the agreement is null and void, inoperative or incapable of being performed.",
    "target": "",
    "options": [
      "submit",
      "commit",
      "assign",
      "refer"
    ],
    "answer": 3,
    "explanations": [
      "submit 常与仲裁搭配，但主语多为当事人主动提交争议；本句主语是法院，将当事人让与仲裁用 refer。",
      "commit 在法律语境中多指“交付（保管、羁押）或委托（任务）”，commit the parties to arbitration 不是仲裁法固定搭配。",
      "assign 核心义为“转让（权利义务）或指派（任务）”，法院对仲裁协议诉讼的处理不是把当事人当作权利转让或工作分派。",
      "refer 在此指法院将当事人“让与／移送仲裁”，是法院处理仲裁协议抗辩、命令让与仲裁程序的固定动词。"
    ],
    "summaryZh": "考点：法院让与当事人诉诸仲裁用 refer，而当事人自己提交争议给仲裁庭用 submit。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 9,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 9,
      "paraIndex": 0,
      "sectionLabel": "Section 8",
      "heading": "Arbitration agreement and substantive claim before court",
      "locator": "T002#s9p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT038",
    "type": "synonym",
    "category": "条约法",
    "tags": [
      "treaty",
      "ratification",
      "capacity"
    ],
    "prompt": "根据本句法律语境与条约固定用语，横线处最恰当的词是哪一项？",
    "sentence": "(a) “treaty” means an international agreement ______ between States in written form and governed by international law, whether embodied in a single instrument or in two or more related instruments and whatever its particular designation",
    "target": "",
    "options": [
      "registered",
      "negotiated",
      "ratified",
      "concluded"
    ],
    "answer": 3,
    "explanations": [
      "registered 指条约在联合国“登记”，依据《联合国宪章》第102条登记属事后公布措施，不是条约在法律上成立的要件。",
      "negotiated 仅指“谈判、磋商”过程，国家间就文本进行谈判但未达成合意时并未产生条约，不能作为定义条约的核心动词。",
      "ratified 指“批准”，许多条约签署即生效或无须批准程序（如部分行政协定），将批准写入定义会不当限缩条约范围。",
      "concluded 指国家间正式“缔结完成”国际协定，体现达成法律上合意的结果，与受国际法支配共同构成条约定义。"
    ],
    "summaryZh": "考点：条约定义中的“缔结”用 concluded 统称完成缔结，区别于谈判、批准或登记某一阶段动作。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 2,
      "paraIndex": 1
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 2,
      "paraIndex": 1,
      "sectionLabel": "Section 2",
      "heading": "Use of terms",
      "locator": "T003#s2p1"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT039",
    "type": "collocation",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "litigation",
      "appeal"
    ],
    "prompt": "根据法律英语的固定搭配规则与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "(e) The award has not yet become binding on the parties, or has been ______ or suspended by a competent authority of the country in which, or under the law of which, that award was made.",
    "target": "",
    "options": [
      "laid aside",
      "set aside",
      "kept aside",
      "put aside"
    ],
    "answer": 1,
    "explanations": [
      "laid aside 多用于把文件暂时搁置或搁置争议议题（lay aside differences），与具有法定撤销效力的裁判行为不同。",
      "set aside 是仲裁裁决撤销的固定法律搭配（have an award set aside），与原文第V(1)(e)条裁决已被撤销的事由完全对应。",
      "kept aside 表示保留或存放某物备用，没有废除仲裁裁决法律效力的术语含义。",
      "put aside 一般表示把物品或款项放到一边，不能构成仲裁法上“法院撤销裁决”的专业术语搭配。"
    ],
    "summaryZh": "考点：set aside an award / an award be set aside 是仲裁裁决“撤销”的固定英文搭配。",
    "sourceRef": {
      "docId": "T004",
      "secIndex": 4,
      "paraIndex": 5
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T004",
      "docTitle": "Convention on the Recognition and Enforcement of Foreign Arbitral Awards (New York, 1958)",
      "secIndex": 4,
      "paraIndex": 5,
      "sectionLabel": "Section V",
      "heading": "",
      "locator": "T004#s4p5"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT040",
    "type": "collocation",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "jurisdiction"
    ],
    "prompt": "根据法律英语的固定搭配规则与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "(3) The arbitral tribunal shall decide ______ or as amiable compositeur only if the parties have expressly authorized it to do so.",
    "target": "",
    "options": [
      "ex aequo et bono",
      "ex post facto",
      "mutatis mutandis",
      "prima facie"
    ],
    "answer": 0,
    "explanations": [
      "ex aequo et bono 意为“依公平与善良原则裁判”，与后文 amiable compositeur 共同构成友好仲裁的固定表述。",
      "ex post facto 意为“事后、溯及既往地”，常修饰法律溯及适用（如 ex post facto law），不能与友好仲裁概念并列。",
      "mutatis mutandis 意为“作必要修改后（准用）”，用于引用类推适用条款，与依公平原则作出实体裁判毫无关系。",
      "prima facie 意为“初步地、表面上看来”，常用于 prima facie case（初步证据成立的案件）或证据评价，非裁判准据原则。"
    ],
    "summaryZh": "考点：拉丁法律搭配 ex aequo et bono（依公平善良原则）是仲裁法友好仲裁制度的专门术语。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 39,
      "paraIndex": 2
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 39,
      "paraIndex": 2,
      "sectionLabel": "Section 28",
      "heading": "Rules applicable to substance of dispute",
      "locator": "T002#s39p2"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT041",
    "type": "collocation",
    "category": "条约法",
    "tags": [
      "good faith",
      "treaty",
      "customary international law"
    ],
    "prompt": "根据法律英语的固定搭配规则与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "Every treaty in force is binding upon the parties to it and must be performed by them ______.",
    "target": "",
    "options": [
      "in good faith",
      "on good faith",
      "at good faith",
      "for good faith"
    ],
    "answer": 0,
    "explanations": [
      "in good faith 是固定介词搭配，意为“善意地”，条约必须善意履行（performed in good faith）是条约法核心原则的标准英文表述。",
      "on good faith 不符合英语固定介词搭配习惯，on 不能与 good faith 组合表达行为人的主观诚信状态。",
      "at good faith 中介词 at 不用于修饰履行行为的心态或原则，属于介词误用，正确介词为 in。",
      "for good faith 表示“为了善意”的目的，无法表达履行条约必须遵循的诚信原则方式状语。"
    ],
    "summaryZh": "考点：in good faith（善意地）固定搭配介词为 in，条约必须遵守原则的核心表达是 performed in good faith。",
    "sourceRef": {
      "docId": "T003",
      "secIndex": 26,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "条约法",
    "principleSource": {
      "docId": "T003",
      "docTitle": "Vienna Convention on the Law of Treaties",
      "secIndex": 26,
      "paraIndex": 0,
      "sectionLabel": "Section 26",
      "heading": "“Pacta sunt servanda”",
      "locator": "T003#s26p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  },
  {
    "id": "QT042",
    "type": "collocation",
    "category": "国际商事仲裁",
    "tags": [
      "arbitration",
      "contract",
      "jurisdiction"
    ],
    "prompt": "根据法律英语的固定搭配规则与本句语境，横线处最恰当的搭配是哪一项？",
    "sentence": "A decision by the arbitral tribunal that the contract is null and void shall not entail ______ the invalidity of the arbitration clause.",
    "target": "",
    "options": [
      "pro rata",
      "ipso jure",
      "ex officio",
      "de novo"
    ],
    "answer": 1,
    "explanations": [
      "pro rata 意为“按比例”，多用于费用、责任或分配计算，不能修饰无效是否自动产生这一性质判断。",
      "ipso jure 是拉丁法律固定短语，意为“依法律本身、依法当然地”，说明仲裁协议独立性使合同无效不当然导致仲裁条款无效。",
      "ex officio 意为“依职权”（主体凭职务主动行为），通常描述法院或仲裁庭主动行使权力，不能用来描述无效自动延伸的方式。",
      "de novo 意为“从头、重新”（如 de novo review 重新审查），放入后“重新无效”在语法搭配与仲裁独立性逻辑上均不通。"
    ],
    "summaryZh": "考点：ipso jure（依法当然地）用于合同与仲裁条款独立性原则，区别于 ex officio 等拉丁法律术语。",
    "sourceRef": {
      "docId": "T002",
      "secIndex": 17,
      "paraIndex": 0
    },
    "errorCat": "词汇",
    "difficulty": "中等",
    "topic": "国际商事仲裁",
    "principleSource": {
      "docId": "T002",
      "docTitle": "UNCITRAL Model Law on International Commercial Arbitration (1985, with amendments as adopted in 2006)",
      "secIndex": 17,
      "paraIndex": 0,
      "sectionLabel": "Section 16",
      "heading": "Competence of arbitral tribunal to rule on its jurisdiction",
      "locator": "T002#s17p0"
    },
    "answer_source_verified": false,
    "verification_status": "Pending review",
    "review_state": "pending_review",
    "review_note": "原文定位已核对，正确选项语义答案待人工确认"
  }
];
