#!/usr/bin/env python3
"""LevelUp local server.

A dependency-free local server so localStorage works reliably over http://
instead of the file:// protocol.

Usage:
    python server.py                 # http://127.0.0.1:4173 (opens browser)
    python server.py --port 8080
    python server.py --no-open
"""

from __future__ import annotations

import argparse
import os
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent


class LevelUpHandler(SimpleHTTPRequestHandler):
    server_version = "LevelUpLocal/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self) -> None:  # noqa: N802 (http.server API)
        self._serve_spa()

    def do_HEAD(self) -> None:  # noqa: N802 (http.server API)
        self._serve_spa()

    def _serve_spa(self) -> None:
        path = urlsplit(self.path).path
        decoded = unquote(path)
        requested = (ROOT / decoded.lstrip("/")).resolve()

        try:
            requested.relative_to(ROOT)
        except ValueError:
            self.send_error(403, "Forbidden")
            return

        # Single Page Application fallback: unknown routes get index.html.
        if not requested.exists() or requested.is_dir():
            index = ROOT / "index.html"
            if requested.is_dir() and (requested / "index.html").exists():
                self.path = decoded.rstrip("/") + "/index.html"
            elif not requested.exists() and Path(decoded).suffix:
                self.send_error(404, "File not found")
                return
            else:
                self.path = "/index.html"
            if not index.exists():
                self.send_error(500, "index.html is missing")
                return

        super().do_GET() if self.command == "GET" else super().do_HEAD()

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def log_message(self, fmt: str, *args) -> None:
        sys.stdout.write("  %s  %s\n" % (self.address_string(), fmt % args))


def open_browser(url: str) -> None:
    threading.Timer(0.7, lambda: webbrowser.open(url)).start()


def main() -> int:
    parser = argparse.ArgumentParser(description="Serve LevelUp on a local HTTP server.")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "4173")))
    parser.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"))
    parser.add_argument("--no-open", action="store_true", help="Do not open a browser automatically.")
    args = parser.parse_args()

    if not (ROOT / "index.html").exists():
        print("index.html tidak ditemukan di folder ini.")
        return 1

    try:
        server = ThreadingHTTPServer((args.host, args.port), LevelUpHandler)
    except OSError as error:
        print(f"Tidak bisa membuka port {args.port}: {error}")
        print("Coba port lain: python server.py --port 8080")
        return 1

    url = f"http://{args.host}:{args.port}"
    print("")
    print("  LEVELUP // LOCAL SERVER")
    print("  -----------------------")
    print(f"  Aplikasi : {url}")
    print("  Storage  : localStorage aktif via http://")
    print("  Berhenti : Ctrl + C")
    print("")

    if not args.no_open:
        open_browser(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Server dihentikan. Progres tersimpan di browser.\n")
    finally:
        server.server_close()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
