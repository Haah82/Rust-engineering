#!/bin/bash
# Start local HTTP server for Cubic Equation Solver

echo "╭─────────────────────────────────────────────────╮"
echo "│  🔢 Cubic Equation Solver - WASM Server        │"
echo "│                                                  │"
echo "│  🌐 Server starting...                          │"
echo "╰─────────────────────────────────────────────────╯"
echo ""

cd "$(dirname "$0")/www"

echo "📁 Serving from: $(pwd)"
echo "🌐 URL: http://localhost:8080"
echo ""
echo "Press Ctrl+C to stop the server"
echo "─────────────────────────────────────────────────"
echo ""

python3 -m http.server 8080
