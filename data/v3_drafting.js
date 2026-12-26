window.V3_DRAFTING_TASKS = [
 {
  "id": "DR-C1",
  "track": "clause",
  "titleZh": "条款写作：责任上限、间接损失排除与核心例外",
  "titleEn": "Drafting Limitation of Liability with Cap, Damages Exclusion and Carve-outs",
  "scenarioZh": "你代表软件许可方起草许可协议的责任限制条款。客户担心对方索赔预期利润或停业损失，要求设置累计赔偿上限；但接受欺诈与故意不当行为不得免责的商业底线。对方此前坚持所有损失均不封顶，并要求把第三方知识产权索赔也纳入上限。请交付一条正式严谨的英文条款，写明代表许可方立场，篇幅约一百五十词。",
  "learningGoalsZh": [
   "掌握责任上限（monetary cap）、间接损失排除（consequential damages exclusion）与例外（carve-outs）三层结构的区分与衔接。",
   "正确使用 Notwithstanding anything to the contrary、aggregate liability、in no event shall 等限定与兜底表达。",
   "理解普通法下间接损失与直接损失区分、欺诈及故意不当行为通常不得预先排除的法律逻辑。",
   "学会用清晰的层级连接词界定例外适用范围，避免上限条款与赔偿条款相互冲突。"
  ],
  "templateParts": [
   {
    "labelZh": "优先适用与总括上限",
    "hintZh": "先声明本条优先于合同其他约定，避免与赔偿或保证条款冲突。金额上限应写明按过去十二个月已付或应付费用计算，否则在争议中可能被认定计算基数不明。",
    "placeholderEn": "Notwithstanding anything to the contrary in this Agreement, and to the maximum extent permitted by applicable law, [Party]'s total aggregate liability arising out of or relating to this Agreement shall not exceed [cap amount or fee base]."
   },
   {
    "labelZh": "损害类型排除",
    "hintZh": "列举间接、后果性、惩罚性损害及利润、收入、商誉损失等典型项目。注意同时写明无论基于违约还是侵权（含过失），也无论是否被告知该损失可能性。",
    "placeholderEn": "In no event shall [Party] be liable for any indirect, incidental, special, punitive, or consequential damages, or any loss of profits, revenue, or goodwill, whether arising in contract, tort (including negligence), or otherwise, and regardless of whether advised of the possibility of such damages."
   },
   {
    "labelZh": "核心例外事项",
    "hintZh": "明确欺诈与故意不当行为不受上限与损害排除保护。例外条款的适用范围要逐项对应，不要把例外只挂在上限之后而遗漏损害类型排除。",
    "placeholderEn": "Nothing in this Section shall limit or exclude [Party]'s liability for (a) fraud or fraudulent misrepresentation, (b) wilful misconduct, or (c) [optional negotiated carve-out, e.g., breach of confidentiality obligations]."
   },
   {
    "labelZh": "索赔通知与分摊限制（可选强化）",
    "hintZh": "如客户希望进一步控制长尾风险，可约定间接索赔的合同关系限制或第三方索赔前提。未与主条款区分时容易误伤已约定的直接赔偿义务，因此须限定为直接当事人之间的请求。",
    "placeholderEn": "The foregoing limitations apply solely to claims between the parties directly under this Agreement and do not apply to [specified third-party indemnity obligations]."
   },
   {
    "labelZh": "独立性与可分割性收尾",
    "hintZh": "约定即便某项救济因根本目的未实现而失效，本条责任限制仍独立适用，这是美国软件许可合同常见保护。引用判例或根本目的条款时措辞须与主合同其他救济条款一致。",
    "placeholderEn": "[These limitations] shall apply to the fullest extent permitted by [applicable law], notwithstanding any failure of essential purpose of any limited remedy."
   }
  ],
  "templateStarter": "Limitation of Liability\n1. Notwithstanding anything to the contrary in this Agreement, and to the maximum extent permitted by applicable law, [Licensor]'s total aggregate liability arising out of or relating to this Agreement shall not exceed [cap amount or fees paid in the preceding twelve (12) months].\n2. In no event shall [Licensor] be liable for any indirect, incidental, special, punitive, or consequential damages, or any loss of [profits, revenue, or goodwill], whether arising in contract, tort (including negligence), or otherwise, and regardless of whether advised of the possibility of such damages.\n3. Nothing in this Section shall limit or exclude liability for (a) fraud or fraudulent misrepresentation, (b) wilful misconduct, or (c) [additional carve-out].\n4. These limitations apply solely to direct claims between the parties and shall survive any failure of essential purpose of any limited remedy.",
  "modelEn": "Notwithstanding anything to the contrary in this Agreement, Licensor's total aggregate liability to Licensee arising out of or relating to this Agreement shall not exceed the fees paid by Licensee under this Agreement during the twelve (12) months before the first event giving rise to liability. In no event shall Licensor be liable for any indirect, incidental, punitive, or consequential damages, or any loss of profits, revenue, or goodwill, whether in contract, tort (including negligence), or otherwise, even if Licensor was advised of the possibility of such damages. Nothing in this Section shall limit or exclude liability for (a) fraud or fraudulent misrepresentation, (b) wilful misconduct, or (c) Licensee's obligation to pay undisputed fees due under this Agreement. The parties agree that these limitations reflect a negotiated allocation of risk and shall apply to the fullest extent permitted by applicable law notwithstanding any failure of essential purpose of any limited remedy.",
  "modelLabel": "教学参考范文（团队编写，非真实法律文书）",
  "modelNotesZh": [
   "三层结构必须清晰分工：首句 aggregate liability 总额上限限制金钱赔偿总额，次句排除后果性损失等损害类型，第三句 carve-outs 明确欺诈、故意不当行为及到期未付许可费不受前述限制，避免把未付许可费也错误纳入对方索赔上限。",
   "普通法传统上 Hadley v Baxendale 规则下可预见的间接损失并不当然排除，因此排除句特意加入 regardless of theory 与 even if advised of the possibility，明确排除以可预见性为由绕过后果性损失排除的抗辩。",
   "caveat 提醒：欺诈（fraud）与故意不当行为（wilful misconduct）在许多法域不能通过合同预先免责，但若把 cap 与 exclusion 混写成一个长句，例外范围极易产生解释争议，因此用独立的 Nothing in this Section 句统一兜住两层限制。",
   "末句援引 failure of essential purpose 规则保留责任限制独立效力，但其效力仍取决于适用法域（如美国各州统一商法典第 2-719(3) 条对消费合同过失人身伤害的强制限制），故开头保留 to the maximum extent permitted by applicable law。"
  ],
  "revisionTipsZh": [
   "检查上限基数是否客观可算：明确是已付（paid）还是应付（payable）、哪几个月、是否含税费与第三方代付费用，避免只写 reasonable cap。",
   "核对 cap 与 exclusion 是否都受 carve-outs 约束：把 Nothing in this Section 与 Nothing in this paragraph 逐字比对，确保例外没有被孤立在某一款内。",
   "检查责任主体是否对等：若只想限制许可方责任，主语统一用 Licensor；若对客户也设上限，注意别与付款义务及保密义务冲突。",
   "排查重复或矛盾词：consequential damages 已排除后，再单独列 lost profits 时建议保留 or for any loss of profits 作为补充明确，而非暗示未列举的间接利润损失仍可赔。",
   "朗读检查单句主谓一致与长句断句：超过六十字的一句若含三层从句，应拆成独立句子并用冒号或分号标示例外清单。"
  ],
  "rubric": {
   "legal": {
    "titleZh": "法律准确性",
    "weight": 30,
    "criteriaZh": "满分：明确代表许可方立场，同时具备金额上限、损害类型排除及欺诈/故意不当行为例外，且付款义务或第三方赔偿关系清晰。扣分：缺少 carve-outs 导致欺诈也受限；上限基数不可计算；未写明排除普通法可预见的间接损失路径。"
   },
   "grammar": {
    "titleZh": "语法",
    "weight": 25,
    "criteriaZh": "满分：shall 情态用法准确、主谓一致、否定范围（in no event / nothing shall limit）清晰无误。扣分：shall 与 will 混用导致义务性质摇摆；not 位置错误把免责句写成部分免责；并列项结构不对称。"
   },
   "register": {
    "titleZh": "专业表达",
    "weight": 20,
    "criteriaZh": "满分：使用 Notwithstanding、aggregate liability、consequential damages、wilful misconduct 等地道搭配，避免口语。扣分：使用 try to limit、avoid big losses 等口语；自造不存在的拉丁或古语表达。"
   },
   "logic": {
    "titleZh": "逻辑结构",
    "weight": 25,
    "criteriaZh": "满分：总括优先→金额上限→损害排除→例外清单→风险分配确认的递进顺序自然。扣分：先写例外再写上限导致指代不明；条款之间互相重叠或自相矛盾。"
   }
  },
  "keyChecks": [
   {
    "pattern": "Notwithstanding anything to the contrary",
    "labelZh": "优先适用条款",
    "dim": "legal",
    "tipZh": "在句首加入 Notwithstanding anything to the contrary in this Agreement，确保本责任限制优先于其他条款。"
   },
   {
    "pattern": "(?:aggregate liability|total liability)[^.]{0,80}shall not exceed",
    "labelZh": "明确责任总额上限",
    "dim": "legal",
    "tipZh": "用 aggregate liability ... shall not exceed 写明累计赔偿责任的上限金额或费用计算基数。"
   },
   {
    "pattern": "Nothing in this (?:Section|Article)[^.]{0,60}(?:fraud|wilful misconduct|willful misconduct)",
    "labelZh": "欺诈与故意不当行为例外",
    "dim": "legal",
    "tipZh": "另起一句以 Nothing in this Section shall limit or exclude 明确欺诈及故意不当行为不受限制。"
   },
   {
    "pattern": "\\bin no event shall\\b",
    "labelZh": "强否定免责句型",
    "dim": "grammar",
    "tipZh": "使用 In no event shall [Party] be liable 倒装结构表达绝对不承担责任，注意 shall 位于主语之前。"
   },
   {
    "pattern": "(?:whether in contract|whether arising in contract|whether based on contract)[^.]{0,80}\\btort\\b",
    "labelZh": "请求权基础并列结构",
    "dim": "grammar",
    "tipZh": "用 whether in contract, tort ... or otherwise 平行结构覆盖合同与侵权请求，保持介词与并列项一致。"
   },
   {
    "pattern": "(?:shall not exceed|shall not be liable|shall not limit)",
    "labelZh": "shall 否定式一致",
    "dim": "grammar",
    "tipZh": "责任限制句统一用 shall not + 动词原形，检查是否误写为 shall not to exceed 或 does not exceeding。"
   },
   {
    "pattern": "\\bconsequential damages\\b",
    "labelZh": "后果性损害标准术语",
    "dim": "register",
    "tipZh": "使用 legal English 固定术语 consequential damages，而非 indirect losses that follow 等解释性短语。"
   },
   {
    "pattern": "(?:failure of essential purpose|allocation of risk)",
    "labelZh": "风险分配与根本目的表达",
    "dim": "register",
    "tipZh": "补充 negotiated allocation of risk 或 failure of essential purpose 表述，体现普通法合同解释语境的专业搭配。"
   },
   {
    "pattern": "\\b(?:wilful|willful) misconduct\\b",
    "labelZh": "故意不当行为固定搭配",
    "dim": "register",
    "tipZh": "使用固定术语 wilful misconduct（英式拼写 wilful，美式 willful），不要写成 intentional bad conduct。"
   },
   {
    "pattern": "(?:twelve \\(12\\) months|12 months)",
    "labelZh": "上限计算期间明确",
    "dim": "logic",
    "tipZh": "给出明确计算窗口（如 twelve (12) months immediately preceding），不要写若干个月或近期费用。"
   },
   {
    "pattern": "(?:regardless of|even if)[^.]{0,90}(?:possibility|advised|foreseeab)",
    "labelZh": "排除可预见性抗辩逻辑",
    "dim": "logic",
    "tipZh": "在间接损失排除句末补充 regardless of whether advised of the possibility，堵住可预见性漏洞。"
   },
   {
    "pattern": "\\(a\\)[^.]{0,120}\\(b\\)[^.]{0,120}\\(c\\)",
    "labelZh": "例外事项字母编号列举",
    "dim": "logic",
    "tipZh": "用 (a)、(b)、(c) 清晰列举例外事项，避免把所有例外挤在一个无编号长句里。"
   }
  ],
  "refExample": {
   "docId": "C004",
   "secIndex": 25,
   "paraIndex": 0,
   "quoteEn": "THE FOREGOING LIMITATIONS DO NOT APPLY TO (A) THIRD-PARTY CLAIMS THAT ARE SUBJECT TO INDEMNIFICATION UNDER Article VIII; OR (B) LOSSES ARISING OUT OF OR RELATING TO A PARTY’S BREACH OF ITS CONFIDENTIALITY OBLIGATIONS UNDER Section 5.01.",
   "labelZh": "真实出处：阅览室 C004《知识产权交叉许可协议》（BorgWarner / PHINIA）第 6.02 条（Limitation of Liability）第二句。可对比点：该真实条款采用全大写排除间接/后果性及利润损失，并将例外限定为第三方赔偿请求与保密违约两类；注意真实条款此处未单列欺诈例外，课堂写作则按客户底线加入了欺诈与故意不当行为。"
  }
 },
 {
  "id": "DR-C2",
  "track": "clause",
  "titleZh": "条款写作：不可抗力通知、减损与超期终止",
  "titleEn": "Drafting Force Majeure Notice, Mitigation and Prolonged-Event Termination",
  "scenarioZh": "你代表采购方修订采购协议不可抗力条款。供应商近期以港口拥堵和原材料涨价为由停止交货且拒发证明，威胁客户产线。客户要求：不可抗力不免除已到期货款；受影响方须在知悉后十日内书面通知并定期更新；采取商业合理努力寻找替代货源减损；事件持续超过六十日买方可单方无责终止并收回未交货预付款。请写一条偏向买方但措辞严谨的英文条款。",
  "learningGoalsZh": [
   "掌握不可抗力免责范围、通知时限与条件（conditionality of relief）之间的联动写法。",
   "准确使用 only if、provided that、to the extent、commercially reasonable efforts 等限定表达。",
   "区分暂时免责（suspension/excuse from performance）与根本终止权（termination right）的不同法律后果。",
   "避免将市场一般价格波动、资金短缺笼统写成不可抗力而扩大对方免责空间。"
  ],
  "templateParts": [
   {
    "labelZh": "免责范围与前提条件",
    "hintZh": "先限定不可抗力必须超出合理控制且非受影响方过错所致，再用 only if 或 subject to 把免责与履行通知减损义务绑定。切勿写成只要发生不可抗力就自动全面免责。",
    "placeholderEn": "Neither Party shall be liable for delay in performing [non-monetary obligations] to the extent caused by a Force Majeure Event beyond its reasonable control, and then only if [the affected Party] complies with this Section."
   },
   {
    "labelZh": "到期付款与既有债务保留",
    "hintZh": "普通法与实务均严格区分履约不能和金钱支付能力，写明不可抗力不免除已到期款项。这能防止对方借不可抗力拖欠旧账，也避免与既有到期债务条款冲突。",
    "placeholderEn": "Nothing in this Section shall excuse or delay the payment of [any amounts that became due and payable prior to] the commencement of the Force Majeure Event."
   },
   {
    "labelZh": "通知时限与书面内容",
    "hintZh": "设定明确天数（如十日内）及通知必备内容（受影响义务、事件原因、预计持续时间、减损计划）。若写 immediately 而无具体期限，跨境争议中很难举证通知迟延。",
    "placeholderEn": "The affected Party shall give written notice within [ten (10)] days after becoming aware of the Force Majeure Event, describing the affected obligations, the nature and expected duration of the event, and its mitigation plan, and shall provide updates every [seven (7)] days."
   },
   {
    "labelZh": "减损与替代履行义务",
    "hintZh": "使用 commercially reasonable efforts 要求寻找替代货源或替代运输路线，并限定免责仅覆盖实际受影响部分。未约定减损时，对方可能把本可避免的损失全部转嫁给你方。",
    "placeholderEn": "The affected Party shall use commercially reasonable efforts to mitigate the effects of the Force Majeure Event, including [sourcing from alternative suppliers or routes], and shall resume full performance promptly upon cessation."
   },
   {
    "labelZh": "超期终止与预付款返还",
    "hintZh": "约定持续超过一定天数（如六十日）非受影响方可书面通知立即终止，并明确已付未交货款项返还机制。若只写双方可协商终止，遇对方拒绝协商时条款将形同虚设。",
    "placeholderEn": "If a Force Majeure Event continues for more than [sixty (60)] consecutive days, the non-affected Party may terminate this Agreement (or the affected purchase orders) immediately by written notice, and [Seller] shall refund all advance payments attributable to undelivered goods within [fifteen (15)] business days."
   }
  ],
  "templateStarter": "Force Majeure\n1. Neither Party shall be liable for failure or delay in performing its non-monetary obligations to the extent caused by a Force Majeure Event beyond its reasonable control, and then only if the affected Party complies with this Section. Nothing herein excuses payment of amounts due prior to such event.\n2. The affected Party shall give written notice within [ten (10)] days after becoming aware of the event, specifying [obligations, description, expected duration], with updates every [seven (7)] days.\n3. The affected Party shall use commercially reasonable efforts to mitigate the effects, including [alternative sourcing measures], and resume performance promptly upon cessation.\n4. If the Force Majeure Event continues for more than [sixty (60)] consecutive days, the non-affected Party may terminate by written notice, and [Seller] shall refund [undelivered prepaid amounts] within [fifteen (15)] business days.",
  "modelEn": "Neither Party shall be liable for delay in performing non-monetary obligations to the extent caused by an event beyond its reasonable control (a \"Force Majeure Event\"), and then solely for the duration of such prevention and only if the affected Party complies with this Section. Notwithstanding any Force Majeure Event, amounts due and payable for Goods delivered before the event remain payable, and changes in market prices shall not constitute a Force Majeure Event. The affected Party shall give written notice within ten (10) days after becoming aware of the event, stating the affected obligations, expected duration, and supporting evidence, with updates every seven (7) days. It shall use commercially reasonable efforts to mitigate the effects, including seeking alternative supply sources, and resume performance promptly upon cessation. If a Force Majeure Event prevents delivery for more than sixty (60) consecutive days, the Buyer may terminate this Agreement or any affected purchase order immediately by written notice without liability, and Seller shall refund within fifteen (15) business days all advance payments for undelivered Goods.",
  "modelLabel": "教学参考范文（团队编写，非真实法律文书）",
  "modelNotesZh": [
   "only if 条件限定是普通法不可抗力起草的核心技术：C007 真实条款第 5.02(a) 段同样把免责明确挂在 in each case, only if such Party is in compliance with the terms and conditions of Section 5.02(b) 之上，使通知合规成为免责前提。",
   "终止权后果要单独写清：终止针对的是 this Agreement or any affected purchase order 的无责终止（without liability），终止前的违约责任与已交货付款义务并不消灭，故预付款返还（refund of advance payments）须单列期限与范围。",
   "买方立场保护点：首段把免责严格限于 to the extent caused by 与 duration of such prevention，第二句直接排除市场价格波动与一般原材料短缺（changes in market prices or general shortages of raw materials），避免供应商把正常商业风险包装成不可抗力。",
   "notice 与 mitigation 部分注意证据条款（supporting evidence）的措辞强度：未约定证据时，买方往往只能被动接受供应商单方声明；但证据要求过苛（如必须当地政府出具证明）在部分法域执行困难，写合理证明更稳健。"
  ],
  "revisionTipsZh": [
   "核查天数与通知期限之间是否衔接：知悉后十日内首次通知，之后每七日更新，计算起算点统一用 after becoming aware of，避免 from the occurrence 因不知情产生争议。",
   "检查终止主体是否符合代表方：本任务代表买方，超期终止权专属于 the Buyer；若改成 either Party may terminate，供应商也可借超期终止逃避长期供货义务。",
   "核对付款义务例外是否只针对已交付货物：写清 Goods delivered prior to the commencement of such event，防止供应商未交货也拿这句索要货款。",
   "检查减损义务用词是否够硬：使用 shall use commercially reasonable efforts 而非 may consider mitigating，并配 resume full performance promptly 明确恢复节点。",
   "通读全段是否包含定义简称一致性：首次出现 (a \"Force Majeure Event\") 后文统一使用带引号定义的术语，不要一会儿 Force Majeure Event 一会儿 FM Event。"
  ],
  "rubric": {
   "legal": {
    "titleZh": "法律准确性",
    "weight": 30,
    "criteriaZh": "满分：免责范围限定、明确通知时限与内容、减损义务、超期单方终止及预付款返还五项齐备，且已到期付款不被免除。扣分：把免责写成无条件全面免责；终止权需双方协商一致才能行使；未处理预付款或旧账。"
   },
   "grammar": {
    "titleZh": "语法",
    "weight": 25,
    "criteriaZh": "满分：only if / to the extent / within ... days after 等从句结构语法严密，shall 义务与 may 权利区分准确。扣分：may 与 shall 混用把强制通知写成任意行为；only if 倒装或位置错误导致条件范围不清。"
   },
   "register": {
    "titleZh": "专业表达",
    "weight": 20,
    "criteriaZh": "满分：Force Majeure Event、commercially reasonable efforts、purchase order、advance payments 等术语使用准确自然。扣分：使用 Act of God 完全替代不可抗力且造成语义窄化；用词重复口语化。"
   },
   "logic": {
    "titleZh": "逻辑结构",
    "weight": 25,
    "criteriaZh": "满分：免责原则→既有付款与除外→通知→减损→超期终止的因果链条顺畅，时限前后一致。扣分：终止后果先于终止触发条件出现；免责范围与减损范围相互矛盾。"
   }
  },
  "keyChecks": [
   {
    "pattern": "and then (?:solely|only)[^.]{0,100}\\bonly if\\b",
    "labelZh": "免责以通知合规为前提",
    "dim": "legal",
    "tipZh": "在免责句末尾加 and then only if the affected Party complies with this Section，把程序义务设为免责条件。"
   },
   {
    "pattern": "(?:shall give|shall provide) written notice within [a-z]+ \\(\\d+\\) days",
    "labelZh": "明确通知天数时限",
    "dim": "legal",
    "tipZh": "写明具体通知期限，例如 shall give written notice within ten (10) days after becoming aware of the event。"
   },
   {
    "pattern": "If a Force Majeure Event[^.]{0,80}more than sixty \\(60\\)[^.]{0,100}terminate",
    "labelZh": "超期单方终止触发机制",
    "dim": "legal",
    "tipZh": "用 If a Force Majeure Event ... more than sixty (60) ... the Buyer may terminate 写明持续天数门槛与单方终止权。"
   },
   {
    "pattern": "\\bonly if\\b",
    "labelZh": "only if 严格条件句式",
    "dim": "grammar",
    "tipZh": "使用 only if 而非 if 表示唯一必要条件，避免把通知义务降格为建议。"
   },
   {
    "pattern": "\\bto the extent caused by\\b",
    "labelZh": "因果关系与范围限定",
    "dim": "grammar",
    "tipZh": "用 to the extent caused by 限定免责范围，确保免责程度与实际受阻程度成比例。"
   },
   {
    "pattern": "\\b(?:shall use commercially reasonable efforts|shall refund|may terminate)\\b",
    "labelZh": "义务与权利情态动词分明",
    "dim": "grammar",
    "tipZh": "强制义务用 shall，终止选择权用 may，全文检查情态动词是否与法律效果匹配。"
   },
   {
    "pattern": "\\bcommercially reasonable efforts\\b",
    "labelZh": "商业合理努力术语",
    "dim": "register",
    "tipZh": "采用商事合同固定搭配 commercially reasonable efforts 表述减损标准。"
   },
   {
    "pattern": "\\b(?:purchase order|advance payments|due and payable)\\b",
    "labelZh": "采购合同专业搭配",
    "dim": "register",
    "tipZh": "使用 purchase order、advance payments 或 due and payable 等精准贸易合同术语。"
   },
   {
    "pattern": "Force Majeure Event[^)]*\\)",
    "labelZh": "术语首次定义规范",
    "dim": "register",
    "tipZh": "首次定义术语时加引号与括号，如 (a \"Force Majeure Event\")，后文保持拼写一致。"
   },
   {
    "pattern": "Notwithstanding any Force Majeure Event[^.]{0,140}(?:due and payable|prior to)",
    "labelZh": "既有付款义务保留",
    "dim": "logic",
    "tipZh": "用 Notwithstanding any Force Majeure Event 引导保留条款，明确事件发生前已到期债务不被豁免。"
   },
   {
    "pattern": "changes in market prices shall not constitute",
    "labelZh": "商业风险与不可抗力边界",
    "dim": "logic",
    "tipZh": "明确排除市场价格波动或一般供应短缺等正常商业风险，呼应买方防滥用立场。"
   },
   {
    "pattern": "refund within fifteen \\(15\\) business days all advance payments",
    "labelZh": "终止后退款闭环",
    "dim": "logic",
    "tipZh": "在终止句后紧接着写明未交货预付款的退款期限（refund within ... business days），形成权利闭环。"
   }
  ],
  "refExample": {
   "docId": "C007",
   "secIndex": 14,
   "paraIndex": 2,
   "quoteEn": "If no agreement can be reached within thirty (30) calendar days from a formal request for consultations by any of the Parties, either Party may terminate this Agreement by written notice to the other Party with immediate effect any time after such thirty (30) calendar days.",
   "labelZh": "真实出处：阅览室 C007《主采购协议》（Argos USA）第 5.02 条（Force Majeure）第 (c) 段第二句（对应 s14p2）。可对比点：真实合同采用先协商六十日、磋商请求后三十日仍无协议再书面终止的两段式机制；课堂范文按买方立场简化为持续六十日即可无责立即终止并退还预付款，同时同条 (a)(b) 段（s14p0–p1）规定了通知与 commercially reasonable efforts 减损义务。"
  }
 },
 {
  "id": "DR-E1",
  "track": "email",
  "titleZh": "商务法律邮件：就责任上限与赔偿抗辩权向对方律师提修改方案",
  "titleEn": "Email to Opposing Counsel Proposing Liability Cap and Indemnity Revisions",
  "scenarioZh": "你代表软件被许可方与对方律师谈判许可协议第四稿。对方坚持一般责任上限为六个月许可费，并把第三方知识产权赔偿纳入上限，还要求完全掌控抗辩和解。客户底线是：上限可升至十二个月费用，但欺诈、故意不当行为、保密违约和第三方知识产权赔偿须移出上限；抗辩权可让步，但和解不得强加额外金钱责任或禁令。请写一封英文邮件给出商业理由、超级上限折中与回复期限。",
  "learningGoalsZh": [
   "掌握在邮件中用 First / Second / As a compromise 结构化提出合同修改与谈判让步的艺术。",
   "学会把商业理由（保费覆盖、年度合同价值）与法律机制（cap 与 indemnity 关系）结合表达，而非只下命令。",
   "熟练使用 not to be unreasonably withheld, conditioned, or delayed 等和解同意权限制语。",
   "区分对抗性指责与合作型谈判语气，以明确截止时间推动交易进程。"
  ],
  "templateParts": [
   {
    "labelZh": "主题行与目的定位",
    "hintZh": "Subject 行写清具体合同条款和稿次（Draft 4），方便对方律师归档。开头一句点明代表客户身份及本次来信针对的两个具体条款，避免泛泛写 We have comments。",
    "placeholderEn": "Subject: Proposed Revisions to Sections [8.2] and [9.1] – Draft [4]\nDear [Ms./Mr. Name],\nWe write on behalf of [Licensee] regarding Sections [8.2 and 9.1] of Draft [4] of the [Software License Agreement]."
   },
   {
    "labelZh": "具体修改方案一：上限与例外",
    "hintZh": "提出明确数字方案（如十二个月费用上限），并紧接 provided that 列出移出上限的例外。必须同时解释商业逻辑（如保险覆盖与年度合同价值），只提要求不给理由会削弱谈判说服力。",
    "placeholderEn": "First, we can accept an aggregate liability cap equal to [twelve (12) months] of licence fees, provided that the cap does not apply to [fraud, wilful misconduct, breach of confidentiality, or third-party intellectual property indemnification]."
   },
   {
    "labelZh": "具体修改方案二：抗辩控制权",
    "hintZh": "给出抗辩控制权让步，但用 prior written consent 锁住和解底线（非赔偿金钱责任、禁令救济、过错承认）。常见失误是忘记写同意不得被无理拒绝的限定，导致对方认为你方故意阻挠和解。",
    "placeholderEn": "Second, Licensor may control the defence and settlement of third-party claims at its sole expense, provided that it shall not settle any claim in a way that imposes [non-indemnified liability, operational injunctions, or an admission of fault] on Licensee without Licensee's prior written consent, not to be unreasonably withheld, conditioned, or delayed."
   },
   {
    "labelZh": "折中选项与商业包装",
    "hintZh": "用 super-cap（超级上限）作为折中工具：接受保密责任设独立的两倍上限，换取知识产权赔偿完全不受上限约束。务必明确每个折中换取的回报（quid pro quo），避免无条件单边让步。",
    "placeholderEn": "As a compromise, if Licensor insists on capping confidentiality liability, we would accept a separate super-cap equal to [two times] the general cap, while keeping the [IP indemnification] outside any cap."
   },
   {
    "labelZh": "回复期限与后续动作",
    "hintZh": "给出具体到时刻与时区的回复期限，并说明回复形式（书面回复与修订稿）。期限应与整体交易里程碑（如签约日）挂钩，而非无依据的最后通牒。",
    "placeholderEn": "Please send your written response and proposed mark-up by [5:00 p.m. Eastern Time on 24 October 2025] so that we can keep the scheduled signing date."
   }
  ],
  "templateStarter": "Subject: Proposed Revisions to Sections [8.2] and [9.1] – Draft [4]\nDear [Ms./Mr. Name],\n\nWe write on behalf of [Licensee] regarding Sections [8.2 and 9.1] of Draft [4] of the [Software License Agreement].\n\nFirst, we can accept an aggregate liability cap equal to [twelve (12) months] of licence fees, provided that the cap does not apply to [carve-outs]. The rationale is [commercial / insurance rationale].\n\nSecond, Licensor may control the defence and settlement of third-party claims at its sole expense, provided that it shall not settle any claim in a way that imposes [liability, injunctions, or admissions] on Licensee without Licensee's prior written consent, not to be unreasonably withheld, conditioned, or delayed.\n\nAs a compromise, if Licensor insists on capping confidentiality liability, we would accept a separate super-cap equal to [two times] the general cap, while keeping [IP indemnification] outside any cap.\n\nPlease send your written response and mark-up by [date and time] so that we can keep the scheduled signing date.\n\nKind regards,\n[Name]\nCounsel for [Licensee]",
  "modelEn": "Subject: Proposed Revisions to Liability Cap and IP Indemnity – Draft 4\nDear Ms. Carter,\n\nWe write on behalf of Licensee regarding Sections 8.2 and 9.1 of Draft 4. First, we can accept a liability cap equal to twelve (12) months of fees, up from your proposed six months, provided that the cap excludes fraud, wilful misconduct, confidentiality breaches, and third-party IP indemnity. The commercial rationale is simple: twelve months of fees reflect annual value, whereas insurance cover is priced separately. Second, Licensor may control defence and settlement at its sole cost, but must not settle so as to impose non-indemnified liability, injunctions, or admissions of fault on Licensee without prior written consent, not to be unreasonably withheld. As a compromise, confidentiality liability could carry a separate super-cap equal to twice the general cap, keeping IP indemnity uncapped. Please reply with a mark-up by 5:00 p.m. Eastern Time on 24 October 2025 to keep our signing date.\n\nKind regards,\nDaniel Wu",
  "modelLabel": "教学参考范文（团队编写，非真实法律文书）",
  "modelNotesZh": [
   "cap 与 indemnity 的交叉谈判要点：把第三方知识产权赔偿排除在一般费用上限之外（outside any cap / carve-out from the cap），是国际软件许可中的常见诉求；真实合同如 C006 Article 7(N) 也把 indemnity obligations 列为 $5,000,000 责任上限的明确例外。",
   "和解同意权的标准平衡写法：赋予赔偿方抗辩控制权（control the defence and settlement）的同时，受偿方关心的是和解结果不能给自己带来非赔偿债务、经营禁令或名誉性过错承认；加上 not to be unreasonably withheld, conditioned, or delayed 可消除对方对‘被许可方恶意否决和解’的担忧。",
   "让步必须有交换条件（quid pro quo）：范文把十二个月上限（从六个月上调）与移出核心例外绑定（provided that），把保密责任超级上限（super-cap）与保留 IP 赔偿不设上限绑定，体现律师邮件不是购物清单而是有对价的方案组合。",
   "英式与美式拼写提示：范文面向英式语境用了 licence（名词）/ defence，若合同整体采用美式拼写（license / defense），全文须统一，这也是交叉审校时常见的扣分点。"
  ],
  "revisionTipsZh": [
   "核对数字一致性：邮件中提出的六个月到十二个月、两倍超级上限必须与 scenario 授权一致，切勿在折中选项里又写成三倍上限导致谈判立场混乱。",
   "检查 provided that 与 However 的逻辑：每个 provided that 后面必须紧跟着你方要求的保护条件，且句内主语清晰（Licensor vs Licensee），不要出现对方也能享受该保护的歧义。",
   "检查回复期限是否完整：同时包含具体日期、时刻与时区（如 5:00 p.m. Eastern Time），并给出礼貌但明确的下一步动作（written response and mark-up）。",
   "检查称呼与落款格式：Subject: 顶格首行、Dear Ms. Carter 后接逗号或冒号均可但全文统一、结尾 Kind regards 加署名与代表身份，避免在正文中使用 hey 或 ASAP。",
   "审阅长句是否易于律师快速扫读：涉及和解禁令与同意权的句子较长，可通过三项并列宾语（monetary liability, injunctive relief, or an admission of fault）保持节奏清晰。"
  ],
  "rubric": {
   "legal": {
    "titleZh": "法律准确性",
    "weight": 25,
    "criteriaZh": "满分：准确反映授权方案（12个月上限、四类例外、抗辩控制权及和解限制、超级上限折中），无超出客户授权的让步。扣分：把保密例外或IP赔偿又错误留在12个月上限内；和解限制未写明无需同意或遗漏核心保护。"
   },
   "grammar": {
    "titleZh": "语法",
    "weight": 25,
    "criteriaZh": "满分：条件句与 provided that 从句时态语态正确，情态动词（can / must not / would accept）分寸准确。扣分：shall 与 will 在报价邮件里误用造成单方强制义务语气；长句主谓分离导致动词缺失。"
   },
   "register": {
    "titleZh": "专业表达",
    "weight": 25,
    "criteriaZh": "满分：谈判语气坚定礼貌、专业（we write on behalf of, as a compromise, mark-up），无威胁性或情绪化措辞。扣分：使用 your ridiculous position、you must accept or else 等非专业表达；缺少 Subject 或落款。"
   },
   "logic": {
    "titleZh": "逻辑结构",
    "weight": 25,
    "criteriaZh": "满分：方案→理由→让步底线→折中→期限推进顺序清楚，理由与诉求直接对应。扣分：商业理由出现在方案之前且无铺垫；折中选项与首段诉求自相矛盾。"
   }
  },
  "keyChecks": [
   {
    "pattern": "cap equal to twelve \\(12\\) months[^.]{0,100}provided that the cap excludes",
    "labelZh": "上限数字与例外挂钩",
    "dim": "legal",
    "tipZh": "用 cap equal to twelve (12) months ... provided that the cap does not apply to ... 写明上调上限的前提例外。"
   },
   {
    "pattern": "without prior written consent, not to be unreasonably withheld",
    "labelZh": "和解同意权合理限制",
    "dim": "legal",
    "tipZh": "在未经事先书面同意（without Licensee's prior written consent）后加上 not to be unreasonably withheld, conditioned, or delayed。"
   },
   {
    "pattern": "super-cap equal to (?:two times|twice) the general cap",
    "labelZh": "超级上限折中方案",
    "dim": "legal",
    "tipZh": "在 As a compromise 段明确写出两倍超级上限（a super-cap equal to two times the general cap）作为替代方案。"
   },
   {
    "pattern": "Subject: Proposed Revisions to Liability Cap",
    "labelZh": "规范邮件主题行",
    "dim": "grammar",
    "tipZh": "第一行以 Subject: 开头并紧跟具体主题文字，确保正则多行/行首结构匹配。"
   },
   {
    "pattern": "up from your proposed six months",
    "labelZh": "比较级让步表达",
    "dim": "grammar",
    "tipZh": "用 up from ... 简洁插入语交代方案从对方六个月提议上调的幅度，保持主句语法完整。"
   },
   {
    "pattern": "shall not settle|must not settle",
    "labelZh": "禁止和解的强义务否定",
    "dim": "grammar",
    "tipZh": "对和解禁区使用 shall not 或 must not 加动词原形，明确限制赔偿方单方和解权。"
   },
   {
    "pattern": "mark-up",
    "labelZh": "修订稿专业用词",
    "dim": "register",
    "tipZh": "要求对方提供合同修订痕迹稿时使用合同谈判惯用语 mark-up，而非 changed document。"
   },
   {
    "pattern": "not to be unreasonably withheld",
    "labelZh": "同意不得无理拒绝套语",
    "dim": "register",
    "tipZh": "完整使用 not to be unreasonably withheld, conditioned, or delayed 这一经典英文合同套语。"
   },
   {
    "pattern": "We write on behalf of",
    "labelZh": "代理身份正式声明",
    "dim": "register",
    "tipZh": "开头用 We write on behalf of [client] 清楚表明代理律师身份，语气正式得体。"
   },
   {
    "pattern": "The commercial rationale is (?:straightforward|simple)",
    "labelZh": "商业理由显性说明",
    "dim": "logic",
    "tipZh": "在修改方案后紧接一句 The commercial rationale is simple/straightforward: ... 解释商业逻辑。"
   },
   {
    "pattern": "First,[\\s\\S]{0,600}Second,[\\s\\S]{0,600}As a compromise,",
    "labelZh": "提案层次推进标记",
    "dim": "logic",
    "tipZh": "按 First, -> Second, -> As a compromise, 的顺序组织两个核心诉求和一个折中方案。"
   },
   {
    "pattern": "by 5:00 p\\.m\\. Eastern Time on \\d+ October \\d{4}",
    "labelZh": "截止时间推动交易闭环",
    "dim": "logic",
    "tipZh": "给出含时区的明确回复截止时间，并用 so that 说明与签约日期的关系。"
   }
  ],
  "refExample": {
   "docId": "C006",
   "secIndex": 7,
   "paraIndex": 16,
   "quoteEn": "Except for indemnity obligations specifically assumed by Contractor hereunder and for breaches of Articles 10 and 15, Contractor’s Group maximum aggregate liability with respect to, arising from or in connection with this Agreement, whether in contract or tort (including negligence and breach of statutory duty), or otherwise at law or in equity is limited to $5,000,000 and Company will indemnify Contractor Group in excess thereof.",
   "labelZh": "真实出处：阅览室 C006《主服务协议》（Halliburton）Article 7(N)（责任与赔偿，s7p16）全段。可对比点：该真实条款把承包商累计责任封顶在 500 万美元，但明确把特定赔偿义务（indemnity obligations）和特定条款违约排除在上限之外，并由公司赔偿超额部分；课堂邮件则站在被许可方立场主张把第三方 IP 赔偿移出一般费用上限。"
  }
 },
 {
  "id": "DR-E2",
  "track": "email",
  "titleZh": "致客户邮件：收到仲裁通知后解释争议解决条款风险与应对选项",
  "titleEn": "Client Email Explaining Arbitration Notice Risks and Forum Options",
  "scenarioZh": "客户的合同适用加州法律，第 20 条约定由加州圣克拉拉县法院专属管辖；对方却依据关联协议的仲裁条款发来仲裁通知。客户对适用法律与管辖冲突感到困惑。请写一封正式易懂的英文邮件，区分适用法律与管辖概念，提示未保留异议即实体应诉的弃权风险与缺席裁决风险，给出两种方案（向法院申请中止仲裁；或在保留异议下谈判暂停仲裁并探讨和解）及七日内发函建议，勿编造法条编号。",
  "learningGoalsZh": [
   "学会向非法律专业客户用平实语言解释 governing law、exclusive jurisdiction 与 arbitration 的区别与冲突。",
   "准确提示程序参与风险（waiver of jurisdictional objection）及仲裁裁决的执行力，避免向客户做胜诉保证。",
   "掌握 Option 1 / Option 2 对比呈现利弊、再以推荐方案与下一步行动收尾的顾问式结构。",
   "使用 reservation of rights / reserving objection 等保留权利表达而不堆砌晦涩法律黑话。"
  ],
  "templateParts": [
   {
    "labelZh": "主题与核心结论先行",
    "hintZh": "主题行写明 Arbitration Notice – Next Steps，首段直接安抚客户并给出核心判断：关联协议的仲裁通知不自动覆盖有专属法院管辖约定的文件。客户邮件最忌先铺垫三段背景才给结论。",
    "placeholderEn": "Subject: Notice of Arbitration – Your Options and Recommended Next Steps\nDear [Mr./Ms. Name],\nWe are writing regarding the Notice of Arbitration dated [date]. In short, receiving that notice does not automatically mean all of your disputes must go to arbitration, because Section [20] of your [agreement] selects the courts in [location] as the exclusive forum."
   },
   {
    "labelZh": "概念解释与适用法核对",
    "hintZh": "用一两句话区分适用法律（解释合同权利义务的规则）与管辖/争议解决方式（决定在何处由谁解决纠纷），切勿把适用加州法律等同于所有纠纷都必须在加州仲裁。避免杜撰具体法条编号。",
    "placeholderEn": "To clarify, governing law ([California law]) is the body of rules used to interpret your contract, whereas jurisdiction and dispute resolution clauses determine where and before whom a dispute is heard."
   },
   {
    "labelZh": "核心程序风险提醒",
    "hintZh": "向客户说明两点：一是若未在首次实体答辩前明确保留并坚持管辖异议，继续参与仲裁实体审理可能被对方主张已接受仲裁管辖（权利放弃风险）；二是置之不理也可能导致缺席裁决，且裁决具有强制执行力。措辞用 may / could，不要承诺绝对结果。",
    "placeholderEn": "There are two main risks to manage. First, participating in [the arbitration] on the merits without clearly reserving your objection may amount to a waiver of that objection. Second, ignoring the notice could result in a default award, which may be enforceable against [your assets]."
   },
   {
    "labelZh": "两种方案对比与利弊",
    "hintZh": "方案一通常较强硬：向有管辖权的法院申请制止或中止仲裁、执行专属管辖约定，优点是坚持合同约定的法院，缺点是时间与诉讼成本较高。方案二较灵活：在书面明示保留管辖异议的前提下谈判中止仲裁，或协商一揽子和解或签署专门仲裁同意书。",
    "placeholderEn": "Option 1 is to ask the competent court to stay [the arbitration] and enforce [the exclusive jurisdiction clause], which protects your forum but costs more.\nOption 2 is to seek an agreed pause of the arbitration while reserving [all jurisdictional objections], and explore a commercial settlement or written arbitration agreement."
   },
   {
    "labelZh": "下一步行动清单与时限",
    "hintZh": "给出明确可执行动作：发出保留权利的回函、调取关联协议核对仲裁条款范围、约定会议。期限应与对方答辩截止日衔接（如七日内发出回函），避免给出绝对化法律结论。",
    "placeholderEn": "We recommend [sending a reservation-of-rights letter] within seven (7) days, requesting an immediate pause of the arbitration, and reviewing the related agreement together. Could we schedule a call this week?"
   }
  ],
  "templateStarter": "Subject: Notice of Arbitration – Your Options and Recommended Next Steps\nDear [Mr./Ms. Name],\n\nWe are writing regarding the Notice of Arbitration dated [date]. In short, receiving that notice does not automatically mean all disputes must go to arbitration, because Section [20] of your [agreement] selects the courts in [location] as the exclusive forum.\n\nTo clarify, governing law ([California law]) is the body of rules used to interpret your contract, whereas jurisdiction and dispute resolution clauses determine where a dispute is heard.\n\nThere are two main risks to manage. First, participating in the arbitration on the merits without clearly reserving your objection may amount to a waiver of that objection. Second, ignoring the notice altogether could lead to a default award that may be enforceable against you.\n\nOption 1 is to [apply to competent court to stay arbitration and enforce exclusive jurisdiction; pros and cons].\nOption 2 is to [seek an agreed pause under express reservation of rights and explore settlement or agreed arbitration terms].\n\nWe recommend [specific next steps] within seven (7) days and propose a call this week.\n\nKind regards,\n[Name]\n[Law Firm]",
  "modelEn": "Subject: Notice of Arbitration – Your Options\nDear Mr. Alvarez,\n\nThat notice does not automatically require arbitration of every dispute, because Section 20 selects Santa Clara County courts as your exclusive forum. Briefly, governing law (California law) supplies the rules interpreting your contract, whereas forum clauses decide where a dispute is heard. The counterparty may claim the related contract's arbitration clause covers both. Two risks matter. Acting on the merits without clearly reserving your objection could later be treated as agreeing to arbitration; ignoring the notice could bring a default award that may be enforced against your assets. We see two options. Option 1 is applying to court to restrain or stay the arbitration; it protects your forum strongly, but costs more and takes longer upfront. Option 2 is negotiating an agreed pause while reserving every jurisdictional objection, to explore settlement or new arbitration terms. We recommend Option 2 first for commercial speed, backed by readiness for Option 1. May we send a reservation-of-rights letter within seven (7) days and hold a call Friday?\n\nKind regards,\nSarah Lin",
  "modelLabel": "教学参考范文（团队编写，非真实法律文书）",
  "modelNotesZh": [
   "概念区分必须准确：适用加州法律（governing law）只决定合同解释与实体权利义务准据法，并不自动排除仲裁；若关联协议有有效仲裁条款且仲裁地（seat）在境外，法院对仲裁程序与裁决执行的干预须依相关国内仲裁立法与国际公约规则判断，因此范文始终用 may / could 避免向客户打包票。",
   "放弃管辖异议（waiver of jurisdictional objection）风险的表述：普通法与多国仲裁立法普遍要求当事人在首次就争议实体提交答辩前提出管辖异议，否则视为放弃异议；但具体后果因适用仲裁法而异，故用 could later be treated as agreeing to arbitration 而非绝对断言自动丧失权利。",
   "避免在客户邮件中堆砌未经核对法条编号：任务明确要求不得编造法条编号，范文仅引用真实合同 Section 20 与真实地点（Santa Clara County, California / Northern District of California），实体与程序依据留给后续正式法律意见核验。",
   "两种方案的呈现兼顾风险与客户商业偏好：Option 1 保护 forum 但成本与时间高；Option 2 以保留权利的暂停仲裁换商业谈判空间，并建议 Option 2 优先、Option 1 兜底，体现法律顾问‘给选项+给推荐’的专业沟通方式。"
  ],
  "revisionTipsZh": [
   "检查是否出现客户看不懂且未解释的缩写：第一次提 exclusive forum 时即用 courts ... as your exclusive forum 语境说明只能在这些法院起诉，避免直接抛出未经解释的拉丁法律术语。",
   "核对推荐结论与选项描述是否一致：如果最后推荐 Option 2，前文写 Option 2 的优点（商业速度、保全和解空间）就必须有足够支撑，不能前文说 Option 1 全面占优最后却突然推荐 Option 2。",
   "检查语气是否作无谓保证：搜索 guarantee、definitely win、impossible for them 等词并改为 could、may 或 we assess the risk to be manageable，保持专业审慎。",
   "核对时限是否可执行：七日内发函与客户收到仲裁通知后的答辩期限要留有余量；下一步最好包含向客户索取关联合同、确认仲裁通知送达日期两项具体动作。",
   "通读邮件长度与断句：客户是非律师，每个自然段集中回答一个问题（结论、概念、风险、选项、下一步），单句尽量不超过四十五词。"
  ],
  "rubric": {
   "legal": {
    "titleZh": "法律准确性",
    "weight": 25,
    "criteriaZh": "满分：准确区分 governing law 与 forum/jurisdiction，提示实体参与异议放弃风险与缺席裁决风险，未承诺绝对结果，未编造法条编号，方案围绕专属管辖条款与仲裁通知冲突展开。扣分：声称适用加州法律就必然排除仲裁；鼓励客户直接不理会仲裁通知；编造具体法条编号。"
   },
   "grammar": {
    "titleZh": "语法",
    "weight": 25,
    "criteriaZh": "满分：时态一致、条件与推测表达（could / may）准确、代词指代清晰。扣分：缺少连接词的长串病句；Option 1 与 Option 2 句式不对称或动词形式混乱。"
   },
   "register": {
    "titleZh": "专业表达",
    "weight": 25,
    "criteriaZh": "满分：正式、礼貌且客户易懂，法律术语首次出现有平实解释（governing law is the body of rules...）。扣分：堆砌未经解释的程序黑话；对客户使用命令式或说教口吻。"
   },
   "logic": {
    "titleZh": "逻辑结构",
    "weight": 25,
    "criteriaZh": "满分：结论先行→概念澄清→风险→两方案利弊→推荐与下一步的逻辑顺序完整闭环。扣分：未明确给出两个可区分的方案；建议的下一步与推荐方案脱节。"
   }
  },
  "keyChecks": [
   {
    "pattern": "governing law \\(California law\\)[^.]{0,120}whereas forum clauses",
    "labelZh": "适用法律与管辖概念区分",
    "dim": "legal",
    "tipZh": "在邮件中用 governing law ... whereas forum ... 明确区分准据法与争议管辖机构。"
   },
   {
    "pattern": "without clearly reserving your objection could later be treated",
    "labelZh": "放弃异议风险提示",
    "dim": "legal",
    "tipZh": "说明若实体参与仲裁而不保留管辖异议，可能被视作同意仲裁管辖（without clearly reserving your objection could later be treated as ...）。"
   },
   {
    "pattern": "Option 1 is applying to court to restrain or stay the arbitration",
    "labelZh": "方案一法院救济路径",
    "dim": "legal",
    "tipZh": "明确写出方案一向有管辖权的法院申请制止或中止仲裁（restrain or stay the arbitration）并执行专属管辖。"
   },
   {
    "pattern": "does not automatically require arbitration",
    "labelZh": "审慎限定句式",
    "dim": "grammar",
    "tipZh": "使用 does not automatically require 表达仲裁通知不必然覆盖全部争议，避免绝对化判断。"
   },
   {
    "pattern": "may be enforced against your assets",
    "labelZh": "缺席裁决后果表达",
    "dim": "grammar",
    "tipZh": "用 which may be enforced against your assets 被动情态结构说明裁决可执行风险。"
   },
   {
    "pattern": "We recommend Option 2 first[^.]{0,60}backed by",
    "labelZh": "推荐句搭配完整",
    "dim": "grammar",
    "tipZh": "用 We recommend Option 2 first ... backed by ... 表达主推荐与后备方案的关系，注意 backed 为过去分词。"
   },
   {
    "pattern": "governing law \\(California law\\) supplies the rules",
    "labelZh": "客户易懂概念解释",
    "dim": "register",
    "tipZh": "用平实英文向客户解释 governing law 是解释合同的规则，体现顾问式沟通而非黑话堆砌。"
   },
   {
    "pattern": "\\bexclusive forum\\b",
    "labelZh": "专属管辖通俗表述",
    "dim": "register",
    "tipZh": "使用 exclusive forum 或 exclusive court jurisdiction 指代合同指定的唯一法院管辖地。"
   },
   {
    "pattern": "reservation-of-rights letter",
    "labelZh": "保留权利函固定搭配",
    "dim": "register",
    "tipZh": "采用 a reservation-of-rights letter 表示保留权利通知函，不要写 keep my opinion to yourself。"
   },
   {
    "pattern": "Option 1 is[\\s\\S]{0,450}Option 2 is",
    "labelZh": "两方案对比结构清晰",
    "dim": "logic",
    "tipZh": "用 Option 1 is ... 和 Option 2 is ... 对称句型分别陈述两个方案的核心动作。"
   },
   {
    "pattern": "but costs more and takes longer upfront",
    "labelZh": "方案一利弊并列",
    "dim": "logic",
    "tipZh": "在陈述方案一优点后用 but 转折说明其在成本和时间上的代价，帮助客户权衡。"
   },
   {
    "pattern": "We recommend Option 2 first for commercial speed[\\s\\S]{0,200}within seven \\(7\\) days",
    "labelZh": "推荐与行动时限闭环",
    "dim": "logic",
    "tipZh": "明确给出推荐方案（We recommend Option 2 first），并紧接七日内发保留权利函等具体行动与时限。"
   }
  ],
  "refExample": {
   "docId": "C001",
   "secIndex": 19,
   "paraIndex": 0,
   "quoteEn": "the parties hereby submit to the exclusive jurisdiction of the State of California and agree that such litigation shall be conducted only in the courts of Santa Clara County, California, or the federal courts for the Northern District of California, and no other courts",
   "labelZh": "真实出处：阅览室 C001《限制性股票单位奖励协议》（Apple Inc. 2022 Employee Stock Plan）第 20 条（Choice of Venue，s19p0）核心句。可对比点：真实条款通过 exclusive jurisdiction 与 only in the courts ... and no other courts 锁定加州圣克拉拉县法院或加州北区联邦法院；注意它是诉讼专属管辖条款而非仲裁条款，当对方援引另一份合同的仲裁条款时即产生典型的管辖竞合问题（另可对照同合同第 19 条加州适用法律条款 s18p0）。"
  }
 },
 {
  "id": "DR-M1",
  "track": "memo",
  "titleZh": "法律备忘录：主合同终止或无效后仲裁条款的独立性与管辖权",
  "titleEn": "Memo on Separability and Competence-Competence after Contract Termination",
  "scenarioZh": "客户的雇佣合同以阅览室 C002 为蓝本：第 5.6 条适用宾夕法尼亚州法律，第 5.14 条约定在费城按美国仲裁协会规则仲裁，且明确仲裁义务在合同终止后存续。客户以对方重大违约为由解除合同并主张合同自始无效，对方随即提起仲裁追讨离职后薪酬。客户认为主合同既已无效，仲裁条款也应失效。请撰写英文备忘录分析仲裁条款效力、仲裁庭自裁管辖权及程序应对期限。",
  "learningGoalsZh": [
   "准确区分合同终止（termination for breach，原则上向后失效）与自始无效（nullity ab initio），以及两者对仲裁协议的不同影响。",
   "掌握 separability（仲裁条款独立性）与 competence-competence（仲裁庭自裁管辖权）各自解决的核心问题与相互联系。",
   "学会识别仲裁准据法层级：国内仲裁由 FAA 等国内仲裁法调整，Model Law 与英国 1996 年仲裁法在本案中属于比较法参照。",
   "在 IRAC 框架内把规则、适用事实与有限例外（仲裁条款本身被证明无效或伪造）严密对应，并提出程序期限建议。"
  ],
  "templateParts": [
   {
    "labelZh": "抬头块与问题提出",
    "hintZh": "TO/FROM/DATE/RE 四项抬头简洁完整，RE 直接点出主合同终止/无效与仲裁条款存续问题。Question Presented 用单个疑问句锁定 separability 或管辖裁判主体，避免把多个无关实体争议混入。",
    "placeholderEn": "TO: [General Counsel]\nFROM: [Arbitration Counsel]\nDATE: [Date]\nRE: Validity of the Section [5.14] Arbitration Clause Following Termination of the Main Agreement\n\nQuestion Presented\nDoes termination or alleged nullity of the [main agreement] invalidate its arbitration clause, and who decides that jurisdictional objection?"
   },
   {
    "labelZh": "简要结论（Brief Answer）",
    "hintZh": "首句直接给 Yes, in principle 或结论倾向，第二句概括 separability 与 competence-competence 两项机制。务必保留 subject to court review 等限制，避免写成法院永远不得审查。",
    "placeholderEn": "Yes, in principle. Separability means that invalidity or termination of [the main contract] does not automatically invalidate the arbitration agreement, while competence-competence empowers the tribunal to rule initially on its own jurisdiction, subject to judicial review."
   },
   {
    "labelZh": "事实段（锚定真实合同）",
    "hintZh": "只陈述客户争议有关的中立事实：真实条款编号、AAA 规则与费城仲裁地点、明示存续句，以及一方主张重大违约解除并主张自始无效、另一方提起离职后薪酬仲裁。事实段不要夹带法律论证。",
    "placeholderEn": "Under the Employment Agreement, Section [5.6] selects [Pennsylvania] law and Section [5.14] provides binding arbitration under [AAA National Rules for the Resolution of Employment Disputes] in [Philadelphia, Pennsylvania], with an express clause that arbitration obligations survive termination. The Employer terminated the Agreement for alleged material breach and asserted that it is void ab initio; the Executive commenced arbitration for post-termination compensation, and the Employer contests jurisdiction."
   },
   {
    "labelZh": "规则部分（Rule：真实依据分层）",
    "hintZh": "把国际/比较法标杆（Model Law Art. 16(1)、Arbitration Act 1996 s.7、纽约公约第 II/V 条区分主合同与仲裁协议无效的逻辑）与国内适用法（FAA 及 K005 Mitsubishi 关于 arbitrability 与联邦可仲裁性实体法的真实原则）分层写明。不要把 Model Law 写成直接适用于费城国内仲裁。",
    "placeholderEn": "Rule. Under the separability principle reflected in UNCITRAL Model Law Article 16(1) and English Arbitration Act 1996 section 7, an arbitration clause is treated as independent of other contract terms, and a ruling that the main contract is null and void does not ipso jure invalidate the clause. Article 16(1) also embodies competence-competence, while Article 16(2) requires a jurisdictional plea no later than the statement of defence. New York Convention Articles II and V similarly focus enforcement scrutiny on the arbitration agreement itself. Because this arbitration sits in [Philadelphia], the [Federal Arbitration Act] governs; consistent with Prima Paint's separability principle cited in K005 (Mitsubishi Motors) and federal arbitrability principles, whether parties agreed to arbitrate is assessed by reference to the arbitration agreement, and AAA rule incorporation supports tribunal authority over arbitrability."
   },
   {
    "labelZh": "适用与结论（Application / Conclusion）",
    "hintZh": "把客户主张对准‘主合同重大违约’还是‘仲裁条款本身无效/伪造’：前者通常不敌 separability 与明示存续句，后者才是 separability 的真正例外。结论给出程序动作（在答辩声明截止前提出管辖抗辩）。",
    "placeholderEn": "Application. The Employer's objection attacks the main contract for alleged material breach rather than the execution, authority, or specific validity of Section [5.14] itself. Its express survival wording reinforces the parties' intention to arbitrate post-termination claims. However, separability would not protect Section [5.14] if the Employer could prove that this arbitration agreement itself was fraudulently procured or signed without authority.\n\nConclusion\nThe tribunal is likely to uphold jurisdiction. The Employer should file its jurisdictional plea before submitting its statement of defence and preserve any application to a competent court within the applicable statutory deadline."
   }
  ],
  "templateStarter": "TO: [General Counsel]\nFROM: [Arbitration Counsel]\nDATE: [Date]\nRE: Survival of the Section [5.14] Arbitration Clause\n\nQuestion Presented\nDoes termination or alleged nullity of the main agreement invalidate its arbitration clause?\n\nBrief Answer\nYes, in principle. Separability and competence-competence mean [summary of conclusion], subject to judicial review.\n\nFacts\nSection [5.6] selects [Pennsylvania] law and Section [5.14] selects [AAA] arbitration in [Philadelphia] with survival wording. [Summarise termination for material breach, allegation of voidness, and post-termination compensation arbitration].\n\nDiscussion\nRule. UNCITRAL Model Law Article 16(1), English Arbitration Act 1996 section 7, New York Convention Articles II and V, and applicable domestic arbitration law provide [state separability and competence-competence rules].\nApplication. [Apply to main-contract breach allegation, survival wording, and specific invalidity exception].\n\nConclusion\n[State likely outcome and procedural deadline for jurisdictional objection].",
  "modelEn": "TO: General Counsel\nFROM: Arbitration Counsel\nDATE: 20 October 2025\nRE: Section 5.14 Arbitration Clause After Contract Termination\n\nQuestion Presented\nDoes terminating or alleging voidness of the Employment Agreement invalidate its AAA arbitration clause, and who decides jurisdiction?\n\nBrief Answer\nNo. Under separability and competence-competence, the arbitration clause survives in principle, and the tribunal may rule on its own jurisdiction, subject to court review.\n\nFacts\nThe Employment Agreement selects Pennsylvania law (Section 5.6) and AAA arbitration in the Philadelphia metropolitan area (Section 5.14), which expressly states that arbitration obligations survive termination. The Employer terminated for alleged material breach, asserted the contract was void ab initio, and now contests the arbitration brought by the Executive for post-termination pay.\n\nDiscussion\nRule. UNCITRAL Model Law Article 16(1) treats an arbitration clause as independent, so a ruling that the contract is null and void does not entail ipso jure invalidity of the clause, and empowers the tribunal to rule on its own jurisdiction. English Arbitration Act 1996 section 7 and New York Convention Articles II and V adopt parallel separability logic. Because this arbitration sits in Philadelphia, the Federal Arbitration Act governs directly; Article 16 and section 7 are comparative benchmarks, while Prima Paint separability reasoning cited in K005 (Mitsubishi Motors) and AAA Rule incorporation support arbitral competence. Model Law Article 16(2) requires jurisdictional pleas by the statement of defence.\nApplication. The Employer attacks only the main contract, not Section 5.14's formation or validity, and its express survival wording favours arbitration. Section 5.14 would fall only if fraud or lack of authority were proved against the clause itself.\n\nConclusion\nThe tribunal likely retains jurisdiction. File your jurisdictional plea before the statement of defence and preserve court review within statutory limits.",
  "modelLabel": "教学参考范文（团队编写，非真实法律文书）",
  "modelNotesZh": [
   "教学写作示范声明与法源核验：本备忘录为团队编写的教学范文（非真实法律文书、非针对任何真实客户的法律意见），未编造案卷号、引注页码或虚构判例。引用的真实依据可在阅览室或公认成文法中核验：UNCITRAL Model Law 第 16(1) 段原文见阅览室 T002 s17p0（含 independent agreement 与 shall not entail ipso jure the invalidity of the arbitration clause 原文），第 16(2) 段见 T002 s17p1；纽约公约第 II 条见 T004 s1（含 court ... shall, at the request of one of the parties, refer the parties to arbitration, unless ... null and void 原文）；Prima Paint 案名与联邦可仲裁性实体法讨论见 K005（Mitsubishi Motors Corp. v. Soler Chrysler-Plymouth, Inc.）s2p2 原文。",
   "跨法域适用边界（本备忘录最关键的专业准确性点）：范文 Facts 锚定 C002 真实雇佣合同（s31p1：AAA National Rules、Philadelphia metropolitan area、survive the termination；s23p0：Pennsylvania law），该案仲裁地在美国费城，直接适用美国《联邦仲裁法》（FAA）而非 UNCITRAL Model Law 或英国 Arbitration Act 1996；因此范文在 Discussion 明确把 Model Law Art. 16 和 s.7 定位为 comparative benchmarks，避免初学者最常见的‘拿示范法直接套美国国内仲裁’错误。",
   "Separability 与 competence-competence 的分工：前者回答‘主合同倒了，仲裁条款是否跟着倒’（实体协议独立性问题），后者回答‘谁有权先裁定这个管辖争议’（仲裁庭自裁管辖权问题）；纽约公约第 V(1)(a) 条允许在仲裁协议本身依准据法无效时拒绝承认执行裁决，正好说明 separability 保护的是主合同无效情形，而非豁免仲裁协议自身的效力审查。",
   "终止（termination）与自始无效（void ab initio）的细微差别：违约解除通常向将来终止未履行义务，本来就不当然溯及消灭争议解决条款；客户更进一步主张‘自始无效’时，separability 原则依然要求证明仲裁条款自身存在瑕疵（如伪造、无代理权、专门欺诈仲裁条款本身），这正是 Application 段区分主合同违约与条款自身无效的原因。"
  ],
  "revisionTipsZh": [
   "检查抬头与五个结构标题是否逐字齐全：TO、FROM、DATE、RE 以及 Question Presented、Brief Answer、Facts、Discussion、Conclusion 不得改名或合并遗漏，这是格式硬指标。",
   "核查每一处法条编号与判例名是否真实：Model Law 引用第 16 条（不要误写第 8 条，第 8 条是法院移交仲裁）、英国 Arbitration Act 1996 用 s.7，判例只写真实存在的 Mitsubishi Motors / Prima Paint，绝不自造卷宗号或 pinpoint 页码。",
   "检查 Discussion 的 IRAC 标志是否分明：Rule 段只陈述规则与准据法层级，Application 段用 The Employer attacks ... 把规则逐项套入本案事实，不要把规则与适用混成一团。",
   "核对事实数字与地点是否与 refExample 原文一致：AAA 规则名称、Philadelphia metropolitan area、Pennsylvania law 必须与 C002 原文对应，不要顺手改成纽约或 ICC 仲裁规则。",
   "检查结论是否给出可执行程序动作：只写仲裁庭有管辖权不够，还要提醒客户在 statement of defence 截止前提出管辖抗辩，避免逾期被视为放弃异议。"
  ],
  "rubric": {
   "legal": {
    "titleZh": "法律准确性",
    "weight": 30,
    "criteriaZh": "满分：separability 与 competence-competence 区分准确，真实引用 Model Law Art.16、s.7、纽约公约第II/V条或真实判例原则且无虚构出处，正确说明国内仲裁适用 FAA 而示范法属比较参照，包含仲裁条款自身无效的例外。扣分：编造案名/卷宗号；声称 Model Law 直接适用于费城国内仲裁；断言主合同无效仲裁条款必随之无效。"
   },
   "grammar": {
    "titleZh": "语法",
    "weight": 20,
    "criteriaZh": "满分：法律名词与从句结构精确（null and void, ipso jure, no later than），主谓一致，术语单复数正确。扣分：拉丁语误拼；情态动词与被动结构混用（如 is not entail）。"
   },
   "register": {
    "titleZh": "专业表达",
    "weight": 25,
    "criteriaZh": "满分：正式备忘录语域，采用 Brief Answer / Rule / Application 规范法律写作措辞（does not automatically invalidate, subject to judicial review）。扣分：口语化表达（the contract is dead）；把 memo 写成争辩信。"
   },
   "logic": {
    "titleZh": "逻辑结构",
    "weight": 25,
    "criteriaZh": "满分：抬头与五部分齐全，Discussion 严格 IRAC 展开，Brief Answer 与 Conclusion 结论一致且保留例外。扣分：IRAC 顺序颠倒；Brief Answer 说有效而 Conclusion 说无效且未解释原因。"
   }
  },
  "keyChecks": [
   {
    "pattern": "Article 16\\(1\\)[^.]{0,180}ipso jure",
    "labelZh": "Model Law 第16条原文原则",
    "dim": "legal",
    "tipZh": "准确写出 UNCITRAL Model Law Article 16(1) 的 null and void ... does not entail ipso jure invalidity 规则。"
   },
   {
    "pattern": "Arbitration Act 1996 section 7",
    "labelZh": "英国1996仲裁法s.7依据",
    "dim": "legal",
    "tipZh": "明确提及英国 Arbitration Act 1996 s.7（正文可写 section 7）作为 separability 的比较法成文法例证。"
   },
   {
    "pattern": "New York Convention Articles II and V",
    "labelZh": "纽约公约第II/V条区分",
    "dim": "legal",
    "tipZh": "引用 New York Convention Articles II and V 说明执行审查针对仲裁协议本身的效力。"
   },
   {
    "pattern": "TO: [^\\n]+\\nFROM: [^\\n]+\\nDATE: [^\\n]+\\nRE: ",
    "labelZh": "备忘录抬头四要素",
    "dim": "grammar",
    "tipZh": "确保文件开头依次包含 TO:、FROM:、DATE:、RE: 四行抬头，每行标签后接具体内容。"
   },
   {
    "pattern": "(?:does not automatically invalidate|shall not|may rule on its own jurisdiction)",
    "labelZh": "法律限制句式准确",
    "dim": "grammar",
    "tipZh": "用 does not automatically invalidate 或 may rule on its own jurisdiction 等结构准确表达规则限定，注意动词形式。"
   },
   {
    "pattern": "subject to (?:court review|judicial review)",
    "labelZh": "保留法院审查限定",
    "dim": "grammar",
    "tipZh": "在 competence-competence 结论后加 subject to judicial review，避免绝对化表述并保证介词搭配正确。"
   },
   {
    "pattern": "does not entail ipso jure",
    "labelZh": "拉丁法谚原文搭配",
    "dim": "register",
    "tipZh": "使用 Model Law 原文固定表达 does not entail ipso jure the invalidity / invalidity，注意 ipso jure 意为‘依法律本身’。"
   },
   {
    "pattern": "separability",
    "labelZh": "核心术语 separability",
    "dim": "register",
    "tipZh": "全文统一使用 separability（仲裁条款独立性）这一专业术语，不要用 separation clause 替代。"
   },
   {
    "pattern": "Question Presented[\\s\\S]{0,1500}Brief Answer[\\s\\S]{0,1500}Facts[\\s\\S]{0,1500}Discussion[\\s\\S]{0,2500}Conclusion",
    "labelZh": "备忘录五部分完整顺序",
    "dim": "logic",
    "tipZh": "按 Question Presented -> Brief Answer -> Facts -> Discussion -> Conclusion 顺序排列五个完整标题。"
   },
   {
    "pattern": "Rule\\. [\\s\\S]{0,1200}Application\\. ",
    "labelZh": "IRAC 规则与适用分段",
    "dim": "logic",
    "tipZh": "在 Discussion 下分别用 Rule. 与 Application. 明确标出规则陈述和本案适用段落。"
   },
   {
    "pattern": "if fraud or lack of authority were proved against the clause itself",
    "labelZh": "自身无效例外论证闭环",
    "dim": "logic",
    "tipZh": "在 Application 末尾指出 separability 的唯一关键例外——仲裁条款本身被证明存在欺诈或无权签署，使论证严密闭环。"
   },
   {
    "pattern": "statement of defence",
    "labelZh": "答辩声明书程序术语",
    "dim": "register",
    "tipZh": "使用仲裁程序固定术语 statement of defence（答辩声明书）。"
   }
  ],
  "refExample": {
   "docId": "C002",
   "secIndex": 31,
   "paraIndex": 1,
   "quoteEn": "The parties acknowledge and agree that their obligations to arbitrate under this Section survive the termination of this Employment Agreement and continue after the termination of the employment relationship between Executive and Employer.",
   "labelZh": "真实出处：阅览室 C002《雇佣协议》（Aclaris Therapeutics, Inc. 与 Douglas Manion）第 5.14 条（Dispute Resolution，s31p1）中的仲裁义务存续句。可对比点：同段前文约定按美国仲裁协会 National Rules for the Resolution of Employment Disputes 在 Philadelphia, Pennsylvania metropolitan area 仲裁（适用法为同合同 5.6 条宾州法律，s23p0），本句更明确承诺仲裁义务在合同终止后存续，为 separability 分析提供强合同解释依据（另可对照阅览室 T002 s17p0 的 UNCITRAL Model Law 第 16(1) 条官方文本）。"
  }
 },
 {
  "id": "DR-M2",
  "track": "memo",
  "titleZh": "法律备忘录：违约金性质认定（liquidated damages vs penalty）与损害范围",
  "titleEn": "Memo on Liquidated Damages vs Penalty and Scope of Damages",
  "scenarioZh": "你代表分期付款方审查以阅览室 C008 第 3 条为蓝本的协议：第二期款逾期且收款方选择恢复履行时，须另付 2500 万美元约定赔偿款；条款声明其用于补偿收入损失、第三方费用与管理费用且非罚金，但又规定利息、恢复履行与约定赔偿为非排他性救济，可同时起诉追讨欠款。客户担心该款被认定为不可执行的惩罚性违约金。请写英文备忘录评估其可执行性与损害范围上限。",
  "learningGoalsZh": [
   "掌握普通法 liquidated damages（约定损害赔偿）与 penalty（惩罚性违约金）区分的实质审查标准，理解‘当事人声明非罚金’并非终局决定。",
   "理解 CISG 第 74 条损害赔偿范围（含利润损失及订约时可预见性上限）与第 4(a) 条对违约金条款效力问题的范围限制。",
   "学会识别非排他性救济叠加（non-exclusive remedies stacking）导致双重受偿或不成比例外观的法律风险。",
   "用 IRAC 结构将合同计算机制、商业背景证据与法律规则对应，并提出修改与谈判建议。"
  ],
  "templateParts": [
   {
    "labelZh": "抬头与争点限定",
    "hintZh": "TO/FROM/DATE/RE 抬头写清代表付款方。Question Presented 聚焦两个紧密相关问题：约定金额是普通法下可执行的 liquidated damages 还是不可执行的 penalty，以及它与非排他救济叠加对损害范围的影响。",
    "placeholderEn": "TO: [Client General Counsel]\nFROM: [Commercial Disputes Team]\nDATE: [Date]\nRE: Enforceability of the $25 million Liquidated Damages Payment and Scope of Recovery\n\nQuestion Presented\nIs the stipulated $25 million payment an enforceable liquidated damages sum or an unenforceable penalty when combined with non-exclusive remedies, and how is recoverable loss bounded?"
   },
   {
    "labelZh": "简要结论（Brief Answer）",
    "hintZh": "给出有保留的结论：补偿性文字与成本构成支持其作为预估损失，但叠加恢复履行及欠款追讨的非排他结构增加了被认定为 penalty 的风险。切忌写成‘写了 reasonable estimate 就绝对有效’。",
    "placeholderEn": "Probably enforceable as liquidated damages if supported by [genuine pre-estimate] evidence, but the non-exclusive stacking of remedies creates penalty risk; the label alone is not conclusive."
   },
   {
    "labelZh": "事实段（锚定 C008 真实机制）",
    "hintZh": "准确陈述触发条件、金额与三项费用用途。同时写明第 3 条救济非排他且可并行追讨欠款，避免漏掉导致罚金争议的关键背景。",
    "placeholderEn": "Under Section [3] modelled on the Confidential Termination Agreement, if the second installment is unpaid by [October 15] and the payee elects Reinstatement, the payer owes a $25 million Liquidated Damages Payment stated to compensate lost revenue, third-party costs, and overhead expenses during suspension. The agreement also lists Interest, Reinstatement, and Liquidated Damages as non-exclusive remedies, allowing litigation to collect outstanding amounts."
   },
   {
    "labelZh": "规则（Rule：普通法罚金规则与 CISG 分层）",
    "hintZh": "普通法部分说明罚金规则审查实质而非标签：是否为真实预估损失或保护合法商业利益，而非意在震慑违约（in terrorem）。CISG 部分须准确写明违约金条款效力通常不受公约调整（第 4(a) 条），而第 74 条赔偿限于实际损失含利润损失并以订约时可预见为上限。",
    "placeholderEn": "Rule. Under common law penalty doctrine, a sum is unenforceable as a penalty if it is extravagant compared with the greatest conceivable loss and imposed in terrorem to deter breach, rather than a [genuine pre-estimate]. Under the CISG, [Article 4(a)] generally leaves clause validity to domestic law, whereas [Article 74] limits damages to loss, including loss of profit, foreseen or that ought to have been foreseen at conclusion of the contract."
   },
   {
    "labelZh": "适用与结论（Application / Conclusion）",
    "hintZh": "对比补偿性因素（三项费用挂钩暂停成本）与惩罚性外观（叠加恢复履行与欠款追讨可能造成超额补偿）。结论须提出具体修改方向（如抵扣已收款项或限制并行追偿），勿只给抽象建议。",
    "placeholderEn": "Application. Linking [$25 million] to documented suspension overhead supports a compensatory estimate, but retaining it alongside [reinstatement and unpaid installments] risks double recovery.\n\nConclusion\nWe recommend [crediting sums collected on reinstatement against the Liquidated Damages Payment] to reduce penalty exposure."
   }
  ],
  "templateStarter": "TO: [Client General Counsel]\nFROM: [Commercial Disputes Team]\nDATE: [Date]\nRE: Enforceability of Liquidated Damages Payment and Scope of Damages\n\nQuestion Presented\nIs the stipulated [amount] payment enforceable liquidated damages or an unenforceable penalty, and what limits recoverable loss?\n\nBrief Answer\n[State qualified conclusion on genuine pre-estimate vs penalty and remedy stacking].\n\nFacts\nUnder Section [3], upon missed second installment by [October 15] and election of Reinstatement, the payer owes [$25 million] for [lost revenue, third-party costs, and overhead expenses]. Remedies including interest, reinstatement, and liquidated damages are non-exclusive.\n\nDiscussion\nRule. [State common law penalty doctrine and CISG Articles 4(a) and 74 accurately].\nApplication. [Weigh compensatory recitals against non-exclusive stacking and double recovery].\n\nConclusion\n[State risk assessment and specific drafting fixes].",
  "modelEn": "TO: General Counsel\nFROM: Commercial Disputes Practice\nDATE: 20 October 2025\nRE: Liquidated Damages vs Penalty and Damages Scope\n\nQuestion Presented\nIs the $25 million Liquidated Damages Payment enforceable as liquidated damages or an unenforceable penalty, and what limits recoverable loss?\n\nBrief Answer\nThe sum has real compensatory support, but non-exclusive remedy stacking creates material penalty risk. Its contractual label helps but is not conclusive.\n\nFacts\nSection 3, modelled on C008 (Confidential Termination Agreement between Ingevity and Georgia-Pacific), requires a $25 million payment if the second installment is unpaid by October 15 and the payee elects Reinstatement. It recites compensation for lost revenue, third-party costs, and overhead expenses, yet also makes Interest, Reinstatement, and Liquidated Damages non-exclusive alongside suit for outstanding amounts.\n\nDiscussion\nRule. Under common law penalty doctrine, a sum is unenforceable if extravagant and unconscionable compared with the greatest conceivable loss and imposed in terrorem to deter breach, rather than a genuine pre-estimate. Under the CISG, Article 4(a) generally excludes clause validity from Convention scope, whereas Article 74 awards loss, including loss of profit, suffered as a consequence of breach, capped at what the breaching party foresaw or ought to have foreseen at conclusion of the contract.\nApplication. Anchoring $25 million to suspension overhead and lost revenue supports a genuine estimate of losses foreseeable when contracting. However, allowing the payee to reinstate supply, sue for all unpaid installments, and retain $25 million risks double recovery beyond its greatest conceivable loss, whereas compensation ordinarily cannot exceed loss caused by breach.\n\nConclusion\nSeek a credit for sums recovered upon reinstatement, or capping combined monetary recovery at demonstrable loss.",
  "modelLabel": "教学参考范文（团队编写，非真实法律文书）",
  "modelNotesZh": [
   "教学写作示范与法源真实性说明：本备忘录为团队编写的教学范文（非真实法律意见），未编造判例卷宗号、页码或引文。CISG 第 74 条原文见阅览室 T001 num=74（s74p0：loss, including loss of profit ... may not exceed the loss which the party in breach foresaw or ought to have foreseen at the time of the conclusion of the contract）；CISG 第 4(a) 条关于合同条款效力（validity of any of its provisions）除公约另有明文规定外不受公约管辖的规则为公约公认原文原则；普通法 penalty 原则采用公认普通法教义表述，不杜撰任何具体案例引注。",
   "普通法 penalty 审查的核心是‘实质而非标签’：C008 s3p3 原文特意写了 is not a penalty and represents a reasonable and fair estimate of the damages，这在法庭上有利，但并不具约束力（not conclusive）；若 2500 万美元与任何可想象的最大损失相比都过分悬殊（extravagant and unconscionable），法院仍可认定为罚金而不予执行（在美国部分法域则通常考察订约时预估是否合理或损失是否难以证明，而非单纯 in terrorem 标准，实务须查准据州法）。",
   "CISG 适用边界：CISG 第 4(a) 条一般把违约金条款本身的有效性留给准据国内法（如普通法 penalty 规则或大陆法下调权），所以备忘录中明确区分了‘条款是否有效（validity）’与‘违约损害赔偿范围（damages under Article 74）’两个层次；凡客户合同约定适用州法且排除公约时，CISG 仅作为比较参考或需经冲突规范检验，阅读正文时应注意这一点。",
   "Non-exclusive remedies stacking 的隐形风险：C008 s3p0 真实原文赋予收款方 Interest、Reinstatement 与 Liquidated Damages Payment 三种按 sole and absolute discretion 选择且 non-exclusive 的救济；恢复履行意味着原合同继续履行、原分期债务仍需清偿，若同时叠加 2500 万美元固定款而没有抵扣（credit/offset），最容易被对方律师攻击为变相罚金或造成惩罚性外观。"
  ],
  "revisionTipsZh": [
   "核对触发条件是否完整照抄真实合同逻辑：必须是 first installment paid、second installment missed by October 15、且 payee elects Reinstatement 三个条件并列，漏掉‘选择恢复履行’会改变违约金触发的场景。",
   "检查是否把‘reasonable estimate’写成绝对免死金牌：删除 any reasonable estimate is automatically enforceable 之类绝对句，替换为 label is helpful but not conclusive。",
   "核对 CISG 引用精确性：第 74 条管赔偿范围与订约时可预见性，第 78 条管利息（如提到利息可引 78），第 4(a) 条管条款效力范围——切勿把可预见性上限写成第 78 条或第 79 条。",
   "检查 Application 是否同时回应了两个维度：既分析了 liquidated damages vs penalty 的定性风险，也分析了与欠款追讨、恢复履行叠加后的 recoverable loss（损害范围）边界，避免只写一半争点。",
   "检查修改建议是否具体可落地：提出 credit / set-off against sums recovered on reinstatement 或 aggregate monetary cap，比空泛建议‘重新谈判一个公平金额’更具律师价值。"
  ],
  "rubric": {
   "legal": {
    "titleZh": "法律准确性",
    "weight": 30,
    "criteriaZh": "满分：准确陈述 liquidated damages vs penalty 实质审查与标签非终局性，准确区分 CISG Art.74（赔偿范围与可预见性上限）与 Art.4(a)（条款效力一般排除），事实机制与 C008 触发条件及非排他救济一致，无虚构判例。扣分：把 CISG 第74条写成直接裁判违约金效力；漏掉恢复履行与欠款叠加风险；编造案卷号。"
   },
   "grammar": {
    "titleZh": "语法",
    "weight": 20,
    "criteriaZh": "满分：复杂条件与被动结构准确（is vulnerable as, shall be credited, ought to have been foreseen）。扣分：foreseen 误写为 forecasted 作主谓不一致形式；长句主语混换。"
   },
   "register": {
    "titleZh": "专业表达",
    "weight": 25,
    "criteriaZh": "满分：liquidated damages, penalty, genuine pre-estimate, in terrorem, non-exclusive remedies 等术语精准地道，备忘录语体正式客观。扣分：用 punishment money 代替 penalty；语气情绪化偏袒。"
   },
   "logic": {
    "titleZh": "逻辑结构",
    "weight": 25,
    "criteriaZh": "满分：抬头与五部分齐备，IRAC 清晰，补偿性证据与惩罚性风险的权衡与结论中的修改建议直接对应。扣分：规则段与事实段大量重复；结论建议未针对 Application 识别的风险。"
   }
  },
  "keyChecks": [
   {
    "pattern": "genuine pre-estimate",
    "labelZh": "真实预估损失标准",
    "dim": "legal",
    "tipZh": "在 Rule 段写明 liquidated damages 须构成 genuine pre-estimate（真实预估损失）而非单纯恐吓。"
   },
   {
    "pattern": "Article 4\\(a\\)[^.]{0,160}whereas Article 74",
    "labelZh": "CISG 第4(a)与74条分层",
    "dim": "legal",
    "tipZh": "分别写明 CISG Article 4(a) 排除条款效力问题与 Article 74 规范损害赔偿数额，顺序清晰。"
   },
   {
    "pattern": "loss of profit[^.]{0,120}foresaw or ought to have foreseen at conclusion of the contract",
    "labelZh": "第74条可预见性上限",
    "dim": "legal",
    "tipZh": "准确写出第74条含利润损失的赔偿范围与订约时 foresee / ought to have foreseen 的可预见性限制。"
   },
   {
    "pattern": "TO: [^\\n]+\\nFROM: [^\\n]+\\nDATE: [^\\n]+\\nRE: ",
    "labelZh": "备忘录抬头四要素",
    "dim": "grammar",
    "tipZh": "在文首依次写齐 TO:、FROM:、DATE:、RE: 四行抬头，标签拼写准确。"
   },
   {
    "pattern": "foresaw or ought to have foreseen",
    "labelZh": "平行不定式结构",
    "dim": "grammar",
    "tipZh": "使用 foreseen or that ought to have been foreseen 平行完成时被动结构，对应 CISG 第74条原文语法。"
   },
   {
    "pattern": "(?:rather than|rather than a genuine)",
    "labelZh": "对比选择并列结构",
    "dim": "grammar",
    "tipZh": "用 rather than + 名词短语清楚区分补偿性预估与惩罚性目的，保持前后语法平行。"
   },
   {
    "pattern": "\\bnon-exclusive\\b",
    "labelZh": "非排他救济术语",
    "dim": "register",
    "tipZh": "使用 non-exclusive remedies 准确描述合同救济可叠加而非排他的性质。"
   },
   {
    "pattern": "in terrorem",
    "labelZh": "罚金震慑拉丁术语",
    "dim": "register",
    "tipZh": "使用普通法罚金原则惯用语 in terrorem（震慑性地）说明罚金目的。"
   },
   {
    "pattern": "Question Presented[\\s\\S]{0,1500}Brief Answer[\\s\\S]{0,1500}Facts[\\s\\S]{0,1500}Discussion[\\s\\S]{0,2500}Conclusion",
    "labelZh": "备忘录五部分顺序",
    "dim": "logic",
    "tipZh": "确保 Question Presented、Brief Answer、Facts、Discussion、Conclusion 五个标题依次完整出现。"
   },
   {
    "pattern": "Rule\\. [\\s\\S]{0,1800}Application\\. ",
    "labelZh": "IRAC 结构展开",
    "dim": "logic",
    "tipZh": "在 Discussion 下以 Rule. 开头陈述规则，再用 Application. 明确进入本案适用分析。"
   },
   {
    "pattern": "\\bdouble recovery\\b",
    "labelZh": "double recovery 专业术语",
    "dim": "register",
    "tipZh": "使用损害赔偿法固定术语 double recovery 指代超额双重受偿，保持专业表达。"
   },
   {
    "pattern": "capping combined monetary recovery at demonstrable loss",
    "labelZh": "修改建议呼应风险",
    "dim": "logic",
    "tipZh": "在 Conclusion 给出针对双重受偿的具体救济（capping combined monetary recovery 或抵扣 credit）。"
   }
  ],
  "refExample": {
   "docId": "C008",
   "secIndex": 3,
   "paraIndex": 3,
   "quoteEn": "The Parties agree that the Liquidated Damages Payment is to compensate Georgia-Pacific for the lost revenue, third-party costs and overhead expenses incurred in undertaking the suspension of performance under the Supply Agreement. The Parties further agree that the Liquidated Damages Payment is not a penalty and represents a reasonable and fair estimate of the damages that will be incurred by Georgia-Pacific upon breach of the Agreement by Ingevity.",
   "labelZh": "真实出处：阅览室 C008《保密终止与免责协议》（Ingevity / Georgia-Pacific）第 3 条（Missed Payments）c 款（Liquidated Damages Payment，s3p3）后两句。可对比点：原文先明确款项补偿 suspended performance 项下的 lost revenue, third-party costs and overhead expenses（具体损失项目锚定），再声明 not a penalty 且为合理公平预估；结合同页 p0 的 non-exclusive remedies 与 p1 的 15% 利息约定，可直观观察约定损害赔偿与叠加救济之间的张力。"
  }
 }
];
