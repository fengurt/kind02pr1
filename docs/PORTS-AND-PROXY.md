# 端口与 /api 代理 — 避免误连错误服务

## 问题现象

前端请求 `/api/llm/...` 返回 **HTTP 400** 或 HTML，并非 TableAI 拒绝，而是 **Vite 把 `/api` 代理到了错误端口**（例如 macOS 上 8080 常被 R/IDE 占用）。

## 设计原则

| 环境 | 前端如何访问 API | 端口配置 |
|------|------------------|----------|
| 本地 dev | Vite 代理 `/api` → `VITE_API_PROXY` | `.env`: `API_PORT`, `WEB_PORT`, `VITE_API_PROXY` |
| Docker 生产 | 同域静态 + API 同一容器 | 容器内 `PORT=8080`，宿主机 `HOST_PORT` |

**单一事实来源**：仓库根目录 `.env`（从 `deploy/env.example` 复制）。不要只在 `vite.config` 或脚本里各写一套端口。

## 服务身份契约

KiND API 的 `GET /api/health` 必须返回：

```json
{ "ok": true, "service": "kind-prers", "serviceId": "kind-prers", "schemaVersion": 1 }
```

所有 `/api` 响应带响应头：`X-Kind-Prers-Service: kind-prers`。

客户端/脚本用 **JSON 身份** 判断代理是否指对本服务，不能只看「端口有进程在监听」。

## 自查命令

```bash
cp deploy/env.example .env   # 首次
./scripts/check-stack.sh     # 端口占用 + health 身份 +（可选）Vite 代理 + LLM 路由
```

启动开发时 `dev-all.sh` 会在就绪后自动校验直连 API 与经 Vite 的 `/api/health`。

## 端口建议

- **本地 API**：默认 `8787`（`API_PORT`），避免 `8080`
- **本地 Web**：`5173`（`WEB_PORT`）
- **Docker 宿主机映射**：`HOST_PORT=8080` → 容器内 8080；浏览器访问同一 URL，无需 Vite 代理

改端口后务必同时改：

1. `API_PORT`
2. `VITE_API_PROXY=http://127.0.0.1:<API_PORT>`
3. 重启 API 与 Vite

## 前端防护

岚图 CBO 工作台挂载时会调用 `assertKindPrersApi()`；代理错误时在页面顶部显示明确提示（含 `check-stack.sh`）。

## 类似问题排查清单

- [ ] `./scripts/check-stack.sh` 全部通过
- [ ] `curl -s http://127.0.0.1:$API_PORT/api/health | jq .service` → `kind-prers`
- [ ] `curl -sI http://127.0.0.1:$API_PORT/api/health | grep -i x-kind-prers`
- [ ] 经 Web：`curl -s http://127.0.0.1:$WEB_PORT/api/health` 同样为 `kind-prers`
- [ ] `lsof -nP -iTCP:$API_PORT -sTCP:LISTEN` 进程为 node/tsx，而非 R/Java 等
- [ ] `.env` 中 `VITE_API_PROXY` 与 `API_PORT` 一致
