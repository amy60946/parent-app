#!/usr/bin/env bash
# Cloudflare yayını (kullanıcı kararı 6 Kasım 2026; ortak DURUM 6 Kasım, CANLIYA_ALMA 1.2). İki ayrı Worker, yalnız statik dosya:
#   bash site/build-cf.sh site      → dist-site/     Worker moyo-site     (leikki.com.tr ve eski moyoapp.com.tr kökü: tanıtım, /img/*, /d/*, /oyun, /oyun/indir, AASA)
#   bash site/build-cf.sh ebeveyn   → dist-ebeveyn/  Worker moyo-ebeveyn  (ebeveyn.leikki.com.tr ve eski ebeveyn.moyoapp.com.tr: ParentApp web, taban yol /)
# Yayın: npx wrangler@4 deploy -c wrangler.site.jsonc  /  -c wrangler.ebeveyn.jsonc (workers_dev ve preview_urls kapalı; route'ları
# yönetim paneli penceresi bağlar). /destek ve /yasal/* bu sitede değil, aynı alan adında yönetim panelinin Worker'ında.
# Gerekli değişkenler:
#   site:    APPLE_TEAM_ID (10 karakter; Apple Developer › Membership details › Team ID; gizli değil, AASA dosyasında herkese açık)
#   ebeveyn: EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_KEY (yalnız publishable anahtar; sb_secret_/service_role reddedilir),
#            APPLE_TEAM_ID (isteğe bağlı, varsayılan GZQ35LWMF4; /auth için AASA, ortak akislar.md 30)
# Önizleme ve eski tek parça düzen için site/build.sh duruyor (kök + /app/).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
EBEVEYN_URL="${EBEVEYN_URL:-https://ebeveyn.leikki.com.tr/}"
BUNDLE_ID="com.parentapp.ios"
SEC='/*
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY'
# İçerik güvenlik politikası (CSP). Tanıtım sitesi: satır içi betikler özetleriyle izinli (__OZET__, derlemede hesaplanır; betik
# değişince kendiliğinden yenilenir). Sayfada onclick="…" gibi satır içi olay kullanılmaz, çalışmaz. Ölçüm betikleri yalnız çerez onayıyla
# (cerez.js: Google etiketi, Meta pikseli); sayım Supabase'e gider. Cloudflare Web Analytics bilerek izinli değil: çerez metni üçüncü taraf betiği yalnız onayla yükler (hukuk/40, hukuk/47). Sayfa başka siteye gömülemez, eklenti / base değiştirilemez.
SITE_CSP="  Content-Security-Policy: default-src 'self'; script-src 'self' __OZET__ https://www.googletagmanager.com https://connect.facebook.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; media-src 'self' https:; connect-src 'self' https://*.supabase.co https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://www.facebook.com https://connect.facebook.net; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"

