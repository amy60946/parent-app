import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { IconButton } from '../components/ui';
import Dialog from '../components/Dialog';
import { colors, radius, glass } from '../theme';
import { useCached } from '../lib/cached';
import { ORG_KEY, loadOrgMine, previewOrg, joinOrg, leaveOrg, canPreview, cleanOrgCode, prettyOrgCode, orgKindLabel, type OrgPreview } from '../lib/org';
import { ORG_NOTICE_TITLE, ORG_NOTICE_POINTS, ORG_NOTICE_FOOT } from '../data/orgNotice';
import { useFlag } from '../clientConfig';
import { errorText } from '../lib/errors';
import { formatTR } from '../dates';
import { track } from '../lib/track';
import { tap } from '../lib/haptics';

// Kurum programı (ortak sozlesme/kurumsal.md §3, akislar.md 33; 22 Aralık 2026; bayrak `kurumsal`, yoksa kapalı).
// Akış (benchmark: Calm "Link Organization Subscription", Headspace for Work grup kodu): kod yaz → kurumun adını ve bilgilendirmeyi
// gör → Katıl → istediğin an ayrıl. Bizde fark: kod hiçbir özelliği açmaz (Apple 3.1.1; "hediye / premium" denmez, dış ödeme yok),
// kurum kimin katıldığını öğrenmez. Sunucuda işlev yoksa (öneri uygulanmadı) ekran kısa not gösterir; Hesap satırı zaten gizli.
export default function OrgProgramScreen({ navigation }: any) {
  const on = useFlag('kurumsal');
  const { data: mine, set } = useCached(on ? ORG_KEY : null, loadOrgMine);
  const [code, setCode] = useState('');
  const [preview, setPreview] = useState<OrgPreview | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmLeave, setConfirmLeave] = useState(false);

  const check = async () => {
    if (!canPreview(code) || busy) return;
    tap();
    setBusy(true); setError(null);
    try {
      setPreview(await previewOrg(code));
      track('org.preview');
    } catch (e) { setError(errorText(e)); }
    finally { setBusy(false); }
  };
  const join = async () => {
    if (busy) return;
    tap();
    setBusy(true); setError(null);
    try {
      const m = await joinOrg(code);
      set(m);
      setPreview(null); setCode('');
      track('org.join', { kind: m.kind });
    } catch (e) { setError(errorText(e)); }
    finally { setBusy(false); }
  };
  const leave = async () => {
    setConfirmLeave(false);
    setBusy(true); setError(null);
    try {
      await leaveOrg();
      set(null);
      track('org.leave');
    } catch (e) { setError(errorText(e)); }
    finally { setBusy(false); }
  };

  const joined = mine && mine !== 'missing' ? mine : null;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle} accessibilityRole="header">Kurum programı</Text>
        <View style={{ width: 40 }} />
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {!on || mine === 'missing' ? (
            <Text style={styles.cap}>Kurum programı şu an açık değil.</Text>
          ) : mine === undefined ? (
            <ActivityIndicator color={colors.ink} style={{ marginTop: 24 }} />
          ) : joined ? (
            <>
              <View style={styles.card}>
                <View style={styles.orgRow}>
                  <View style={styles.orgIcon}><Ionicons name="business-outline" size={22} color={colors.ink} /></View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={styles.orgName}>{joined.name}</Text>
                    <Text style={styles.cap}>{orgKindLabel(joined.kind)}{joined.joinedAt ? ` · ${formatTR(joined.joinedAt.slice(0, 10))} tarihinde katıldın` : ''}</Text>
                  </View>
                </View>
                {!joined.open && (
                  <Text style={styles.note}>Program sona erdi. Moyo hesabın ve verilerin değişmedi.</Text>
                )}
                {joined.open && !!joined.endsOn && (
                  <Text style={styles.cap}>Program {formatTR(joined.endsOn)} tarihine kadar sürüyor.</Text>
                )}
              </View>
              <Text style={styles.cap}>Kurumun, programa kimlerin katıldığını öğrenmez ve çocuğunun verilerini görmez.</Text>
              <Pressable onPress={() => setConfirmLeave(true)} disabled={busy} style={[styles.secondary, busy && { opacity: 0.45 }]} accessibilityRole="button">
                <Text style={[styles.secondaryText, { color: colors.danger }]}>Programdan ayrıl</Text>
              </Pressable>
            </>
          ) : preview ? (
            <>
              <View style={styles.card}>
                <View style={styles.orgRow}>
                  <View style={styles.orgIcon}><Ionicons name="business-outline" size={22} color={colors.ink} /></View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={styles.orgName}>{preview.name}</Text>
                    <Text style={styles.cap}>{orgKindLabel(preview.kind)} · kod {prettyOrgCode(code)}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.card}>
                <Text style={styles.noticeTitle}>{ORG_NOTICE_TITLE}</Text>
                {ORG_NOTICE_POINTS.map((p) => (
                  <View key={p} style={styles.point}>
                    <Ionicons name="checkmark-circle-outline" size={18} color={colors.muted} style={{ marginTop: 1 }} />
                    <Text style={styles.pointText}>{p}</Text>
                  </View>
                ))}
                <Text style={styles.cap}>{ORG_NOTICE_FOOT}</Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.lead}>Okulun, işverenin ya da çalıştığın merkez sana bir kurum kodu verdiyse buraya yaz.</Text>
              <TextInput
                value={code}
                onChangeText={(t) => { setCode(cleanOrgCode(t)); setError(null); }}
                placeholder="Kurum kodu"
                placeholderTextColor={colors.faint}
                autoCapitalize="characters"
                autoCorrect={false}
                autoComplete="off"
                returnKeyType="go"
                onSubmitEditing={check}
                maxLength={16}
                style={styles.input}
                accessibilityLabel="Kurum kodu"
              />
              <Text style={styles.cap}>Kod hiçbir özelliği açmaz; Moyo herkes için aynıdır. Kurumun, kimlerin katıldığını öğrenmez.</Text>
            </>
          )}
          {!!error && <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text>}
        </ScrollView>
        {on && mine === null && (
          <View style={styles.footer}>
            {preview ? (
              <>
                <Pressable onPress={join} disabled={busy} style={[styles.cta, busy && { opacity: 0.45 }]} accessibilityRole="button">
                  {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>Okudum, katıl</Text>}
                </Pressable>
                <Pressable onPress={() => { setPreview(null); setError(null); }} hitSlop={8} style={{ alignSelf: 'center', paddingVertical: 6 }} accessibilityRole="button">
                  <Text style={styles.link}>Vazgeç</Text>
                </Pressable>
              </>
            ) : (
              <Pressable onPress={check} disabled={!canPreview(code) || busy} style={[styles.cta, (!canPreview(code) || busy) && { opacity: 0.45 }]} accessibilityRole="button">
                {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>Devam et</Text>}
              </Pressable>
            )}
          </View>
        )}
      </KeyboardAvoidingView>
      <Dialog
        visible={confirmLeave}
        icon="business-outline"
        title="Programdan ayrılmak istiyor musun?"
        text="Katılım kaydın silinir. Moyo hesabın ve verilerin değişmez; istersen kodla yeniden katılabilirsin."
        primary="Ayrıl"
        onPrimary={leave}
        secondary="Vazgeç"
        onSecondary={() => setConfirmLeave(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 8 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  body: { padding: 20, gap: 14 },
  lead: { fontSize: 15, lineHeight: 21, color: colors.text },
  input: { height: 56, borderRadius: radius.md, backgroundColor: colors.card, paddingHorizontal: 16, fontSize: 20, fontWeight: '700', letterSpacing: 2, color: colors.text, ...glass.cardEdge },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, gap: 12, ...glass.card },
  orgRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  orgIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  orgName: { fontSize: 17, fontWeight: '700', color: colors.text },
  noticeTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  point: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  pointText: { flex: 1, fontSize: 14, lineHeight: 20, color: colors.text },
  note: { fontSize: 14, lineHeight: 20, color: colors.text },
  cap: { fontSize: 12, lineHeight: 17, color: colors.muted },
  error: { fontSize: 13, lineHeight: 18, color: colors.danger },
  footer: { paddingHorizontal: 20, paddingBottom: 8, gap: 10 },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 16, fontWeight: '700' },
  secondary: { height: 48, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontSize: 15, fontWeight: '700' },
  link: { fontSize: 15, fontWeight: '700', color: colors.link },
});
