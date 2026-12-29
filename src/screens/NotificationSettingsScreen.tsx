import React, { useCallback, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, Platform, Linking, ActivityIndicator, AppState } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { Toggle } from '../components/Toggle';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { IconButton } from '../components/ui';
import { pushEnabled, pushPermission, setPushEnabled } from '../lib/notifications';
import { refreshSessions, syncSessionReminders } from '../lib/sessions';
import { NotifMode, NotifModeKey, NotifPrefKey, NotifPrefs, loadNotifPrefs, saveNotifMode, saveNotifPref } from '../lib/notificationPrefs';
import { MarketingConsent, loadMarketingConsent, saveMarketingConsent } from '../lib/marketingConsent';
import { track } from '../lib/track';
import { createSaveLine } from '../lib/saveLine';
import { errorText } from '../lib/errors';
import { tick } from '../lib/haptics';

// Bildirim ayarları (kullanıcı kararları 20 Kasım 2026; ortak akislar.md 25 "5a" ve "Sunucu motoru", metin hukuk/50 §14.1).
// Giriş iki yerden: Bildirimler listesinin sağ üstündeki dişli ve Aile › Hesap › Bildirim ayarları.
// Telefonun bildirim izni kapalıysa üstte bant + "Ayarları aç" (anahtarlar yine kaydedilir).
// "Kampanya ve yenilikler" (tanıtım e-postası izni, ortak akislar.md 34) ayrı kart: metni sunucudan gelir, bayrak kapalıyken görünmez.
const ANDROID_SETTINGS = 'Ayarlar › Uygulamalar › Leikki › Bildirimler';
// Rutinler ve tek adımlar ayrı ayrı seçilir (Oguz, 26 Aralık 2026; ortak akislar.md 25, öneri 20261226120000). Varsayılan ilk seçenek.
const OFF = { mode: 'off' as const, title: 'Kapalı', text: 'Yalnız uygulamadaki Bildirimler listesinde görünür.' };
const MODES: { key: NotifModeKey; title: string; options: { mode: NotifMode; title: string; text: string }[] }[] = [
  { key: 'routine_mode', title: 'Rutinler', options: [
    { mode: 'each', title: 'Her rutin bitince', text: 'Rutinin bütün adımları yanıtlanınca bir kez. Yarım kalan rutin akşam özetlenir.' },
    { mode: 'day', title: 'Günde tek bildirim', text: 'Günün bütün adımları yanıtlanınca gelir. Yanıtlanmayan kalırsa akşam özet gelir.' },
    OFF,
  ] },
  { key: 'step_mode', title: 'Tek adımlar', options: [
    { mode: 'each', title: 'Hemen', text: 'Çocuğun rutin dışındaki bir adımı işaretleyince.' },
    { mode: 'day', title: 'Günde tek bildirim', text: 'Günün bütün adımları yanıtlanınca ya da akşam, tek özette.' },
    OFF,
  ] },
];
const ROWS: { key: NotifPrefKey; title: string; text: string }[] = [
  { key: 'step_done', title: 'Adım ve rutin bildirimleri', text: 'Tek adım işaretlenince hemen, rutin bitince bir kez haber ver. Yarım kalan rutini akşam özetle.' },
  // Moyo Ebeveyn 3 (kullanıcı kararı 30 Kasım 2026; ortak akislar.md 7.1): yalnız sunucu bu anahtarı döndürürse görünür
  { key: 'retry_done', title: 'Çocuğun tekrar deneyince', text: '"Tekrar dene" dediğin adımı çocuğun yeniden yapınca haber ver.' },
  { key: 'day_complete', title: 'Günün özeti', text: 'Çocuk bugünün bütün adımlarına yanıt verince (Yaptım ya da Yapamam) tek bildirim.' },
  { key: 'tips', title: 'Hatırlatmalar ve ipuçları', text: 'Leikki\'yi kurarken ve kullanırken kısa hatırlatmalar.' },
];

