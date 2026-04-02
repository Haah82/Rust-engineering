#!/usr/bin/env python3
"""
Simple HTTP Server for Cubic Equation Solver
Chạy trên port 8080
"""

import http.server
import socketserver
import os
import sys

PORT = 8080

# MIME types for WebAssembly
class WasmHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Set CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        # Correct MIME type for WASM
        if self.path.endswith('.wasm'):
            self.send_header('Content-Type', 'application/wasm')
        # JavaScript module type
        elif self.path.endswith('.js'):
            self.send_header('Content-Type', 'application/javascript')
        super().end_headers()

# Get script directory and change to www
script_dir = os.path.dirname(os.path.abspath(__file__))
www_dir = os.path.join(script_dir, 'www')

if not os.path.exists(www_dir):
    print(f"❌ Error: www directory not found at {www_dir}")
    sys.exit(1)

os.chdir(www_dir)

with socketserver.TCPServer(("", PORT), WasmHandler) as httpd:
    print(f"""
╭─────────────────────────────────────────────────╮
│  🔢 Cubic Equation Solver - WASM Server        │
│                                                  │
│  🌐 Server running at:                          │
│     http://localhost:{PORT}                       │
│                                                  │
│  📁 Serving from: {www_dir:<24} │
│                                                  │
│  Press Ctrl+C to stop the server                │
╰─────────────────────────────────────────────────╯
    """)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n✅ Server stopped successfully!")
        print("👋 Goodbye!\n")
