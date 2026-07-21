#!/bin/sh
set -eu

cd "$(dirname "$0")"

BRANCH="${DEPLOY_BRANCH:-master}"

git fetch origin "$BRANCH"
git checkout -B "$BRANCH" "origin/$BRANCH"
git reset --hard "origin/$BRANCH"

if [ -f .env ] && grep -Eq '147\.93\.103\.154|161\.33\.184\.92|REACT_APP_API_URL=http://' .env; then
	echo ".env ichida eski IP yoki http:// API bor. HTTPS uchun shunday qiling:"
	echo "REACT_APP_API_URL=https://api.booksaw.uz"
	exit 1
fi

cleanup_docker() {
	docker image prune -f || true
	docker builder prune -f || true
}

if docker compose version >/dev/null 2>&1; then
	docker compose up -d --build
	docker compose ps
elif command -v docker-compose >/dev/null 2>&1; then
	docker-compose up -d --build
	docker-compose ps
else
	echo "Docker Compose is not installed"
	exit 1
fi

cleanup_docker
