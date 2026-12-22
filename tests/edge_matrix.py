"""Package and verify the build before running the acceptance suite in Edge."""
from functools import partial
from hashlib import sha256
from html import escape
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from subprocess import run
import sys
from tempfile import TemporaryDirectory
from threading import Thread
from zipfile import ZIP_DEFLATED, ZipFile


root = Path(__file__).resolve().parents[1]
output = root / "edge-report"
output.mkdir(exist_ok=True)
archive = output / "FTTH-Customer-Training-Lab.zip"
with ZipFile(archive, "w", compression=ZIP_DEFLATED) as zipped:
    for path in sorted(root.rglob("*")):
        relative = path.relative_to(root)
        if path.is_file() and (relative.as_posix() == "index.html" or relative.parts[0] in {"assets", "tools"}):
            zipped.write(path, relative.as_posix())

digest = sha256(archive.read_bytes()).hexdigest()
checksum = output / "SHA256SUMS"
checksum.write_text(f"{digest}  {archive.name}\n", encoding="utf-8")
if sha256(archive.read_bytes()).hexdigest() != checksum.read_text().split()[0]:
    raise RuntimeError("ZIP SHA-256 mismatch")


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


with TemporaryDirectory() as tmp, ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(root))) as server:
    extracted = Path(tmp)
    with ZipFile(archive) as zipped:
        if zipped.testzip() is not None:
            raise RuntimeError("ZIP integrity check failed")
        zipped.extractall(extracted)
    if (extracted / "index.html").read_bytes() != (root / "index.html").read_bytes():
        raise RuntimeError("Extracted entry point does not match the checked-out commit")
    Thread(target=server.serve_forever, daemon=True).start()
    suite = root / "tests" / "acceptance.py"
    targets = {
        "http": f"http://127.0.0.1:{server.server_port}/",
        "file": (root / "index.html").as_uri(),
        "offline": (extracted / "index.html").as_uri(),
    }
    results = []
    for mode, url in targets.items():
        cmd = [sys.executable, str(suite), "--channel", "msedge", "--url", url,
               "--screenshot", str(output / (mode + ".png"))]
        result = run(cmd, capture_output=True, text=True, encoding="utf-8", env={**os.environ, "PYTHONUTF8": "1"})
        log = result.stdout + result.stderr
        (output / (mode + ".log")).write_text(log, encoding="utf-8")
        results.append({"mode": mode, "passed": not result.returncode, "exit_code": result.returncode})
        print(mode, result.returncode, flush=True)

    def row(result):
        mode = escape(result["mode"])
        label = "PASS" if result["passed"] else "FAIL"
        return f"<li>{mode} · {label} · <a href='{mode}.log'>log</a></li>"

    report = {"browser": "Microsoft Edge Stable (Playwright msedge)", "sha256": digest, "results": results}
    (output / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    (output / "report.html").write_text(
        "<!doctype html><meta charset='utf-8'><title>Microsoft Edge acceptance</title>"
        "<h1>Microsoft Edge acceptance</h1><ul>" + "".join(map(row, results)) + "</ul>", encoding="utf-8"
    )
    raise SystemExit(0 if all(result["passed"] for result in results) else 1)
