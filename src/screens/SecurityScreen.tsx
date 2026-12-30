import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { ScrollView } from '../components/PageScroll';
import { IconButton } from '../components/ui';
import { QrCode } from '../components/QrCode';
import { useAuth } from '../lib/auth';
import { isPasswordless } from '../lib/socialAccount';
import { mfaErrorText, removeTotp, startTotp, useMfa, verifyCode, type MfaInfo, type NewTotp } from '../lib/mfa';
import { formatTR, toISO } from '../dates';
import { SUPPORT_MAIL } from '../lib/addresses';
import { track } from '../lib/track';
import { colors, glass, radius } from '../theme';
import { Cta, LinkText } from './AuthScreens';
import { CodeForm, MfaError } from './MfaScreens';

// Aile › Hesap › İki adımlı doğrulama (ortak sozlesme/uzman-guvenligi.md §1). İsteğe bağlı: açan kişiden girişte kod istenir, kimse
// zorlanmaz ve hatırlatılmaz. Kodlar hiçbir yere yazılmaz.
const day = (t?: string) => (t ? formatTR(toISO(new Date(t))) : '');

export default function SecurityScreen({ navigation }: any) {
  const mfa = useMfa();
  const { session } = useAuth();
  const [view, setView] = useState<'main' | 'add'>('main');
  const social = isPasswordless(session?.user); // Google / Apple hesabı: şifre yok
  const info = mfa.data;
  const apps = info?.apps ?? [];
  const back = () => (view === 'add' ? setView('main') : navigation.goBack());

  const remove = (f: MfaInfo['apps'][number]) => {
    const last = apps.length < 2;
    Alert.alert(last ? 'İki adımlı doğrulama kapansın mı?' : 'Doğrulama uygulaması kaldırılsın mı?',
      !last ? 'Bu uygulamanın kodları artık geçmez.' : social ? 'Yeni girişlerde kod istenmez.' : 'Yeni girişlerde yalnız şifren sorulur.', [
        { text: 'Vazgeç', style: 'cancel' },
        { text: last ? 'Kapat' : 'Kaldır', style: 'destructive', onPress: async () => {
          try { await removeTotp(f.id); track('mfa.remove'); } catch (e) { Alert.alert(last ? 'Kapatılamadı' : 'Kaldırılamadı', mfaErrorText(e)); }
          mfa.reload();
        } },
      ]);
  };
  const added = () => { track(apps.length ? 'mfa.add' : 'mfa.setup'); mfa.reload(); setView('main'); };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={back} />
        <Text style={styles.topTitle}>İki adımlı doğrulama</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView resetKey={view} contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        {view === 'add' ? <TotpSetup onDone={added} />
          : info === undefined ? (mfa.error
            ? <View style={styles.card}><MfaError text="Güvenlik bilgileri okunamadı." /><LinkText onPress={mfa.reload}>Tekrar dene</LinkText></View>
            : <ActivityIndicator color={colors.ink} />)
          : !info ? <View style={styles.card}><Text style={styles.text}>Bu özellik şu an kapalı.</Text></View>
          : !apps.length ? (
            <>
              <View style={styles.card}>
                <Text style={styles.text}>{social
                  ? 'Açarsan yeni bir cihazda girerken telefonundaki doğrulama uygulamasından 6 haneli bir kod da isteriz. Hesabın başkasının eline geçse bile çocuğunun kayıtları kapalı kalır.'
                  : 'Açarsan yeni bir cihazda girerken şifrenden sonra telefonundaki doğrulama uygulamasından 6 haneli bir kod isteriz. Şifren başkasının eline geçse bile çocuğunun kayıtları kapalı kalır.'}</Text>
              </View>
              <Cta label="Aç" onPress={() => setView('add')} />
            </>
          ) : (
            <>
              <View style={styles.card}>
                <Text style={styles.h}>Açık</Text>
                <Text style={styles.text}>Yeni bir cihazda girerken doğrulama uygulamandaki kod istenir.</Text>
              </View>
              <View style={styles.card}>
                {apps.map((f, i) => (
                  <View key={f.id} style={styles.row}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.h}>{apps.length > 1 ? `Doğrulama uygulaması ${i + 1}` : 'Doğrulama uygulaması'}</Text>
                      {!!f.created_at && <Text style={styles.text}>{`${day(f.created_at)} eklendi`}</Text>}
                    </View>
                    <Text style={styles.link} onPress={() => remove(f)} accessibilityRole="button">{apps.length > 1 ? 'Kaldır' : 'Kapat'}</Text>
                  </View>
                ))}
                <Text style={styles.link} onPress={() => setView('add')} accessibilityRole="button">Başka bir uygulama ekle</Text>
              </View>
              <View style={styles.card}>
                <Text style={styles.h}>Telefonunu kaybedersen</Text>
                <Text style={styles.text}>{`Başka bir cihazına da doğrulama uygulaması eklersen oradaki kodla girersin. Eklemediysen ${SUPPORT_MAIL} adresine kayıtlı e-postandan yaz.`}</Text>
              </View>
            </>
          )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Doğrulama uygulamasını tanıtma: aynı telefonda düğmeyle, başka cihazda kare kodla
function TotpSetup({ onDone }: { onDone: () => void }) {
  const [totp, setTotp] = useState<NewTotp | null>(null);
  const [note, setNote] = useState('');
  const load = useCallback(async () => {
    setNote('');
    try { setTotp(await startTotp()); } catch (e) { setNote(mfaErrorText(e)); }
  }, []);
  useEffect(() => { load(); }, [load]);
  if (!totp) return note ? <><MfaError text={note} /><Cta label="Tekrar dene" onPress={load} /></> : <ActivityIndicator color={colors.ink} />;
  const phone = Platform.OS !== 'web';
  const copy = () => { Clipboard.setStringAsync(totp.secret).then(() => Alert.alert('Kopyalandı', 'Doğrulama uygulamanda anahtarı elle girme seçeneğini aç ve yapıştır.')); };
  const openApp = () => { Linking.openURL(totp.uri).catch(() => Alert.alert('Doğrulama uygulaması bulunamadı',
    Platform.OS === 'android' ? 'Google Authenticator yükleyip yeniden dene.' : 'Anahtarı kopyalayıp doğrulama uygulamana ekle.')); };
  return (
    <>
      <View style={styles.card}>
        <Text style={styles.h}>1. Doğrulama uygulamana ekle</Text>
        {phone && <Cta label="Doğrulama uygulamasında aç" onPress={openApp} />}
        <Text style={styles.text}>{phone ? 'Doğrulama uygulaman başka bir cihazdaysa bu kareyi onunla okut.' : 'Telefonundaki doğrulama uygulamasıyla bu kareyi okut.'}</Text>
        <View style={{ alignSelf: 'center' }}><QrCode value={totp.uri} size={184} label="Doğrulama uygulamasıyla okutulacak kare" /></View>
        <LinkText onPress={copy}>Anahtarı kopyala</LinkText>
        <Text style={styles.text}>Telefonunda doğrulama uygulaması yoksa: iPhone'da Parolalar uygulaması bu işi yapar. Android'de Google Authenticator yükleyebilirsin.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.h}>2. Doğrulama uygulamandaki 6 haneli kodu yaz</Text>
        <CodeForm label="Doğrula" run={async (c) => { await verifyCode(c, totp.id); onDone(); }} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, gap: 10, ...glass.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  link: { fontSize: 14, color: colors.link, fontWeight: '700', paddingVertical: 6 },
});
