# Windows ai-run 五后端

装：Antigravity (agy)、Codex (codex)、ChatGPT、Dot (chatgpt-dot-cli)、Gemini (gemini)。
封装统一命令 ai-run（Python 脚本 + .cmd 入口，放 %USERPROFILE%\.local\bin）。

## 调用规范
先 `ai-run status` 确认 5 后端 ready。
中文指令防乱码：Linux 侧 Base64 后传 `--prompt-b64 "$B64"`。
- 工程开发：`ai-run agy --dir "项目路径" --prompt-b64 "$B64"`
- 代码推理/修改：`ai-run codex --dir "项目路径" --mode rw --prompt-b64 "$B64"`
- 问答联网：`ai-run chatgpt --prompt-b64 "$B64"`（语音/Canvas/GPTs/生图走桌面 App 自动化）
- Dot：`ai-run dot summary --no-activity` / `dot messages --limit 10` / `dot send --prompt-b64 "$B64"`
- Gemini：`ai-run gemini --prompt-b64 "$B64"`
改文件或给 Dot 发消息前确认范围。

## 坑（实测）
- SSH 进 Windows 的 PATH 是裸的：ai-run 和 python 都要用全路径
- 必须在桌面会话跑：后台/SSH session 0 读不到 agy 登录凭据，会误报未登录
- agy 先 `agy.exe login` 用 Google 账号授权，Gemini 路随之通
- 远程通道：Tailscale 直连或经云服务器 relay 转发 SSH 端口
