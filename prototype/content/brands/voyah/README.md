# VOYAH (岚图) Brand Skill Assets

**Agent 调用包（推荐）**：[`../../../agents/voyah-digital-cbo/`](../../../agents/voyah-digital-cbo/) — `system-prompt.md` · `manifest.json` · 模板与示例

| File | Purpose |
|------|---------|
| `SKILL.full.md` | Complete operator skill (synced from agent pack) |
| `../../src/content/brands/voyah/skill.full.ts` | Structured full document (TypeScript, not bundled in public UI) |
| `skill.public.b64` | Base64 encrypted payload for frontend |
| `../../src/content/brands/voyah/skill.public.json` | Redacted structure + masked prompt (UI safe) |

Regenerate public/encrypted from full MD:

```bash
npm run skill:build-public
```

Frontend routes:
- `/brands/voyah` — tabs: Overview · Experts · Methodology · Skill Agent
- `/brands/voyah/cbo` — **岚图品牌发声数字员工** (frameworks A/B/C, TableAI API; key via **TableAI API 配置**，联系管理员获取)
