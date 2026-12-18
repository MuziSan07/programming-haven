#!/usr/bin/env bash
# Nightly database and uploads backup, keeps 14 days. Installed as a cron job for the dev user.
set -euo pipefail
cd "$(dirname "$0")"
dest="$HOME/backups"; mkdir -p "$dest"; chmod 700 "$dest"
stamp="$(date -u +%Y-%m-%d_%H%M)"
docker compose -f docker-compose.prod.yml exec -T db pg_dump -U haven -d haven --clean --if-exists | gzip > "$dest/db_$stamp.sql.gz"
docker compose -f docker-compose.prod.yml exec -T backend tar -C /data -cz uploads > "$dest/uploads_$stamp.tar.gz"
find "$dest" -type f -mtime +14 -delete
echo "backup ok: $stamp"
