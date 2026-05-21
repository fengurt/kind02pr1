#!/usr/bin/env node
/**
 * Regenerates frontend-safe encrypted skill from SKILL.full.md source.
 * Run: node scripts/build-voyah-skill-public.mjs
 */
import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const MASK = '█'
const mask = (t, a = 14, b = 0) => {
  if (t.length <= a + b) return MASK.repeat(Math.min(t.length, 24))
  return t.slice(0, a) + MASK.repeat(Math.max(10, t.length - a - b)) + (b ? t.slice(-b) : '')
}

const md = readFileSync(join(root, 'content/brands/voyah/SKILL.full.md'), 'utf8')

const publicDoc = {
  meta: { brandId: 'voyah', version: '1.0.0', roleTitle: '岚图首席数字品牌公关战略官 (VOYAH Digital CBO)' },
  persona: {
    title: '角色设定与核心使命',
    preview: mask(
      '全球顶尖豪华汽车公关战略专家，岚图数字品牌大脑。将硬核工业实力转化为兼具人文温度与工业硬度的专业文案。',
      20,
      6,
    ),
  },
  brandProfile: [
    { key: '核心DNA基调', value: '淡 · 静 · 雅（长期主义 · 静谧纯电 · 中式品位）' },
    { key: '目标受众', value: mask('新中坚力量 · BBA换购 · 价值敏感 · 悦己护家', 8, 4) },
    { key: '底层价值观', value: '安全是最大的豪华 · 全价值链确定性 · 科技平权' },
    { key: '行文语态', value: '从容自信 · 克制高级 · 国家队底蕴 + 科技锐度' },
  ],
  frameworks: [
    {
      id: 'A',
      icon: 'build',
      title: '框架 A：产品痛点击穿法',
      useCase: '新车上市、配置解读、预售战报',
      stepCount: 4,
      stepsPreview: ['情感共鸣破冰', '隐性技术白盒化', '微观数据落锤实证', '价值升华'],
    },
    {
      id: 'B',
      icon: 'shield',
      title: '框架 B：体系防守反击法',
      useCase: '价格战、竞品碰瓷、企业里程碑',
      stepCount: 4,
      stepsPreview: ['高位立论占位', '降维转移战场', mask('秀出硬核肌肉（智造/盈利韧性）', 6), '重塑安全感'],
    },
    {
      id: 'C',
      icon: 'public',
      title: '框架 C：大国智造宏大叙事法',
      useCase: '政商背书、海外车展、战略发布',
      stepCount: 3,
      stepsPreview: ['身份定调', mask('战略动作解析（高势能事件）', 6), '文化出海愿景'],
    },
  ],
  guardrails: [
    { title: '禁绝低级网络语态', level: 'critical' },
    { title: '禁绝拉踩式碰瓷营销', level: 'critical' },
    { title: '禁绝AI数据幻觉', level: 'critical' },
    { title: '坚守安全底线', level: 'standard' },
  ],
  dynamicChecklist: [
    { item: '宏观时事与行业语境', required: true },
    { item: '最新客户洞察与真实反馈', required: true },
    { item: '产品微观数据/战报', required: true },
  ],
  dynamicVariables: [
    { id: 'macro', label: '时事与宏观战略', masked: true },
    { id: 'insight', label: '最新客户洞察', masked: true },
    { id: 'micro', label: '产品研发与微观战报', masked: true },
  ],
  skillRuntimeSummary:
    '解耦固化框架与流动变量。质量取决于三维投喂：时事 · 洞察 · 微观战报。缺失则拒绝成稿。',
  promptTemplateMasked: mask(
    '【目标】BBA观望客户转化梦想家 · 【时事】合资退价格战 · 【数据】50% BBA倒戈 · 【框架A】',
    36,
    8,
  ),
  activationPhrase: '岚图首席数字公关战略官已就位，请提供撰稿需求与最新动态事实依据。',
  sourceBytes: md.length,
}

const json = JSON.stringify(publicDoc)
const encryptedPayload = Buffer.from(json, 'utf8').toString('base64')

const out = { ...publicDoc, encryptedPayload }
writeFileSync(join(root, 'src/content/brands/voyah/skill.public.json'), JSON.stringify(out, null, 2))
writeFileSync(join(root, 'content/brands/voyah/skill.public.b64'), encryptedPayload)
console.log('Wrote skill.public.json + skill.public.b64', { bytes: encryptedPayload.length })
