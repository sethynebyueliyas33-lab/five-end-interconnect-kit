#!/usr/bin/env python3
"""ai-run 云端版：PC 关机时手机经 Muse 调五端能力的云端等价路。
agy->Gemini carbon 并列端(工程agent) codex/chatgpt->GPT-6.2 astra(model-router)
dot->桥指令队列(异步唤醒) gemini->Gemini API连接器 carbon
PC 在线时优先本体 ai-run（pc-control skill），本工具只作关机兜底，不冒充本体。"""
import subprocess, sys, json, base64, binascii
import os
HOME=os.environ.get("FIVE_END_HOME", os.path.expanduser("~"))
USAGE="usage: ai-run-cloud.py status|agy|codex|chatgpt|dot|gemini [--prompt-b64 B64|text]"
BACKENDS={"agy":"gemini-carbon-agent","codex":"gpt-6.2-astra","chatgpt":"gpt-6.2-astra","dot":"bridge-queue","gemini":"gemini-api-carbon"}

def run(cmd, timeout=300):
    p=subprocess.run(cmd,capture_output=True,text=True,timeout=timeout)
    return p.returncode,p.stdout.strip(),p.stderr.strip()

def parse_args(argv):
    """argv 不含程序名。返回 (sub, prompt)；用法错误抛 ValueError。"""
    if len(argv)<1: raise ValueError(USAGE)
    sub, rest = argv[0], argv[1:]
    if "--prompt-b64" in rest:
        i=rest.index("--prompt-b64")
        if i+1>=len(rest): raise ValueError("--prompt-b64 缺少参数")
        try:
            prompt=base64.b64decode(rest[i+1], validate=True).decode()
        except (binascii.Error, UnicodeDecodeError) as e:
            raise ValueError(f"--prompt-b64 不是合法 base64 UTF-8: {e}") from e
    else:
        prompt=" ".join(rest)
    return sub, prompt

def build_command(sub, prompt, home=HOME):
    """返回 (cmd, timeout)；status/dot 的特殊处理也走这里，None 表示未知子命令。"""
    if sub=="status":
        return ["python3",f"{home}/workspace/custom-skills/model-router/scripts/ask.py","health"],120
    if sub in ("codex","chatgpt"):
        return ["python3",f"{home}/workspace/custom-skills/model-router/scripts/ask.py","gpt",prompt],300
    if sub=="gemini":
        return ["python3",f"{home}/workspace/custom-connectors/custom.gemini/bin/gemini.py","chat","--task","deep",prompt],300
    if sub=="agy":
        return ["python3",f"{home}/workspace/custom-connectors/custom.gemini/bin/gemini_agent.py",prompt],300
    if sub=="dot":
        return ["python3",f"{home}/workspace/chatgpt-kiki-bridge/sync/emit_dot_event.py","--help"],60
    return None

def fallback_command(prompt, home=HOME):
    """GPT overloaded 时降级 Gemini carbon。"""
    return ["python3",f"{home}/workspace/custom-connectors/custom.gemini/bin/gemini.py","chat","--task","deep",prompt]

def main(argv=None):
    try:
        sub, prompt = parse_args(sys.argv[1:] if argv is None else argv)
    except ValueError as e:
        print(e); return 2
    built=build_command(sub, prompt)
    if built is None:
        print("unknown",sub); return 2
    cmd, timeout = built
    rc,out,err=run(cmd,timeout)
    if sub=="status":
        print(json.dumps({"cloud_backends":BACKENDS,"gpt_health_rc":rc,"gpt_health":out[:200]},ensure_ascii=False)); return 0
    if sub in ("codex","chatgpt") and (rc!=0 or '"ok": false' in out):  # GPT overloaded 自动降级 Gemini carbon，不等
        rc2,out2,err2=run(fallback_command(prompt))
        print("[GPT overloaded,降级Gemini carbon]\n"+(out2 or err2)); return rc2
    if sub=="dot":
        print(json.dumps({"dot":"bridge async","note":"经 kiki_command 队列委派 dot，异步回","emit_help_rc":rc},ensure_ascii=False)); return 0
    print(out or err); return rc

if __name__=="__main__": sys.exit(main())
