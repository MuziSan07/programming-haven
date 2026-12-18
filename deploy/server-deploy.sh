#!/usr/bin/env bash
# Runs on the server: switch to the given image tag, start the stack and wait until it is healthy.
# Usage: ./server-deploy.sh <image-tag>
set -euo pipefail
cd "$(dirname "$0")"
tag="${1:?image tag required}"
compose="docker compose -f docker-compose.prod.yml"

grep -q '^IMAGE_TAG=' .env && sed -i "s/^IMAGE_TAG=.*/IMAGE_TAG=$tag/" .env || echo "IMAGE_TAG=$tag" >> .env
$compose pull --quiet backend frontend
$compose up -d --remove-orphans

for i in $(seq 1 40); do
  status="$(docker inspect -f '{{.State.Health.Status}}' "$($compose ps -q backend)" 2>/dev/null || true)"
  [ "$status" = healthy ] && break
  sleep 3
done
[ "$status" = healthy ] || { $compose logs --tail 80 backend; echo "backend did not become healthy"; exit 1; }

$compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || true
docker image prune -f >/dev/null
# Nightly backup at 03:30 UTC (the first deploy has no crontab yet, so tolerate an empty one)
chmod +x backup.sh
mkdir -p "$HOME/backups" && chmod 700 "$HOME/backups"
{ crontab -l 2>/dev/null | grep -v 'haven/backup.sh' || true; echo "30 3 * * * $PWD/backup.sh >> $HOME/backups/backup.log 2>&1"; } | crontab -
echo "deployed $tag"
