import React from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { colors } from '../theme';
import { Card, Toggle, Segmented } from './ui';
import { InfoTitle } from './Info';
import DateField from './DateField';
import FieldPair from './FieldPair';
import { supabase } from '../lib/supabase';
import { peekCached, useCached } from '../lib/cached';
import { childPushKey, loadChildPush } from '../lib/childPushData';
import { addDays, fromISO, toISO, todayISO } from '../dates';
import { errorText } from '../lib/errors';
import { track } from '../lib/track';
import { ChildPush, isPaused, quietProblem, PAUSE_MAX_DAYS, SCHOOL_FROM, SCHOOL_TO } from '../lib/childPush';

// Aile › çocuk: "Çocuğa bildirim" (K7 B; ortak akislar.md "Çocuğa push"). Varsayılan AÇIK (Oguz kararı 26 Aralık 2026; satırı sunucu
// yazar, ortak 20261227100000_child_push_default_on.sql); ebeveyn buradan kapatır. Telefon iznini çocuk oyundaki kısa soruda verir.
// Sessiz saatlerde (gece + isteğe bağlı hafta içi okul saati) bildirim gitmez. Kural src/lib/childPush.ts.
// Hatırlatmalar (ortak akislar.md "Çocuğa hatırlatma", kullanıcı kararı 19 Aralık 2026): günlük sınır (Az / Dengeli / Daha çok = 1 / 2 / 3)
// ve "Hatırlatmaları duraklat" (tarih dahil, en çok 90 gün). Ekran metninde sayı / sıklık yazılmaz (Koordinatör notu).
// Sunucuda hatırlatma sütunları yoksa (öneri uygulanmadan) bu bölüm görünmez.

const CAP_OPTIONS: { id: '1' | '2' | '3'; label: string }[] = [
  { id: '1', label: 'Az' }, { id: '2', label: 'Dengeli' }, { id: '3', label: 'Daha çok' },
];

