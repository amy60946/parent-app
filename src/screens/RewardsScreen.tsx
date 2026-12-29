import { trLower, trUpper } from '../lib/trCase';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, TextInput, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ReanimatedSwipeable, { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, radius, glass, shadow } from '../theme';
import { Avatar, IconButton, Card } from '../components/ui';
import Sheet from '../components/Sheet';
import Info, { InfoTitle } from '../components/Info';
import Onboarding from '../components/Onboarding';
import { useFirstTip } from '../components/FirstTip';
import { rewardTips } from '../data/rewardTips';
import { useStore, Child } from '../store';
import { supabase } from '../lib/supabase';
import { errorText, isServerMissing } from '../lib/errors';
import {
  Reward, RewardInput, RewardRequest, StoneMove, listRewards, saveReward, deleteReward, balances, history, requests,
  giveReward, changedTotal, deductStones, decideRequest, moveLabel, weeklyEarned, rewardAvailableFor,
} from '../lib/rewards';
import {
  RewardTemplate, RewardKind, RewardUnit, RewardGroup, rewardTemplates, rewardIcons, rewardIconName, iconKey, iconOf, unitLabel, unitShort, groupLabel,
} from '../data/rewardTemplates';
import { formatTR, toISO } from '../dates';
import { afterModal, useModalOpen } from '../lib/modal';
import { tick, tap } from '../lib/haptics';
import { useOnce } from '../lib/once';
import { Modal } from '../components/KeyboardSpace';

// İlk açılışta 3 adımlık "kullanıyormuş gibi" tur (kullanıcı isteği 3 Kasım 2026: uzun açıklama yerine); ⓘ yeniden açar.
// Coin / Güneş Taşı bilgi notu (hukuk/50 §8) turun son kartında.
const INTRO_KEY = 'intro-rewards-v2';
const reasons = ['Söz tutmadı', 'Kurala uymadı', 'Kardeşiyle kavga', 'Saygısız davrandı'];
const amounts = [1, 2, 3, 5];
// Değiş tokuşta "kaç kez" seçenekleri (taşı yetenler gösterilir)
const exchangeSteps = [1, 2, 3, 6];
// Çocuk harfleri için renkler (sırayla; veri renkleri, koyu görünümde kendi çiftleriyle)
const tints: [string, string][] = [[colors.dangerBg, colors.danger], [colors.okBg, colors.ok], [colors.blueBg, colors.blue], [colors.amberBg, colors.amber], [colors.purpleBg, colors.purple]];
const initial = (name: string) => trUpper(name.trim().charAt(0)) || '?';
// Ayrılma eki: Nazlı'dan, Arven'den, Ahmet'ten
const fromName = (name: string) => {
  const n = trLower(name.trim());
  const v = [...n].reverse().find((ch) => 'aıoueiöü'.includes(ch)) ?? 'e';
  const hard = 'fstkçşhp'.includes(n.slice(-1));
  return `${name.trim()}'${hard ? 't' : 'd'}${'aıou'.includes(v) ? 'a' : 'e'}n`;
};
const sameTitle = (a: string, b: string) => trLower(a.trim()) === trLower(b.trim());

// "1 taş = 10 dk" / "12 taş"
const priceText = (r: Pick<Reward, 'kind' | 'cost' | 'unit' | 'unitAmount'>) =>
  r.kind === 'exchange' && r.unit ? `${r.cost} Güneş Taşı = ${r.unitAmount} ${unitShort[r.unit]}` : `${r.cost} Güneş Taşı`;

// Son onay: ödül verme ya da isteğe karar. Onay düğmesine basılmadan hiçbir şey değişmez.
type Confirm =
  | { type: 'give'; reward: Reward; childId: string; quantity: number }
  | { type: 'request'; req: RewardRequest; approve: boolean };

