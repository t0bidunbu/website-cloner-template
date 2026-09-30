# ~/Projekte/t0bi-shadportfolio/scripts/deploy.sh
#!/usr/bin/env bash
# Deploy the static export (dist/) to t0bi.net on YakreiterVPS.
# Backs up the live docroot first; never deletes server-only paths
# (kontakt/, .private/, .well-known/, welt/, simulation/, robots.txt, security.txt, llms.txt).
set -euo pipefail

HOST="yakreiter-deploy"
DOCROOT="/var/www/t0bi.net"
STAMP="$(date +%Y%m%d-%H%M%S)"

cd "$(dirname "$0")/.."
npm run lint
npm run build

ssh "$HOST" "tar -C /var/www -czf \$HOME/t0bi.net-backup-$STAMP.tgz --exclude='t0bi.net/.private' t0bi.net"
echo "Backup: ~/t0bi.net-backup-$STAMP.tgz on $HOST"

rsync -av --chmod=D755,F644 dist/ "$HOST:$DOCROOT/"

curl -fsS -o /dev/null -w "t0bi.net -> %{http_code}\n" https://t0bi.net/
