import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass, shadow } from '../theme';
import { Avatar } from '../components/ui';
import Info from '../components/Info';
import { GameSetupCard } from '../components/GameSetupCard';
import { useStore, IssuedCode, Child } from '../store';
import { track } from '../lib/track';
import { useChildConsent } from '../legal';
import { genitive, joinNames } from '../lib/tr';
import { useModalOpen } from '../lib/modal';
import { errorText } from '../lib/errors';
import { tap } from '../lib/haptics';
import { Modal } from '../components/KeyboardSpace';

// Kurulumdan sonra ilk iş: çocuğun cihazını kur (kullanıcı kararı 27 Ekim 2026; ortak/sozlesme/akislar.md 16 adım 13).
// Pencerede üç adımlı "Oyunu indir" kartı (ortak akislar.md 32, 14 Aralık 2026; önceki "Başka cihaz / Bu cihaz" seçimi ve
// App Store düğmesi kalktı): indir (QR + bağlantıyı gönder + bu cihaza indir) → kodu yaz → bağlandı.

export default function DeviceSetupScreen({ navigation }: any) {
  const { children } = useStore();
  const { ensureChildConsent, consentUi } = useChildConsent(); // veli onayı: kod/QR'dan önce (hukuk/50 §1.3)
  const [open, setOpen] = useState<string | undefined>();
  const [starting, setStarting] = useState<string | null>(null); // onay sorgulanırken Başla'da gösterge
  const close = () => navigation.goBack();
  const kid = children.find((c) => c.id === open);
  const names = children.map((c) => c.name);
  const title = names.length
    ? `${joinNames([...names.slice(0, -1), genitive(names[names.length - 1])])} ${names.length > 1 ? 'cihazlarını' : 'cihazını'} kuralım`
    : 'Çocuğunun cihazını kuralım';
  const who = names.length === 1 ? names[0] : 'Çocuğun';
  const start = async (c: Child) => {
    if (starting) return;
    setStarting(c.id);
    try {
      if (!(await ensureChildConsent(c.name))) return;
      setOpen(c.id);
      track('device.setup_open');
    } finally { setStarting(null); }
  };
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, paddingTop: 40, gap: 14, flexGrow: 1 }}>
        <View style={{ alignItems: 'center', gap: 8 }}>
          <View style={styles.icon}><Ionicons name="tablet-portrait-outline" size={40} color={colors.ink} /></View>
          <Text style={styles.title} accessibilityRole="header">{title}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={styles.text}>Son adım: Leikki Oyun'a giriş</Text>
            <Info title="Hangi cihaz?" text={`${who} Leikki Oyun'u bir tablette ya da telefonda oynar; senin telefonun da olur. Oyunu indirip açınca giriş ekranında 'QR okut'a dokunur ya da 6 haneli kodu yazar. Kod 15 dakika geçerli ve tek kullanımlıktır; istediğin an Aile › çocuk › Giriş kodu bölümünden yenisini alırsın.`} />
          </View>
        </View>
        <Text style={styles.section}>Hangi çocukla başlayalım?</Text>
        {children.map((c) => (
          <View key={c.id} style={styles.row}>
            <Avatar id={c.avatar} size={40} />
            <Text style={[styles.h, { flex: 1, minWidth: 0 }]}>{c.name}</Text>
            {c.linked ? (
              <View style={styles.done}><Ionicons name="checkmark" size={14} color={colors.easy.fg} /><Text style={styles.doneText}>Bağlandı</Text></View>
            ) : (
              <Pressable onPress={() => { tap(); start(c); }} disabled={!!starting} style={styles.start} accessibilityRole="button" accessibilityLabel={`${c.name} için başla`}>
                {starting === c.id ? <ActivityIndicator color={colors.onInk} size="small" /> : (
                  <>
                    <Text style={{ color: colors.onInk, fontWeight: '700' }}>Başla</Text>
                    <Ionicons name="chevron-forward" size={14} color={colors.onInk} />
                  </>
                )}
              </Pressable>
            )}
          </View>
        ))}
        <View style={{ flex: 1 }} />
        <Pressable onPress={close} style={{ alignSelf: 'center', paddingVertical: 10 }} accessibilityRole="button">
          <Text style={styles.link}>{children.every((c) => c.linked) ? 'Bitti' : 'Sonra yaparım'}</Text>
        </Pressable>
      </ScrollView>
      {kid && <DeviceSheet child={kid} onClose={() => setOpen(undefined)} />}
      {consentUi}
    </SafeAreaView>
  );
}

function DeviceSheet({ child, onClose }: { child: Child; onClose: () => void }) {
  const { createChildCode } = useStore();
  const [code, setCode] = useState<IssuedCode | undefined>();
  const [busy, setBusy] = useState(false);
  const issue = async () => {
    setBusy(true);
    try { setCode(await createChildCode(child.id)); }
    catch (e) { Alert.alert('Kod üretilemedi', errorText(e)); }
    finally { setBusy(false); }
  };
  useEffect(() => { issue(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useModalOpen(true); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[styles.h, { flex: 1, fontSize: 17 }]}>{child.name} için Leikki Oyun</Text>
            <Pressable accessibilityRole="button" onPress={onClose} hitSlop={10} accessibilityLabel="Kapat"><Ionicons name="close" size={22} color={colors.ink} /></Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" style={{ flexShrink: 1 }} contentContainerStyle={{ paddingBottom: 4 }}>
            <GameSetupCard name={child.name} linked={child.linked} code={code} busy={busy} onIssue={issue} />
          </ScrollView>
          <Pressable onPress={onClose} style={styles.cta} accessibilityRole="button">
            <Ionicons name="checkmark" size={18} color={colors.onCta} />
            <Text style={{ color: colors.onCta, fontSize: 15, fontWeight: '700' }}>{child.linked ? 'Bitti' : 'Kurdum'}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  icon: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'center' },
  text: { fontSize: 14, color: colors.muted },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  section: { fontSize: 13, fontWeight: '600', color: colors.muted, marginTop: 12 },
  link: { fontSize: 14, fontWeight: '600', color: colors.link },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 14, ...glass.card },
  start: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.ink, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8 },
  done: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.easy.bg, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  doneText: { color: colors.easy.fg, fontWeight: '700', fontSize: 13 },
  backdrop: { flex: 1, backgroundColor: colors.scrim, justifyContent: 'center', padding: 16 },
  sheet: { width: '100%', maxWidth: 480, maxHeight: '92%', alignSelf: 'center', backgroundColor: colors.card, borderRadius: radius.lg, padding: 18, gap: 14, ...shadow.sheet },
  cta: { flexDirection: 'row', gap: 6, height: 50, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
});
