import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform, AccessibilityInfo } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { IconButton } from '../components/ui';
import Dialog from '../components/Dialog';
import { colors, radius, glass } from '../theme';
import { useCached } from '../lib/cached';
import { ORG_KEY, loadOrgMine, previewOrg, joinOrg, leaveOrg, canPreview, cleanOrgCode, type OrgPreview } from '../lib/org';
import { ORG_TEXT as T } from '../data/orgNotice';
import { useFlag } from '../clientConfig';
import { errorText } from '../lib/errors';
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
  // Önizlenen kod kurum bilgisiyle birlikte tutulur: katılım her zaman bilgilendirmesi gösterilen koda gider (Codex incelemesi)
  const [preview, setPreview] = useState<(OrgPreview & { code: string }) | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmLeave, setConfirmLeave] = useState(false);

  // Bayrak kapalıysa ya da sunucu hazır değilse ekran açık kalmaz (Hesap satırı zaten gizli)
  useEffect(() => { if (!on || mine === 'missing') navigation.goBack(); }, [on, mine, navigation]);
  const fail = (e: unknown) => { const t = errorText(e); setError(t); AccessibilityInfo.announceForAccessibility(t); };

  const check = async () => {
    if (!canPreview(code) || busy) return;
    tap();
    const asked = code;
    setBusy(true); setError(null);
    try {
      setPreview({ ...(await previewOrg(asked)), code: asked });
      track('org.preview');
    } catch (e) { fail(e); }
    finally { setBusy(false); }
  };
  const join = async () => {
    if (busy || !preview) return;
    tap();
    setBusy(true); setError(null);
    try {
      const m = await joinOrg(preview.code);
      set(m);
      setPreview(null); setCode('');
      track('org.join', { kind: m.kind });
    } catch (e) { fail(e); }
    finally { setBusy(false); }
  };
  const leave = async () => {
    setConfirmLeave(false);
    setBusy(true); setError(null);
    try {
      await leaveOrg();
      set(null);
      track('org.leave');
    } catch (e) { fail(e); }
    finally { setBusy(false); }
  };

  const joined = mine && mine !== 'missing' ? mine : null;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle} accessibilityRole="header">{T.title}</Text>
        <View style={{ width: 40 }} />
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {!on || mine === 'missing' ? null : mine === undefined ? (
            <ActivityIndicator color={colors.ink} style={{ marginTop: 24 }} />
          ) : joined ? (
            <>
              <View style={styles.card}>
                <View style={styles.orgRow}>
                  <View style={styles.orgIcon}><Ionicons name="business-outline" size={22} color={colors.ink} /></View>
                  <Text style={[styles.orgName, { flex: 1 }]}>{T.after(joined.name)}</Text>
                </View>
              </View>
              <Pressable onPress={() => setConfirmLeave(true)} disabled={busy} style={[styles.secondary, busy && { opacity: 0.45 }]} accessibilityRole="button">
                <Text style={[styles.secondaryText, { color: colors.danger }]}>{T.leave}</Text>
              </Pressable>
            </>
          ) : preview ? (
            <View style={styles.card}>
              <View style={styles.orgRow}>
                <View style={styles.orgIcon}><Ionicons name="business-outline" size={22} color={colors.ink} /></View>
                <Text style={[styles.orgName, { flex: 1 }]}>{T.before(preview.name)}</Text>
              </View>
              {T.points.map((p) => (
                <View key={p} style={styles.point}>
                  <Ionicons name="checkmark-circle-outline" size={18} color={colors.muted} style={{ marginTop: 1 }} />
                  <Text style={styles.pointText}>{p}</Text>
                </View>
              ))}
              <Pressable onPress={() => navigation.navigate('LegalText', { key: 'aydinlatma-ebeveyn' })} hitSlop={8} accessibilityRole="link" style={{ alignSelf: 'flex-start' }}>
                <Text style={styles.link}>{T.noticeLink}</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Text style={styles.lead}>{T.intro}</Text>
              <TextInput
                value={code}
                onChangeText={(t) => { setCode(cleanOrgCode(t)); setError(null); }}
                editable={!busy}
                placeholder={T.field}
                placeholderTextColor={colors.faint}
                autoCapitalize="characters"
                autoCorrect={false}
                autoComplete="off"
                returnKeyType="go"
                onSubmitEditing={check}
                maxLength={16}
                style={styles.input}
                accessibilityLabel={T.field}
              />
            </>
          )}
          {!!error && <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text>}
        </ScrollView>
        {on && mine === null && (
          <View style={styles.footer}>
            {preview ? (
              <>
                <Pressable onPress={join} disabled={busy} style={[styles.cta, busy && { opacity: 0.45 }]} accessibilityRole="button" accessibilityLabel={T.join} accessibilityState={{ disabled: busy, busy }}>
                  {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>{T.join}</Text>}
                </Pressable>
                <Pressable onPress={() => { setPreview(null); setError(null); }} disabled={busy} hitSlop={8} style={[{ alignSelf: 'center', paddingVertical: 6 }, busy && { opacity: 0.45 }]} accessibilityRole="button" accessibilityState={{ disabled: busy }}>
                  <Text style={styles.link}>{T.cancel}</Text>
                </Pressable>
              </>
            ) : (
              <Pressable onPress={check} disabled={!canPreview(code) || busy} style={[styles.cta, (!canPreview(code) || busy) && { opacity: 0.45 }]} accessibilityRole="button" accessibilityLabel={T.next} accessibilityState={{ disabled: !canPreview(code) || busy, busy }}>
                {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={styles.ctaText}>{T.next}</Text>}
              </Pressable>
            )}
          </View>
        )}
      </KeyboardAvoidingView>
      <Dialog
        visible={confirmLeave}
        icon="business-outline"
        title={T.leaveTitle}
        text={T.leaveText}
        primary={T.leaveYes}
        onPrimary={leave}
        secondary={T.cancel}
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
  point: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  pointText: { flex: 1, fontSize: 14, lineHeight: 20, color: colors.text },
  error: { fontSize: 13, lineHeight: 18, color: colors.danger },
  footer: { paddingHorizontal: 20, paddingBottom: 8, gap: 10 },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 16, fontWeight: '700' },
  secondary: { height: 48, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontSize: 15, fontWeight: '700' },
  link: { fontSize: 15, fontWeight: '700', color: colors.link },
});
