#!/bin/bash
set -euo pipefail

DEPLOY_DIR="/opt/myapp"
cd "$DEPLOY_DIR"

echo "=== MyApp Deploy ==="
echo "$(date '+%Y-%m-%d %H:%M:%S')"

# Start services (migrate() is called inside api on startup)
echo "Starting services..."
docker compose up -d --remove-orphans

echo "=== Deploy complete ==="