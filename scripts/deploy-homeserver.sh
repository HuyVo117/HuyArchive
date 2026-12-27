#!/usr/bin/env bash
# Deploy a built release to the home server (Caddy, /opt/huyarchive/releases/<version>).
# Run on the PC that has the `homeserver` SSH alias:
#   scripts/deploy-homeserver.sh huyarchive-<version>.tar.gz
set -euo pipefail

archive=${1:?Usage: deploy-homeserver.sh huyarchive-<version>.tar.gz}
name=$(basename "$archive")
[[ $name =~ ^huyarchive-([0-9a-f]{7,40})\.tar\.gz$ ]] || { echo "Tên file phải là huyarchive-<commit>.tar.gz"; exit 1; }
version=${BASH_REMATCH[1]}
tar -xzOf "$archive" ./robots.txt | grep -q '^Allow: /$' || { echo "Bản build thiếu SITE_URL: robots.txt đang chặn Google."; exit 1; }

remote=$(mktemp)
trap 'rm -f "$remote"' EXIT
cat > "$remote" <<'REMOTE'
set -euo pipefail
version=$1
cd /opt/huyarchive
old=$(sed -nE 's#^ *- \./releases/([^:/]+):/srv:ro$#\1#p' compose.yaml)
[ -n "$old" ] || { echo "Không tìm thấy dòng ./releases/...:/srv:ro trong compose.yaml. Chưa đổi gì."; exit 1; }
[ "$old" != "$version" ] || { echo "Bản $version đang chạy rồi."; exit 0; }
new=releases/$version
if [ ! -d "$new" ]; then
  sudo rm -rf "$new.tmp"
  sudo mkdir "$new.tmp"
  sudo tar -xzf "/tmp/huyarchive-$version.tar.gz" -C "$new.tmp" --no-same-owner
  sudo mv "$new.tmp" "$new"
fi

pages() { (cd "$1" && find . -name '*.html' | sort); }
text() { (cd "$1" && pages . | while read -r f; do echo "## $f"; perl -0pe 's/<script.*?<\/script>//gs; s/<[^>]+>/\n/g; s/\n\s*\n+/\n/g' "$f"; done); }
echo "== Trang chỉ có ở bản đang chạy ($old):"
comm -23 <(pages "releases/$old") <(pages "$new")
diff -u <(text "releases/$old") <(text "$new") > "$HOME/huyarchive-$old-$version.diff" || true
echo "== Chữ sẽ MẤT khỏi web (dòng bắt đầu bằng -), tối đa 60 dòng:"
grep -E '^-[^-]' "$HOME/huyarchive-$old-$version.diff" | awk 'NR<=60' || true
echo "== Bản so sánh đầy đủ: ~/huyarchive-$old-$version.diff"
read -r -p "Chuyển web từ $old sang $version? Gõ yes để tiếp tục: " answer
[ "$answer" = yes ] || { echo "Dừng lại. Web vẫn chạy bản $old."; exit 0; }

backup=compose.yaml.before-$version
sudo cp compose.yaml "$backup"
rollback() { echo "LỖI: quay lại bản $old."; sudo cp "$backup" compose.yaml; sudo docker compose up -d; exit 1; }
sudo sed -i "s#\./releases/$old:/srv:ro#./$new:/srv:ro#" compose.yaml
sudo docker compose config -q || rollback
sudo docker compose up -d || rollback
code() { curl -s -o /dev/null -w '%{http_code}' --retry 10 --retry-delay 1 --retry-connrefused --retry-all-errors "http://127.0.0.1:8080$1" || true; }
[ "$(code /vi/)" = 200 ] || rollback
[ "$(code /en/projects/gugugaga/)" = 200 ] || rollback
[ "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8080/khong-ton-tai/)" = 404 ] || rollback
curl -s http://127.0.0.1:8080/vi/ | cmp -s - "$new/vi/index.html" || rollback
[ ! -d downloads ] || [ "$(code /downloads/)" = 200 ] || rollback
echo "XONG: web đang chạy bản $version. Bản cũ còn nguyên ở releases/$old."
REMOTE

scp "$archive" "homeserver:/tmp/$name"
scp "$remote" "homeserver:/tmp/huyarchive-deploy.sh"
ssh -t homeserver "bash /tmp/huyarchive-deploy.sh $version"
