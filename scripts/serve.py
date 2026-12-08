"""Serve the static export in out/ the way GitHub Pages will.

`python3 -m http.server` keeps only 5 pending connections, so a page that asks
for ~25 files at once gets connection resets and never hydrates. This is the
same standard-library server with a deeper queue, and it answers unknown paths
with out/404.html like Pages does.

Usage: python3 scripts/serve.py [port]   (default 3000)
"""

import argparse
import functools
import http.server
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "out"
PENDING_CONNECTIONS = 128


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = PENDING_CONNECTIONS


class Handler(http.server.SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        not_found_page = ROOT / "404.html"
        if code != 404 or not not_found_page.exists():
            super().send_error(code, message, explain)
            return
        body = not_found_page.read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("port", nargs="?", type=int, default=3000)
    port = parser.parse_args().port
    if not ROOT.is_dir():
        raise SystemExit(f"{ROOT} does not exist. Run `pnpm build` first.")
    handler = functools.partial(Handler, directory=str(ROOT))
    with Server(("127.0.0.1", port), handler) as server:
        print(f"Serving {ROOT} at http://127.0.0.1:{port}", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