# Android App Links (ortak android/README.md): leikki.com.tr/d/* ve ebeveyn.leikki.com.tr/auth (eski moyoapp.com.tr adresleri de) Android'de de uygulamayı açsın.
# Parmak izleri gizli değil (dosya herkese açık); virgülle ayrılır: yükleme anahtarı (Android derleme günlüğü "Yükleme anahtarı
# SHA-256") + Play Console › Uygulama bütünlüğü › Uygulama imzalama anahtarı (Cloudflare değişkeni ANDROID_CERT_SHA256, virgülle).
# Varsayılan: Moyo'nun yükleme anahtarı (Android derlemesi 52, 20 Aralık 2026). ANDROID_CERT_SHA256 verilirse bunlara eklenir.
ANDROID_UPLOAD_SHA256="D6:EE:2A:2A:05:C2:A3:FB:1F:10:14:B0:CE:B6:12:D0:50:2B:B8:C6:AE:91:84:FD:BC:14:34:2F:99:98:A8:89"
# Play'in telefonlara dağıttığı uygulamanın imzası (Android derlemesi 216, 25 Aralık 2026; yükleme işi her seferinde notuna yazar)
ANDROID_PLAY_SHA256="3D:BC:E8:F0:18:4A:E2:DF:66:56:94:B6:64:26:FB:E1:9F:D7:E5:DF:E7:4C:1F:D9:FB:04:6C:16:D3:A2:23:85"
assetlinks() {   # $1 = çıktı klasörü
  local fps="" fp all="${ANDROID_CERT_SHA256:+$ANDROID_CERT_SHA256,}$ANDROID_PLAY_SHA256,$ANDROID_UPLOAD_SHA256"
  while [ -n "$all" ]; do
    fp=${all%%,*}
    if [[ ! $fp =~ ^[[:blank:]]*(([[:xdigit:]]{2}:){31}[[:xdigit:]]{2})[[:blank:]]*$ ]]; then
      echo "ANDROID_CERT_SHA256 biçimi hatalı. Her parmak izi AA:BB:… biçiminde 32 bayt olmalı." >&2
      exit 1
    fi
    fps="${fps:+$fps,}\"${BASH_REMATCH[1]}\""
    [[ $all == *,* ]] || break
    all=${all#*,}
  done
  mkdir -p "$1/.well-known"
  printf '[{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"com.parentapp.ebeveyn","sha256_cert_fingerprints":[%s]}}]\n' "$fps" > "$1/.well-known/assetlinks.json"
  printf '\n/.well-known/assetlinks.json\n  Content-Type: application/json\n  Cache-Control: max-age=3600\n' >> "$1/_headers"
  echo "assetlinks: com.parentapp.ebeveyn"
}

# Ana dalın Cloudflare yayını, yeni alan adları açılmadan ilerlemez: derleme durur, yayındaki sürüm kalır (Moyo → Leikki)
if [ "${WORKERS_CI:-}" = 1 ] && [ "${WORKERS_CI_BRANCH:-}" = main ]; then node "$ROOT/tools/ci/check-addresses.mjs" --alan; fi

case "${1:-}" in
site)
  TEAM="${APPLE_TEAM_ID:-}"
  [[ "$TEAM" =~ ^[A-Z0-9]{10}$ ]] || { echo "APPLE_TEAM_ID eksik ya da hatalı (10 karakter, büyük harf/rakam). Cloudflare › Settings › Build › Variables"; exit 1; }
  OUT="$ROOT/dist-site"; rm -rf "$OUT"; mkdir -p "$OUT/davet" "$OUT/.well-known"
  cp -r "$ROOT/site/public/." "$OUT/"
  cp "$ROOT/site/d/index.html" "$OUT/davet/index.html"   # /d/* buraya yeniden yazılır (aşağıda)
  # Moyo Oyun'u indirme bağlantısı /oyun/indir (ortak akislar.md 32; kaynak ortak web/oyun): telefon doğru mağazaya, bilgisayar QR.
  # /oyun/ Moyo Oyun tanıtım sayfası (24 Aralık 2026; Oyun penceresinin teslimi, 29 Aralık 2026'dan beri `Moyo-Oyun/tanitim-site-gorsel/site`, olduğu gibi; indir/ ayrı).
  mkdir -p "$OUT/oyun" && cp -R "$ROOT/site/oyun/." "$OUT/oyun/"
  # Tanıtım sayfası (iskeletsiz yazılır) → tam belge; giriş/kayıt ebeveyn adresine, destek ve yasal kök yoluna
  python3 - "$ROOT/site/landing.html" "$OUT/index.html" "$EBEVEYN_URL" <<'PY'
import sys
src, out, app = sys.argv[1], sys.argv[2], sys.argv[3]
s = open(src, encoding='utf-8').read()
s = s.replace('href="app/index.html#', f'href="{app}#').replace('href="yasal/', 'href="/yasal/').replace('href="destek"', 'href="/destek"')
assert 'app/index.html' not in s, 'tanıtım sayfasında eski /app/ bağlantısı kaldı'
i = s.index('<header')
open(out, 'w', encoding='utf-8').write(
  '<!doctype html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n'
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
  '<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">\n'
  '<link rel="icon" href="/img/favicon.ico" sizes="any">\n'
  '<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">\n'
  '<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n'
  + s[:i] + '</head>\n<body>\n' + s[i:] + '\n</body>\n</html>\n')
PY
  # Moyo ekosistem sayfaları (14 Kasım 2026, Moyo Mercek penceresi; kaynak clinic-app tools/cati-sayfa, disa_aktar.py):
  # kökte çatı sayfa (yukarıdaki landing.html'in yerine geçer), /ebeveyn/ Moyo ebeveyn sayfası, varlıklar /c/ altında
  if [ -f "$ROOT/site/moyo/index.html" ]; then
    cp -r "$ROOT/site/moyo/." "$OUT/"
    test -f "$OUT/ebeveyn/index.html" && test -d "$OUT/c/img" || { echo "site/moyo eksik"; exit 1; }
    # Ad Leikki olunca her sayfa değişti: site haritasındaki daha eski günler o güne çekilir, arama motoru sayfaları yeniden okusun.
    perl -pi -e 's#<lastmod>(\d{4}-\d\d-\d\d)#"<lastmod>" . ($1 lt "2026-12-29" ? "2026-12-29" : $1)#ge' "$OUT/sitemap.xml"
  fi
  # Universal Links: uzman → aile daveti uygulamada açılsın (uzantısız, yönlendirmesiz, application/json)
  printf '{\n  "applinks": {\n    "details": [\n      { "appIDs": ["%s.%s"], "components": [{ "/": "/d/*", "comment": "Uzman aile daveti" }] }\n    ]\n  }\n}\n' "$TEAM" "$BUNDLE_ID" > "$OUT/.well-known/apple-app-site-association"
  # /d/<anahtar> → /davet/ (adres çubuğu /d/<anahtar> kalır; sayfa anahtarı oradan okur). Hedef /d/ altında OLMAZ: Cloudflare