export function ChildPushCard({ childId, linked }: { childId: string; linked: boolean }) {
  const { data, error, set, reload } = useCached(childPushKey(childId), () => loadChildPush(childId));
  const [saving, setSaving] = React.useState(false);

  // Geri alma yalnız ekranda hâlâ bu değişiklik duruyorsa: geciken hata, sonradan okunan güncel ayarın üstüne yazmasın
  const undo = (next: ChildPush, prev: ChildPush) => { if (peekCached(childPushKey(childId)) === next) set(prev); reload(); };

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
    if (e) { undo(next, prev); Alert.alert('Kaydedilemedi', errorText(e)); return; }
    if (next.enabled !== prev.enabled) track('child.push', { enabled: next.enabled });
  };

  // Hatırlatma sınırı ve duraklatma (ayrı sunucu işlevi)
  const saveReminders = async (asked: ChildPush) => {
    // Süresi dolmuş duraklatma tarihi yeniden gönderilmez: sunucu geçmiş tarihi reddeder, sınır değiştirilemezdi
    const next = isPaused(asked.pausedUntil, todayISO()) ? asked : { ...asked, pausedUntil: null };
    const prev = data;
    if (!prev || saving) return;
    set(next);
    setSaving(true);
    const { error: e } = await supabase.rpc('parent_set_child_reminders', {
      p_child: childId, p_cap: next.reminderCap, p_paused_until: next.pausedUntil,
    });
    setSaving(false);
    if (e) { undo(next, prev); Alert.alert('Kaydedilemedi', errorText(e)); return; }
    if (next.pausedUntil !== prev.pausedUntil) track('child.reminders_pause', { paused: !!next.pausedUntil });
    else track('child.reminders_cap', { cap: next.reminderCap });
  };
  const today = todayISO();
  const paused = !!data && isPaused(data.pausedUntil, today);
  const pauseMax = toISO(addDays(fromISO(today), PAUSE_MAX_DAYS));

  return (
    <Card style={{ gap: 12 }}>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <InfoTitle
            title="Çocuğa bildirim"
            style={styles.h}
            info="Leikki Oyun çocuğuna kısa ve sakin haberler, seçtiğin saatte de hatırlatma gönderir; görev adı ya da not içermez. Bildirim gelmesi için çocuğunun telefonunda da izin verilmiş olmalı. Sessiz saatlerde bildirim gitmez, haber oyunu açınca görünür. Kapatırsan çocuğuna hiç bildirim gitmez."
          />
        </View>
        {data === undefined ? (
          error ? null : <ActivityIndicator color={colors.muted} />
        ) : (
          <Toggle label="Çocuğa bildirim" value={data.enabled} onChange={(v) => save({ ...data, enabled: v })} />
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
          <FieldPair gap={12}
            first={(open) => (
              <View style={{ gap: 4 }}>
                <Text style={styles.cap}>Başlangıç</Text>
                <DateField mode="time" value={data.quietFrom} onChange={(v) => { if (v) save({ ...data, quietFrom: v }); }} placeholder="20:30" bg={colors.inset} onOpenChange={open} />
              </View>
            )}
            second={(open) => (
              <View style={{ gap: 4 }}>
                <Text style={styles.cap}>Bitiş</Text>
                <DateField mode="time" value={data.quietTo} onChange={(v) => { if (v) save({ ...data, quietTo: v }); }} placeholder="07:00" bg={colors.inset} onOpenChange={open} />
              </View>
            )} />
          <View style={styles.head}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Okul saatlerinde gönderme</Text>
              <Text style={styles.cap}>Hafta içi {SCHOOL_FROM}–{SCHOOL_TO}</Text>
            </View>
            <Toggle label="Okul saatlerinde gönderme" value={data.schoolQuiet} onChange={(v) => save({ ...data, schoolQuiet: v })} />
          </View>
          {data.remindersReady && (
            <View style={[{ gap: 12 }, styles.section]}>
              <InfoTitle
                title="Hatırlatmalar"
                style={styles.sub}
                info="Her rutin için günde tek hatırlatma gider; rutine bağlı olmayan adımlar kendi saatinde hatırlatılır. Yaptığı adım hatırlatılmaz, sessiz saatte hatırlatma gitmez. Uzun süre yapılmayan adımın hatırlatması seyrekleşir ve sana haber veririz."
              />
              <View style={{ gap: 6 }}>
                <Text style={styles.label}>Rutine bağlı olmayan adımlar</Text>
                <Segmented options={CAP_OPTIONS} value={String(data.reminderCap) as '1' | '2' | '3'}
                  onChange={(v) => saveReminders({ ...data, reminderCap: Number(v) as 1 | 2 | 3 })} />
                <Text style={styles.cap}>Bu adımlar için gün içinde gidebilecek hatırlatma miktarı.</Text>
              </View>
              <View style={styles.head}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Hatırlatmaları duraklat</Text>
                  <Text style={styles.cap}>Tatilde ya da yoğun günlerde. Diğer bildirimler etkilenmez.</Text>
                </View>
                <Toggle label="Hatırlatmaları duraklat" value={paused} onChange={(v) => saveReminders({ ...data, pausedUntil: v ? toISO(addDays(fromISO(today), 7)) : null })} />
              </View>
              {paused && data.pausedUntil && (
                <View style={{ gap: 4 }}>
                  <Text style={styles.cap}>Bu tarih dahil hatırlatma gitmez</Text>
                  <DateField mode="date" value={data.pausedUntil} minimumDate={fromISO(today)} maximumDate={fromISO(pauseMax)} bg={colors.inset}
                    onChange={(v) => { if (v) saveReminders({ ...data, pausedUntil: v }); }} placeholder="Tarih seç" />
                </View>
              )}
            </View>
          )}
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
  section: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, paddingTop: 12 },
});
