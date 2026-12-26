import React, { useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import Info from './Info';
import Sheet from './Sheet';
import { Toggle } from './ui';
import { useAuth } from '../lib/auth';
import { useCached } from '../lib/cached';
import { isMissingRpc } from '../lib/clinic';
import { errorText } from '../lib/errors';
import { tick } from '../lib/haptics';
import { supabase } from '../lib/supabase';
import { TOPICS, TOPICS_LINK, TOPICS_NOTE, TopicsText } from '../data/behaviorTopics';

// ÖNİZLEME (26 Aralık 2026): davranış günlüğü yazılarından konu çıkarma izni. Sunucu işlevleri henüz yok; işlev yokken hiçbir yerde görünmez.
type Topics = { text: TopicsText | null; on: boolean; answered: boolean };
const read = (d: any): Topics => ({ text: d?.option === 'A' || d?.option === 'B' ? TOPICS[d.option as 'A' | 'B'] : null, on: d?.on === true, answered: d?.answered === true });
async function load(): Promise<Topics> {
  const { data, error } = await supabase.rpc('behavior_topic_consent');
  if (error) { if (isMissingRpc(error)) return read(null); throw error; }
  return read(data);
}

export function useBehaviorTopics() {
  const uid = useAuth().session?.user.id;
  const state = useCached(uid ? `behavior-topics:${uid}` : null, load);
  const [busy, setBusy] = useState(false);
  const save = async (on: boolean) => {
    if (busy) return;
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc('behavior_topic_consent_set', { p_on: on, p_platform: Platform.OS });
      if (error) throw error;
      state.set(read(data));
    } catch (e) { Alert.alert('Kaydedilemedi', errorText(e)); } finally { setBusy(false); }
  };
  return { data: state.data, busy, save };
}

function Details({ items }: { items: TopicsText['details'] }) {
  return (
    <>
      {items.map((d) => (
        <View key={d.title} style={{ gap: 4, marginBottom: 4 }}>
          <Text style={[styles.detail, { fontWeight: '700' }]}>{d.title}</Text>
          <Text style={styles.detail}>{d.text}</Text>
        </View>
      ))}
    </>
  );
}

// Ayrı bölüm, ayrı kutu: işaretsiz gelir; seçim ekranın iki düğmesinde de kaydedilir (çağıran `save` eder)
export function BehaviorTopicsBox({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  const t = useBehaviorTopics().data?.text;
  if (!t) return null;
  const [before, after] = t.text.split(TOPICS_LINK);
  return (
    <View style={styles.box}>
      <Text style={styles.h} accessibilityRole="header">{t.title}</Text>
      <Info title={t.title} trigger={(open) => (
        <Pressable onPress={() => { tick(); onChange(!on); }} style={styles.check} accessibilityRole="checkbox"
          accessibilityState={{ checked: on }} aria-checked={on} accessibilityLabel={t.text}>
          <Ionicons name={on ? 'checkbox' : 'square-outline'} size={24} color={on ? colors.sel : colors.muted} />
          <Text style={[styles.detail, { flex: 1 }]}>
            {before}<Text style={{ textDecorationLine: 'underline' }} onPress={open} suppressHighlighting accessibilityRole="link">{TOPICS_LINK}</Text>{after}
          </Text>
        </Pressable>
      )}><Details items={t.details} /></Info>
      <Text style={styles.small}>{TOPICS_NOTE}</Text>
    </View>
  );
}

// Aile › Hesap
export function BehaviorTopicsSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { data, save } = useBehaviorTopics();
  if (!data?.text) return null;
  return (
    <Sheet visible={visible} title={data.text.title} onClose={onClose}>
      <View style={styles.row}>
        <Text style={[styles.detail, { flex: 1 }]}>{data.text.text}</Text>
        <Toggle value={data.on} onChange={save} />
      </View>
      <Details items={data.text.details} />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  box: { alignSelf: 'stretch', backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, gap: 6, marginTop: 6 },
  h: { fontSize: 16, fontWeight: '700', color: colors.text },
  small: { fontSize: 13, lineHeight: 19, color: colors.muted },
  check: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, minHeight: 48, paddingTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 48 },
  detail: { fontSize: 14, lineHeight: 20, color: colors.text },
});
