import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { FlatList } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { Avatar, IconButton, Segmented } from '../components/ui';
import Info from '../components/Info';
import Dialog from '../components/Dialog';
import { useStore } from '../store';
import { useParentTasks } from '../parentTasks';
import { supabase } from '../lib/supabase';
import { giftItems, giftKinds, giftName, GiftKind } from '../data/giftItems';
import { track } from '../lib/track';
import { errorText } from '../lib/errors';
import { tick, tap } from '../lib/haptics';
import { useKeyboardHeight } from '../lib/useKeyboardHeight';
import { uuid } from '../lib/uuid';

// Hediye dükkânı (kullanıcı isteği 27 Ekim 2026; ortak akislar.md 18): ebeveyn görevlerinden kazanılan taşla çocuğa oyunda eşya.
// Liste ve fiyat sunucudan (gift_items), ad ve simge uygulamada (data/giftItems). Gönderilen hediye oyunda posta kutusuna düşer.
type Item = { id: string; stones: number };
const NOTE_MAX = 140;

export default function GiftShopScreen({ navigation }: any) {
  const { children } = useStore();
  const pt = useParentTasks();
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [picked, setKid] = useState(children[0]?.id);
  const kid = children.some((c) => c.id === picked) ? picked : children[0]?.id; // çocuk sonradan geldiyse ya da silindiyse ilk çocuk
  const kb = useKeyboardHeight();
  const [kind, setKind] = useState<GiftKind | 'all'>('all');
  const [pick, setPick] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const bal = pt.me ? pt.balance(pt.me) : 0;

  const read = async (): Promise<Item[] | null> => {
    const { data, error } = await supabase.from('gift_items').select('item_id, stones, sort').order('sort');
    return error ? null : (data as any[]).map((r) => ({ id: r.item_id, stones: r.stones }));
  };
  const load = useCallback(() => {
    setFailed(false); setItems(null);
    read().then((l) => { setFailed(!l); setItems(l ?? []); });
  }, []);
  useEffect(load, [load]);

  const list = useMemo(() => (items ?? []).filter((i) => kind === 'all' || giftItems[i.id]?.kind === kind), [items, kind]);
  const chosen = items?.find((i) => i.id === pick);
  const child = children.find((c) => c.id === kid);

  // Aynı çocuk ve eşya için yeniden denemede kimlik aynı kalır: yanıt yolda kaybolduysa ikinci hediye gitmez, ikinci kez taş düşmez
  const gift = useRef({ key: '', id: '' });
  const priceChanged = (price: number) => Alert.alert('Fiyat değişti', `${giftName(chosen!.id)} artık ${price} Güneş Taşı. Göndermek istersen yeniden dokun.`);

  const send = async () => {
    if (!chosen || !child) return;
    setBusy(true); // yanıt gelene kadar çocuk, eşya ve not kilitli: ikinci hediyenin seçimi silinmesin
    const key = `${child.id}|${chosen.id}`;
    if (gift.current.key !== key) gift.current = { key, id: uuid() };
    // Fiyat bu arada değiştiyse gösterilen fiyatla onay alınmış sayılmaz: sunucu gösterilen fiyatı denetler (price_changed).
    const base = { p_child_id: child.id, p_item_id: chosen.id, p_note: note.trim() || null };
    let { data, error } = await supabase.rpc('send_gift', { ...base, p_expected_stones: chosen.stones, p_gift_id: gift.current.id });
    if (error?.code === 'PGRST202') { // eski sunucu iki alanı tanımıyor, istek hiç çalışmadı: fiyatı önce kendimiz okuruz
      const now = await read();
      if (!now) { setBusy(false); return Alert.alert('Gönderilemedi', 'Fiyat doğrulanamadı. İnternet bağlantını kontrol edip yeniden dene.'); }
      const price = now.find((i) => i.id === chosen.id)?.stones;
      if (price !== chosen.stones) {
        setBusy(false); setItems(now);
        if (price === undefined) { setPick(null); return Alert.alert('Gönderilemedi', 'Bu eşya artık dükkânda yok.'); }
        return priceChanged(price);
      }
      ({ data, error } = await supabase.rpc('send_gift', base));
    }
    setBusy(false);
    if (error) return Alert.alert('Gönderilemedi', errorText(error));
    const r = data as { ok: boolean; error?: string; price?: number };
    if (r.error === 'price_changed' && typeof r.price === 'number') {
      const price = r.price;
      setItems((l) => (l ?? []).map((i) => (i.id === chosen.id ? { ...i, stones: price } : i)));
      read().then((l) => { if (l) setItems(l); });
      return priceChanged(price);
    }
    if (!r.ok && r.error === 'unknown_item') { setPick(null); read().then((l) => { if (l) setItems(l); }); }
    if (!r.ok) return Alert.alert(r.error === 'not_enough_stones' ? 'Güneş Taşı yetmiyor' : 'Gönderilemedi',
      r.error === 'not_enough_stones' ? 'Sana atanan adımlarda "Yaptım" diyerek Güneş Taşı kazanabilirsin.' : 'Bu eşya artık dükkânda yok.');
    gift.current = { key: '', id: '' };
    track('gift.send', { item: chosen.id, stones: chosen.stones });
    pt.reload();
    setSent(`${child.name} Leikki Oyun'u açınca ${giftName(chosen.id)} posta kutusunda olacak.`);
    setPick(null); setNote('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.topTitle}>Hediye dükkânı</Text>
        <View style={styles.bal} accessibilityLabel={`Bakiye ${bal} Güneş Taşı`}>
          <View style={styles.stone} />
          <Text style={{ fontSize: 15, fontWeight: '800', color: colors.text }}>{bal}</Text>
        </View>
      </View>
      {/* Kime: hediye kimin posta kutusuna düşecek; seçili çocuk sarı (kullanıcı geri bildirimi 27 Ekim 2026). Liste kayınca da görünür. */}
      {children.length > 0 && (
        <View style={styles.kids}>
          <Text style={styles.kidsLabel}>Kime?</Text>
          <FlatList keyboardShouldPersistTaps="handled" horizontal data={children} keyExtractor={(c) => c.id} showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}
            renderItem={({ item: c }) => {
              const on = kid === c.id;
              return (
                <Pressable onPress={() => { if (!on) tick(); setKid(c.id); }} disabled={busy || children.length < 2} style={[styles.kid, on && styles.kidOn]}
                  accessibilityRole="radio" {...stateProps({ selected: on }, 'radio')} accessibilityLabel={`${c.name} için`}>
                  <Avatar id={c.avatar} size={28} />
                  <Text style={{ fontSize: 14, fontWeight: on ? '800' : '600', color: on ? colors.onSel : colors.text }}>{c.name}</Text>
                  {on && children.length > 1 && <Ionicons name="checkmark-circle" size={16} color={colors.onSel} />}
                </Pressable>
              );
            }} />
        </View>
      )}
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 20, paddingBottom: 220, gap: 14 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={{ gap: 12, marginBottom: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={[styles.cap, { flex: 1, fontSize: 13 }]}>Adımlarından kazandığın Güneş Taşı ile çocuğuna oyunda hediye gönder.</Text>
              <Info title="Hediye dükkânı" text="Kendine ya da ailece adım ekle (Adım ayrıntıları › Ebeveynler), 'Yaptım' de: Kolay 1, Orta 2, Zor 3 Güneş Taşı. Seçtiğin eşya çocuğunun Leikki Oyun'daki posta kutusuna düşer; notun da yanında görünür." />
            </View>
            <Segmented options={giftKinds} value={kind} onChange={setKind} />
            {items === null && <ActivityIndicator color={colors.ink} />}
            {failed && (
              <Pressable onPress={load} style={styles.warn} accessibilityRole="button">
                <Ionicons name="cloud-offline-outline" size={18} color={colors.amber} />
                <Text style={{ flex: 1, fontSize: 13, lineHeight: 18, color: colors.amber }}>Hediyeler yüklenemedi. Yenilemek için dokun.</Text>
              </Pressable>
            )}
          </View>
        }
        renderItem={({ item }) => {
          const meta = giftItems[item.id];
          const on = pick === item.id;
          const short = item.stones > bal;
          return (
            <Pressable disabled={busy} onPress={() => { tick(); setPick(on ? null : item.id); }} style={[styles.item, on && { backgroundColor: colors.selSoft }]}
              accessibilityRole="radio" {...stateProps({ selected: on }, 'radio')} accessibilityLabel={`${giftName(item.id)}, ${item.stones} Güneş Taşı`}>
              <View style={styles.icon}><Ionicons name={meta?.icon ?? 'gift-outline'} size={22} color={colors.ink} /></View>
              <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text }}>{giftName(item.id)}</Text>
              <View style={[styles.price, short && { opacity: 0.5 }]}>
                <View style={styles.stoneSm} />
                <Text style={{ fontSize: 13, fontWeight: '800', color: colors.text }}>{item.stones}</Text>
              </View>
            </Pressable>
          );
        }}
      />
      {chosen && child && (
        <View style={[styles.bottom, kb > 0 && { bottom: kb, paddingBottom: 12 }]}>
          <TextInput accessibilityLabel="Not (isteğe bağlı)" editable={!busy} value={note} onChangeText={(v) => setNote(v.slice(0, NOTE_MAX))} placeholder={`${child.name} için kısa bir not (isteğe bağlı)`}
            placeholderTextColor={colors.muted} style={styles.input} />
          <Pressable needsOffscreenAlphaCompositing onPress={() => { tap(); send(); }} disabled={busy || chosen.stones > bal} style={[styles.cta, (busy || chosen.stones > bal) && { opacity: 0.5 }]} accessibilityRole="button">
            <Ionicons name="gift-outline" size={18} color={colors.onCta} />
            <Text style={styles.ctaText}>{chosen.stones > bal ? `Güneş Taşı yetmiyor · ${chosen.stones - bal} eksik` : `Hediye gönder · ${chosen.stones} Güneş Taşı`}</Text>
          </Pressable>
        </View>
      )}
      <Dialog visible={!!sent} icon="gift-outline" badge="sparkles" title="Hediye yolda!" text={sent ?? ''} primary="Tamam" onPrimary={() => setSent(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  warn: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: radius.sm, backgroundColor: colors.amberBg },
  bal: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.card, borderRadius: radius.pill, paddingHorizontal: 12, height: 36, ...glass.card },
  stone: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.gold, borderWidth: 2, borderColor: colors.amberEdge },
  stoneSm: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.gold, borderWidth: 2, borderColor: colors.amberEdge },
  kids: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingTop: 6, paddingBottom: 4 },
  kidsLabel: { fontSize: 13, fontWeight: '700', color: colors.muted },
  kid: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 4, paddingRight: 12, height: 38, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1.5, borderColor: 'transparent' },
  kidOn: { backgroundColor: colors.sel },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 12, borderWidth: 1.5, borderColor: 'transparent', ...glass.card },
  icon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  price: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.amberBg, borderRadius: radius.pill, paddingHorizontal: 10, height: 28 },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.card, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 28, gap: 10 },
  input: { letterSpacing: 0, backgroundColor: colors.inset, borderRadius: radius.sm, paddingHorizontal: 14, height: 46, fontSize: 15, color: colors.text },
  cta: { flexDirection: 'row', gap: 8, height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
});
