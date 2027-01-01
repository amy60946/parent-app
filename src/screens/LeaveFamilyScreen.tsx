import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, glass } from '../theme';
import { IconButton } from '../components/ui';
import { useStore } from '../store';
import { errorText, hintOf } from '../lib/errors';
import { tap } from '../lib/haptics';
import { useLive } from '../lib/useLive';
import { useCare } from '../lib/care';
import { askMfa, needsCode } from '../lib/mfa';

// Aileden ayrıl (Oguz, 28 Aralık 2026: "App içinde kullanıcı kendi yapabilsin"; ortak sozlesme/aileden-ayrilma.md, sunucu family_leave()).
// Yalnız kendi üyeliğini bitirir; öteki ebeveyni çıkarmak yok. Bu ekran onayın kendisidir: ad yazdırma ya da şifre yok, çünkü
// yeni davet koduyla geri dönülür. Tek ebeveyn ayrılamaz: çocuklar ebeveynsiz kalmaz.
export default function LeaveFamilyScreen({ navigation }: any) {
  const { isOnlyParent, leaveFamily, familyId } = useStore();
  const { care, reload, failed } = useCare(familyId);
  const [only, setOnly] = useState<boolean | null>(null);
  const [unknown, setUnknown] = useState(false);
  const [busy, setBusy, busyNow] = useLive(false);
  const read = useCallback(() => { setUnknown(false); isOnlyParent().then(setOnly).catch(() => setUnknown(true)); }, [isOnlyParent]);
  useEffect(() => { read(); }, [read]);

  const leave = async () => {
    if (busyNow()) return;
    tap();
    setBusy(true);
    try {
      // Başarılı olunca uygulama başlangıca döner, bu ekran kapanır
      if (await leaveFamily()) Alert.alert('Aileden ayrıldın', 'Yeni bir başlangıç yapabilir ya da davet koduyla bir aileye katılabilirsin.');
      else Alert.alert('Sonuç okunamadı', 'Bağlantı koptu, aileden ayrılıp ayrılmadığını henüz bilmiyoruz. Bağlantın gelince güncel durumunu göreceksin.');
    } catch (e) {
      setBusy(false);
      if (needsCode(e)) { askMfa(); Alert.alert('Doğrulama kodu gerekli', 'Kodu girdikten sonra aileden ayrılmayı yeniden dene.'); return; }
      Alert.alert('Aileden ayrılamadın', errorText(e));
      if (hintOf(e) === 'last_parent') read();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.topTitle}>Aileden ayrıl</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        {unknown ? (
          <View style={styles.card}>
            <Text style={styles.text}>Aile bilgini şu an okuyamadık. İnternet bağlantını kontrol edip yeniden dene.</Text>
            <Text style={styles.link} onPress={read} accessibilityRole="button">Tekrar dene</Text>
          </View>
        ) : failed && only === false ? (
          <View style={styles.card}>
            <Text style={styles.text}>Uzman paylaşımın olup olmadığını şu an okuyamadık. Ayrılmadan önce bilmen gerekir.</Text>
            <Text style={styles.link} onPress={() => { reload(); }} accessibilityRole="button">Tekrar dene</Text>
          </View>
        ) : only === null || (!only && !care) ? <ActivityIndicator color={colors.ink} /> : only ? (
          <View style={styles.card}>
            <Text style={styles.h}>Ailedeki tek ebeveyn sensin, bu yüzden ayrılamazsın.</Text>
            <Text style={styles.text}>Leikki'yi bırakmak istersen hesabını silebilirsin.</Text>
            <Text style={styles.link} onPress={() => navigation.replace('DeleteAccount')} accessibilityRole="button">Hesabımı sil</Text>
          </View>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.h}>Bu aileden ayrılmak istiyor musun?</Text>
              <Text style={styles.text}>Çocukların kayıtlarını, rutinlerini ve bildirimlerini artık görmezsin. Kayıtlar silinmez, ailedeki diğer ebeveynde kalır. Hesabın açık kalır.</Text>
              <Text style={styles.text}>Fikrini değiştirirsen diğer ebeveynin göndereceği yeni davet koduyla geri katılabilirsin.</Text>
            </View>
            {!!care!.links.length && (
              <View style={styles.card}>
                <Text style={styles.text}>Uzman paylaşımı sürer ve diğer ebeveyn yönetir. Durdurmak istersen ayrılmadan önce yap.</Text>
                <Text style={styles.link} onPress={() => navigation.popTo('Tabs', { screen: 'Uzmanım' })} accessibilityRole="button">Uzman paylaşımını aç</Text>
              </View>
            )}
            <Pressable onPress={() => navigation.goBack()} disabled={busy} style={styles.stay} accessibilityRole="button">
              <Text style={styles.stayText}>Vazgeç</Text>
            </Pressable>
            <Pressable needsOffscreenAlphaCompositing onPress={leave} disabled={busy} style={styles.leave} accessibilityRole="button">
              {busy ? <ActivityIndicator color={colors.danger} /> : <Text style={styles.leaveText}>Aileden ayrıl</Text>}
            </Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, gap: 8, ...glass.card },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  link: { color: colors.link, fontWeight: '700', textDecorationLine: 'underline' },
  stay: { height: 52, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  stayText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  leave: { height: 48, alignItems: 'center', justifyContent: 'center' },
  leaveText: { color: colors.danger, fontSize: 15, fontWeight: '700' },
});
