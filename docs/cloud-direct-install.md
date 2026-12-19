# 云端直装（PC 关机也能调多端本体）

不要折腾远程唤醒：内网无旁路常驻主机时，关机/睡眠后 Tailscale 会离线。
改用云端直装：把五后端直接装进云端 Linux 环境，手机 24 小时照调；
只有读写 PC 硬盘独有文件/操作 Windows 桌面窗口才受开机状态限制。

## 步骤
1. PC 开机时把两个文件拉到云端 ~/.local/bin/：
   - ai-run-linux.py → 存为 ~/.local/bin/ai-run，chmod +x
   - setup-muse-cloud.sh → 运行它装 Linux 版 agy、codex、chatgpt-dot-cli
     （官方安装器；dot-cli 钉 commit 版本）
2. 无浏览器登录（各一次）：
   - `agy login --no-browser`：把链接发主人，授权码回传填入
   - `codex login --device-auth`：独立设备码登录，不拷贝 PC 的 auth.json（防双端互踢）
3. 跑云端 `ai-run status` 确认五后端全绿；以后默认走云端 ai-run，
   只有改 PC 本地文件时再连 PC 本体。

## 选路
云端本体（默认）> PC 本体（本地文件/桌面）> 云端等价兜底（scripts/ai-run-cloud.py）。
走哪条明说，不冒充。
