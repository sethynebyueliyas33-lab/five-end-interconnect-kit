# Multi-End Interconnect Kit（多端互通套件）

仓库名保留 five-end-interconnect-kit（历史名，不改名断链接），内容早已不是五端：
2026-12-20 现行口径是**多端互通**——Muse 主控、微信 AI 助手（KK）、ChatGPT/dot、
Gemini、Windows ai-run 五后端（Antigravity/Codex/ChatGPT/Dot/Gemini）+ 云端兜底、
Cue、抖音混剪发布端、Grok、Telegram、WhatsApp、Cursor、视频号发布端、ChatCut 视频工具端，
Keenable AI 搜索端，
Altare 已搁置（机主决定不搞，不催验证/部署，不报已上线）。手机上就能调用每一端，电脑关机走云端兜底，
每日自动化维护自检自修。最新全端状态表见 docs/multi-end-status-20261219.md，
逐包增量见 docs/all-ends-sync-*.md（已同步到第 104 包）。
通用版：不含任何个人账号、密钥、IP，照着从零搭即可。

## 架构
```
手机 ─┬─ Muse App ──► 主控（调度/隐私筛查/选路）
      ├─ 微信 AI 助手 ─► 云端 agent（点名真调）
      ├─ ChatGPT/dot ─► 委派队列 ─► 执行器 ─► 结果回填+事件唤醒
      ├─ Gemini App ──► MCP 连接器（记忆/技能/下指令）
      ├─ Windows ai-run 五后端（PC 在线本体 / 关机云端版兜底）
      ├─ Cue ─────────► PPT/生图端（账号暂停申诉中，PPT 暂由主控接）
      ├─ 抖音混剪号 ───► 发布/评论/@/私信互动 + 强相关养号，数据回传复盘
      ├─ Grok ─────────► CLI + App MCP 反向桥，X 实时搜索强项
      ├─ Telegram ─────► 个人号全功能 + 平台快搜（Bot 通道单独验活）
      ├─ WhatsApp ─────► 第九端，已入多端调度台
      ├─ Cursor ───────► CLI 已装未登录，先放着（续接走 API key 安全入口）
      ├─ 视频号 ───────► 发布端，存量混剪逐条补发验回
      ├─ ChatCut ──────► hosted MCP 已授权真调验通，扣费生成/导出先报价后授权
      ├─ Keenable ─────► AI 搜索端，无 key 版真搜通，带 key 版待出口恢复复验
      └─ Altare ───────► 已搁置，未部署，机主不重新开口不催
```

## 从零开始（路径全表见 docs/paths-from-zero.md）
1. 云端四端先通：Muse 主控 + 微信云端 agent + ChatGPT 插件桥 + Gemini API/应用连接器
2. Windows 装五后端并封装统一命令 ai-run（docs/windows-ai-run.md）
3. 手机入口逐条验（docs/phone-routing.md）
4. 云端版兜底 scripts/ai-run-cloud.py（PC 关机照调）
5. Cue 端：官方 API 主桥 + 反向桥轮询（docs/cue-sixth-end.md，含暂停现状）
6. 抖音发布端：定岗、账号改造、发布与监听（docs/douyin-kiki-mixcut.md）
7. Grok / Telegram 端：docs/grok-telegram-ends.md
8. 其余端（WhatsApp/Cursor/视频号/Altare）与全端状态：docs/multi-end-status-20261219.md
9. 每日自动化维护 templates/daily-maintenance.md（贴进你的定时任务）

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

## ai-run-cloud.py 要不要 TS 化（评估结论：不迁）
它只是 subprocess 路由胶水：解析参数、拼命令、调子进程、失败降级。被调的
model-router / Gemini 连接器 / 桥脚本本身都是 Python 入口，迁 TS 只多一层
Node 运行时依赖、零类型收益（入参出参都是字符串），还丢 Python 快速改路由的
便利。已抽 parse_args/build_command 可测函数并补 unittest（mock 子进程）。
真正的 Web/API 面（健康探针）已是 TypeScript；哪天它长出 HTTP 服务或长连接
状态，再迁不迟。

探针重试：5xx/网络错误默认重试 2 次指数退避，4xx 不重试，结果带 attempts；
FIVE_END_PROBE_RETRIES / FIVE_END_PROBE_BACKOFF_MS 可调。

## 本地验证（typecheck 已补齐）
健康探针是 TypeScript，类型检查需要先装 devDependencies（typescript +
@types/node，版本由 package-lock.json 锁定）：
```bash
npm ci            # 或 npm install
npm run typecheck # tsc --noEmit，strict，覆盖 src + test
npm test          # node --test，探针单测 7 例
npm run test:py   # ai-run-cloud.py unittest
npm run health    # 无探针时 rc=0；FIVE_END_PROBES=name=url,... 配置探针
```
实测（2026-12-15）：typecheck rc=0、单测 7/7、Python unittest 全过。
CI（.github/workflows/ci.yml）已于 2026-12-15 经 GitHub 网页端上传新版并跑绿：
npm ci --ignore-scripts + typecheck + 单测 + Python unittest + 探针冒烟 +
Python 编译 + Shell 语法 + 密钥形态扫描（permissions contents:read、
并发取消旧跑）。

## 云端直装
五后端本体装进云端 Linux，PC 关机手机照调，见 docs/cloud-direct-install.md。

## Cue 端（2026-12-15 新增，2026-12-16 起暂停）
Cue 专责 PPT 与 GPT 生图：任意端收到 PPT 活主控直接调用；用户在 Cue 发话
经反向桥自动转回主控。2026-12-16 账户被暂停、API 403、桥已断，申诉中；
PPT 活暂由主控自己接，解封后监听降频再开，不再高频轮询。见 docs/cue-sixth-end.md。

## 抖音端（2026-12-15 新增）
抖音混剪账号作为发布与互动端接入：定岗、账号改造、发布、监听、保活与跨端路由，
见 docs/douyin-kiki-mixcut.md。现状：云端登录活、作品持续更新；本地自动发通道
登录验不过（卡加载/软拦截），养号只刷混剪强相关、撞拦截停手冷却。

## Grok / Telegram / WhatsApp / Cursor / 视频号 / ChatCut / Keenable / Altare
Grok CLI+App 双向通（Bot 付费墙未开）；Telegram 个人号通、快搜为搜索入口；
WhatsApp 第九端入调度台；Cursor CLI 已装未登录先放；视频号存量补发进行中；
ChatCut hosted MCP 已授权真调验通（扣费类先报价后授权，调度台主岛待加）；Keenable AI 搜索端无 key 版真搜通、路由已写入技能全聊天可用，带 key 版待复验；Altare 已搁置未部署。逐端状态与分工见 docs/multi-end-status-20261219.md。
