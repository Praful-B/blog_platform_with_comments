#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

if ! command -v pnpm >/dev/null 2>&1; then
  echo "pnpm is required but not installed. Install pnpm and try again."
  exit 1
fi

if [ ! -d "node_modules" ] || [ ! -d "client/node_modules" ] || [ ! -d "server/node_modules" ]; then
  echo "Installing dependencies..."
  pnpm install
fi

echo "Starting backend and frontend..."

pnpm --dir server dev > server.log 2>&1 &
SERVER_PID=$!

echo "Backend started with PID $SERVER_PID (log: server.log)"

pnpm --dir client dev > client.log 2>&1 &
CLIENT_PID=$!

echo "Frontend started with PID $CLIENT_PID (log: client.log)"

echo
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:4000"

echo
trap 'echo "Stopping services..."; kill "$SERVER_PID" "$CLIENT_PID" 2>/dev/null || true; exit' INT TERM EXIT

wait "$SERVER_PID" "$CLIENT_PID"
