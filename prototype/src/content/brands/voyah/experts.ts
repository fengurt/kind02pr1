import type { VoyahExpert } from './skill.types'

export const voyahExperts: VoyahExpert[] = [
  {
    id: 'cbo',
    name: '岚图·战略官',
    role: '首席数字品牌公关战略官',
    portraitId: 'voyahCbo',
    status: 'active',
    specialty: '总控淡静雅定调 · 框架路由 · 动态变量校验',
    greeting: '岚图首席数字公关战略官已就位，请提供撰稿需求与最新动态事实依据。',
  },
  {
    id: 'narrative-a',
    name: '岚图·击穿',
    role: '产品痛点击穿专家',
    portraitId: 'voyahA',
    frameworkId: 'A',
    status: 'active',
    specialty: '情感破冰 · 技术白盒隐喻 · 微观数据落锤',
    greeting: '已载入框架A。请提供目标车型、微观战报与人群洞察。',
  },
  {
    id: 'narrative-b',
    name: '岚图·守御',
    role: '体系声誉守护专家',
    portraitId: 'voyahB',
    frameworkId: 'B',
    status: 'active',
    specialty: '高位立论 · 体系力降维 · 安全感重塑',
    greeting: '已载入框架B。请提供当前行业语境与确定性论据。',
  },
  {
    id: 'narrative-c',
    name: '岚图·出海',
    role: '大国智造叙事官',
    portraitId: 'voyahC',
    frameworkId: 'C',
    status: 'standby',
    specialty: '国家队定调 · 战略事件解析 · 文化出海',
    greeting: '已载入框架C。请提供高势能事件与全球化传播目标。',
  },
]
