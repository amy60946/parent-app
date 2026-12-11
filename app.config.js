// app.json temeldir; burası yalnız derleme anında değişen Android değerlerini ekler (tools/ci/android-build.sh).
// - ANDROID_VERSION_CODE: Play her yüklemede daha büyük bir sayı ister (CI iş numarasını verir).
// - google-services.json: Firebase bildirim ayarı; dosya yoksa (yerel deneme, secret eklenmemiş) bildirimsiz derlenir.
const fs = require('fs');
const path = require('path');

module.exports = ({ config }) => {
  const android = { ...config.android };
  const code = Number(process.env.ANDROID_VERSION_CODE);
  if (Number.isInteger(code) && code > 0) android.versionCode = code;
  if (fs.existsSync(path.join(__dirname, 'google-services.json'))) android.googleServicesFile = './google-services.json';
  return { ...config, android };
};