export default function NotificationSettingsScreen({ navigation }: any) {
  const [prefs, setPrefs] = useState<NotifPrefs | null | undefined>(undefined); // undefined: yükleniyor, null: yüklenemedi
  const [failed, setFailed] = useState(false);
  const [push, setPush] = useState(true);
  const [denied, setDenied] = useState(false);
  const [promo, setPromo] = useState<MarketingConsent | null>(null); // null: gösterilmez
  const [promoBusy, setPromoBusy] = useState(false);
  // Kayıtlar sırayla gider (src/lib/saveLine.ts)
  const line = useRef<ReturnType<typeof createSaveLine<NotifPrefs>>>(undefined);
  line.current ??= createSaveLine<NotifPrefs>(setPrefs, () => Alert.alert('Kaydedilemedi', 'Ayar şu an kaydedilemedi. İnternet bağlantını kontrol edip tekrar dene.'));
  const savePref = (change: Partial<NotifPrefs>, send: () => Promise<NotifPrefs>, done: () => void) => {
    setPrefs((p) => (p ? { ...p, ...change } : p));
    line.current!.save(send, done);
  };
  const promoSeq = useRef(0); // geciken eski yanıt yeni durumun üstüne yazmasın
  const loadPromo = useCallback(() => {
    const n = ++promoSeq.current;
    // yüklenemezse eldeki durum kalır; ekran yeniden açılınca denenir
    return loadMarketingConsent().then((p) => { if (n === promoSeq.current) setPromo(p); }).catch(() => {});
  }, []);

  const checkPermission = useCallback(() => {
    if (Platform.OS === 'web') return;
    // İzin hiç sorulmadıysa (ör. uygulama silinip yeniden kuruldu) anahtar kapalı görünür: açık görünüp hiçbir şey
    // gelmemesin; açınca sistem izni sorulur.
    Promise.all([pushEnabled(), pushPermission()]).then(([on, p]) => {
      setDenied(p === 'denied');
      setPush(on && p !== 'undetermined' && p !== 'denied'); // izin kapalıyken de açık görünmesin
    });
  }, []);

  useFocusEffect(useCallback(() => {
    checkPermission();
    loadNotifPrefs().then((p) => { line.current!.loaded(p); setPrefs(p); setFailed(p === null); }).catch(() => { setPrefs(null); setFailed(true); });
    loadPromo();
    // iPhone Ayarları'ndan dönünce izin bandı güncellensin
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') checkPermission(); });
    return () => sub.remove();
  }, [checkPermission, loadPromo]));

  const togglePush = async (on: boolean) => {
    setPush(on);
    let r: Awaited<ReturnType<typeof setPushEnabled>>;
    try { r = await setPushEnabled(on); }
    catch (e) { setPush(!on); return Alert.alert('Kaydedilemedi', errorText(e)); }
    if (on && r === 'off') return; // açılırken yeniden kapatıldı
    if (on && r === 'denied') {
      setPush(false);
      setDenied(true);
      Alert.alert('İzin gerekli', Platform.OS === 'android'
        ? `${ANDROID_SETTINGS} bölümünden izin ver, sonra tekrar aç.`
        : 'Telefonun Ayarlar › Leikki › Bildirimler bölümünden izin ver, sonra tekrar aç.');
    } else if (Platform.OS !== 'web' && on && r !== 'ok') {
      setPush(false);
      Alert.alert('Bildirimler bu cihazda açılamadı', 'Biraz sonra tekrar dene.');
    } else if (r === 'ok') { // sistem penceresi kapanırken okunan eski izin anahtarı kapatmış olabilir
      setPush(true);
      setDenied(false);
    }
    // Telefonda kurulu randevu hatırlatmaları da anahtara uyar
    if (!on) syncSessionReminders(null);
    else if (r === 'ok') refreshSessions().catch(() => {});
  };

  const toggle = (key: NotifPrefKey, on: boolean) => {
    if (prefs) savePref({ [key]: on }, () => saveNotifPref(key, on), () => track('notification.pref', { key, on }));
  };

  const choose = (key: NotifModeKey, mode: NotifMode) => {
    if (!prefs || prefs[key] === mode) return;
    savePref({ [key]: mode }, () => saveNotifMode(key, mode), () => track('notification.pref', { key, mode }));
  };

  // Açma iyimser gösterilmez: izin ancak sunucuya yazılınca açık görünür
  const togglePromo = async (on: boolean) => {
    if (!promo || promoBusy) return;
    setPromoBusy(true);
    promoSeq.current++;
    try {
      const next = await saveMarketingConsent(on, promo.version);
      promoSeq.current++;
      setPromo(next ?? { ...promo, on: false }); // bayrak kapalıyken kapatılınca kart, kapandığı görülsün diye ekrandan çıkana dek durur
      track('marketing.consent', { on });
    } catch (e) {
      Alert.alert('Kaydedilemedi', errorText(e));
      await loadPromo(); // metin güncellendiyse yenisi görünsün
    } finally {
      setPromoBusy(false);
    }
  };

  const modes = !!prefs?.routine_mode; // sunucuda seçim yoksa eski tek anahtar görünür
  const daily = prefs?.routine_mode === 'day' || prefs?.step_mode === 'day';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" onPress={() => navigation.goBack()} label="Geri" />
        <Text style={styles.title} accessibilityRole="header">Bildirim ayarları</Text>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 40 }}>
        {denied && (
          <View style={styles.banner}>
            <Ionicons name="notifications-off-outline" size={20} color={colors.ink} />
            <View style={{ flex: 1, gap: 8 }}>
              <Text style={styles.h}>Telefon bildirimleri kapalı</Text>
              <Text style={styles.cap}>Açmak için {Platform.OS === 'android' ? ANDROID_SETTINGS : 'Ayarlar › Leikki › Bildirimler'}.</Text>
              <Pressable onPress={() => Linking.openSettings()} style={styles.bannerBtn} accessibilityRole="button">
                <Text style={styles.bannerBtnText}>Ayarları aç</Text>
              </Pressable>
            </View>
          </View>
        )}

        {Platform.OS !== 'web' && (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.h}>Telefona bildirim gönder</Text>
                <Text style={styles.cap}>Kapalıyken bildirimler yalnız uygulamada görünür.</Text>
              </View>
              <Toggle value={push} onValueChange={(v) => { tick(); togglePush(v); }} trackColor={{ true: colors.sel }} accessibilityLabel="Telefona bildirim gönder" />
            </View>
          </View>
        )}

        <Text style={styles.lead}>Telefonuna hangi haberlerin geleceğini seç. Hepsi Bildirimler listesinde kalır.</Text>
        {prefs && modes && MODES.map((g) => (
          <View key={g.key} style={[styles.card, { paddingVertical: 14 }]} accessibilityRole="radiogroup" accessibilityLabel={g.title}>
            <Text style={[styles.h, { marginBottom: 4 }]}>{g.title}</Text>
            {g.options.map((o) => {
              const on = prefs[g.key] === o.mode;
              return (
                <Pressable key={o.mode} onPress={() => { if (!on) { tick(); choose(g.key, o.mode); } }} style={styles.option}
                  accessibilityRole="radio" {...stateProps({ checked: on })} accessibilityLabel={`${g.title}: ${o.title}. ${o.text}`}>
                  <View style={[styles.dot, on && styles.dotOn]}>{on && <View style={styles.dotIn} />}</View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.optionTitle}>{o.title}</Text>
                    <Text style={styles.cap}>{o.text}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
        <View style={styles.card}>
          {prefs === undefined && <ActivityIndicator color={colors.ink} style={{ paddingVertical: 20 }} />}
          {failed && <Text style={[styles.cap, { paddingVertical: 14 }]}>Bu ayarlar şu an yüklenemedi. Biraz sonra tekrar dene.</Text>}
          {prefs && ROWS.filter((r) => typeof prefs[r.key] === 'boolean' && !(modes && r.key === 'step_done')).map((r, i) => (
            <View key={r.key} style={[styles.row, i > 0 && styles.sep]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.h}>{r.title}</Text>
                <Text style={styles.cap}>{daily && r.key === 'day_complete' ? 'Günde tek bildirim seçtiğin için açık.' : r.text}</Text>
              </View>
              <Toggle value={!!prefs[r.key] || (daily && r.key === 'day_complete')} disabled={daily && r.key === 'day_complete'} onValueChange={(v) => { tick(); toggle(r.key, v); }} trackColor={{ true: colors.sel }} accessibilityLabel={r.title} />
            </View>
          ))}
        </View>
        <Text style={styles.foot}>
          Bu ayarlar yalnız telefona gelen bildirimleri etkiler; hepsi uygulamadaki Bildirimler listesinde görünür. Ailedeki öteki ebeveyn kendi ayarını seçer.
          Hesap, güvenlik ve uzman paylaşımıyla ilgili bildirimler bu ayarlara bağlı değildir.{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('LegalText', { key: 'kosullar-parentapp' })}>Kullanım Koşulları</Text>
        </Text>

        {promo && (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.h}>{promo.title}</Text>
                <Text style={styles.cap}>{promo.body}</Text>
              </View>
              <Toggle value={promo.on} disabled={promoBusy} onValueChange={(v) => { tick(); togglePromo(v); }} trackColor={{ true: colors.sel }}
                accessibilityLabel={promo.title} accessibilityHint={promo.body} />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text },
  banner: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: radius.md, backgroundColor: colors.amberBg },
  bannerBtn: { alignSelf: 'flex-start', backgroundColor: colors.ink, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8 },
  bannerBtnText: { color: colors.onInk, fontSize: 13, fontWeight: '700' },
  card: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 16, ...glass.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  lead: { fontSize: 13, color: colors.muted, paddingHorizontal: 2 },
  h: { fontSize: 14, fontWeight: '600', color: colors.text },
  option: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 9 },
  optionTitle: { fontSize: 14, color: colors.text },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  dotOn: { borderColor: colors.sel },
  dotIn: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.sel },
  cap: { fontSize: 12, color: colors.muted, marginTop: 2, lineHeight: 16 },
  foot: { fontSize: 12, color: colors.muted, lineHeight: 17, paddingHorizontal: 2 },
  link: { color: colors.link, textDecorationLine: 'underline' },
});
