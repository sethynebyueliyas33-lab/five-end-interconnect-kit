# Five-End Interconnect Kit（五端互联套件）

把 Muse、微信 AI 助手、ChatGPT/dot、Gemini、Windows 本地五后端（Antigravity/Codex/ChatGPT/Dot/Gemini）
接成一个互通系统：手机上就能调用每一端，电脑关机走云端兜底，每日自动化维护自检自修。
通用版：不含任何个人账号、密钥、IP，照着从零搭即可。

## 架构
```
手机 ─┬─ Muse App ──► 主控（调度/隐私筛查/选路）
      ├─ 微信 AI 助手 ─► 云端 agent（点名真调）
      ├─ ChatGPT/dot ─► 委派队列 ─► 执行器 ─► 结果回填+事件唤醒
      ├─ Gemini App ──► MCP 连接器（记忆/技能/下指令）
      └─ Windows ai-run 五后端（PC 在线本体 / 关机云端版兜底）
```

## 从零开始（路径全表见 docs/paths-from-zero.md）
1. 云端四端先通：Muse 主控 + 微信云端 agent + ChatGPT 插件桥 + Gemini API/应用连接器
2. Windows 装五后端并封装统一命令 ai-run（docs/windows-ai-run.md）
3. 手机入口逐条验（docs/phone-routing.md）
4. 云端版兜底 scripts/ai-run-cloud.py（PC 关机照调）
5. 每日自动化维护 templates/daily-maintenance.md（贴进你的定时任务）

## 铁律
- 点名必真调，不冒充；走哪条路明说（本体/云端兜底）
- 密钥只进安全凭据库，不进聊天/代码/仓库
- 改文件、给他人发消息前确认范围
- 多快好省：能降级不硬等，消耗设熔断

## 语言构成（按组件选，不单一）
| 组件 | 语言 | 为什么 |
|---|---|---|
| 云端兜底调度 scripts/ai-run-cloud.py | Python | 脚本生态、快速路由 |
| 健康探针 src/health.ts | TypeScript | Web/API 探活、类型安全 |
| 委派队列 db/delegation-queue.sql | SQL | 原子认领、防重复执行 |
| 安装胶水 install.sh | Shell | 环境检查 |
| 维护模板/文档 | Markdown | 人读、贴进定时任务 |
CI 见 .github/workflows/ci.yml（TS 探针 + Python 编译 + Shell 语法）。

## 云端直装（新增）
五后端本体装进云端 Linux，PC 关机手机照调，见 docs/cloud-direct-install.md。