# /d/index.html'i /d/'ye kısaltır, kural kendini tetikler ("Infinite loop detected", 6 Kasım 2026 ilk yayın).
printf '/d/*  /davet/  200\n' > "$OUT/_redirects"
  # Moyo Ebeveyn fiyat sayfası kalktı (8 Aralık 2026, ürün ücretsiz): eski adres boşa düşmesin, Moyo Ebeveyn sayfasına
  printf '/ebeveyn/fiyat/  /ebeveyn/  301\n/ebeveyn/fiyat  /ebeveyn/  301\n' >> "$OUT/_redirects"
  # Ad geçişi (28 Aralık 2026): yazının adresi değişti
  printf '/blog/moyo-nedir/  /blog/leikki-nedir/  301\n/blog/moyo-nedir  /blog/leikki-nedir/  301\n' >> "$OUT/_redirects"
  # Çerezsiz ziyaret sayımı (11 Aralık 2026; ortak sozlesme/admin.md "Tanıtım siteleri"): site/olcum.js, clinic-app
  # site/assets/olcum.js'in kopyası (eşit tutulur). Davet sayfasına eklenmez (adreste davet anahtarı var).
  # Çerez bandı (ortak hukuk/47): site/cerez.js = clinic-app site/assets/cerez.js'in kopyası. Google Analytics ve Meta kimlikleri
  # Cloudflare derleme değişkenlerinden (gizli değil): MOYO_GA_ID (G-…), MOYO_META_PIXEL_ID (rakam). Kimlikler boşken de bant gösterilir.
  GA_ID="${MOYO_GA_ID:-}"; META_ID="${MOYO_META_PIXEL_ID:-}"
  [[ -z "$GA_ID" || "$GA_ID" =~ ^G-[A-Z0-9]{4,}$ ]] || { echo "MOYO_GA_ID biçimi hatalı (G-XXXXXXX)"; exit 1; }
  [[ -z "$META_ID" || "$META_ID" =~ ^[0-9]{6,20}$ ]] || { echo "MOYO_META_PIXEL_ID biçimi hatalı (yalnız rakam)"; exit 1; }
  cp "$ROOT/site/olcum.js" "$OUT/olcum.js"
  sed "s/__GA_ID__/$GA_ID/; s/__META_ID__/$META_ID/" "$ROOT/site/cerez.js" > "$OUT/cerez.js"
  find "$OUT" -name '*.html' -not -path "$OUT/davet/*" -print0 | xargs -0 perl -pi -e 's#</body>#<script src="/olcum.js" defer></script><script src="/cerez.js" defer></script></body>#'
  if grep -q olcum "$OUT/davet/index.html"; then echo "Davet sayfasına sayım eklenmemeli"; exit 1; fi
  if find "$OUT" -name '*.html' -not -path "$OUT/davet/*" -exec grep -L '/olcum.js' {} + | grep .; then echo "Sayım betiği eksik (yukarıda)"; exit 1; fi
  OZET="$(node "$ROOT/site/csp-ozet.cjs" "$OUT")"
  [ -n "$OZET" ] || { echo "Satır içi betik özetleri hesaplanamadı"; exit 1; }
  SITE_CSP="${SITE_CSP/__OZET__/$OZET}"
  [ "${#SITE_CSP}" -lt 2000 ] || { echo "CSP satırı 2000 karakteri aştı (Cloudflare _headers sınırı): betikleri dosyaya taşı"; exit 1; }
  SEC="$SEC
  Permissions-Policy: camera=(), microphone=(), geolocation=()"
  printf '%s\n%s\n\n/.well-known/apple-app-site-association\n  Content-Type: application/json\n  Cache-Control: max-age=3600\n' "$SEC" "$SITE_CSP" > "$OUT/_headers"
  assetlinks "$OUT"
  echo "✓ dist-site/ hazır (AASA: $TEAM.$BUNDLE_ID)";;
