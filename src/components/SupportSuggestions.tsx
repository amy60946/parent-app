import React, { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import Sheet from './Sheet';
import { Toggle } from './ui';
import { useAuth } from '../lib/auth';
import { useCached } from '../lib/cached';
import { isMissingRpc } from '../lib/clinic';
import { errorText } from '../lib/errors';
import { supabase } from '../lib/supabase';
import { SupportSuggestions, toSuggestions } from '../lib/supportSuggestionsRule';
import { track } from '../lib/track';

// Aile › Hesap › "Destek önerileri" (ortak öneri 20261226160000; ebeveyn aydınlatması 15-b). İzin sorulmaz, yalnız kapatılır / açılır.
async function load(): Promise<SupportSuggestions> {
  const { data, error } = await supabase.rpc('support_suggestions');
  if (error) { if (isMissingRpc(error)) return toSuggestions(null); throw error; }
  return toSuggestions(data);
}

export function useSupportSuggestions() {
  const uid = useAuth().session?.user.id;
  return useCached(uid ? `support-suggestions:${uid}` : null, load);
}

export function SupportSuggestionsSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const state = useSupportSuggestions();
  const [busy, setBusy] = useState(false);
  const s = state.data;
  const save = async (on: boolean) => {
    if (busy || !s) return;
    setBusy(true);
    state.set({ ...s, on });
    try {
      const { data, error } = await supabase.rpc('support_suggestions_set', { p_on: on, p_platform: Platform.OS });
      if (error) throw error;
      state.set(toSuggestions(data));
      track('settings.support_suggestions', { on });
    } catch (e) {
      state.set(s);
      Alert.alert('Kaydedilemedi', errorText(e));
    } finally { setBusy(false); }
  };
  return (
    <Sheet visible={visible} title="Destek önerileri" onClose={onClose}>
      <View style={styles.row}>
        <Text style={styles.body}>Rutin zorlaştığında ekibimiz rutin gidişine bakıp sana öneri sunabilir.</Text>
        <Toggle label="Destek önerileri" value={!!s?.on} onChange={save} />
      </View>
      <Text style={styles.small}>Kapatırsan çocuklarının rutin gidişine bu amaçla bakılmaz. Uygulama aynı şekilde çalışır.</Text>
      {!!s?.on && s.otherOff && <Text style={styles.small}>Ailedeki öteki ebeveyn kapattığı için şu an bakılmıyor.</Text>}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 48 },
  body: { flex: 1, fontSize: 16, lineHeight: 23, color: colors.text },
  small: { fontSize: 14, lineHeight: 20, color: colors.muted },
});
