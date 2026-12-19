import React from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { colors } from '../theme';
import { Card, Toggle } from './ui';
import { InfoTitle } from './Info';
import DateField from './DateField';
import { supabase } from '../lib/supabase';
import { useCached } from '../lib/cached';
import { errorText } from '../lib/errors';
import { track } from '../lib/track';
import { ChildPush, fromRow, quietProblem, SCHOOL_FROM, SCHOOL_TO } from '../lib/childPush';

// Aile › çocuk: "Çocuğa bildirim" (K7 B; ortak akislar.md "Çocuğa push"). Varsayılan kapalı; açılınca Moyo Oyun
// çocuğun cihazında BİR KEZ bildirim izni ister (kullanıcı 19 Aralık 2026: "bildirim izni ilk açılırsa gelsin").
// Sessiz saatlerde (gece + isteğe bağlı hafta içi okul saati) bildirim gitmez. Kural src/lib/childPush.ts.
export const childPushKey = (childId: string) => `child-push:${childId}`;

export function ChildPushCard({ childId, linked }: { childId: string; linked: boolean }) {
  const { data, error, set } = useCached(childPushKey(childId), async () => {
    const { data: row, error: e } = await supabase.from('child_push_settings')
      .select('enabled, quiet_from, quiet_to, school_quiet').eq('child_id', childId).maybeSingle();
    if (e) throw e;
    return fromRow(row as any);
  });
  const [saving, setSaving] = React.useState(false);

  const save = async (next: ChildPush) => {
    const prev = data;
    if (!prev || saving) return;
    const problem = quietProblem(next.quietFrom, next.quietTo);
    if (problem) { Alert.alert('Sessiz saatler', problem); return; }
    set(next); // iyimser
    setSaving(true);
    const { error: e } = await supabase.rpc('parent_set_child_push', {
      p_child: childId, p_enabled: next.enabled, p_quiet_from: next.quietFrom, p_quiet_to: next.quietTo, p_school_quiet: next.schoolQuiet,
    });
    setSaving(false);
    if (e) { set(prev); Alert.alert('Kaydedilemedi', errorText(e)); return; }
    if (next.enabled !== prev.enabled) track('child.push', { enabled: next.enabled });
  };

  return (
    <Card style={{ gap: 12 }}>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <InfoTitle
            title="Çocuğa bildirim"
            style={styles.h}
            info="Kapalıyken çocuğuna hiç bildirim gitmez. Açarsan Moyo Oyun, çocuğunun cihazında bir kez bildirim izni ister. Bildirimler kısa ve sakindir; görev adı ya da not içermez. Sessiz saatlerde bildirim gitmez, haber oyunu açınca görünür. İstediğin an kapatabilirsin; kapatınca o cihaz bildirim almaz."
          />
        </View>
        {data === undefined ? (
          error ? null : <ActivityIndicator color={colors.muted} />
        ) : (
          <Toggle value={data.enabled} onChange={(v) => save({ ...data, enabled: v })} />
        )}
      </View>
      {data === undefined && error ? (
        <Text style={styles.cap}>Bildirim ayarı okunamadı. Biraz sonra yeniden dene.</Text>
      ) : data && !data.enabled ? (
        <Text style={styles.cap}>Kapalı: çocuğuna bildirim gitmez.</Text>
      ) : data ? (
        <View style={{ gap: 12 }}>
          {!linked && <Text style={styles.cap}>Oyun bu çocuğun cihazına bağlanınca izin istenir.</Text>}
          <Text style={styles.sub}>Sessiz saatler</Text>
          <View style={styles.timeRow}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.cap}>Başlangıç</Text>
              <DateField mode="time" value={data.quietFrom} onChange={(v) => { if (v) save({ ...data, quietFrom: v }); }} placeholder="20:30" bg={colors.inset} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.cap}>Bitiş</Text>
              <DateField mode="time" value={data.quietTo} onChange={(v) => { if (v) save({ ...data, quietTo: v }); }} placeholder="08:00" bg={colors.inset} />
            </View>
          </View>
          <View style={styles.head}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Okul saatlerinde gönderme</Text>
              <Text style={styles.cap}>Hafta içi {SCHOOL_FROM}–{SCHOOL_TO}</Text>
            </View>
            <Toggle value={data.schoolQuiet} onChange={(v) => save({ ...data, schoolQuiet: v })} />
          </View>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  h: { fontSize: 16, fontWeight: '700', color: colors.text },
  sub: { fontSize: 13, fontWeight: '700', color: colors.text },
  label: { fontSize: 15, fontWeight: '600', color: colors.text },
  cap: { fontSize: 13, color: colors.muted, lineHeight: 18 },
  timeRow: { flexDirection: 'row', gap: 12 },
});
