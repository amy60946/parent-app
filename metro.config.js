// Expo'nun varsayılan ayarı + iki şey (uygulama hata kaydı, ortak akislar.md 9.1):
// işlev ve bileşen adları web paketinde korunur (yoksa her yayında değişir, aynı hata yeni sayılır); web'in derleme numarası.
const { getDefaultConfig } = require('expo/metro-config');

// Yayın günü YYYYAAGG, Türkiye saatiyle
process.env.EXPO_PUBLIC_WEB_BUILD ||= new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '');

const config = getDefaultConfig(__dirname);
config.transformer.minifierConfig = { ...config.transformer.minifierConfig, keep_fnames: true, keep_classnames: true };
module.exports = config;
