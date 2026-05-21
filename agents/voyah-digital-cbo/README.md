# 岚图首席数字品牌公关专家 (VOYAH Digital CBO)

基于《岚图汽车品牌战略与人工智能公关效能进阶深度研究报告》封装的**可迭代数字化公关引擎**。

## 目录结构（推荐 Agent 调用顺序）

```
voyah-digital-cbo/
├── manifest.json              # 元数据、框架 ID、必填变量（程序读取）
├── system-prompt.md             # ★ 粘贴到 AI「系统提示词」
├── operator-handbook.md         # 人类操盘手：三维动态变量方法论
├── templates/
│   └── user-request-template.md # 每次唤醒的用户消息结构
├── examples/
│   └── prompt-feed-example.md   # 框架 A 完整投喂范例
├── frameworks/
│   ├── A-product-pain.md
│   ├── B-system-defense.md
│   └── C-national-narrative.md
├── SKILL.md                     # Cursor Skill 入口索引
└── README.md                    # 本文件
```

## 三步上线

1. 打开 `system-prompt.md` → 全选复制 → 粘贴至 Coze / Dify / GPTs / Kimi / 文心 **System Prompt**。
2. 阅读 `operator-handbook.md`，按「时事 / 洞察 / 战报」准备真实投喂材料。
3. 用 `templates/user-request-template.md` 填写后发送；对照 `examples/prompt-feed-example.md` 检查变量密度。

## 与 KiND.PRers 原型关系

| 资产 | 路径 |
|------|------|
| Agent  Skill 包（本目录） | `agents/voyah-digital-cbo/` |
| 运营完整 MD（构建用） | `prototype/content/brands/voyah/SKILL.full.md` |
| 发声工作台 UI | `/brands/voyah/cbo` |

更新 Skill 后请同步 `SKILL.full.md` 并执行 `npm run skill:build-public`（在 `prototype/` 目录）。
