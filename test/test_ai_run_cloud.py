import base64, importlib.util, pathlib, unittest
from unittest.mock import patch

SPEC = importlib.util.spec_from_file_location(
    "ai_run_cloud",
    pathlib.Path(__file__).resolve().parent.parent / "scripts" / "ai-run-cloud.py",
)
mod = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(mod)


class ParseArgs(unittest.TestCase):
    def test_plain_text_prompt(self):
        self.assertEqual(mod.parse_args(["gemini", "hello", "world"]), ("gemini", "hello world"))

    def test_b64_prompt(self):
        b64 = base64.b64encode("你好五端".encode()).decode()
        self.assertEqual(mod.parse_args(["codex", "--prompt-b64", b64]), ("codex", "你好五端"))

    def test_bad_b64_raises_not_crashes(self):
        with self.assertRaises(ValueError):
            mod.parse_args(["gemini", "--prompt-b64", "!!!not-base64!!!"])

    def test_missing_b64_value_raises(self):
        with self.assertRaises(ValueError):
            mod.parse_args(["gemini", "--prompt-b64"])

    def test_no_args_raises(self):
        with self.assertRaises(ValueError):
            mod.parse_args([])


class BuildCommand(unittest.TestCase):
    def test_each_backend(self):
        for sub in ("status", "agy", "codex", "chatgpt", "dot", "gemini"):
            built = mod.build_command(sub, "p", home="/home/x")
            self.assertIsNotNone(built, sub)
            cmd, timeout = built
            self.assertEqual(cmd[0], "python3")
            self.assertGreater(timeout, 0)

    def test_unknown_is_none(self):
        self.assertIsNone(mod.build_command("nope", "p"))


class Main(unittest.TestCase):
    def test_bad_b64_returns_2(self):
        self.assertEqual(mod.main(["gemini", "--prompt-b64", "@@@"]), 2)

    def test_unknown_returns_2(self):
        self.assertEqual(mod.main(["nope"]), 2)

    def test_gemini_dispatch_mocked(self):
        with patch.object(mod, "run", return_value=(0, "answer", "")) as run:
            self.assertEqual(mod.main(["gemini", "hi"]), 0)
            self.assertIn("gemini.py", run.call_args[0][0][1])

    def test_gpt_overload_falls_back(self):
        with patch.object(mod, "run", side_effect=[(1, "", "overloaded"), (0, "carbon answer", "")]) as run:
            self.assertEqual(mod.main(["codex", "hi"]), 0)
            self.assertEqual(run.call_count, 2)
            self.assertIn("gemini.py", run.call_args[0][0][1])


if __name__ == "__main__":
    unittest.main()
