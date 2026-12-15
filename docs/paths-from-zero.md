# 所有路径从零开始

## A. 云端四端
1. Muse 主控：建自定义连接器接 Gemini API（key 进安全凭据库，header 注入，host 锁定）
   - 模型链：deep/code/long/multimodal = carbon→neon→hydrogen→flash-lite；fast = flash-lite 链
   - 隐私筛查：身份证/银行卡/手机号/邮箱/key/密码命中即拦，逐次授权才放行
   - 用量熔断：月估算上限到顶降回免费档；已停用模型硬拦截（防自动路由到付费）
2. 微信云端 AI 助手：云服务器常驻 agent + 大模型脑 + 人设/记忆注入；点名其他模型必真调
3. ChatGPT/dot 桥：MCP 插件（记忆+控制工具合并一个连接器，平台按域名限一个）
   - 委派制：dot 下指令→确定性执行器轮询认领→真执行→结果带 status 回填→事件唤醒
   - 事件订阅约 7 天到期，维护任务提前续订
4. Gemini 应用端：网页版添加 MCP 连接器（App 内不能添加，手机浏览器打开添加页）
   - 新对话需 @ 连接器一次挂载工具；常驻对话置顶免 @

## B. Windows 五后端 ai-run
见 windows-ai-run.md。统一命令 + Base64 传中文 + 桌面会话跑（后台会话读不到登录凭据）。

## C. 手机直调
见 phone-routing.md。五入口逐条验，关机走云端版。

## D. 自动化维护
templates/daily-maintenance.md：每日一轮，五端状态+兜底探针+订阅续订+消耗熔断，
自修优先，修不了报卡点，报告一句话。
