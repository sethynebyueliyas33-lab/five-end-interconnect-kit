#!/usr/bin/env python3
"""ai-run 云端版：PC 关机时手机经 Muse 调五端能力的云端等价路。
agy->Gemini carbon 并列端(工程agent) codex/chatgpt->GPT-6.2 astra(model-router)
dot->桥指令队列(异步唤醒) gemini->Gemini API连接器 carbon
PC 在线时优先本体 ai-run（pc-control skill），本工具只作关机兜底，不冒充本体。"""
import subprocess, sys, json, base64
import os
HOME=os.environ.get("FIVE_END_HOME", os.path.expanduser("~"))
def run(cmd, timeout=300):
    p=subprocess.run(cmd,capture_output=True,text=True,timeout=timeout)
    return p.returncode,p.stdout.strip(),p.stderr.strip()
def main():
    if len(sys.argv)<2: print("usage: ai-run-cloud.py status|agy|codex|chatgpt|dot|gemini [--prompt-b64 B64|text]"); return 2
    sub=sys.argv[1]; rest=sys.argv[2:]
    prompt=""
    if "--prompt-b64" in rest:
        prompt=base64.b64decode(rest[rest.index("--prompt-b64")+1]).decode()
    elif rest: prompt=" ".join(rest)
    if sub=="status":
        rc,out,err=run(["python3",f"{HOME}/workspace/custom-skills/model-router/scripts/ask.py","health"],120)
        print(json.dumps({"cloud_backends":{"agy":"gemini-carbon-agent","codex":"gpt-6.2-astra","chatgpt":"gpt-6.2-astra","dot":"bridge-queue","gemini":"gemini-api-carbon"},"gpt_health_rc":rc,"gpt_health":out[:200]},ensure_ascii=False)); return 0
    if sub in ("codex","chatgpt"):
        rc,out,err=run(["python3",f"{HOME}/workspace/custom-skills/model-router/scripts/ask.py","gpt",prompt])
        if rc!=0 or '"ok": false' in out:  # GPT overloaded 自动降级 Gemini carbon，不等
            rc2,out2,err2=run(["python3",f"{HOME}/workspace/custom-connectors/custom.gemini/bin/gemini.py","chat","--task","deep",prompt])
            print("[GPT overloaded,降级Gemini carbon]\n"+(out2 or err2)); return rc2
        print(out or err); return rc
    if sub=="gemini":
        rc,out,err=run(["python3",f"{HOME}/workspace/custom-connectors/custom.gemini/bin/gemini.py","chat","--task","deep",prompt])
        print(out or err); return rc
    if sub=="agy":
        rc,out,err=run(["python3",f"{HOME}/workspace/custom-connectors/custom.gemini/bin/gemini_agent.py",prompt])
        print(out or err); return rc
    if sub=="dot":
        rc,out,err=run(["python3",f"{HOME}/workspace/chatgpt-kiki-bridge/sync/emit_dot_event.py","--help"],60)
        print(json.dumps({"dot":"bridge async","note":"经 kiki_command 队列委派 dot，异步回","emit_help_rc":rc},ensure_ascii=False)); return 0
    print("unknown",sub); return 2
if __name__=="__main__": sys.exit(main())
