import { useFlag } from '../clientConfig';
import { shareMessage } from '../lib/shareText';
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Linking, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { QrCode } from './QrCode';
import { CodeBox } from './CodeBox';
import type { IssuedCode } from '../store';
import { GAME_LINK, GAME_SHARE_TEXT } from '../lib/gameLink';
import { genitive } from '../lib/tr';
import { track } from '../lib/track';
import { tap } from '../lib/haptics';

// Oyunu indirme kartı (ortak akislar.md 32; kullanıcı kararı 14 Aralık 2026: üç adımlı kart). Oyun çocuğun cihazına kurulur;
// tek "App Store" düğmesi oyunu ebeveynin kendi telefonuna indirebiliyordu. Benchmark sözleşmede: Greenlight (tek bağlantı +
// bilgisayarda QR), Life360 (paylaşım menüsü), Joon (aynı cihaz / başka cihaz).
//   1 İndir: QR (çocuğun cihazının kamerasıyla) + "Bağlantıyı gönder" + küçük "Bu cihaza indir" — hepsi tek adres (GAME_LINK)
//   2 Gir: kod ve oyundaki "QR okut" için kodun QR'ı (ortak akislar.md 2.0; cihazın kamerasıyla okutulunca da oyun açılır, kod
//     kutuya yazılır). Kod üretilince QR'ı kendiliğinden görünür
//   Ekranda aynı anda tek QR durur (26 Aralık 2026: tablette giriş yerine indirme karesi okutuluyordu): kod varken indirme QR'ı
//     "İndirme karesini göster" yazısının arkasındadır; yeni kod gelince yine kodun QR'ı görünür. Süresi dolan kodun QR'ı kalkar (CodeBox)
//   3 Bağlandı: çocuk bağlanınca kendiliğinden (store'daki bağlanma durumu); bağlı çocukta kart tek satır "<ad> bağlandı",
//     ikinci cihaz için "Başka bir cihaza da kur" adımları açar
// Kod üretmeden önce veli onayı çağıranın işidir (hukuk/50 §1.3): onIssue onu da yapar.
export function GameSetupCard({ name, linked, code, busy, onIssue }: {
  name: string; linked: boolean; code?: IssuedCode; busy?: boolean; onIssue: () => void;
}) {
  const canDownload = useFlag('game_download');
  const [downloadQr, setDownloadQr] = useState(false); // kod varken indirme karesi istendi mi
  const [more, setMore] = useState(false);
  const showDownload = !code || downloadQr;
  useEffect(() => { setDownloadQr(false); }, [code?.code]);
  const send = () => {
    tap();
    track('device.link_share');
    shareMessage(GAME_SHARE_TEXT);
  };
  const here = () => {
    track('device.download_here');
    Linking.openURL(GAME_LINK).catch(() => {});
  };
  // Bağlı çocukta kart "Bağlandı" olur (§32 adım 3); ikinci cihaz için adımlar "Başka cihaza da kur" ile açılır
  if (linked && !more) {
    return (
      <View style={{ gap: 10 }}>
        <View style={styles.doneRow}>
          <View style={[styles.num, { backgroundColor: colors.easy.fg }]}><Ionicons name="checkmark" size={15} color={colors.white} /></View>
          <Text style={[styles.h, { color: colors.easy.fg, paddingTop: 0 }]} accessibilityRole="header">{name} bağlandı</Text>
        </View>
        <Pressable onPress={() => { setMore(true); track('device.more'); }} hitSlop={8} style={{ alignSelf: 'flex-start' }} accessibilityRole="button">
          <Text style={styles.link}>Başka bir cihaza da kur</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <View style={styles.wrap}>
      <Step n={1} title={`Leikki Oyun'u ${genitive(name)} cihazına indir`}>
        {showDownload ? (
          <>
            <Text style={styles.text}>Tabletin ya da telefonun kamerasıyla bu kareyi okut. Bu kare yalnız indirmek içindir; oyuna giriş karesi 2. adımda çıkar.</Text>
            <View style={styles.qr}>
              <QrCode value={GAME_LINK} size={152} label="Leikki Oyun indirme bağlantısının QR'ı" />
            </View>
          </>
        ) : (
          <Pressable onPress={() => setDownloadQr(true)} hitSlop={8} style={{ alignSelf: 'flex-start' }} accessibilityRole="button">
            <Text style={styles.link}>İndirme karesini göster</Text>
          </Pressable>
        )}
        <Pressable onPress={send} style={styles.second} accessibilityRole="button">
          <Ionicons name="share-outline" size={16} color={colors.text} />
          <Text style={styles.secondText}>Bağlantıyı gönder</Text>
        </Pressable>
        {canDownload && (
          <Pressable onPress={here} hitSlop={8} style={{ alignSelf: 'center' }} accessibilityRole="link">
            <Text style={styles.link}>Bu cihaza indir</Text>
          </Pressable>
        )}
      </Step>

      <Step n={2} title="Oyunu aç, giriş karesini okut ya da kodu yaz">
        {code ? (
          <>
            <GameLoginSketch code={code.code} />
            <CodeBox code={code} busy={busy} onRenew={onIssue} qr={downloadQr ? undefined : `pofiadasi://baglan?kod=${code.code}`}
              shareText={`${name} için Leikki Oyun giriş kodu: ${code.code} (15 dakika geçerli)`} />
            {downloadQr && (
              <Pressable onPress={() => { setDownloadQr(false); track('device.code_qr'); }} hitSlop={8} style={{ alignSelf: 'center' }} accessibilityRole="button">
                <Text style={styles.link}>Giriş karesini göster</Text>
              </Pressable>
            )}
          </>
        ) : (
          <Pressable needsOffscreenAlphaCompositing style={[styles.cta, busy && { opacity: 0.6 }]} disabled={busy} onPress={() => { tap(); onIssue(); }} accessibilityRole="button">
            {busy ? <ActivityIndicator color={colors.onInk} /> : <Text style={styles.ctaText}>Giriş kodu üret</Text>}
          </Pressable>
        )}
      </Step>

      <Step n={3} title={linked ? `${name} bağlandı` : 'Bağlandı'} done={linked} waiting={!linked} last>
        {!linked && <Text style={styles.text}>{name} oyuna girince burada ✓ görünür.</Text>}
        {linked && (
          <Pressable onPress={() => setMore(false)} hitSlop={8} style={{ alignSelf: 'flex-start' }} accessibilityRole="button">
            <Text style={styles.link}>Adımları gizle</Text>
          </Pressable>
        )}
      </Step>
    </View>
  );
}

// waiting: henüz sırası gelmemiş adım (3. adım çocuk bağlanana dek) gri numarayla
function Step({ n, title, done, waiting, last, children }: { n: number; title: string; done?: boolean; waiting?: boolean; last?: boolean; children?: React.ReactNode }) {
  return (
    <View style={styles.step}>
      <View style={{ alignItems: 'center' }}>
        <View style={[styles.num, done ? { backgroundColor: colors.easy.fg } : waiting && { backgroundColor: colors.inset }]}>
          {done ? <Ionicons name="checkmark" size={15} color={colors.white} /> : <Text style={[styles.numText, waiting && { color: colors.muted }]}>{n}</Text>}
        </View>
        {!last && <View style={styles.rail} />}
      </View>
      <View style={{ flex: 1, gap: 10, paddingBottom: last ? 0 : 18 }}>
        <Text style={[styles.h, done ? { color: colors.easy.fg } : waiting && { color: colors.muted }]} accessibilityRole="header">{title}</Text>
        {children}
      </View>
    </View>
  );
}

// Oyunun giriş ekranının küçük çizimi (gerçek ekran görüntüsü değil): kodun yazılacağı kutu ve "Adaya gir" düğmesi
function GameLoginSketch({ code }: { code: string }) {
  return (
    <View style={styles.sketchRow} accessible accessibilityLabel={`Oyunun giriş ekranında kutuya ${code.split('').join(' ')} yaz, Adaya gir'e dokun`}>
      <View style={styles.sketch}>
        <Text style={styles.sketchTitle}>Leikki Oyun</Text>
        <View style={styles.sketchInput}><Text style={styles.sketchCode}>{code}</Text></View>
        <View style={styles.sketchBtn}><Text style={styles.sketchBtnText}>Adaya gir</Text></View>
      </View>
      <Text style={[styles.cap, { flex: 1 }]}>{'Kodu kutuya yaz, "Adaya\u00a0gir"e dokun.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 0 },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  step: { flexDirection: 'row', gap: 12 },
  num: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  numText: { color: colors.onInk, fontSize: 13, fontWeight: '800' },
  rail: { flex: 1, width: 2, borderRadius: 1, backgroundColor: colors.line, marginTop: 4 },
  h: { fontSize: 15, fontWeight: '700', color: colors.text, flexShrink: 1, paddingTop: 3 },
  text: { fontSize: 14, color: colors.muted },
  cap: { fontSize: 12, color: colors.muted },
  link: { fontSize: 13, fontWeight: '600', color: colors.link, textAlign: 'center' },
  qr: { alignSelf: 'center', backgroundColor: colors.white, borderRadius: radius.md, padding: 8 },
  second: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 46, borderRadius: radius.pill, backgroundColor: colors.inset },
  secondText: { color: colors.text, fontWeight: '700', fontSize: 15 },
  cta: { height: 50, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  sketchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sketch: { width: 116, borderRadius: 12, backgroundColor: colors.inset, padding: 8, gap: 6, alignItems: 'center' },
  sketchTitle: { fontSize: 10, fontWeight: '800', color: colors.muted },
  sketchInput: { alignSelf: 'stretch', height: 24, borderRadius: 6, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  sketchCode: { fontSize: 11, fontWeight: '800', letterSpacing: 2, color: colors.text },
  sketchBtn: { alignSelf: 'stretch', height: 20, borderRadius: 10, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  sketchBtnText: { fontSize: 9, fontWeight: '800', color: colors.onInk },
});
