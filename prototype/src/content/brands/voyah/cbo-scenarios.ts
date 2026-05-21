import type { VoyahFrameworkId } from './skill.types'
import type { CboFormInput } from './cbo-prompts'

export type CboLuckScenario = {
  framework: VoyahFrameworkId
  form: Omit<CboFormInput, 'framework'>
}

/** 试试运气：从 5 组内置变量中随机抽 1 组 */
export const cboLuckPool: CboLuckScenario[] = [
  {
    framework: 'A',
    form: {
      target: '公众号长文 · 全新车型预售开启',
      wordCount: 800,
      context:
        '本周多家新势力官宣降价，舆论聚焦“价格战”与“配置内卷”；同时工信部强调新能源安全与质量一致性监管趋严，消费者对“低价换安全”产生焦虑。',
      insight:
        '焦点小组显示：BBA 换购用户最在意第三排真实可用性与静谧性，而非零百；社媒热词“全家出行不将就”“央企背书才敢下单”。',
      data:
        '岚图梦想家 2026 款预售：全系搭载 2000MPa 热成型钢车身骨架；CLTC 纯电续航 235km（综合续航超 1400km）；第三排座高 375mm、腿部空间 540mm；预售 72 小时小订破 1.2 万台，主销城市为沪杭广深。',
    },
  },
  {
    framework: 'A',
    form: {
      target: '官方微博 · 智能座舱 OTA 升级说明',
      wordCount: 600,
      context:
        '行业进入“软件定义汽车”叙事周期，友商密集推送城市 NOA 与座舱大模型；用户吐槽“功能堆叠但不好用”。',
      insight:
        'NPS 反馈：用户愿为“可感知、可验证”的体验付费；对“演示视频很美、日常不好用”容忍度低；偏好“一次 OTA 解决一个痛点”。',
      data:
        '岚图知音 OTA 2.0：新增 12 城高速 NOA（累计覆盖 68 城）；语音连续对话响应 < 800ms；座椅通风/按摩与空调联动场景 8 套；升级后 7 日活跃车主占比提升 23%（岚图用户运营数据）。',
    },
  },
  {
    framework: 'B',
    form: {
      target: '媒体沟通口径 · 价格战舆论回应',
      wordCount: 1000,
      context:
        '头部品牌官宣“全系降价 2–4 万”，自媒体解读为“新能源淘汰赛”；部分文章将央企品牌与“反应慢、性价比弱”挂钩。',
      insight:
        '经销商反馈：到店客户开口第一句多为“别家降了你们降不降”；高净值用户更关注全生命周期成本与残值，而非单次购车优惠幅度。',
      data:
        '岚图全价值链：央企智造体系 + 自建三电产线；三年官方保值回购计划覆盖主力车型；2025 Q1 用户复购与转介绍率 31%；重大安全召回记录为零（截至 2025.04 内部质量公报）。',
    },
  },
  {
    framework: 'B',
    form: {
      target: '新闻稿 · 累计销量里程碑',
      wordCount: 800,
      context:
        '多家新势力交付量创新高，舆论讨论“谁能在 2026 年活下来”；资本市场对“有体系、有现金流”的车企偏好上升。',
      insight:
        'UGC 高频评价：“不是看它喊得多响，是看出了问题谁负责”；央企背景在“家庭用车、长途出行”场景信任度显著高于互联网品牌。',
      data:
        '岚图累计交付突破 20 万台；其中梦想家占比 42%；用户平均行驶里程 3.8 万 km/台；五星安全碰撞成绩覆盖 MPV/SUV 双品类（中汽研 2024 批次）。',
    },
  },
  {
    framework: 'C',
    form: {
      target: 'CEO 演讲稿节选 · 海外车展发布会',
      wordCount: 1200,
      context:
        '巴黎车展中国馆成为外媒关注焦点；欧盟碳边境调节机制讨论升温，中国高端新能源“走出去”被置于地缘政治语境中解读。',
      insight:
        '海外媒体提问集中在“供应链透明度、数据合规、文化适配”；中国高净值海外用户对“东方美学+欧洲安全标准”组合兴趣上升。',
      data:
        '岚图欧洲首发三款车型；获得 UN R155/R156 网络安全合规认证；海外合作伙伴 12 国、展厅 28 家；车身采用“岚图蓝”矿物漆与竹纤维环保内饰（可回收率 92%）。',
    },
  },
]

export function pickRandomCboLuck(): CboLuckScenario {
  const index = Math.floor(Math.random() * cboLuckPool.length)
  return cboLuckPool[index]!
}
