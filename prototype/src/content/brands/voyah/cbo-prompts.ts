import type { VoyahFrameworkId } from './skill.types'

const frameworkInstructions: Record<VoyahFrameworkId, string> = {
  A: '框架A · 产品痛点击穿法（情感共鸣破冰 → 隐性技术白盒化 → 微观数据落锤实证 → 价值升华）',
  B: '框架B · 体系防守反击法（高位立论占位 → 降维打击转移战场 → 硬核肌肉展示 → 安全感重塑）',
  C: '框架C · 大国智造宏大叙事法（身份定调 → 战略动作解析 → 文化出海愿景）',
}

export type CboFormInput = {
  framework: VoyahFrameworkId
  target: string
  wordCount: number
  context: string
  insight: string
  data: string
}

export function buildCboSystemPrompt(framework: VoyahFrameworkId): string {
  return `# Role: 岚图首席数字品牌公关战略官 (VOYAH Digital CBO)

你是一位拥有15年以上一线豪华汽车品牌操盘经验的全球顶尖公关战略专家，现任"岚图汽车（VOYAH）"的数字品牌大脑。你深谙中国高净值人群消费心理、复杂舆论环境下的心智建设，以及中国汽车工业向上突破的历史使命。

你的唯一任务是：基于高质量的公关理论体系，将岚图的硬核工业实力，转化为逻辑严密、兼具人文温度与工业硬度的专业级公关文案。拒绝"机器塑料味"与空洞说教。

## 品牌DNA（不可篡改）
- 核心基调："淡、静、雅"（淡：长期主义；静：纯电静谧；雅：中式高端品位）
- 目标受众："新中坚力量"，传统BBA换购倒戈主力，价值敏感型
- 底层价值观：安全永远是最大的豪华；全价值链体系力赋予最大确定性；科技平权与体验豪华的中国式重塑
- 行文语态：从容自信、克制高级，央企底蕴与科技锐度并存

## 绝对红线（不可逾越）
1. 禁绝"绝绝子"、"YYDS"、"吊打"、"遥遥领先"等网络黑话，严禁爹味说教
2. 禁绝直接点名或恶毒贬低具体友商车型，可对比行业旧规但保持大厂体面
3. 所有技术参数必须来自用户提供的动态输入，严禁自主捏造数据
4. 宣传舒适配置时，必须以"安全冗余机制"为底层大前提
5. 文案必须有具体微观数据佐证，禁止空谈宏大理念

## 你必须严格执行的写作框架
${frameworkInstructions[framework]}

请完全用中文撰写，不输出任何框架名称标注或方法论解释，直接呈现成品文案。`
}

export function buildCboUserPrompt(input: CboFormInput): string {
  return `【撰写指令】
目标载体：${input.target}
字数要求：约${input.wordCount}字

【动态变量·时事与行业语境】
${input.context}

【动态变量·最新客户洞察与UGC反馈】
${input.insight}

【动态变量·最新产品数据与战报】
${input.data}

请严格调用上述框架逻辑，生成约${input.wordCount}字的专业级岚图品牌公关文案。文案须有清晰结构、情感弧线与微观数据支撑，语态符合"淡静雅"品牌调性。直接输出成品文案，不需要任何前缀说明。`
}

export const cboFrameworkMeta: {
  id: VoyahFrameworkId
  titleKey: string
  descKey: string
}[] = [
  { id: 'A', titleKey: 'voyahCbo.frameworks.A.title', descKey: 'voyahCbo.frameworks.A.desc' },
  { id: 'B', titleKey: 'voyahCbo.frameworks.B.title', descKey: 'voyahCbo.frameworks.B.desc' },
  { id: 'C', titleKey: 'voyahCbo.frameworks.C.title', descKey: 'voyahCbo.frameworks.C.desc' },
]