ebeveyn)
  : "${EXPO_PUBLIC_SUPABASE_URL:?EXPO_PUBLIC_SUPABASE_URL gerekli}" "${EXPO_PUBLIC_SUPABASE_KEY:?EXPO_PUBLIC_SUPABASE_KEY gerekli (publishable)}"
  case "$EXPO_PUBLIC_SUPABASE_KEY" in sb_secret_*|*service_role*) echo "Gizli anahtar web derlemesine girmez; yalnız publishable anahtar"; exit 1;; esac
  OUT="$ROOT/dist-ebeveyn"; rm -rf "$OUT"
  # --clear: önbellek önceki derlemenin adresini / yayın gününü saklayabilir (25 Aralık 2026: deneme adresi pakette kaldı)
  (cd "$ROOT" && CI=1 npx expo export --platform web --clear --output-dir dist-ebeveyn > /dev/null)
  # Expo lang="en" yazar, açıklama ve asıl adres yazmaz (tek sayfa: /auth gibi yollar da bu belgeyi döndürür)
  python3 - "$OUT/index.html" "$EBEVEYN_URL" <<'PY'
import re, sys
f, url = sys.argv[1], sys.argv[2]
s = open(f, encoding='utf-8').read()
s = re.sub(r'<html[^>]*>', '<html lang="tr">', s, count=1)
bas = ('<meta name="description" content="Leikki Ebeveyn’e giriş yapın ya da ücretsiz hesap açın. Çocuğunuzun günlük rutinini '
       'planlayın, adımlarını onaylayın, ilerlemeyi görün.">'
       f'<link rel="canonical" href="{url}">')
if s.count('</head>') != 1 or 'name="description"' in s or 'rel="canonical"' in s:
    sys.exit('Web uygulamasının sayfa başlığı değişmiş: açıklama ve canonical elle bakılmalı')
open(f, 'w', encoding='utf-8').write(s.replace('</head>', bas + '</head>'))
PY
  grep -q "$(echo "$EXPO_PUBLIC_SUPABASE_URL" | sed 's#https://##')" -r "$OUT/_expo" || { echo "Derlemede Supabase adresi yok"; exit 1; }
  # Web uygulaması (Moyo Mercek'in uzman derlemesiyle aynı politika): betik yalnız kendi paketinden, bağlantı yalnız Supabase'e
  # (REST, Realtime wss, Edge Function, Storage); ses kaydı blob:, görsel / ses Supabase Storage'dan. RN Web stilleri satır içi.
  SB="${EXPO_PUBLIC_SUPABASE_URL%/}"; SBW="wss://${SB#https://}"
  APP_CSP="  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: $SB; media-src 'self' blob: $SB; font-src 'self' data:; connect-src 'self' blob: $SB $SBW; frame-src 'self' blob: data:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  printf '%s\n%s\n  Permissions-Policy: camera=(self), microphone=(self), geolocation=()\n' "$SEC" "$APP_CSP" > "$OUT/_headers"
  # Universal Links (ortak akislar.md 30): e-postadaki https://ebeveyn.leikki.com.tr/auth bağlantısı uygulama yüklü
  # iPhone / iPad'de uygulamayı açar (app.json associatedDomains). Team ID gizli değil (kök alan adındaki AASA'da herkese açık);
  # Cloudflare'de değişken verilmezse varsayılan kullanılır (Koordinatör iletisi 14 Aralık 2026).
  TEAM="${APPLE_TEAM_ID:-GZQ35LWMF4}"
  if [[ "$TEAM" =~ ^[A-Z0-9]{10}$ ]]; then
    mkdir -p "$OUT/.well-known"
    printf '{\n  "applinks": {\n    "details": [\n      { "appIDs": ["%s.%s"], "components": [{ "/": "/auth", "comment": "E-posta bağlantıları (şifre yenileme, e-posta onayı)" }] }\n    ]\n  }\n}\n' "$TEAM" "$BUNDLE_ID" > "$OUT/.well-known/apple-app-site-association"
    printf '\n/.well-known/apple-app-site-association\n  Content-Type: application/json\n  Cache-Control: max-age=3600\n' >> "$OUT/_headers"
  else
    echo "Uyarı: APPLE_TEAM_ID yok; ebeveyn.leikki.com.tr AASA yazılmadı (e-posta bağlantısı uygulama yerine web'de açılır)"
  fi
  assetlinks "$OUT"
  echo "✓ dist-ebeveyn/ hazır";;
*) echo "kullanım: bash site/build-cf.sh site|ebeveyn"; exit 2;;
esac