// Ödüller ve Güneş Taşı: ebeveyn ödül koyar (önerilerden ya da kendisi), çocuğun harfine dokunup onaylayarak verir,
// Çocuğun bakiyesine dokununca o çocuğun Güneş Taşı hesabı açılır; düşürme oradaki küçük bağlantıda (kullanıcı kararı 3 Kasım 2026:
// "−" en üstte çelişkili ve fazla görünürdü; benchmark Greenlight / ClassDojo: düşürme hesabın içinde, düzeltme gibi).
// Çocuğun oyundaki istekleri üstte bant olarak görünür.
export default function RewardsScreen({ navigation }: any) {
  const { familyId, children } = useStore();
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [bal, setBal] = useState<Record<string, number>>({});
  const [moves, setMoves] = useState<StoneMove[]>([]);
  const [reqs, setReqs] = useState<RewardRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false); // sunucu güncellemesi henüz uygulanmadı
  const [loadFailed, setLoadFailed] = useState(false); // ağ / geçici hata: işlemler açık, uyarı görünür
  const [editor, setEditor] = useState<{ reward?: Reward; template?: RewardTemplate } | null>(null);
  const [suggest, setSuggest] = useState(false);
  const [past, setPast] = useState(false);
  const [account, setAccount] = useState<string | null>(null); // bakiyesine dokunulan çocuğun hesabı
  const [deduct, setDeduct] = useState<string | null>(null); // taş düşürülecek çocuk
  const [pick, setPick] = useState<{ rewardId: string; childId: string } | null>(null); // değiş tokuşta süre seçimi
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [toast, setToast] = useState<{ text: string; edit?: string; warn?: boolean } | null>(null); // edit: eklenen ödülün adı; warn: uyarı
  const [intro, setIntro] = useState(false);
  const tips = useFirstTip();
  const once = useOnce();

  useEffect(() => { AsyncStorage.getItem(INTRO_KEY).then((v) => { if (!v) setIntro(true); }).catch(() => {}); }, []);
  const closeIntro = () => { setIntro(false); AsyncStorage.setItem(INTRO_KEY, '1').catch(() => {}); };
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const ticket = useRef(0);
  const load = useCallback(async () => {
    if (!familyId) return;
    const mine = ++ticket.current; // geciken eski okuma, yeni bakiyenin ve kararın üstüne yazmasın
    // Her parça ayrı yüklenir: sunucu güncellemesi eksikse ekran yine açılır, eksik kısım boş kalır
    const [r, b, h, q] = await Promise.allSettled([listRewards(familyId), balances(children.map((c) => c.id)), history(familyId, undefined, new Date(Date.now() - HISTORY_DAYS * 864e5).toISOString()), requests(familyId)]);
    if (mine !== ticket.current) return;
    if (r.status === 'fulfilled') setRewards(r.value);
    if (b.status === 'fulfilled') setBal(b.value);
    if (h.status === 'fulfilled') setMoves(h.value);
    if (q.status === 'fulfilled') setReqs(q.value);
    // Yalnız sunucuda işlev / tablo yoksa "güncelleme bekleniyor"; ağ hatasında işlemler kapanmaz, kısa uyarı görünür
    const errs = [r, b, h, q].filter((x): x is PromiseRejectedResult => x.status === 'rejected').map((x) => x.reason);
    setMissing(errs.some(isServerMissing));
    const partial = b.status === 'fulfilled' && children.some((c) => b.value[c.id] === undefined);
    setLoadFailed((errs.length > 0 && !errs.some(isServerMissing)) || partial);
    setLoading(false);
  }, [familyId, children]);

  useEffect(() => { load(); }, [load]);
  // Realtime: diğer ebeveynin işlemleri, çocuğun istekleri, görev onayıyla gelen taşlar
  useEffect(() => {
    if (!familyId) return;
    const filter = `family_id=eq.${familyId}`;
    let t: ReturnType<typeof setTimeout> | undefined;
    const later = () => { clearTimeout(t); t = setTimeout(load, 250); };
    const ch = supabase.channel(`rewards:${familyId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'sun_stone_ledger', filter }, later)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reward_requests', filter }, later)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rewards', filter }, later)
      .subscribe();
    return () => { clearTimeout(t); supabase.removeChannel(ch); };
  }, [familyId, load]);

  // Sunucu güncellemesi uygulanmadan işlem yapılamaz; ekran yine görünür
  const ready = () => {
    if (!missing) return true;
    Alert.alert('Sunucu güncellemesi bekleniyor', 'Ödül vermek, eklemek ve Güneş Taşı düşürmek şu an kapalı. Biraz sonra tekrar dene.');
    return false;
  };
  const act = async (op: () => Promise<void>, title: string) => {
    try { await op(); await load(); return true; }
    catch (e) {
      Alert.alert(title, errorText(e));
      await load();
      return false;
    }
  };

  const kid = (id: string) => children.find((c) => c.id === id);
  const nameOf = (id: string) => kid(id)?.name ?? '';
  const tintOf = (id: string) => tints[Math.max(0, children.findIndex((c) => c.id === id)) % tints.length];
  const pending = reqs.filter((r) => r.status === 'pending');
  const fresh = useMemo(() => rewardTemplates.filter((t) => !rewards.some((r) => sameTitle(r.title, t.title))), [rewards]);

  const openEditor = (x: { reward?: Reward; template?: RewardTemplate }) => {
    if (!ready()) return;
    const open = () => setEditor(x);
    if (x.reward) return open();
    // iOS: Öneriler sayfası açıkken başka pencere açılamaz; önce kapanmasını bekle
    if (suggest) { setSuggest(false); afterModal(() => tips.gate('create', rewardTips.create, open)); }
    else tips.gate('create', rewardTips.create, open);
  };
  // Öneriye dokun: önerilen fiyatla, bütün çocuklar için eklenir (taş düşmez; satırdan düzenlenir/silinir)
  const addTemplate = (t: RewardTemplate) => {
    if (!familyId || !ready()) return;
    tips.gate('create', rewardTips.create, () => once(`tpl:${t.title}`, async () => {
      const ok = await act(() => saveReward(familyId, {
        title: t.title, kind: t.kind, cost: t.cost, unit: t.unit, unitAmount: t.unitAmount, childIds: [], icon: iconKey(t.icon),
      }), 'Eklenemedi');
      if (ok) setToast({ text: `${t.title} eklendi · ${priceText(t)}`, edit: t.title });
    }));
  };
  // Çocuğun harfine dokun: eşyada onay kartı, değiş tokuşta önce kaç kez
  const tapKid = (r: Reward, childId: string) => {
    if (!ready()) return;
    tips.gate('give', rewardTips.give, () => {
      if (r.kind === 'exchange' && r.unit) { setConfirm(null); setPick({ rewardId: r.id, childId }); }
      else { setPick(null); setConfirm({ type: 'give', reward: r, childId, quantity: 1 }); }
    });
  };
  // Sola kaydırıp Sil: önce sorar
  const removeReward = (r: Reward) => {
    if (!ready()) return;
    Alert.alert('Ödül silinsin mi?', `${r.title}\nBekleyen istekler etkilenmez; çocuklar bu ödülü artık göremez.`, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: async () => { if (await act(() => deleteReward(r.id), 'Silinemedi')) setToast({ text: `${r.title} silindi` }); } },
    ]);
  };
  const openDeduct = (id: string) => { if (ready()) tips.gate('deduct', rewardTips.deduct, () => setDeduct(id)); };
  const decide = (req: RewardRequest, approve: boolean) =>
    tips.gate('request', rewardTips.request, () => { setPick(null); setConfirm({ type: 'request', req, approve }); });

  const runConfirm = async () => {
    const c = confirm;
    if (!c) return;
    setConfirm(null); setPick(null);
    if (c.type === 'give') {
      const give = async (total: number) => {
        try {
          // Öteki ebeveyn ödülü bu arada değiştirdiyse (ör. 10 dk → 30 dk) sunucu yalnız fiyatı karşılaştırır: yeniden sorulur
          const cur = familyId ? (await listRewards(familyId)).find((x) => x.id === c.reward.id) : c.reward;
          if (!cur) { await load(); return Alert.alert('Ödül verilemedi', 'Bu ödül artık listede yok; öteki ebeveyn silmiş olabilir.'); }
          if (giveTitle(cur, c.quantity) !== giveTitle(c.reward, c.quantity) || cur.kind !== c.reward.kind) {
            await load();
            setConfirm({ ...c, reward: cur, quantity: cur.kind === 'exchange' ? c.quantity : 1 });
            return Alert.alert('Ödül değişti', `Öteki ebeveyn bu ödülü düzenledi: ${giveTitle(cur, c.quantity)}. Aşağıdaki karttan yeniden onayla.`);
          }
          await giveReward(c.childId, c.reward.id, c.quantity, total);
          await load();
          setToast({ text: `${nameOf(c.childId)}: ${giveTitle(c.reward, c.quantity)} · −${total} Güneş Taşı` });
        } catch (e) {
          const now = changedTotal(e);
          await load();
          // Fiyat bu arada değişti: yeni toplamı göster, yeniden sor (eski fiyatla taş düşmez)
          if (now != null) {
            Alert.alert('Fiyat değişti', `${giveTitle(c.reward, c.quantity)} artık ${now} Güneş Taşı. Bu fiyatla verilsin mi?`, [
              { text: 'Vazgeç', style: 'cancel' },
              { text: 'Ver', onPress: () => { give(now); } },
            ]);
          } else Alert.alert('Ödül verilemedi', errorText(e));
        }
      };
      await give(c.reward.cost * c.quantity);
    } else {
      const ok = await act(() => decideRequest(c.req.id, c.approve), c.approve ? 'Onaylanamadı' : 'Kaydedilemedi');
      if (ok) setToast({ text: c.approve ? `Onaylandı: ${c.req.title}` : `${nameOf(c.req.childId)}: şimdi olmaz dendi` });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} style={{ backgroundColor: 'transparent' }} />
        <Text style={styles.title}>Ödüller</Text>
        <IconButton name="information-circle-outline" label="Ödüller nasıl çalışır" onPress={() => setIntro(true)} style={{ backgroundColor: 'transparent' }} />
        <IconButton name="time-outline" label="Geçmiş" onPress={() => setPast(true)} style={{ backgroundColor: 'transparent' }} />
      </View>

      {!children.length ? (
        <Text style={styles.empty}>Ödül vermek için önce Aile sekmesinden bir çocuk ekle.</Text>
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, paddingTop: 4, gap: 16, paddingBottom: 140 }}>
          {missing && !loading && (
            <View style={styles.warn}>
              <Ionicons name="cloud-offline-outline" size={18} color={colors.amber} />
              <Text style={{ flex: 1, fontSize: 13, lineHeight: 18, color: colors.amber }}>Sunucu güncellemesi bekleniyor.</Text>
              <Info title="Sunucu güncellemesi" color={colors.amber} text="Ekranı görebilirsin; ödül verme, ekleme ve Güneş Taşı düşürme sunucu güncellendikten sonra çalışır." />
            </View>
          )}
          {loadFailed && !missing && !loading && (
            <Pressable onPress={load} style={styles.warn} accessibilityRole="button">
              <Ionicons name="cloud-offline-outline" size={18} color={colors.amber} />
              <Text style={{ flex: 1, fontSize: 13, lineHeight: 18, color: colors.amber }}>Bilgiler tam yüklenemedi. Yenilemek için dokun.</Text>
            </Pressable>
          )}
          <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} style={{ overflow: 'visible' }} contentContainerStyle={{ gap: 8, flexGrow: 1 }}>
            {children.map((c) => {
              const [bg, fg] = tintOf(c.id);
              return (
                <Pressable key={c.id} onPress={() => setAccount(c.id)} style={[styles.balance, children.length <= 2 && { flex: 1 }]}
                  accessibilityRole="button" accessibilityLabel={`${c.name}: ${bal[c.id] ?? 'okunamadı,'} Güneş Taşı, hesabı aç`}>
                  <View style={[styles.letter, { width: 32, height: 32, borderRadius: 16, backgroundColor: bg }]}>
                    <Text style={{ fontWeight: '800', color: fg }}>{initial(c.name)}</Text>
                  </View>
                  <Text numberOfLines={1} style={{ flex: 1, fontSize: 14, fontWeight: '600', color: colors.text }}>{c.name}</Text>
                  <Ionicons name="sunny" size={14} color={colors.gold} />
                  {loading ? <ActivityIndicator color={colors.ink} /> : (
                    <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>{bal[c.id] ?? '–'}</Text>
                  )}
                  <Ionicons name="chevron-forward" size={14} color={colors.faint} />
                </Pressable>
              );
            })}
          </ScrollView>

          {pending.map((q) => {
            const b = bal[q.childId] ?? Infinity; // okunamayan bakiyede "eksik" denmez; yeterlilik sunucuda denetlenir
            return (
              <View key={q.id} style={styles.request}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: colors.amber }}>{nameOf(q.childId)} istiyor</Text>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text }}>
                    {q.title}{q.unit && q.amount ? ` · ${q.amount} ${unitShort[q.unit]}` : ''} · {q.cost} Güneş Taşı
                  </Text>
                  {b < q.cost && <Text style={{ fontSize: 12, color: colors.danger }}>{q.cost - b} Güneş Taşı eksik</Text>}
                </View>
                <Pressable accessibilityRole="button" onPress={() => decide(q, false)} style={[styles.round, { backgroundColor: colors.card }]} accessibilityLabel="Şimdi olmaz">
                  <Ionicons name="close" size={20} color={colors.ink} />
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => { tap(); decide(q, true); }} disabled={b < q.cost} style={[styles.round, { backgroundColor: b < q.cost ? colors.inset : colors.ink }]}
                  accessibilityLabel={b < q.cost ? `${q.cost - b} Güneş Taşı eksik` : 'Onayla'}>
                  <Ionicons name="checkmark" size={20} color={b < q.cost ? colors.muted : colors.onInk} />
                </Pressable>
              </View>
            );
          })}

          {fresh.length > 0 && (
            <View style={{ gap: 6, marginTop: 6 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.cap, { flex: 1, fontWeight: '700', color: colors.text, fontSize: 13 }]}>Öneriler · dokun, eklensin</Text>
                <Pressable accessibilityRole="button" onPress={() => setSuggest(true)} hitSlop={10} style={styles.allBtn} accessibilityLabel="Bütün öneriler">
                  <Text style={{ fontSize: 14, fontWeight: '700', color: colors.link }}>Tümü ›</Text>
                </Pressable>
              </View>
              <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} style={{ overflow: 'visible' }} contentContainerStyle={{ gap: 8 }}>
                {fresh.slice(0, 6).map((t) => (
                  <Pressable accessibilityRole="button" key={t.title} onPress={() => { tap(); addTemplate(t); }} style={styles.suggest} accessibilityLabel={`${t.title} ekle, ${priceText(t)}`}>
                    <Ionicons name="add" size={16} color={colors.ink} />
                    <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text }}>{t.title}</Text>
                    <Text style={{ fontSize: 12, fontWeight: '600', color: colors.muted }}>{t.kind === 'exchange' && t.unit ? `${t.cost} = ${t.unitAmount} ${unitShort[t.unit]}` : t.cost}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}

          <InfoTitle title="Ödüller" style={styles.h} info="Vermek için ödülün yanındaki çocuk harfine dokun, sonra onayla. Soluk harf: o çocuğun Güneş Taşı yetmiyor (dokununca eksiği gösterir). Silmek için ödülü sola kaydır." />
          {!loading && rewards.length === 0 ? (
            <Card><Text style={{ fontSize: 14, lineHeight: 20, color: colors.muted }}>Henüz ödül yok. Önerilerden ekle ya da "Yeni ödül"e dokun.</Text></Card>
          ) : (
            <Card style={{ padding: 0, overflow: 'hidden' }}>
              {rewards.map((r, i) => {
                const kids = children.filter((c) => rewardAvailableFor(r, c.id));
                const open = pick?.rewardId === r.id;
                const sel = (id: string) => (open && pick?.childId === id) || (confirm?.type === 'give' && confirm.reward.id === r.id && confirm.childId === id);
                const picked = open ? pick!.childId : undefined;
                const pb = picked ? bal[picked] ?? Infinity : 0;
                return (
                  <SwipeRow key={r.id} label={r.title} onDelete={() => removeReward(r)}>
                  <View style={[i > 0 && styles.sep, { backgroundColor: colors.card }, (open || (confirm?.type === 'give' && confirm.reward.id === r.id)) && { backgroundColor: colors.selSoft }]}>
                    <View style={styles.row}>
                      <Pressable accessibilityRole="button" onPress={() => openEditor({ reward: r })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}
                        accessibilityLabel={`${r.title}, ${priceText(r)}. Düzenle`}>
                        <View style={styles.icon}><Ionicons name={iconOf(r.icon)} size={20} color={colors.ink} /></View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>{r.title}</Text>
                          <Text style={{ fontSize: 12, color: colors.muted }}>{priceText(r)}</Text>
                        </View>
                      </Pressable>
                      {kids.map((c) => {
                        const short = (bal[c.id] ?? Infinity) < r.cost;
                        const [bg, fg] = tintOf(c.id);
                        return (
                          <Pressable accessibilityRole="button" key={c.id} disabled={loading}
                            onPress={() => (short ? setToast({ warn: true, text: `${c.name}: Güneş Taşı yetmiyor. ${r.cost} gerekli, ${bal[c.id] ?? 0} var (${r.cost - (bal[c.id] ?? 0)} eksik).` }) : tapKid(r, c.id))}
                            style={[styles.letter, short ? styles.letterShort : { backgroundColor: bg }, sel(c.id) && styles.letterOn]}
                            accessibilityLabel={short ? `${c.name}: ${r.cost - (bal[c.id] ?? 0)} Güneş Taşı eksik` : `${r.title}: ${c.name} için ver`}>
                            <Text style={{ fontSize: 15, fontWeight: '800', color: short ? colors.faint : fg }}>{initial(c.name)}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                    {open && r.unit && (
                      <View style={{ paddingHorizontal: 12, paddingBottom: 12, gap: 8 }}>
                        <Text style={styles.cap}>{nameOf(picked!)} için {r.unit === 'minute' ? 'süre' : 'tutar'}</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                          {exchangeSteps.filter((q) => q * r.cost <= pb).map((q) => {
                            const on = confirm?.type === 'give' && confirm.reward.id === r.id && confirm.quantity === q;
                            return (
                              <Pressable accessibilityRole="button" key={q} onPress={() => setConfirm({ type: 'give', reward: r, childId: picked!, quantity: q })}
                                style={[styles.chip, styles.chipLine, on && styles.chipOn]} accessibilityLabel={`${q * r.unitAmount!} ${unitLabel[r.unit!]}, ${q * r.cost} Güneş Taşı`}>
                                <Text style={{ fontSize: 13, fontWeight: '700', color: on ? colors.onSel : colors.text }}>{q * r.unitAmount!} {unitShort[r.unit!]} · {q * r.cost}</Text>
                              </Pressable>
                            );
                          })}
                        </View>
                      </View>
                    )}
                  </View>
                  </SwipeRow>
                );
              })}
            </Card>
          )}
        </ScrollView>
      )}

      {children.length > 0 && !confirm && (
        <Pressable accessibilityRole="button" onPress={() => { tap(); openEditor({}); }} style={styles.fab} accessibilityLabel="Yeni ödül">
          <Ionicons name="add" size={20} color={colors.onCta} />
          <Text style={{ color: colors.onCta, fontSize: 15, fontWeight: '700' }}>Yeni ödül</Text>
        </Pressable>
      )}
      {toast && !confirm && (
        <View style={[styles.toast, toast.warn && styles.toastWarn]} accessibilityRole="alert">
          {toast.warn && <Ionicons name="alert-circle" size={20} color={colors.amber} />}
          <Text style={{ flex: 1, color: toast.warn ? colors.amber : colors.onInk, fontSize: 14, fontWeight: '600', paddingVertical: 8 }}>{toast.text}</Text>
          {toast.edit && (
            <Pressable accessibilityRole="button" onPress={() => { const r = rewards.find((x) => sameTitle(x.title, toast.edit!)); setToast(null); if (r) openEditor({ reward: r }); }}
              hitSlop={8} style={{ paddingHorizontal: 10, paddingVertical: 8 }}>
              <Text style={{ color: toast.warn ? colors.amber : colors.onInk, fontSize: 14, fontWeight: '700', textDecorationLine: 'underline' }}>Düzenle</Text>
            </Pressable>
          )}
        </View>
      )}
      {confirm && (
        <ConfirmCard
          {...confirmText(confirm, nameOf, bal)}
          tint={tintOf(confirm.type === 'give' ? confirm.childId : confirm.req.childId)}
          letter={initial(nameOf(confirm.type === 'give' ? confirm.childId : confirm.req.childId))}
          onCancel={() => { setConfirm(null); setPick(null); }} onOk={runConfirm}
        />
      )}

      <SuggestionsModal visible={suggest} rewards={rewards} onClose={() => setSuggest(false)} onAdd={addTemplate}
        onCustom={() => openEditor({})} tip={suggest ? tips.element : null} />
      {familyId && (
        <RewardEditor
          value={editor} kids={children} moves={moves} balances={bal} onClose={() => setEditor(null)}
          onSave={(r) => act(() => saveReward(familyId, r), 'Kaydedilemedi')}
          onDelete={(id) => act(() => deleteReward(id), 'Silinemedi')}
        />
      )}
      <DeductSheet childId={deduct} kids={children} balances={bal} moves={moves} onClose={() => setDeduct(null)}
        onDeduct={async (id, n, note) => {
          if (await act(() => deductStones(id, n, note), `${nameOf(id)}: Güneş Taşı düşürülemedi`)) setToast({ text: `${nameOf(id)}: −${n} Güneş Taşı${note ? ` · ${note}` : ''}` });
        }} />
      <HistorySheet visible={past} moves={moves} nameOf={nameOf} onClose={() => setPast(false)} />
      <HistorySheet visible={account !== null} childId={account ?? undefined} balance={account ? bal[account] : undefined}
        moves={moves} nameOf={nameOf} onClose={() => setAccount(null)}
        onDeduct={() => { const id = account!; setAccount(null); afterModal(() => openDeduct(id)); }} />
      <Onboarding visible={intro} mode="rewards" onClose={closeIntro} />
      {!suggest && tips.element}
    </SafeAreaView>
  );
}

// Ödül satırı: sola kaydırınca "Sil"
function SwipeRow({ label, onDelete, children }: { label: string; onDelete: () => void; children: React.ReactNode }) {
  const ref = useRef<SwipeableMethods>(null);
  return (
    <ReanimatedSwipeable ref={ref} friction={1.5} rightThreshold={40} overshootRight={false}
      renderRightActions={() => (
        <Pressable accessibilityRole="button" onPress={() => { ref.current?.close(); onDelete(); }} style={styles.deleteAction} accessibilityLabel={`${label} ödülünü sil`}>
          <Ionicons name="trash-outline" size={22} color={colors.white} />
          <Text style={{ color: colors.white, fontSize: 12, fontWeight: '700', marginTop: 2 }}>Sil</Text>
        </Pressable>
      )}>
      {children}
    </ReanimatedSwipeable>
  );
}

const giveTitle = (r: Reward, q: number) => (r.kind === 'exchange' && r.unit ? `${r.title} · ${q * r.unitAmount!} ${unitShort[r.unit]}` : r.title);

// "12 → 7"; bakiye okunamadıysa yazılmaz
const left = (b: number | undefined, spent: number) => (b === undefined ? '' : ` · ${b} → ${b - spent}`);

function confirmText(c: Confirm, nameOf: (id: string) => string, bal: Record<string, number>) {
  if (c.type === 'give') {
    const total = c.reward.cost * c.quantity;
    return { title: giveTitle(c.reward, c.quantity), sub: `${nameOf(c.childId)} · ${total} Güneş Taşı düşer${left(bal[c.childId], total)}`, ok: 'Ödül ver', danger: false };
  }
  return c.approve
    ? { title: `${c.req.title} isteğini onayla`, sub: `${nameOf(c.req.childId)} · ${c.req.cost} Güneş Taşı düşer${left(bal[c.req.childId], c.req.cost)}`, ok: 'Onayla', danger: false }
    : { title: `${c.req.title}: şimdi olmaz`, sub: `Güneş Taşı düşmez. ${nameOf(c.req.childId)} oyunda görür; ne zaman olacağını ona söyle.`, ok: 'Şimdi olmaz', danger: false };
}

// Alttaki son onay kartı: Vazgeç hiçbir şeyi değiştirmez
function ConfirmCard({ title, sub, ok, tint, letter, onCancel, onOk }: {
  title: string; sub: string; ok: string; danger: boolean; tint: [string, string]; letter: string; onCancel: () => void; onOk: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.confirm, { bottom: Math.max(insets.bottom, 12) + 8 }]} accessibilityViewIsModal>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={[styles.letter, { backgroundColor: tint[0] }]}><Text style={{ fontSize: 17, fontWeight: '800', color: tint[1] }}>{letter}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>{title}</Text>
          <Text style={{ fontSize: 13, color: colors.muted }}>{sub}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Pressable accessibilityRole="button" onPress={onCancel} style={[styles.btn, { flex: 1, backgroundColor: colors.inset }]}><Text style={[styles.btnText, { color: colors.text }]}>Vazgeç</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => { tap(); onOk(); }} style={[styles.btn, { flex: 2, backgroundColor: colors.ink }]}><Text style={styles.btnText}>{ok}</Text></Pressable>
      </View>
    </View>
  );
}

function Cost({ n, suffix = '' }: { n: number; suffix?: string }) {
  return (
    <View style={styles.cost}>
      <Ionicons name="sunny" size={12} color={colors.gold} />
      <Text style={{ fontSize: 12, fontWeight: '700', color: colors.text }}>{n}{suffix}</Text>
    </View>
  );
}

function Stepper({ value, min, max, onChange }: { value: number; min: number; max: number; onChange: (n: number) => void }) {
  const set = (n: number) => { setText(null); onChange(Math.max(min, Math.min(max, n))); };
  // Yazarken alan boş kalabilir ("1" silinip "5" yazılınca 15 olmasın); boş bırakılırsa çıkınca en küçük değere döner
  const [text, setText] = useState<string | null>(null);
  const type = (t: string) => {
    const digits = t.replace(/\D/g, '');
    if (digits) set(Number(digits)); else setText('');
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <IconButton name="remove" label="Azalt" onPress={() => { tick(); set(value - 1); }} style={styles.stepBtn} color={colors.onInk} />
      <TextInput value={text ?? String(value)} onChangeText={type} onBlur={() => { if (text === '') set(min); }} keyboardType="number-pad" selectTextOnFocus
        style={[styles.stepInput, { flex: 1, minWidth: 0, width: 0 }]} accessibilityLabel="Adet" />
      <IconButton name="add" label="Artır" onPress={() => { tick(); set(value + 1); }} style={styles.stepBtn} color={colors.onInk} />
    </View>
  );
}

const NumBox = ({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) => (
  <TextInput value={value ? String(value) : ''} placeholder="0" placeholderTextColor={colors.faint} keyboardType="number-pad" accessibilityLabel={label}
    onChangeText={(t) => onChange(Math.min(1000, Number(t.replace(/\D/g, '')) || 0))} style={styles.numBox} />
);

// Öneriler › Tümü: arama, bölüm süzgeci, Ekle (eklenince "Eklendi")
function SuggestionsModal({ visible, rewards, onClose, onAdd, onCustom, tip }: {
  visible: boolean; rewards: Reward[]; onClose: () => void; onAdd: (t: RewardTemplate) => void; onCustom: () => void; tip: React.ReactNode;
}) {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<RewardGroup | 'all'>('all');
  useEffect(() => { if (visible) { setQ(''); setGroup('all'); } }, [visible]);
  const needle = trLower(q.trim());
  const list = rewardTemplates.filter((t) => (group === 'all' || t.group === group) && (!needle || trLower(t.title).includes(needle)));
  const groups = (Object.keys(groupLabel) as RewardGroup[]).filter((g) => list.some((t) => t.group === g));
  const added = (t: RewardTemplate) => rewards.some((r) => sameTitle(r.title, t.title));
  useModalOpen(visible); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
        <View style={styles.modalHead}>
          <IconButton name="chevron-back" label="Geri" onPress={onClose} style={{ backgroundColor: 'transparent' }} />
          <Text style={[styles.modalTitle, { textAlign: 'left', marginLeft: 4 }]}>Öneriler</Text>
        </View>
        <View style={{ paddingHorizontal: 16, gap: 10 }}>
          <View style={styles.search}>
            <Ionicons name="search" size={18} color={colors.muted} />
            <TextInput value={q} onChangeText={setQ} placeholder="Ara: dondurma, harçlık…" placeholderTextColor={colors.faint}
              style={{ flex: 1, fontSize: 15, color: colors.text, paddingVertical: 10 }} accessibilityLabel="Önerilerde ara" />
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} style={{ overflow: 'visible' }} contentContainerStyle={{ gap: 6 }}>
            {(['all', ...Object.keys(groupLabel)] as (RewardGroup | 'all')[]).map((g) => (
              <Pressable key={g} onPress={() => { if (group !== g) tick(); setGroup(g); }} style={[styles.chip, styles.chipLine, { backgroundColor: colors.card }, group === g && styles.chipOn]}
                accessibilityRole="tab" {...stateProps({ selected: group === g }, 'tab')}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: group === g ? colors.onSel : colors.text }}>{g === 'all' ? 'Tümü' : groupLabel[g]}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 6, paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
          {groups.map((g) => (
            <View key={g} style={{ gap: 6 }}>
              <Text style={styles.groupTitle}>{trUpper(`${groupLabel[g]}${g === 'exchange' ? ' · Güneş Taşı karşılığı süre ya da harçlık' : ''}`)}</Text>
              <Card style={{ padding: 0, overflow: 'hidden', marginBottom: 8 }}>
                {list.filter((t) => t.group === g).map((t, i) => (
                  <View key={t.title} style={[styles.row, i > 0 && styles.sep]}>
                    <View style={styles.icon}><Ionicons name={t.icon} size={20} color={colors.ink} /></View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>{t.title}</Text>
                      <Text style={{ fontSize: 12, color: colors.muted }}>{priceText(t)}</Text>
                    </View>
                    {added(t) ? (
                      <View style={styles.added}><Ionicons name="checkmark" size={14} color={colors.easy.fg} /><Text style={{ fontSize: 13, fontWeight: '700', color: colors.easy.fg }}>Eklendi</Text></View>
                    ) : (
                      <Pressable accessibilityRole="button" onPress={() => { tap(); onAdd(t); }} style={styles.addBtn} accessibilityLabel={`${t.title} ekle`}>
                        <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text }}>Ekle</Text>
                      </Pressable>
                    )}
                  </View>
                ))}
              </Card>
            </View>
          ))}
          {!list.length && <Text style={styles.empty}>Bu adla bir öneri yok.</Text>}
          <Pressable accessibilityRole="button" onPress={onCustom} style={[styles.secondary, { marginTop: 8 }]}>
            <Text style={styles.secondaryText}>Kendi ödülümü oluştur</Text>
          </Pressable>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <Text style={[styles.cap, { flex: 1 }]}>Önerilen fiyatla bütün çocuklara eklenir.</Text>
            <Info title="Öneri ekleme" text="Fiyatı ya da çocukları sonra ödülün satırına dokunarak değiştirirsin." />
          </View>
        </ScrollView>
        {tip}
      </SafeAreaView>
    </Modal>
  );
}

// Ödül oluştur / düzenle (tek sayfa): adı yaz → öneriye dokun (fiyat, simge, tür gelir) → istersen fiyatı değiştir → Kaydet
type Mode = 'item' | 'minute' | 'money';
const prices = [3, 5, 10, 20, 50];
const rateCosts = [1, 2, 3, 5];
const rateAmounts: Record<RewardUnit, number[]> = { minute: [5, 10, 15, 30], money: [5, 10, 20, 50] };
// Addan tür: "ekran süresi", "tablet" → dakika; "harçlık", "TL" → para (değiş tokuş)
const detectUnit = (t: string): RewardUnit | null => {
  const s = trLower(t);
  if (/ekran|tablet|telefon|televizyon|\btv\b|oyun süresi|bilgisayar/.test(s)) return 'minute';
  if (/harçlık|para\b|\btl\b|lira/.test(s)) return 'money';
  return null;
};
function RewardEditor({ value, kids, moves, balances: bal, onClose, onSave, onDelete }: {
  value: { reward?: Reward; template?: RewardTemplate } | null; kids: Child[]; moves: StoneMove[]; balances: Record<string, number>; onClose: () => void;
  onSave: (r: RewardInput) => Promise<boolean>; onDelete: (id: string) => Promise<boolean>;
}) {
  const editing = value?.reward;
  const [manual, setManual] = useState(false); // türü kişi seçti
  const sent = useRef(false);
  const [mode, setMode] = useState<Mode>('item');
  const [cost, setCost] = useState(0);
  const [amount, setAmount] = useState(0);
  const [who, setWho] = useState<string[]>([]); // boş: herkes
  const [icon, setIcon] = useState('gift');
  const [title, setTitle] = useState('');
  const [pickIcon, setPickIcon] = useState(false);
  const [other, setOther] = useState(false); // fiyatı elle yaz
  const [typed, setTyped] = useState(false); // ad elle yazıldı mı (öneriler yalnız o zaman)
  const [suggested, setSuggested] = useState(false); // fiyat öneriden geldi
  useEffect(() => {
    if (!value) return;
    const src = value.reward ?? value.template;
    setMode(src?.kind === 'exchange' ? (src.unit ?? 'minute') : 'item');
    setCost(src?.cost ?? 0);
    setAmount(src?.unitAmount ?? 0);
    setWho(value.reward?.childIds ?? []);
    setIcon(value.reward?.icon ?? (value.template ? iconKey(value.template.icon) : 'gift'));
    setTitle(src?.title ?? '');
    setPickIcon(false);
    setTyped(false);
    setManual(false);
    sent.current = false; setSaving(false);
    setOther(!!src && src.kind !== 'exchange' && !prices.includes(src.cost));
    setSuggested(!!value.template);
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const [saving, setSaving] = useState(false);
  const needle = trLower(title.trim());
  const matches = typed && needle.length >= 2
    ? rewardTemplates.filter((t) => trLower(t.title).includes(needle) && !sameTitle(t.title, title)).slice(0, 3)
    : [];
  const useTemplate = (t: RewardTemplate) => {
    setTitle(t.title); setIcon(iconKey(t.icon)); setCost(t.cost); setAmount(t.unitAmount ?? 0);
    setMode(t.kind === 'exchange' ? (t.unit ?? 'minute') : 'item'); setOther(t.kind !== 'exchange' && !prices.includes(t.cost)); setTyped(false);
    setSuggested(true);
  };
  // Ad yazılırken tür kendiliğinden: "ekran süresi" / "harçlık" yazınca oran biçimi
  const typeTitle = (t: string) => {
    setTitle(t); setTyped(true);
    if (editing || manual) return; // kayıtlı ödülün ve elle seçilen türün üstüne yazılmaz (fiyat ve simge sıfırlanıyordu)
    const u = detectUnit(t);
    if (u && mode !== u) setRate(u);
    else if (!u && mode !== 'item') setMode('item');
  };
  const setRate = (m: RewardUnit) => {
    setMode(m); setSuggested(false); setIcon(m === 'minute' ? 'phone-portrait' : 'wallet');
    if (!rateCosts.includes(cost)) setCost(1);
    if (!amount || !rateAmounts[m].includes(amount)) setAmount(m === 'minute' ? 10 : 20);
  };
  // "Herkes" seçiliyken bir isme dokununca yalnız o çocuk seçilir; sonra isimler ekleyip çıkarılır
  const toggle = (id: string) => setWho((p) => {
    if (!p.length) return kids.length > 1 ? [id] : [];
    const next = p.includes(id) ? p.filter((x) => x !== id) : [...p, id];
    return next.length === kids.length ? [] : next;
  });
  const exchange = mode !== 'item';
  // Kaydetme ve silme aynı kilitte. Yanıt gecikirken form kapatılıp başka ödül açıldıysa geç gelen yanıt o formu kapatmaz.
  const opened = useRef(value);
  opened.current = value;
  const once = (op: () => Promise<boolean>) => {
    if (sent.current) return;
    const mine = value;
    sent.current = true; setSaving(true);
    op().then((ok) => {
      if (opened.current !== mine) return;
      sent.current = false; setSaving(false);
      if (ok) onClose();
    });
  };
  useEffect(() => { sent.current = false; setSaving(false); }, [value]);
  const save = () => {
    if (!title.trim()) return Alert.alert('Ödülün adını yaz');
    if (cost < 1 || cost > 500) return Alert.alert('Fiyat 1–500 Güneş Taşı olmalı');
    if (exchange && amount < 1) return Alert.alert(`Kaç ${unitLabel[mode as RewardUnit]} karşılığı olduğunu seç`);
    if (who.length === 0 && !kids.length) return Alert.alert('Önce bir çocuk ekle');
    // Yazılana kadar açık kalır: bağlantı koparsa girilenler kaybolmaz
    once(() => onSave({
      id: editing?.id, title, kind: exchange ? 'exchange' : 'item', cost,
      unit: exchange ? (mode as RewardUnit) : undefined, unitAmount: exchange ? amount : undefined, childIds: who, icon,
    }));
  };
  const remove = () => editing && Alert.alert('Ödül silinsin mi?', editing.title, [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Sil', style: 'destructive', onPress: () => once(() => onDelete(editing.id)) },
  ]);
  // Seçili her çocuğun gerçek haftalık kazancı (görev taşları, son 4 hafta) ve bu fiyatın kaç günlük emek olduğu
  const effort = (who.length ? kids.filter((k) => who.includes(k.id)) : kids).map((k) => {
    const w = weeklyEarned(moves, k.id);
    return { name: k.name, w, days: w > 0 && cost > 0 ? Math.max(1, Math.round((cost / w) * 7)) : 0 };
  });
  const Pill = ({ on, label, onPress, a11y }: { on: boolean; label: string; onPress: () => void; a11y?: string }) => (
    <Pressable onPress={() => { if (!on) tick(); onPress(); }} style={[styles.pill, on && styles.pillOn]} accessibilityRole="button" {...stateProps({ selected: on })} accessibilityLabel={a11y}>
      <Text style={{ fontSize: 15, fontWeight: '700', color: on ? colors.onSel : colors.text }}>{label}</Text>
    </Pressable>
  );
  const bold = (t: string) => {
    const i = trLower(t).indexOf(needle);
    if (i < 0) return <Text>{t}</Text>;
    return <Text>{t.slice(0, i)}<Text style={{ fontWeight: '800' }}>{t.slice(i, i + needle.length)}</Text>{t.slice(i + needle.length)}</Text>;
  };

  useModalOpen(!!value); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  return (
    <Modal visible={!!value} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.card }} edges={['top', 'bottom']}>
        <View style={styles.editorHead}>
          <Pressable accessibilityRole="button" onPress={onClose} hitSlop={8} style={{ minWidth: 72, height: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: 15, color: colors.text }}>Vazgeç</Text>
          </Pressable>
          <Text style={[styles.modalTitle, { fontSize: 17 }]}>{editing ? 'Ödülü düzenle' : 'Yeni ödül'}</Text>
          <Pressable accessibilityRole="button" onPress={() => { tap(); save(); }} disabled={saving} style={[styles.saveBtn, saving && { opacity: 0.5 }]} accessibilityLabel="Kaydet">
            <Text style={{ fontSize: 15, fontWeight: '700', color: colors.onCta }}>{saving ? 'Kaydediliyor…' : 'Kaydet'}</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 8, gap: 18, paddingBottom: 32 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
          <View style={{ gap: 8 }}>
            <View style={styles.nameBox}>
              <Pressable accessibilityRole="button" onPress={() => setPickIcon(!pickIcon)} style={styles.nameIcon} accessibilityLabel="Simge seç">
                <Ionicons name={iconOf(icon)} size={20} color={colors.ink} />
              </Pressable>
              <TextInput value={title} onChangeText={typeTitle} maxLength={60} autoFocus={!value?.reward && !value?.template}
                placeholder="Ödülün adı: dondurma, park…" placeholderTextColor={colors.faint} accessibilityLabel="Ödül adı"
                style={{ flex: 1, minWidth: 0, fontSize: 17, fontWeight: '600', color: colors.text, paddingVertical: 12 }} />
            </View>
            {matches.length > 0 && (
              <View style={styles.matches}>
                {matches.map((t, i) => (
                  <Pressable accessibilityRole="button" key={t.title} onPress={() => useTemplate(t)} style={[styles.match, i > 0 && styles.sep]} accessibilityLabel={`${t.title}, ${priceText(t)}`}>
                    <Ionicons name={t.icon} size={18} color={colors.ink} />
                    <Text style={{ flex: 1, fontSize: 15, color: colors.text }}>{bold(t.title)}</Text>
                    <Text style={{ fontSize: 13, color: colors.muted }}>{priceText(t)}</Text>
                  </Pressable>
                ))}
              </View>
            )}
            {pickIcon && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {rewardIcons.map((i) => (
                  <Pressable accessibilityRole="button" key={i} onPress={() => { if (iconKey(i) !== icon) tick(); setIcon(iconKey(i)); setPickIcon(false); }}
                    style={[styles.iconCell, iconKey(i) === icon && { backgroundColor: colors.selSoft }]} accessibilityLabel={rewardIconName[iconKey(i)]} {...stateProps({ selected: iconKey(i) === icon })}>
                    <Ionicons name={i} size={22} color={colors.ink} />
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          <View style={{ gap: 8 }}>
            <Text style={styles.h}>Tür</Text>
            <View style={styles.pills}>
              <Pill on={mode === 'item'} label="Tek seferlik" onPress={() => { setManual(true); setMode('item'); setOther(!prices.includes(cost)); }} />
              <Pill on={mode === 'minute'} label="Ekran süresi" onPress={() => { setManual(true); setRate('minute'); }} />
              <Pill on={mode === 'money'} label="Harçlık" onPress={() => { setManual(true); setRate('money'); }} />
            </View>
          </View>
          {exchange ? (
            <View style={{ gap: 10 }}>
              <View style={styles.rate}>
                <Text style={{ fontSize: 13, color: colors.muted }}>Değiş tokuş oranı</Text>
                <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>{cost} Güneş Taşı = {amount} {unitShort[mode as RewardUnit]}</Text>
                <Text style={{ fontSize: 12, color: colors.muted }}>Verirken kaç kez verileceğini seçersin.</Text>
              </View>
              <Text style={styles.h}>Kaç Güneş Taşı</Text>
              <View style={styles.pills}>{rateCosts.map((c) => <Pill key={c} on={cost === c} label={String(c)} onPress={() => setCost(c)} a11y={`${c} Güneş Taşı`} />)}</View>
              <Text style={styles.h}>Karşılığı</Text>
              <View style={styles.pills}>
                {rateAmounts[mode as RewardUnit].map((a) => <Pill key={a} on={amount === a} label={`${a} ${unitShort[mode as RewardUnit]}`} onPress={() => setAmount(a)} />)}
              </View>
            </View>
          ) : (
            <View style={{ gap: 10 }}>
              <Text style={styles.h}>Fiyat <Text style={{ fontWeight: '500', color: colors.muted }}>{suggested ? '(öneriden geldi)' : '(Güneş Taşı)'}</Text></Text>
              <View style={styles.pills}>
                {prices.map((p) => <Pill key={p} on={!other && cost === p} label={String(p)} onPress={() => { setCost(p); setOther(false); setSuggested(false); }} a11y={`${p} Güneş Taşı`} />)}
                <Pill on={other} label={other ? `${cost || '…'}` : 'Diğer'} onPress={() => { setOther(true); setSuggested(false); }} a11y="Başka fiyat" />
              </View>
              {other && (
                <TextInput value={cost ? String(cost) : ''} onChangeText={(t) => setCost(Math.min(500, Number(t.replace(/\D/g, '')) || 0))} autoFocus
                  keyboardType="number-pad" placeholder="1–500 Güneş Taşı" placeholderTextColor={colors.faint} style={styles.input} accessibilityLabel="Fiyat" />
              )}
            </View>
          )}
          {cost > 0 && effort.length > 0 && (
            <View style={styles.avgNote}>
              {effort.map((e) => (
                <Text key={e.name} style={{ fontSize: 13, lineHeight: 19, color: colors.muted }}>
                  {e.w > 0
                    ? `${e.name} haftada ortalama ${e.w} Güneş Taşı kazanıyor: ${exchange ? `${cost} Güneş Taşı` : 'bu ödül'} yaklaşık ${e.days} günlük emek.`
                    : `${e.name} son 4 haftada adımlardan Güneş Taşı kazanmadı; önce kolay bir ödülle başlamak iyi olabilir.`}
                </Text>
              ))}
            </View>
          )}

          {kids.length > 1 && (
            <View style={{ gap: 10 }}>
              <Text style={styles.h}>Kimler için <Text style={{ fontWeight: '500', color: colors.muted }}>(yanında harcanabilir Güneş Taşı)</Text></Text>
              <View style={styles.pills}>
                <Pill on={who.length === 0} label="Herkes" onPress={() => setWho([])} />
                {kids.map((k) => <Pill key={k.id} on={who.includes(k.id)} label={bal[k.id] === undefined ? k.name : `${k.name} · ${bal[k.id]} Güneş Taşı`} onPress={() => { if (who.includes(k.id)) tick(); toggle(k.id); }} />)}
              </View>
            </View>
          )}

          {editing && (
            <Pressable accessibilityRole="button" onPress={remove} disabled={saving} style={{ alignSelf: 'center', padding: 10 }} hitSlop={8}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: colors.danger }}>Ödülü sil</Text>
            </Pressable>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// Taş düşür: miktar, neden (isteğe bağlı, çocuk görür), son onay. Miktar ya da neden seçmek işlem yapmaz.
function DeductSheet({ childId, kids, balances: bal, moves, onClose, onDeduct }: {
  childId: string | null; kids: Child[]; balances: Record<string, number>; moves: StoneMove[];
  onClose: () => void; onDeduct: (id: string, n: number, note: string) => void;
}) {
  const [id, setId] = useState('');
  const [n, setN] = useState(1);
  const [other, setOther] = useState(false);
  const [note, setNote] = useState('');
  const sent = useRef(false);
  useEffect(() => { if (childId !== null) { sent.current = false; setId(childId || kids[0]?.id || ''); setN(1); setOther(false); setNote(''); } }, [childId]); // eslint-disable-line react-hooks/exhaustive-deps
  const known = bal[id] !== undefined;
  const b = bal[id] ?? 0;
  const name = kids.find((k) => k.id === id)?.name ?? '';
  // Son 7 günde düşürülen taş (bu dahil) × 4 > kazanılan görev taşı ise uyar (ekonomi.md: seyrek kullanım)
  const heavy = useMemo(() => {
    const since = new Date(Date.now() - 7 * 864e5).toISOString();
    const week = moves.filter((m) => m.childId === id && m.at >= since);
    const earned = week.filter((m) => m.reason === 'task').reduce((a, m) => a + m.amount, 0);
    const lost = -week.filter((m) => m.reason === 'penalty').reduce((a, m) => a + m.amount, 0);
    return (lost + n) * 4 > earned;
  }, [id, moves, n]);
  const submit = () => {
    if (sent.current) return; // pencere kapanırken ikinci dokunuş taşı iki kez düşürmesin
    sent.current = true;
    onDeduct(id, n, note); onClose();
  };
  return (
    <Sheet visible={childId !== null} title={name ? `${fromName(name)} Güneş Taşı düşür` : 'Güneş Taşı düşür'} onClose={onClose}>
      <View style={{ gap: 14 }}>
        {kids.length > 1 && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {kids.map((k) => (
              <Pressable key={k.id} onPress={() => { if (id !== k.id) tick(); setId(k.id); }} style={[styles.chip, styles.chipLine, id === k.id && styles.chipOn]} accessibilityRole="button" {...stateProps({ selected: id === k.id })}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: id === k.id ? colors.onSel : colors.text }}>{k.name}{bal[k.id] === undefined ? '' : ` · ${bal[k.id]}`}</Text>
              </Pressable>
            ))}
          </View>
        )}
        <Text style={styles.boxTitle}>Kaç Güneş Taşı?</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {amounts.map((a) => (
            <Pressable key={a} onPress={() => { if (other || n !== a) tick(); setN(a); setOther(false); }} style={[styles.chip, styles.chipLine, styles.amount, !other && n === a && styles.chipOn]}
              accessibilityLabel={`${a} Güneş Taşı`} accessibilityRole="button" {...stateProps({ selected: !other && n === a })}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: !other && n === a ? colors.onSel : colors.text }}>{a}</Text>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" {...stateProps({ selected: other })} onPress={() => { if (!other) tick(); setOther(true); }} style={[styles.chip, styles.chipLine, other && styles.chipOn]}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: other ? colors.onSel : colors.text }}>Başka…</Text>
          </Pressable>
        </View>
        {other && <Stepper value={n} min={1} max={100} onChange={setN} />}
        <Text style={styles.boxTitle}>Neden? <Text style={{ fontWeight: '500', color: colors.muted }}>(isteğe bağlı · çocuk görür)</Text></Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {reasons.map((r) => (
            <Pressable accessibilityRole="button" {...stateProps({ selected: note === r })} key={r} onPress={() => { tick(); setNote(note === r ? '' : r); }} style={[styles.chip, styles.chipLine, note === r && styles.chipOn]}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: note === r ? colors.onSel : colors.text }}>{r}</Text>
            </Pressable>
          ))}
        </View>
        <TextInput value={note} onChangeText={setNote} maxLength={100} placeholderTextColor={colors.faint}
          placeholder="Ya da kendi cümlen" style={styles.input} accessibilityLabel="Neden" />
        <View style={styles.info}>
          <Text style={{ fontSize: 13, lineHeight: 18, color: colors.text }}>
            {b} → <Text style={{ fontWeight: '800' }}>{Math.max(0, b - n)}</Text> · Adada kazandığı Güneş Taşları ve adası etkilenmez; yalnız harcanabilir Güneş Taşı azalır.
          </Text>
        </View>
        {heavy && (
          <View style={styles.warn}>
            <Ionicons name="alert-circle-outline" size={18} color={colors.amber} />
            <Text style={{ flex: 1, fontSize: 13, lineHeight: 18, color: colors.amber }}>
              {name}: bu hafta düşürülen Güneş Taşı, kazanılanın dörtte birini geçti.
            </Text>
            <Info title="Güneş Taşı düşürme" color={colors.amber} text="Önce kazandırmaya ve övmeye ağırlık vermek daha iyi sonuç verir. Güneş Taşı düşürmeyi yalnız önceden konuşulan kurallar için ve seyrek kullan; çocuk nedenini görür." />
          </View>
        )}
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable accessibilityRole="button" onPress={onClose} style={[styles.btn, { flex: 1, backgroundColor: colors.inset }]}><Text style={[styles.btnText, { color: colors.text }]}>Vazgeç</Text></Pressable>
          <Pressable accessibilityRole="button" needsOffscreenAlphaCompositing onPress={() => { tap(); submit(); }} disabled={!id || !known || b < n} style={[styles.btn, { flex: 2, backgroundColor: colors.danger }, (!id || !known || b < n) && { opacity: 0.45 }]}>
            <Text style={[styles.btnText, { color: colors.white }]}>{!known ? 'Bakiye okunamadı' : b < n ? 'Bakiye yetersiz' : `${n} Güneş Taşı düşür`}</Text>
          </Pressable>
        </View>
      </View>
    </Sheet>
  );
}

// Geçmiş: son Güneş Taşı hareketleri (sağ üstteki saat simgesi): ödüller, düşülen taşlar ve adım onayları.
// Adım onayları çocuk ve gün başına TEK satır (kullanıcının 30112026 listesi, Moyo Oyun 3.1: "gün başına tek, kompakt satır");
// ödül, düşme ve düzeltme tek tek kalır. childId verilirse (bakiyeye dokununca) o çocuğun hesabı: bakiye, üstte görünür
// "Güneş Taşı düşür" düğmesi (Moyo Oyun 3: "kolay bulunsun") ve son 7 günün kısa özeti; daha eskisi Geçmiş'te.
type HistLine = { key: string; childId: string; at: string; amount: number; label: string };
const ACCOUNT_DAYS = 7;
const HISTORY_DAYS = 90; // ekranın okuduğu geçmiş (haftalık ortalama, uyarı, "Geçmiş"); tamamı çocuğun Güneş Taşı hesabında

function compactMoves(moves: StoneMove[]): HistLine[] {
  const out: HistLine[] = [];
  const days = new Map<string, HistLine & { steps: number }>();
  for (const m of moves) { // en yeni önce
    if (m.reason === 'task' || m.reason === 'task_undo') {
      const k = `${m.childId}|${toISO(new Date(m.at))}`;
      let l = days.get(k);
      if (!l) { l = { key: `d:${k}`, childId: m.childId, at: m.at, amount: 0, label: '', steps: 0 }; days.set(k, l); out.push(l); }
      l.amount += m.amount;
      l.steps += m.reason === 'task' ? 1 : -1;
    } else {
      out.push({ key: String(m.id), childId: m.childId, at: m.at, amount: m.amount, label: `${moveLabel[m.reason]}${m.note ? `: ${m.note}` : ''}` });
    }
  }
  days.forEach((l) => { l.label = l.steps > 0 ? `${l.steps} adım onaylandı` : 'Adım onayları'; });
  return out.filter((l) => l.amount !== 0 || !l.key.startsWith('d:'));
}

function dayText(at: string) {
  const d = toISO(new Date(at));
  const today = new Date();
  const y = new Date(today); y.setDate(today.getDate() - 1);
  return d === toISO(today) ? 'Bugün' : d === toISO(y) ? 'Dün' : formatTR(d);
}

function HistorySheet({ visible, moves: all, nameOf, onClose, childId, balance, onDeduct }: {
  visible: boolean; moves: StoneMove[]; nameOf: (id: string) => string; onClose: () => void;
  childId?: string; balance?: number; onDeduct?: () => void;
}) {
  const since = toISO(new Date(Date.now() - (ACCOUNT_DAYS - 1) * 86400e3));
  const mine = childId ? all.filter((m) => m.childId === childId && toISO(new Date(m.at)) >= since) : all;
  const lines = compactMoves(mine).slice(0, 60);
  const older = childId ? all.some((m) => m.childId === childId && toISO(new Date(m.at)) < since) : false;
  return (
    <Sheet visible={visible} title={childId ? `${nameOf(childId)} · ${balance ?? '–'} Güneş Taşı` : 'Geçmiş'} onClose={onClose}>
      {onDeduct && (
        <Pressable onPress={onDeduct} style={styles.deductBtn} accessibilityRole="button">
          <Ionicons name="remove-circle-outline" size={20} color={colors.danger} />
          <Text style={{ fontSize: 15, fontWeight: '700', color: colors.danger }}>Güneş Taşı düşür</Text>
        </Pressable>
      )}
      {childId && <Text style={[styles.cap, { marginTop: onDeduct ? 18 : 0, marginBottom: 8 }]}>Son {ACCOUNT_DAYS} gün</Text>}
      {!lines.length ? <Text style={{ fontSize: 14, color: colors.muted }}>{childId ? `Son ${ACCOUNT_DAYS} günde Güneş Taşı hareketi yok.` : 'Son 3 ayda Güneş Taşı hareketi yok.'}</Text> : (
        <View style={styles.box}>
          {lines.map((l, i) => (
            <View key={l.key} style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 }, i > 0 && styles.sep]}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, color: colors.text }}>{l.label}</Text>
                <Text style={{ fontSize: 11, color: colors.muted }}>{childId ? '' : `${nameOf(l.childId)} · `}{dayText(l.at)}</Text>
              </View>
              <Text style={{ fontSize: 15, fontWeight: '700', color: l.amount > 0 ? colors.easy.fg : colors.danger }}>{l.amount > 0 ? `+${l.amount}` : l.amount}</Text>
            </View>
          ))}
        </View>
      )}
      {childId && older && <Text style={[styles.cap, { marginTop: 10 }]}>Daha eskisi, ödüller ve düşülen taşlar sağ üstteki Geçmiş'te.</Text>}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6 },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: colors.text, marginLeft: 4 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 48, paddingHorizontal: 32 },
  h: { fontSize: 16, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  deductBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 50, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.hard.bg, backgroundColor: colors.dangerBg },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  cost: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.amberBg, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 3 },
  modalHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  modalTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', color: colors.text },
  numBox: { letterSpacing: 0, width: 96, height: 52, borderRadius: radius.sm, backgroundColor: colors.card, fontSize: 20, fontWeight: '700', color: colors.text, textAlign: 'center' },
  iconCell: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.inset, borderWidth: 1.5, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  warn: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: radius.sm, backgroundColor: colors.amberBg },
  balance: { minWidth: 150, height: 52, borderRadius: radius.md, backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 10, paddingRight: 8, ...glass.card },
  letter: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  letterShort: { backgroundColor: colors.inset },
  letterOn: { borderWidth: 3, borderColor: colors.sel },
  request: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.amberBg, borderRadius: radius.md, paddingVertical: 8, paddingLeft: 12, paddingRight: 8 },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  suggest: { height: 40, paddingLeft: 10, paddingRight: 14, borderRadius: 20, backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', gap: 6, ...glass.card },
  toastWarn: { backgroundColor: colors.amberBg, borderWidth: 1.5, borderColor: colors.gold, paddingLeft: 12, gap: 10 },
  deleteAction: { width: 84, backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center' },
  allBtn: { minHeight: 44, paddingHorizontal: 10, justifyContent: 'center', marginRight: -10 },
  editorHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8 },
  saveBtn: { minWidth: 72, height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  nameBox: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingHorizontal: 12, borderRadius: 16, borderWidth: 2, borderColor: 'transparent', backgroundColor: colors.inset },
  nameIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  matches: { borderRadius: 14, backgroundColor: colors.inset, overflow: 'hidden' },
  match: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 14 },
  rate: { backgroundColor: colors.inset, borderRadius: 18, padding: 16, alignItems: 'center', gap: 4 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { minWidth: 52, height: 44, paddingHorizontal: 14, borderRadius: 22, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: colors.sel },
  avgNote: { gap: 4, backgroundColor: colors.amberBg, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  chipLine: { backgroundColor: colors.inset, borderWidth: 1, borderColor: 'transparent', minHeight: 40, justifyContent: 'center' },
  amount: { minWidth: 44, alignItems: 'center' },
  fab: { position: 'absolute', right: 20, bottom: 34, height: 56, paddingHorizontal: 22, borderRadius: 28, backgroundColor: colors.cta, flexDirection: 'row', alignItems: 'center', gap: 8, ...shadow.float, elevation: 6 },
  toast: { position: 'absolute', left: 16, right: 16, bottom: 100, backgroundColor: colors.ink, borderRadius: 14, paddingVertical: 6, paddingLeft: 16, paddingRight: 6, minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 8 },
  confirm: { position: 'absolute', left: 12, right: 12, backgroundColor: colors.card, borderRadius: 22, padding: 16, gap: 14, ...shadow.sheet, elevation: 10 },
  btn: { height: 52, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderRadius: 12, paddingHorizontal: 12 },
  groupTitle: { fontSize: 12, fontWeight: '700', color: colors.muted, letterSpacing: 0.5, marginTop: 6 },
  added: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 36, paddingHorizontal: 12, borderRadius: 18, backgroundColor: colors.okBg },
  addBtn: { height: 36, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  info: { backgroundColor: colors.inset, borderRadius: radius.sm, padding: 12 },
  box: { gap: 10, padding: 14, borderRadius: radius.md, backgroundColor: colors.inset },
  boxTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  input: { letterSpacing: 0, backgroundColor: colors.inset, borderRadius: radius.sm, borderWidth: 1, borderColor: 'transparent', paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text },
  stepBtn: { backgroundColor: colors.ink, width: 44, height: 44, borderRadius: 22 },
  stepInput: { letterSpacing: 0, textAlign: 'center', fontSize: 20, fontWeight: '800', color: colors.text, backgroundColor: colors.inset, borderRadius: radius.sm, paddingVertical: 10 },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill, backgroundColor: colors.inset },
  chipOn: { backgroundColor: colors.sel },
  secondary: { height: 52, borderRadius: radius.pill, borderWidth: 1.5, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  secondaryText: { color: colors.text, fontSize: 15, fontWeight: '700' },
});
