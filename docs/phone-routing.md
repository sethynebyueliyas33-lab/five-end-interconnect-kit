# 手机直调五端

| 入口 | 怎么调 | PC 关机 |
|---|---|---|
| Muse App | 直接下令「用 ai-run 的 codex/agy/gemini/dot 干 X」，主控选路 | 云端版兜底 |
| 微信 AI 助手 | 私聊点名模型/后端，必真调不冒充 | 云端版兜底 |
| 手机 ChatGPT/dot | 「用 Gemini/ai-run 算：…」异步委派，结果回填 | 云端版兜底 |
| Gemini App | @MCP连接器 查记忆/技能/下指令 | 不受影响 |
| Windows 五后端本体 | 经上面任一入口转调 | 本体不可达，明说走云端版 |

云端版映射（scripts/ai-run-cloud.py）：
agy→Gemini carbon 并列端；codex/chatgpt→GPT 主力（overloaded 自动降级 carbon）；
dot→桥队列异步；gemini→Gemini API。走哪条路必须明说，不冒充本体。
