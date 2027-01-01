import { shareMessage } from '../lib/shareText';
import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Info from '../components/Info';
import { colors, radius, glass } from '../theme';
import { useStore } from '../store';
import { useCare, groupClinicians } from '../lib/care';
import { TELL_CLINICIAN } from '../data/clinicTexts';
import { ClinicianView } from './ClinicianScreen';
import { ClinicianAvatar } from '../components/ClinicianAvatar';
import { useTabBarScroll } from '../lib/tabBarScroll';
import { tick } from '../lib/haptics';
import LoadFailed from '../components/LoadFailed';

// Uzmanım sekmesi (kullanıcı isteği 28 Ekim 2026, Joon "Care" örneğinden; yapay zekâ asistanı şimdilik yok).
// 3 Kasım 2026 (kullanıcı isteği): uzman bağlıysa sekme doğrudan uzmanın sayfasıyla açılır (program, öneriler, bugün
// yapılacaklar); sağ üstte "Uzman bağla". Birden çok uzmanda üstte uzman seçici. Uzman yoksa: bekleyen davetler,
// "Uzman bağla" ve "Uzmanına anlat". Ana sayfadan { clinicId } ile gelinirse o uzman seçilir.
export default function CareScreen({ navigation, route }: any) {
  const { familyId } = useStore();
  const state = useCare(familyId);
  const { care } = state;
  const clinicians = groupClinicians(care?.links ?? []);
  const tell = () => shareMessage(TELL_CLINICIAN);
  const [sel, setSel] = useState<string | undefined>();
  const asked: string | undefined = route?.params?.clinicId;
  const bar = useTabBarScroll(); // uzman yokken bu sayfa; uzman varsa ClinicianView kendisi bağlar
  useEffect(() => {
    if (!asked) return;
    setSel(asked);
    navigation.setParams({ clinicId: undefined });
  }, [asked]); // eslint-disable-line react-hooks/exhaustive-deps
  // Toplu öneri bildiriminden (clinic_suggestion data.routine_group; ortak akislar.md 7.1): paketin uzmanı seçilir, paket öne alınıp vurgulanır
  const askedGroup: string | undefined = route?.params?.routineGroup;
  const [focusGroup, setFocusGroup] = useState<string | undefined>();
  // Bildirimdeki öneri eldeki (eski) özette yoksa önce bir kez yeniden okunur; hedef ancak ondan sonra bırakılır
  const looked = useRef<string | undefined>(undefined);
  const [tries, again] = useState(0);
  const fresh = (id: string) => {
    if (looked.current === id) return false;
    looked.current = id;
    state.reload().finally(() => again((n) => n + 1));
    return true;
  };
  useEffect(() => {
    if (!askedGroup || !care) return;
    const s = care.suggestions.find((x) => x.routine?.group === askedGroup);
    if (!s && fresh(askedGroup)) return;
    const c = s && groupClinicians(care.links).find((g) => g.links.some((l) => l.linkId === s.linkId));
    if (c) setSel(c.clinicId);
    setFocusGroup(askedGroup);
    navigation.setParams({ routineGroup: undefined });
  }, [askedGroup, care, tries]); // eslint-disable-line react-hooks/exhaustive-deps
  // Tek öneri bildirimi (clinic_suggestion data.suggestion_id, link_id yok): önerinin uzmanı seçilir
  const askedSuggestion: string | undefined = route?.params?.suggestionId;
  useEffect(() => {
    if (!askedSuggestion || !care) return;
    const s = care.suggestions.find((x) => x.id === askedSuggestion);
    if (!s && fresh(askedSuggestion)) return;
    const c = s && groupClinicians(care.links).find((g) => g.links.some((l) => l.linkId === s.linkId));
    if (c) setSel(c.clinicId);
    navigation.setParams({ suggestionId: undefined });
  }, [askedSuggestion, care, tries]); // eslint-disable-line react-hooks/exhaustive-deps

  const invites = (care?.invites ?? []).map((inv) => (
    <Pressable key={inv.code} onPress={() => navigation.navigate('Invite', { invite: inv })} style={styles.invite} accessibilityRole="button"
      accessibilityLabel={`${inv.clinician || inv.clinic} seni bekliyor`}>
      <Ionicons name="mail-unread-outline" size={20} color={colors.ink} />
      <View style={{ flex: 1 }}>
        <Text style={styles.h}>{inv.clinician || inv.clinic} seni bekliyor</Text>
        <Text style={styles.cap}>{inv.childName ? `${inv.childName} için bilgileri kontrol et ve paylaş` : 'Çocuğunu seç ve paylaş'}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.ink} />
    </Pressable>
  ));

  if (care && clinicians.length) {
    const cur = clinicians.find((c) => c.clinicId === sel) ?? clinicians[0];
    const count = (c: (typeof clinicians)[number]) =>
      care.suggestions.filter((s) => c.links.some((l) => l.linkId === s.linkId)).length;
    const top = (
      <>
        {clinicians.length > 1 && (
          <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {clinicians.map((c) => {
              const on = c.clinicId === cur.clinicId;
              const n = count(c);
              return (
                <Pressable key={c.clinicId} onPress={() => { if (!on) tick(); setSel(c.clinicId); }} style={[styles.pick, on && styles.pickOn]}
                  accessibilityRole="button" {...stateProps({ selected: on })} accessibilityLabel={`${c.name}${n ? `, ${n} bekleyen` : ''}`}>
                  <ClinicianAvatar name={c.name} size={26} light={on} />
                  <Text style={[styles.pickText, on && { color: colors.onSel }]} numberOfLines={1}>{c.name}</Text>
                  {n > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{n}</Text></View>}
                </Pressable>
              );
            })}
          </ScrollView>
        )}
        {invites}
      </>
    );
    return <ClinicianView navigation={navigation} clinicId={cur.clinicId} routineGroup={focusGroup} {...state} tab={{ top, onConnect: () => navigation.navigate('Invite') }} />;
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView keyboardShouldPersistTaps="handled" {...bar.scrollProps} contentContainerStyle={{ padding: 20, paddingBottom: bar.contentInsetBottom, gap: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={styles.title} accessibilityRole="header">Uzmanım</Text>
          <Info title="Uzmanım" text={'Çocuğunla çalışan bir uzman (psikolog, ergoterapist, özel eğitim öğretmeni…) varsa rutin ilerlemesini ve davranış kayıtlarını onunla paylaşabilirsin. Uzmanın sana bir davet bağlantısı ya da kod gönderir.\n\nPaylaşım yalnız senin onayınla başlar, çocuk çocuk seçilir ve istediğin an durur. Uzmanın verdiği program ve rutin önerileri burada görünür.'} />
        </View>

        {state.failed ? <LoadFailed onRetry={state.reload} /> : care === null ? <ActivityIndicator color={colors.ink} style={{ marginTop: 30 }} /> : (
          <>
            {/* Uzmanın daveti bağlandı ama çocuk henüz paylaşılmadı (akislar.md 10 adım 6) */}
            {invites}

            <View style={styles.card}>
              <Pressable onPress={() => navigation.navigate('Invite')} style={styles.row} accessibilityRole="button">
                <View style={styles.plus}><Ionicons name="add" size={20} color={colors.ink} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Uzman bağla</Text>
                  <Text style={styles.cap}>Uzmanından aldığın kodla</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.faint} />
              </Pressable>
            </View>

            <View style={styles.tip}>
              <Text style={styles.h}>Uzmanın Leikki'yi bilmiyor mu?</Text>
              <Text style={styles.text}>Çocuğunla çalışan uzman Leikki Uzman'da hesap açıp sana bir davet kodu gönderebilir. Kısa bir mesajla anlat.</Text>
              <Pressable onPress={tell} style={styles.tipBtn} accessibilityRole="button">
                <Ionicons name="share-outline" size={16} color={colors.ink} />
                <Text style={styles.tipBtnText}>Uzmanına anlat</Text>
              </Pressable>
            </View>
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, lineHeight: 16, color: colors.muted },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  card: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 16, ...glass.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  rowTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  plus: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, borderColor: colors.faint, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  badge: { minWidth: 22, height: 22, borderRadius: 11, paddingHorizontal: 6, backgroundColor: colors.badge, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 12, fontWeight: '800', color: colors.onBadge },
  pick: { flexDirection: 'row', alignItems: 'center', gap: 8, maxWidth: 240, height: 40, paddingLeft: 7, paddingRight: 12, borderRadius: radius.pill, backgroundColor: colors.card },
  pickOn: { backgroundColor: colors.sel },
  pickText: { flexShrink: 1, fontSize: 14, fontWeight: '700', color: colors.text },
  invite: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 14, ...glass.card },
  tip: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, gap: 8, ...glass.card },
  tipBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', marginTop: 4, paddingHorizontal: 14, height: 40, borderRadius: radius.pill, backgroundColor: colors.inset },
  tipBtnText: { fontSize: 14, fontWeight: '700', color: colors.text },
});
