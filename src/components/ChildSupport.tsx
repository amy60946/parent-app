import React, { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import Info from './Info';
import Sheet from './Sheet';
import { Card } from './ui';
import { useStore } from '../store';
import { formatTR, toISO } from '../dates';
import { useAuth } from '../lib/auth';
import { useCached } from '../lib/cached';
import { useFlag } from '../clientConfig';
import { errorText } from '../lib/errors';
import { tap } from '../lib/haptics';
import { track } from '../lib/track';
import { CHILD_SUPPORT_FLAG, childSupportKey, loadChildSupport, saveChildSupport } from '../lib/childSupport';
import { SupportState, supportState } from '../lib/childSupportRule';
import {
  CHILD_SUPPORT, CHILD_SUPPORT_DETAILS, CHILD_SUPPORT_FOOT, CHILD_SUPPORT_LINK, CHILD_SUPPORT_WAITING, childSupportText, childSupportTitle, childSupportWhy,
} from '../data/childSupport';

// "[Ad] için destek": çocuğun gidişinin izlenmesi izni (ortak hukuk/30 bölüm 4). Kendiliğinden sorulmaz; ebeveyn çocuğun
// sayfasındaki karttan açar. "Şimdi değil" kayıt yazmaz; geri alma yazar. Geri alma aynı yerden ya da Aile › Hesap › "Destek izni"nden, onay penceresi olmadan.
export function useChildSupport() {
  const uid = useAuth().session?.user.id;
  const flag = useFlag(CHILD_SUPPORT_FLAG);
  const support = useCached(uid ? childSupportKey(uid) : null, loadChildSupport);
  const [busy, setBusy] = useState<string | null>(null);
  const save = async (childId: string, on: boolean) => {
    if (busy) return false;
    setBusy(childId);
    try {
      support.set(await saveChildSupport(childId, on));
      track('child.support_consent', { on });
      return true;
    } catch (e) {
      Alert.alert(on ? 'Onay kaydedilemedi' : 'İzin geri alınamadı', errorText(e));
      support.reload(); // metin sürümü değişmiş olabilir
      return false;
    } finally {
      setBusy(null);
    }
  };
  return { data: support.data, busy, save, state: (childId: string) => supportState(childId, support.data, flag, CHILD_SUPPORT) };
}

const STATUS: Record<Exclude<SupportState, 'hidden'>, string> = {
  off: 'Kapalı', renew: 'İzin metni yenilendi, onayın gerekiyor', waiting: 'Öteki ebeveynin izni bekleniyor', on: 'Açık', given: 'İzin verdin',
};

const dayText = (at: string) => {
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? '' : formatTR(toISO(d));
};

export function ChildSupportCard({ childId, name }: { childId: string; name: string }) {
  const { data, busy, save, state } = useChildSupport();
  const [open, setOpen] = useState(false);
  const now = state(childId);
  if (now === 'hidden') return null;
  const ask = now === 'off' || now === 'renew';
  const day = dayText(data?.children.find((c) => c.childId === childId)?.at ?? '');
  const [before, after] = childSupportText(name).split(CHILD_SUPPORT_LINK);
  const close = () => setOpen(false);
  const decide = async (on: boolean) => { if (await save(childId, on)) close(); };
  return (
    <Card style={{ padding: 0 }}>
      <Pressable onPress={() => setOpen(true)} style={styles.row} accessibilityRole="button" accessibilityLabel={`${childSupportTitle(name)}: ${STATUS[now]}`}>
        <View style={{ flex: 1 }}>
          <Text style={styles.h}>{childSupportTitle(name)}</Text>
          <Text style={styles.status}>{STATUS[now]}</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={colors.faint} />
      </Pressable>
      {/* Geri alma düğmesi altta sabit: uzun ayrıntının altında kalmaz, onay vermek kadar kolay bulunur */}
      <Sheet visible={open} title={childSupportTitle(name)} onClose={close} footer={ask ? undefined : (
        <Pressable onPress={() => { tap(); decide(false); }} disabled={busy !== null} accessibilityRole="button" accessibilityState={{ busy: busy !== null }}
          style={[styles.button, styles.foot]}>
          {busy ? <ActivityIndicator color={colors.text} /> : <Text style={[styles.buttonText, { color: colors.text }]}>İzni geri al</Text>}
        </Pressable>
      )}>
        <Text style={styles.why}>{childSupportWhy(name)}</Text>
        {ask ? (
          <>
            <Info title="Açık rızanın ayrıntısı" trigger={(show) => (
              <Text style={styles.small}>
                {before}
                <Text style={{ textDecorationLine: 'underline' }} onPress={show} suppressHighlighting accessibilityRole="link" accessibilityHint="Ayrıntıyı açar">{CHILD_SUPPORT_LINK}</Text>
                {after}
              </Text>
            )}>
              <Details />
            </Info>
            <View style={styles.buttons}>
              <Pressable onPress={close} disabled={busy !== null} accessibilityRole="button" style={[styles.button, { backgroundColor: colors.inset }]}>
                <Text style={[styles.buttonText, { color: colors.text }]}>Şimdi değil</Text>
              </Pressable>
              <Pressable onPress={() => { tap(); decide(true); }} disabled={busy !== null} accessibilityRole="button" accessibilityState={{ busy: busy !== null }}
                style={[styles.button, { backgroundColor: colors.cta }]}>
                {busy ? <ActivityIndicator color={colors.onCta} /> : <Text style={[styles.buttonText, { color: colors.onCta }]}>Onayla</Text>}
              </Pressable>
            </View>
            <Text style={[styles.small, { textAlign: 'center' }]}>{CHILD_SUPPORT_FOOT}</Text>
          </>
        ) : (
          <>
            {now === 'waiting' && <Text style={styles.why}>{CHILD_SUPPORT_WAITING}</Text>}
            <Details />
            {!!day && <Text style={styles.small}>İzin tarihi: {day}</Text>}
          </>
        )}
      </Sheet>
    </Card>
  );
}

function Details() {
  return (
    <>
      {CHILD_SUPPORT_DETAILS.map((d) => (
        <View key={d.title} style={{ gap: 4 }}>
          <Text style={[styles.detail, { fontWeight: '700' }]}>{d.title}</Text>
          <Text style={styles.detail}>{d.text}</Text>
        </View>
      ))}
    </>
  );
}

// Aile › Hesap › "Destek izni": yalnız geçerli izin varken görünür
export function ChildSupportSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { children } = useStore();
  const { data, busy, save } = useChildSupport();
  const [removed, setRemoved] = useState<string[]>([]); // bu açılışta geri alınanlar: satır kaybolmaz, sonucu yazar
  const given = data?.children ?? [];
  const rows = children.filter((c) => removed.includes(c.id) || given.some((g) => g.childId === c.id));
  const close = () => { setRemoved([]); onClose(); };
  return (
    <Sheet visible={visible} title="Destek izni" onClose={close}>
      {rows.map((c) => {
        const g = given.find((x) => x.childId === c.id);
        const day = g ? dayText(g.at) : '';
        return (
          <View key={c.id} style={styles.line}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>{c.name}</Text>
              <Text style={[styles.status, { marginTop: 2 }]}>{!g ? 'İzin geri alındı, izleme durdu' : day ? `İzin tarihi: ${day}` : 'İzin verdin'}</Text>
            </View>
            {!!g && (
              <Pressable onPress={async () => { tap(); if (await save(c.id, false)) setRemoved((r) => [...r, c.id]); }} disabled={busy !== null}
                accessibilityRole="button" accessibilityLabel={`${c.name} için izni geri al`} style={[styles.withdraw, busy === c.id && { opacity: 0.45 }]}>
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
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, minHeight: 56 },
  h: { fontSize: 15, fontWeight: '700', color: colors.text },
  status: { fontSize: 13, color: colors.muted, marginTop: 3 },
  why: { fontSize: 15, lineHeight: 22, color: colors.text },
  small: { fontSize: 13, lineHeight: 19, color: colors.muted },
  detail: { fontSize: 14, lineHeight: 20, color: colors.text },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 4 },
  button: { flex: 1, minHeight: 52, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  foot: { flex: 0, marginTop: 14, backgroundColor: colors.inset },
  buttonText: { fontSize: 16, fontWeight: '700' },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56 },
  withdraw: { height: 44, paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
});
