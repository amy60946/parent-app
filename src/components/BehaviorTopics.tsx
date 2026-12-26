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
import { TOPICS_CONSENT, TOPICS_DETAILS, TOPICS_FAMILY, TOPICS_LINK, TOPICS_TEXT, TOPICS_TITLE, TOPICS_WHY } from '../data/behaviorTopics';

// ÖNİZLEME (26 Aralık 2026): davranış günlüğü yazılarından konu çıkarma izni. Sunucu işlevleri henüz yok; işlev yokken hiçbir yerde görünmez.
type Topics = { available: boolean; on: boolean };
const read = (d: any): Topics => ({ available: d?.available === true, on: d?.on === true });
async function load(): Promise<Topics> {
  const { data, error } = await supabase.rpc('behavior_topic_consent');
  if (error) { if (isMissingRpc(error)) return read(null); throw error; }
  return read(data);
}

export function useBehaviorTopics() {
  const uid = useAuth().session?.user.id;
  const state = useCached(uid ? `behavior-topics:${uid}` : null, load);
  const [busy, setBusy] = useState(false);
  const save = async (on: boolean) => { // dokununca kaydedilir; onay sunucudan dönmeden açık gösterilmez
    if (busy) return;
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc('behavior_topic_consent_set', { p_on: on, p_version: on ? TOPICS_CONSENT : null, p_platform: Platform.OS });
      if (error) throw error;
      state.set(read(data));
    } catch (e) { Alert.alert('Kaydedilemedi', errorText(e)); } finally { setBusy(false); }
  };
  return { data: state.data, busy, save };
}

function Details({ sentence }: { sentence?: boolean }) {
  return (
    <>
      {sentence && <Text style={styles.body}>{TOPICS_FAMILY}</Text>}
      {TOPICS_DETAILS.map((d) => (
        <View key={d.title} style={{ gap: 4, marginBottom: 4 }}>
          <Text style={[styles.detail, { fontWeight: '700' }]}>{d.title}</Text>
          <Text style={styles.detail}>{d.text}</Text>
        </View>
      ))}
    </>
  );
}

// Tanışmadaki "Açık rıza" ekranının içindeki ayrı bölüm: kutu işaretsiz gelir, "Atla" ve "Onayla"dan bağımsızdır
export function BehaviorTopicsBox() {
  const { data, busy, save } = useBehaviorTopics();
  if (!data?.available) return null;
  const [before, after] = TOPICS_TEXT.split(TOPICS_LINK);
  return (
    <View style={styles.box}>
      <Text style={styles.h} accessibilityRole="header">{TOPICS_TITLE}</Text>
      <Text style={styles.small}>{TOPICS_WHY}</Text>
      <Info title={TOPICS_TITLE} trigger={(open) => (
        <Pressable onPress={() => { tick(); save(!data.on); }} disabled={busy} style={styles.check} accessibilityRole="checkbox"
          accessibilityState={{ checked: data.on, busy }} aria-checked={data.on} accessibilityLabel={TOPICS_TEXT}>
          <Ionicons name={data.on ? 'checkbox' : 'square-outline'} size={24} color={data.on ? colors.sel : colors.muted} />
          <Text style={[styles.detail, { flex: 1 }]}>
            {before}<Text style={{ textDecorationLine: 'underline' }} onPress={open} suppressHighlighting accessibilityRole="link">{TOPICS_LINK}</Text>{after}
          </Text>
        </Pressable>
      )}><Details sentence /></Info>
    </View>
  );
}

// Aile › Hesap › "Davranış konuları"
export function BehaviorTopicsSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { data, save } = useBehaviorTopics();
  return (
    <Sheet visible={visible} title={TOPICS_TITLE} onClose={onClose}>
      <View style={styles.row}>
        <Text style={[styles.body, { flex: 1 }]}>{TOPICS_TEXT.replace(' da ', ' ')}</Text>
        <Toggle value={!!data?.on} onChange={save} />
      </View>
      <Text style={styles.small}>{TOPICS_FAMILY}</Text>
      <Details />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  box: { alignSelf: 'stretch', backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, gap: 6, marginTop: 6 },
  h: { fontSize: 16, fontWeight: '700', color: colors.text },
  small: { fontSize: 13, lineHeight: 19, color: colors.muted },
  check: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 48 },
  body: { fontSize: 16, lineHeight: 23, color: colors.text },
  detail: { fontSize: 14, lineHeight: 20, color: colors.text },
});
