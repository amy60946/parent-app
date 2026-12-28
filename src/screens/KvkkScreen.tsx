import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { Avatar, IconButton, Segmented } from '../components/ui';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { KvkkKind, KvkkRequest, kvkkCreate, kvkkKinds, kvkkStatus, myKvkk } from '../lib/legal';
import { formatTR, toISO } from '../dates';
import { track } from '../lib/track';
import { errorText } from '../lib/errors';
import { tick, tap } from '../lib/haptics';

// Aile › Hesap › KVKK başvurusu (hukuk/50 §4; ortak kvkk_request_create / my_kvkk_requests, türler durumlar.md P17).
// "Kimin için": kendim ya da ailedeki çocuk (p_child). Yanıt e-postayla; durum "Başvurularım"da.
const MAX = 2000;
const fmt = (iso: string) => formatTR(toISO(new Date(iso)));

export default function KvkkScreen({ navigation, route }: any) {
  const insets = useSafeAreaInsets();
  const { children } = useStore();
  const { session } = useAuth();
  const email = session?.user.email ?? '';
  const [tab, setTab] = useState<'new' | 'list'>(route.params?.tab === 'list' ? 'list' : 'new');
  const [who, setWho] = useState<string>('me');
  const [kind, setKind] = useState<KvkkKind | null>(null);
  const [detail, setDetail] = useState('');
  const [busy, setBusy] = useState(false);
  const [list, setList] = useState<KvkkRequest[] | null | undefined>();

  const [failed, setFailed] = useState(false);
  const reads = useRef(0);
  const load = useCallback(() => {
    setFailed(false);
    const mine = ++reads.current; // başvuru gönderilince ikinci okuma başlar: geç dönen ilk okuma yeni başvuruyu listeden silmesin
    myKvkk().then((l) => { if (mine === reads.current) setList(l); })
      .catch(() => { if (mine === reads.current) setFailed(true); }); // okunamadı: "başvurun yok" denmez
  }, []);
  useEffect(() => { load(); }, [load]);
  const meta = kvkkKinds.find((k) => k.kind === kind);
  const can = !!kind && (!meta?.needsDetail || detail.trim().length >= 5) && !busy;

  const send = async () => {
    if (!kind) return;
    setBusy(true);
    try {
      const r = await kvkkCreate(kind, detail.trim(), who === 'me' ? undefined : who);
      track('kvkk.create', { kind, child: who !== 'me' });
      Alert.alert('Başvurun alındı', `Başvuru no: ${r.id.slice(0, 8).toUpperCase()}\nEn geç ${fmt(r.due_at)} tarihine kadar ${email} adresine yanıt vereceğiz. Durumunu "Başvurularım"dan takip edebilirsin.`);
      setKind(null); setDetail(''); setWho('me'); setTab('list'); load();
    } catch (e) {
      Alert.alert('Gönderilemedi', errorText(e));
    } finally { setBusy(false); }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.topTitle}>KVKK başvurusu</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={{ paddingHorizontal: 20, paddingBottom: 6 }}>
        <Segmented options={[{ id: 'new', label: 'Yeni başvuru' }, { id: 'list', label: 'Başvurularım' }]} value={tab} onChange={setTab} />
      </View>
      {tab === 'new' ? (
        <ScrollView resetKey={tab} contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 + insets.bottom }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
          <Text style={styles.text}>
            Kişisel verilerinle ilgili taleplerini buradan iletebilirsin. En geç 30 gün içinde, ücretsiz yanıt veririz. Yanıt {email} adresine gelir.{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('LegalText', { key: 'kvkk-basvuru' })}>Başvuru usulü</Text>
          </Text>
          {children.length > 0 && (
            <View style={{ gap: 8 }}>
              <Text style={styles.h}>Kimin için?</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                <Chip label="Kendim" on={who === 'me'} onPress={() => setWho('me')} />
                {children.map((c) => <Chip key={c.id} label={c.name} avatar={c.avatar} on={who === c.id} onPress={() => setWho(c.id)} />)}
              </View>
            </View>
          )}
          <View style={{ gap: 8 }}>
            <Text style={styles.h}>Ne istiyorsun?</Text>
            <View style={styles.list}>
              {kvkkKinds.map((k, i) => (
                <Pressable key={k.kind} onPress={() => { if (kind !== k.kind) tick(); setKind(k.kind); }} style={[styles.opt, i > 0 && styles.sep]} accessibilityRole="radio" {...stateProps({ selected: kind === k.kind }, 'radio')}>
                  <Ionicons name={kind === k.kind ? 'radio-button-on' : 'radio-button-off'} size={20} color={kind === k.kind ? colors.sel : colors.faint} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={styles.optText}>{k.label}</Text>
                    {kind === k.kind && k.hint && <Text style={styles.cap}>{k.hint}</Text>}
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={{ gap: 6 }}>
            <Text style={styles.h}>Açıklama{meta?.needsDetail ? '' : ' (isteğe bağlı)'}</Text>
            <TextInput accessibilityLabel="Açıklama" value={detail} onChangeText={(v) => setDetail(v.slice(0, MAX))} multiline
              placeholder="Talebini kısaca yaz. Gerekmedikçe sağlık bilgisi ya da başka birinin kişisel bilgisini yazma."
              placeholderTextColor={colors.muted} style={styles.input} />
            <Text style={[styles.cap, { alignSelf: 'flex-end' }]}>{detail.length}/{MAX}</Text>
          </View>
          <Text style={styles.cap}>Başvurun hesabına bağlıdır; kimliğini ayrıca kanıtlaman gerekmez. Bazı taleplerde e-posta adresine bir doğrulama bağlantısı gönderebiliriz.</Text>
          <Pressable needsOffscreenAlphaCompositing onPress={() => { tap(); send(); }} disabled={!can} style={[styles.cta, !can && { opacity: 0.45 }]} accessibilityRole="button">
            {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>Başvuruyu gönder</Text>}
          </Pressable>
        </ScrollView>
      ) : (
        <ScrollView resetKey={tab} keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 10, paddingBottom: 20 + insets.bottom }}>
          {failed && (
            <Pressable onPress={load} accessibilityRole="button" hitSlop={8}>
              <Text style={[styles.cap, { textAlign: 'center', marginTop: 20 }]}>Başvuruların yüklenemedi. Yeniden denemek için dokun.</Text>
            </Pressable>
          )}
          {failed && !list ? null : list === undefined ? <ActivityIndicator color={colors.ink} /> : list === null ? (
            <Text style={styles.cap}>Başvurular sunucu güncellenince burada görünecek.</Text>
          ) : list.length === 0 ? (
            <Text style={[styles.cap, { textAlign: 'center', marginTop: 20 }]}>Henüz başvurun yok.</Text>
          ) : list.map((r) => (
            <View key={r.id} style={styles.card}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={[styles.h, { flex: 1 }]} numberOfLines={2}>{kvkkKinds.find((k) => k.kind === r.kind)?.label ?? r.kind}</Text>
                <View style={[styles.badge, (r.status === 'answered' || r.status === 'rejected') && { backgroundColor: colors.easy.bg }]}>
                  <Text style={styles.badgeText}>{kvkkStatus[r.status].split(' (')[0]}</Text>
                </View>
              </View>
              <Text style={styles.cap}>
                No {r.id.slice(0, 8).toUpperCase()} · {fmt(r.received_at)}
                {r.child_id ? ` · ${children.find((c) => c.id === r.child_id)?.name ?? 'Çocuk'} için` : ''}
                {r.answered_at ? ` · Yanıt: ${fmt(r.answered_at)}` : ` · Son gün: ${fmt(r.due_at)}`}
              </Text>
              {r.status === 'rejected' && <Text style={styles.cap}>{kvkkStatus.rejected}</Text>}
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

function Chip({ label, on, onPress, avatar }: { label: string; on: boolean; onPress: () => void; avatar?: string }) {
  return (
    <Pressable onPress={() => { if (!on) tick(); onPress(); }} style={[styles.chip, on && styles.chipOn]} accessibilityRole="radio" {...stateProps({ selected: on }, 'radio')}>
      {avatar && <Avatar id={avatar} size={22} />}
      <Text numberOfLines={1} style={{ flexShrink: 1, fontSize: 14, fontWeight: '600', color: on ? colors.onSel : colors.text }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  link: { color: colors.link, fontWeight: '700', textDecorationLine: 'underline' },
  h: { fontSize: 14, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  list: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 12, ...glass.card },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  optText: { fontSize: 14, color: colors.text },
  input: { letterSpacing: 0, backgroundColor: colors.card, borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text, minHeight: 100, textAlignVertical: 'top' },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, gap: 8, ...glass.card },
  badge: { backgroundColor: colors.medium.bg, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { fontSize: 12, fontWeight: '700', color: colors.text },
  chip: { maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, height: 36, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: 'transparent' },
  chipOn: { backgroundColor: colors.sel, borderColor: colors.sel },
});
