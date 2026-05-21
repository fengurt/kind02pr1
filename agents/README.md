# KiND02-PR Agent Skills

可独立挂载到 Cursor、Coze、Dify、GPTs、Kimi、文心等平台的 Agent Skill 包。

| Skill ID | 目录 | 说明 |
|----------|------|------|
| `voyah-digital-cbo` | [`voyah-digital-cbo/`](./voyah-digital-cbo/) | 岚图首席数字品牌公关战略官 |

## 挂载方式

1. **整包引用**：将对应子目录加入 Agent 的 Skills / Knowledge 根路径。
2. **仅系统提示词**：复制 `system-prompt.md` 到平台的 System Prompt 栏。
3. **结构化调用**：读取 `manifest.json` 中的 `requiredInputs` 与 `frameworks` 构建表单或工作流节点。

Web 原型内嵌路径：`/brands/voyah/cbo`（发声工作台）· `/brands/voyah?tab=skill`（脱敏 Skill 视图）。
