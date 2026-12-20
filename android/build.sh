#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
SDK=${ANDROID_HOME:?Set ANDROID_HOME to an Android SDK}
BT=${BUILD_TOOLS:-$SDK/build-tools/35.0.0}
API=$SDK/platforms/android-35/android.jar
mkdir -p build
out=$(mktemp -d "$PWD/build/studio.XXXXXX")
trap 'rm -rf "$out"' EXIT
mkdir -p "$out"/{res/drawable-nodpi,assets,classes}
cp dist/512.png "$out/res/drawable-nodpi/launcher.png"
cp dist/{geometry.js,studio.js,mobile.css} "$out/assets/"
cat android/compat.js dist/geometry.js > "$out/assets/geometry.js"
python3 - "$out/assets/index.html" <<'PY'
from pathlib import Path
import re,sys
s=re.sub(r'<link\s+rel="manifest"[^>]+>', '',Path('dist/index.html').read_text())
s=s.replace('<meta charset="utf-8" />','''<meta charset="utf-8" /><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'">''')
Path(sys.argv[1]).write_text(s)
PY
"$BT/aapt2" compile --dir "$out/res" -o "$out/resources.zip"
"$BT/aapt2" link -I "$API" --manifest android/AndroidManifest.xml -A "$out/assets" -o "$out/base.apk" "$out/resources.zip"
if [[ -n ${ECJ_JAR:-} ]]; then
  java -jar "$ECJ_JAR" -source 1.8 -target 1.8 -proc:none -classpath "$API" -d "$out/classes" android/StudioActivity.java
else
  javac -source 8 -target 8 -classpath "$API" -d "$out/classes" android/StudioActivity.java
fi
"$BT/d8" --min-api 26 --lib "$API" --output "$out" "$out"/classes/com/vekrit/studio/*.class
(cd "$out" && zip -q base.apk classes.dex)
"$BT/zipalign" -f 4 "$out/base.apk" "$out/aligned.apk"
# Per-developer test identity. Keep it outside the repository.
key=${VEKRIT_KEY:-$HOME/.android/vekrit-test.p12}
mkdir -p "$(dirname "$key")"
if [[ ! -f "$key" ]]; then
  (umask 077; keytool -genkeypair -noprompt -keystore "$key" -storetype PKCS12 -alias vekrit -keyalg RSA -keysize 3072 -validity 3650 -storepass android -dname "CN=Yinetface Test")
fi
"$BT/apksigner" sign --ks "$key" --ks-pass pass:android --v4-signing-enabled false --out build/Yinetface-v4.3.apk "$out/aligned.apk"
"$BT/apksigner" verify --verbose build/Yinetface-v4.3.apk
