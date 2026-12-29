#!/usr/bin/env bash
# Starts the database, the back end and the front end for local development.
# Stop everything except the database with Ctrl+C.
set -euo pipefail
cd "$(dirname "$0")"

echo "Starting the database..."
docker compose up -d --wait

echo "Preparing the back end..."
(
  cd backend
  dotnet tool restore
  dotnet restore
  dotnet ef database update --project ProjectManager.Api
)

echo "Preparing the front end..."
npm --prefix frontend install

dotnet run --project backend/ProjectManager.Api --launch-profile http &
back_end=$!
npm --prefix frontend run dev &
front_end=$!

stop() {
  trap - EXIT INT TERM
  kill "$back_end" "$front_end" 2>/dev/null || true
  wait
}
trap stop EXIT INT TERM

# Stop both as soon as one of them stops, so a crash doesn't go unnoticed
while kill -0 "$back_end" 2>/dev/null && kill -0 "$front_end" 2>/dev/null; do
  sleep 1
done
