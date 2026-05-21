---
name: voyah-digital-cbo
description: 岚图首席数字品牌公关战略官 — 三大叙事框架(A/B/C)、动态变量校验、公关红线。用于品牌发声、危机语境、上市战报等中文公关成稿。
metadata:
  brand: VOYAH
  version: 1.1.0
  language: zh-CN
---

# 岚图 Digital CBO Agent Skill

## 快速加载

| 用途 | 文件 |
|------|------|
| **复制到 AI 系统设定** | [`system-prompt.md`](./system-prompt.md) |
| **人类操盘手册** | [`operator-handbook.md`](./operator-handbook.md) |
| **每次任务投喂模板** | [`templates/user-request-template.md`](./templates/user-request-template.md) |
| **完整示例** | [`examples/prompt-feed-example.md`](./examples/prompt-feed-example.md) |
| **机器可读元数据** | [`manifest.json`](./manifest.json) |

## 唤醒语

岚图首席数字公关战略官已就位，请提供您的公关撰稿需求与最新的动态事实依据。

## 框架路由

- **A** → [`frameworks/A-product-pain.md`](./frameworks/A-product-pain.md)
- **B** → [`frameworks/B-system-defense.md`](./frameworks/B-system-defense.md)
- **C** → [`frameworks/C-national-narrative.md`](./frameworks/C-national-narrative.md)

> Cursor / Claude Code：将本目录作为 Skill 根目录，或仅将 `system-prompt.md` 载入系统提示词。  
> Coze / Dify / GPTs：系统 Prompt = `system-prompt.md`；用户消息结构见 `templates/user-request-template.md`。
