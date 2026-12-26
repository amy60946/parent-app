import React, { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { BehaviorTopicsBox, useBehaviorTopics } from './BehaviorTopics';
import Info from './Info';
import Sheet from './Sheet';
import { useStore } from '../store';
import { formatTR, toISO } from '../dates';
import { useAuth } from '../lib/auth';
import { useCached } from '../lib/cached';
import { errorText } from '../lib/errors';
import { tap } from '../lib/haptics';
import { track } from '../lib/track';
import { intakeConsentsKey, loadIntakeConsents, saveIntakeConsent } from '../lib/intakeConsent';
import {
  INTAKE_CONSENT_DETAILS, INTAKE_CONSENT_FOOT, INTAKE_CONSENT_LINK, INTAKE_CONSENT_TEXT, INTAKE_CONSENT_WHY, intakeConsentTitle,
} from '../data/intakeConsent';

// Tanışmadaki dokuz sorunun izni (ortak akislar.md 36)
export function useIntakeConsents() {
  const uid = useAuth().session?.user.id;
  return useCached(uid ? intakeConsentsKey(uid) : null, loadIntakeConsents);
}

// Dokuz sorudan hemen önceki ekran. "Atla" ve "Onayla" aynı büyüklükte: biri ötekinden zor bulunmaz.
export function AskIntakeConsent({ child, busy, onYes, onSkip }: { child: string; busy: boolean; onYes: () => void; onSkip: () => void }) {
  const [before, after] = INTAKE_CONSENT_TEXT.split(INTAKE_CONSENT_LINK);
  const topics = useBehaviorTopics();
  const asks = !!topics.data?.text && !topics.data.answered; // bir kez sorulur
  const [topicsOn, setTopicsOn] = useState(false);
  const leave = (go: () => void) => { if (asks) topics.save(topicsOn); go(); };
  return (
    <ScrollView contentContainerStyle={styles.ask} showsVerticalScrollIndicator={false}>
      <View style={styles.icon}><Ionicons name="sparkles-outline" size={38} color={colors.ink} /></View>
      <Text style={styles.title} accessibilityRole="header">{intakeConsentTitle(child)}</Text>
      <Text style={styles.why}>{INTAKE_CONSENT_WHY}</Text>
      <Info title="Açık rızanın ayrıntısı" trigger={(open) => (
        <Text style={[styles.small, { marginTop: 4 }]}>
          {before}
          <Text style={{ textDecorationLine: 'underline' }} onPress={open} suppressHighlighting accessibilityRole="link" accessibilityHint="Ayrıntıyı açar">{INTAKE_CONSENT_LINK}</Text>
          {after}
        </Text>
      )}>
        {INTAKE_CONSENT_DETAILS.map((d) => (
          <View key={d.title} style={{ gap: 4, marginBottom: 4 }}>
            <Text style={[styles.detail, { fontWeight: '700' }]}>{d.title}</Text>
            <Text style={styles.detail}>{d.text}</Text>
          </View>
        ))}
      </Info>
      {asks && <BehaviorTopicsBox on={topicsOn} onChange={setTopicsOn} />}
      <View style={styles.buttons}>
        <Pressable onPress={() => leave(onSkip)} disabled={busy} accessibilityRole="button" style={[styles.button, { backgroundColor: colors.card }]}>
          <Text style={[styles.buttonText, { color: colors.text }]}>Atla</Text>
        </Pressable>
        <Pressable onPress={() => { tap(); leave(onYes); }} disabled={busy} accessibilityRole="button" accessibilityState={{ busy }} style={[styles.button, { backgroundColor: colors.cta }]}>
          {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={[styles.buttonText, { color: colors.onCta }]}>Onayla</Text>}
        </Pressable>
      </View>
      <Text style={styles.small}>{INTAKE_CONSENT_FOOT}</Text>
    </ScrollView>
  );
}

const dayText = (at: string) => {
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? '' : formatTR(toISO(d));
};

// Aile › Hesap › "Kişisel öneri izni": izin çocuk çocuk geri alınır
export function IntakeConsentSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { children } = useStore();
  const consents = useIntakeConsents();
  const [busy, setBusy] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]); // bu açılışta geri alınanlar: satır kaybolmaz, sonucu yazar
  const given = consents.data?.children ?? [];
  const rows = children.filter((c) => removed.includes(c.id) || given.some((g) => g.childId === c.id));
  const close = () => { setRemoved([]); onClose(); };
  const withdraw = async (id: string) => {
    setBusy(id);
    try {
      consents.set(await saveIntakeConsent(id, false));
      setRemoved((r) => [...r, id]);
      track('intake.consent', { on: false });
    } catch (e) {
      Alert.alert('İzin geri alınamadı', errorText(e));
    } finally {
      setBusy(null);
    }
  };
  const ask = (id: string, name: string) => Alert.alert(`${name} için izin geri alınsın mı?`,
    'Dokuz sorunun yanıtları silinir. Öteki yanıtların ve bugünkü önerilerin aynı kalır.',
    [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Geri al ve sil', style: 'destructive', onPress: () => { withdraw(id); } }]);
  return (
    <Sheet visible={visible} title="Kişisel öneri izni" onClose={close}>
      {rows.map((c) => {
        const g = given.find((x) => x.childId === c.id);
        const day = g ? dayText(g.at) : '';
        return (
          <View key={c.id} style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>{c.name}</Text>
              <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>
                {!g ? 'İzin geri alındı, yanıtların silindi' : day ? `İzin tarihi: ${day}` : 'İzin verdin'}
              </Text>
            </View>
            {!!g && (
              <Pressable onPress={() => ask(c.id, c.name)} disabled={busy !== null} accessibilityRole="button" accessibilityLabel={`${c.name} için izni geri al`} style={[styles.withdraw, busy === c.id && { opacity: 0.45 }]}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text }}>Geri al</Text>
              </Pressable>
            )}
          </View>
        );
      })}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  ask: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 14, paddingVertical: 12 },
  icon: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', color: colors.text, textAlign: 'center' },
  why: { fontSize: 15, lineHeight: 22, color: colors.text, textAlign: 'center' },
  small: { fontSize: 13, lineHeight: 19, color: colors.muted, textAlign: 'center' },
  detail: { fontSize: 14, lineHeight: 20, color: colors.text },
  buttons: { flexDirection: 'row', gap: 10, alignSelf: 'stretch', marginTop: 4 },
  button: { flex: 1, minHeight: 52, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  buttonText: { fontSize: 16, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56 },
  withdraw: { height: 44, paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
});
