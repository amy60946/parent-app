import { clock, trLower } from '../lib/trCase';
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, StyleSheet, ActivityIndicator, Linking } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { useNavigation, useRoute } from '@react-navigation/native';
import NotificationBell from '../components/NotificationBell';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { uploadChildPhoto } from '../lib/avatarPhoto';
import ChildAvatarPicker, { LocalPhoto } from '../components/ChildAvatarPicker';
import { colors, radius, glass } from '../theme';
import { Avatar, Segmented, Card } from '../components/ui';
import DateField from '../components/DateField';
import Sheet from '../components/Sheet';
import { SupportSuggestionsSheet, useSupportSuggestions } from '../components/SupportSuggestions';
import { showSuggestions } from '../lib/supportSuggestionsRule';
import { CodeBox } from '../components/CodeBox';
import { GameSetupCard } from '../components/GameSetupCard';
import { ChildPushCard } from '../components/ChildPushCard';
import Onboarding from '../components/Onboarding';
import Info, { InfoTitle } from '../components/Info';
import CodeEntry, { CodeResult, CODE_SOURCE } from '../components/CodeEntry';
import { messagePreview } from './ChatScreen';
import { defaultChildAvatar, parentAvatarId } from '../data/avatars';
import ParentAvatarPicker from '../components/ParentAvatarPicker';
import { AgeBand, ageBands, ageBandLabel, suggestAgeBand } from '../data/ageBands';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { isPasswordless } from '../lib/socialAccount';
import { useMfa } from '../lib/mfa';
import { formatTR, toISO, todayISO } from '../dates';
import { IssuedCode } from '../store';
import { PendingInvite, pendingInvites } from '../lib/clinic';
import { useParentTasks } from '../parentTasks';
import { useChildConsent } from '../legal';
import { balances } from '../lib/rewards';
import { startOfWeek } from '../dates';
import { stoneWeek } from '../lib/stoneWeek';
import { afterModal } from '../lib/modal';
import { useTabBarScroll } from '../lib/tabBarScroll';
import { errorText } from '../lib/errors';
import { tick, tap } from '../lib/haptics';
import { track } from '../lib/track';
import { SITE_URL } from '../lib/addresses';
import { useOnce } from '../lib/once';
import RowTarget, { rowProps } from '../components/RowTarget';

type Tab = 'general' | 'mail' | 'account';
// Geri bildirim: destek sayfası (yasal metinlerdeki iletişim yolu; App Store destek adresiyle aynı)
const SUPPORT_URL = `${SITE_URL}/destek`;

export default function FamilyScreen({ onLogout }: { onLogout?: () => void }) {
  const { parent, children, messages } = useStore();
  const unread = messages.filter((m) => m.sender === 'child' && !m.readAt).length;
  const [who, setWho] = useState<string>('me');
  const [tab, setTab] = useState<Tab>('general');
  const [sheet, setSheet] = useState(false);
  // Ben › İlk adımlar › "Çocuğunu ekle": Aile sekmesi { add } ile açılır, Ekle sayfası kendiliğinden gelir
  const route = useRoute<any>();
  const nav = useNavigation<any>();
  const addReq = route.params?.add;
  useEffect(() => {
    if (!addReq) return;
    nav.setParams({ add: undefined });
    afterModal(() => setSheet(true));
  }, [addReq]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={{ alignItems: 'flex-end', paddingHorizontal: 20, paddingTop: 4 }}>
        <NotificationBell />
      </View>

      {/* Avatar satırı ve sekmeler ezilmez (flexShrink 0): Hesap'taki uzun liste iOS'ta satırı küçültüp üstüne çıkıyordu (geri bildirim 28 Ekim) */}
      <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 14, gap: 16, alignItems: 'flex-start' }}>
        <Person label={parent.nickname || 'Ben'} avatar={parent.avatar} active={who === 'me'} onPress={() => { if (who !== 'me') tick(); setWho('me'); }} />
        {children.map((c) => (
          <Person key={c.id} label={c.name} avatar={c.avatar} active={who === c.id} onPress={() => { if (who !== c.id) tick(); setWho(c.id); }} />
        ))}
        <View style={{ alignItems: 'center', gap: 4 }}>
          <Pressable accessibilityRole="button" onPress={() => setSheet(true)} accessibilityLabel="Ekle" style={styles.plus}>
            <Ionicons name="add" size={26} color={colors.onInk} />
          </Pressable>
          <Text style={{ fontSize: 11, opacity: 0 }} accessible={false}>.</Text>
        </View>
      </ScrollView>

      <View style={styles.tabs}>
        {([['general', 'Genel'], ['mail', 'Mesajlar'], ['account', 'Hesap']] as [Tab, string][]).map(([id, label]) => (
          <Pressable accessibilityRole="button" {...stateProps({ selected: tab === id })} key={id} onPress={() => { if (tab !== id) tick(); setTab(id); }} style={{ alignItems: 'center', gap: 6, paddingVertical: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Text style={{ fontSize: 14, fontWeight: tab === id ? '700' : '500', color: tab === id ? colors.text : colors.muted }}>{label}</Text>
              {id === 'mail' && unread > 0 && <View style={styles.count}><Text style={styles.countText}>{unread}</Text></View>}
            </View>
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: tab === id ? colors.ink : 'transparent' }} />
          </Pressable>
        ))}
      </View>

      {tab === 'general' && (who === 'me' ? <MyProfile /> : <ChildInfo key={who} id={who} />)}
      {tab === 'mail' && <Mail />}
      {tab === 'account' && <Account onLogout={onLogout} />}

      <AddSheet visible={sheet} onClose={() => setSheet(false)} />
    </SafeAreaView>
  );
}

function Person({ label, avatar, active, onPress }: { label: string; avatar: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" {...stateProps({ selected: active })} onPress={onPress} style={{ alignItems: 'center', gap: 4 }}>
      <View style={{ opacity: active ? 1 : 0.8 }}><Avatar id={avatar} size={52} ring={active} /></View>
      <Text style={{ fontSize: 11, fontWeight: '600', color: colors.text }}>{label}</Text>
    </Pressable>
  );
}

/* ---------- Genel ---------- */

function MyProfile() {
  const { parent, updateParent } = useStore();
  // Profil önce görünür; değiştirmek için sağ üstteki kalem (kullanıcı geri bildirimi 27 Ekim 2026)
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState({ avatar: parent.avatar, nickname: parent.nickname, name: parent.name });
  const startEdit = () => { setDraft({ avatar: parentAvatarId(parent.avatar), nickname: parent.nickname, name: parent.name }); setEdit(true); };
  const save = () => {
    updateParent({ avatar: draft.avatar, nickname: draft.nickname.trim(), name: draft.name.trim() });
    setEdit(false);
  };
  const pt = useParentTasks();
  const navigation = useNavigation<any>();
  const { earned, spent } = stoneWeek(pt.ledger.filter((r) => r.userId === pt.me), startOfWeek(new Date()));
  const bar = useTabBarScroll(); // yüzen sekme çubuğu (Genel, Mesajlar, Hesap: her biri kendi kaydırması)
  return (
    <ScrollView
      {...bar.scrollProps}
      contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: bar.contentInsetBottom }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={styles.h}>Profilim</Text>
      {edit ? (
        <Card style={{ gap: 14 }}>
          <Text style={styles.cap}>Oyundaki yüzün</Text>
          <ParentAvatarPicker value={draft.avatar} onChange={(a) => setDraft((d) => ({ ...d, avatar: a }))} size={60} />
          <Field label="Takma ad" value={draft.nickname} onChange={(v) => setDraft((d) => ({ ...d, nickname: v }))} placeholder="Çocuğunun sana seslendiği ad" />
          <Field label="İsim" value={draft.name} onChange={(v) => setDraft((d) => ({ ...d, name: v }))} />
          <EditButtons onCancel={() => setEdit(false)} onSave={save} />
        </Card>
      ) : (
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Avatar id={parent.avatar} size={64} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.h}>{parent.nickname || parent.name || 'Ben'}</Text>
            {!!parent.nickname && !!parent.name && <Text style={styles.cap}>{parent.name}</Text>}
          </View>
          <EditPencil label="Profili düzenle" onPress={startEdit} />
        </Card>
      )}
      {pt.ready && pt.me && (
        // Ebeveynin Güneş Taşı (akislar.md 18): kendine atanan görevlerden; hediye dükkânında harcanır
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}><InfoTitle title="Güneş Taşım" style={styles.h} info={'Sana atanan adımlarda "Yaptım" dedikçe Güneş Taşı kazanırsın (Kolay 1, Orta 2, Zor 3). Güneş Taşlarınla Hediye dükkânından çocuğuna oyunda hediye gönderirsin.'} /></View>
            <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Stones')} hitSlop={8}><Text style={styles.link}>Geçmiş ›</Text></Pressable>
          </View>
          <Card style={{ gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={styles.stoneDot} />
              <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text }}>{pt.balance(pt.me)}</Text>
              <Text style={[styles.cap, { flex: 1 }]}>kullanılabilir</Text>
            </View>
            {/* Kutu içinde kutu yok (kullanıcının 30112026 listesi, Moyo Mercek 7 "ferah"): iki düz sütun, ince ayraç */}
            <View style={styles.stats}>
              <View style={{ flex: 1, gap: 2 }}><Text style={[styles.mini, { color: colors.easy.fg }]}>+{earned}</Text><Text style={styles.cap}>Bu hafta kazanılan</Text></View>
              <View style={styles.statsSep} />
              <View style={{ flex: 1, gap: 2, paddingLeft: 16 }}><Text style={[styles.mini, { color: colors.text }]}>{spent ? `−${spent}` : '0'}</Text><Text style={styles.cap}>Bu hafta hediye</Text></View>
            </View>
            <Pressable onPress={() => navigation.navigate('GiftShop')} style={styles.shopBtn} accessibilityRole="button">
              <Ionicons name="gift-outline" size={18} color={colors.ink} />
              <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text }}>Hediye dükkânı</Text>
            </Pressable>
          </Card>
        </>
      )}
    </ScrollView>
  );
}

function ChildInfo({ id }: { id: string }) {
  const { children, completions, createChildCode, setChildAgeBand, childBalance, unlinkChildDevice, renameChild, setChildAvatar, familyId } = useStore();
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState<{ name: string; avatar: string; photo: LocalPhoto | null }>({ name: '', avatar: '', photo: null });
  const [saving, setSaving] = useState(false);
  const { ensureChildConsent, consentUi } = useChildConsent();
  const navigation = useNavigation<any>();
  const bar = useTabBarScroll();
  const [code, setCode] = useState<IssuedCode | undefined>();
  const [busy, setBusy] = useState(false);
  const issuing = React.useRef(false);
  const [balance, setBalance] = useState<number | undefined>();
  const [stones, setStones] = useState<number | undefined>();
  const c = children.find((x) => x.id === id);
  React.useEffect(() => { setCode(undefined); setEdit(false); }, [id]);
  // Bakiye onay/harcama ile değişir: tamamlamalar değişince yeniden oku.
  React.useEffect(() => {
    let live = true;
    childBalance(id).then((b) => { if (live) setBalance(b); }).catch(() => { if (live) setBalance(undefined); });
    balances([id]).then((b) => { if (live) setStones(b[id]); }).catch(() => { if (live) setStones(undefined); });
    return () => { live = false; };
  }, [id, completions, childBalance]);
  if (!c) return null;

  const unlink = () => Alert.alert(
    'Cihaz bağlantısı kaldırılsın mı?',
    `${c.name} oyundan çıkarılır. Tekrar girmek için yeni bir giriş kodu gerekir. Oyundaki ilerlemesi silinmez.`,
    [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Kaldır', style: 'destructive',
        onPress: async () => {
          try { await unlinkChildDevice(c.id); }
          catch (e) { Alert.alert('Kaldırılamadı', errorText(e)); }
        },
      },
    ],
  );

  const startEdit = () => { setDraft({ name: c.name, avatar: c.avatar, photo: null }); setEdit(true); };
  const saveEdit = async () => {
    const nm = draft.name.trim();
    if (!nm) return;
    let av = draft.avatar;
    if (draft.photo && familyId) {
      setSaving(true);
      try { av = await uploadChildPhoto(familyId, draft.photo.uri, draft.photo.mime); }
      catch (e) { setSaving(false); return Alert.alert('Fotoğraf yüklenemedi', errorText(e)); }
      setSaving(false);
    }
    if (nm !== c.name) renameChild(c.id, nm);
    if (av !== c.avatar) setChildAvatar(c.id, av);
    setEdit(false);
  };

  const issue = async () => {
    if (issuing.current) return; // ikinci dokunuş ilk kodu geçersiz kılmasın
    issuing.current = true;
    try {
      if (!(await ensureChildConsent(c.name))) return; // veli onayı: kod/QR'dan önce (hukuk/50 §1.3)
      setBusy(true);
      setCode(await createChildCode(c.id));
    } catch (e) { Alert.alert('Kod üretilemedi', errorText(e)); }
    finally { issuing.current = false; setBusy(false); }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled" {...bar.scrollProps} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: bar.contentInsetBottom }}>
      <Card style={{ gap: 12 }}>
        {edit ? (
          <View style={{ gap: 14 }}>
            <Text style={styles.cap}>Avatar: fotoğraflarından seç ya da bir simge</Text>
            <ChildAvatarPicker avatar={draft.avatar} photo={draft.photo}
              onAvatar={(a) => setDraft((d) => ({ ...d, avatar: a }))} onPhoto={(p) => setDraft((d) => ({ ...d, photo: p }))} />
            <Field label="İsim" value={draft.name} onChange={(v) => setDraft((d) => ({ ...d, name: v }))} />
            <EditButtons onCancel={() => setEdit(false)} onSave={saveEdit} busy={saving} disabled={!draft.name.trim()} />
          </View>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable onPress={startEdit} accessibilityRole="button" accessibilityLabel={`${c.name} avatarını değiştir`}>
              <Avatar id={c.avatar} size={56} />
            </Pressable>
            <View style={{ flex: 1 }}>
              <Text style={styles.h}>{c.name}</Text>
              <Text style={styles.cap}>{c.gender === 'kız' ? 'Kız' : c.gender === 'erkek' ? 'Erkek' : ''}{c.birthday ? ` · ${formatTR(c.birthday)}` : ''}</Text>
            </View>
            <View style={styles.coins} accessibilityLabel={`Coin bakiyesi ${balance ?? 'bilinmiyor'}`}>
              <View style={styles.coinDot} />
              <Text style={{ fontSize: 15, fontWeight: '800', color: colors.text }}>{balance ?? '–'}</Text>
            </View>
            <EditPencil label={`${c.name} profilini düzenle`} onPress={startEdit} />
          </View>
        )}
      </Card>
      {/* Çocuğun Güneş Taşı hesabı (kullanıcı isteği 27 Ekim 2026): kazanılan, ödül ve düşülen taşlar */}
      <Pressable onPress={() => navigation.navigate('Stones', { childId: c.id })} style={styles.abcRow} accessibilityRole="button"
        accessibilityLabel={`${c.name} Güneş Taşı hesabı`}>
        <View style={styles.stoneDot} />
        <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text }}>Güneş Taşı · {stones ?? '–'}</Text>
        <Text style={{ fontSize: 13, color: colors.muted }}>Hesap ›</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('RoutineChart', { childId: c.id })} style={styles.abcRow} accessibilityRole="button"
        accessibilityLabel={`${c.name} için rutin çizelgesi yazdır`}>
        <Ionicons name="print-outline" size={20} color={colors.ink} />
        <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text }}>Rutin çizelgesi yazdır</Text>
        <Text style={{ fontSize: 13, color: colors.muted }}>Aç ›</Text>
      </Pressable>
      <Pressable {...rowProps} onPress={() => navigation.navigate('Abc', { new: true, childId: c.id })} style={styles.abcRow}>
        <RowTarget onPress={() => navigation.navigate('Abc', { new: true, childId: c.id })} label={`${c.name} için davranış kaydı ekle`} />
        <Ionicons name="document-text-outline" size={20} color={colors.ink} />
        <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text }}>Davranış kaydı ekle</Text>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Abc', { childId: c.id })} hitSlop={8} accessibilityLabel="Davranış kaydı geçmişi">
          <Text style={{ fontSize: 13, color: colors.muted }}>Geçmiş ›</Text>
        </Pressable>
      </Pressable>
      <Card style={{ gap: 10 }}>
        <InfoTitle title="Oyundaki yaş grubu" style={styles.h} info="Leikki Oyun'un dili ve zorluğu buna göre ayarlanır. Otomatik seçilirse doğum gününden hesaplanır ve çocuk büyüdükçe kendiliğinden değişir." />
        <AgeBandPicker value={c.ageBand} birthday={c.birthday} onChange={(b) => setChildAgeBand(c.id, b)} />
      </Card>
      <Card style={{ gap: 12 }}>
        {/* Oyunu indirme kartı (ortak akislar.md 32): indir → kodu yaz → bağlandı */}
        <InfoTitle title="Leikki Oyun" style={styles.h} info={`${c.name} Leikki Oyun'u kendi tabletinde ya da telefonunda oynar. Oyunu indirip açınca giriş ekranındaki kutuya kodu yazar ya da oyunda "QR okut"a dokunur. Kod 15 dakika geçerlidir; yeni kod üretince eskisi geçersiz olur.`} />
        <GameSetupCard name={c.name} linked={c.linked} code={code} busy={busy} onIssue={issue} />
        {c.linked && (
          <Pressable accessibilityRole="button" onPress={unlink} style={styles.logout} accessibilityLabel="Cihaz bağlantısını kaldır">
            <Text style={{ color: colors.danger, fontWeight: '700' }}>Cihaz bağlantısını kaldır</Text>
          </Pressable>
        )}
      </Card>
      <ChildPushCard childId={c.id} linked={c.linked} />
      {consentUi}
    </ScrollView>
  );
}

function Field({ label, value, onChange, placeholder, max = 40 }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; max?: number; // sunucudaki sınırın altında
}) {
  return (
    <View>
      <Text style={styles.cap}>{label}</Text>
      <TextInput accessibilityLabel={label} value={value} onChangeText={onChange} placeholder={placeholder} maxLength={max} style={styles.input} placeholderTextColor={colors.muted} />
    </View>
  );
}

// Kartın sağ üstündeki kalem ve düzenleme altındaki Vazgeç / Kaydet
function EditPencil({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} style={styles.pencil} accessibilityRole="button" accessibilityLabel={label}>
      <Ionicons name="pencil" size={16} color={colors.ink} />
    </Pressable>
  );
}

function EditButtons({ onCancel, onSave, busy, disabled }: { onCancel: () => void; onSave: () => void; busy?: boolean; disabled?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10 }}>
      {/* Fotoğraf yüklenirken vazgeçmek kaydı durdurmaz: o sırada kapalı */}
      <Pressable needsOffscreenAlphaCompositing onPress={onCancel} disabled={busy} {...stateProps({ disabled: !!busy })} style={[styles.editBtn, { backgroundColor: colors.inset }, busy && { opacity: 0.45 }]} accessibilityRole="button">
        <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>Vazgeç</Text>
      </Pressable>
      <Pressable needsOffscreenAlphaCompositing onPress={() => { tap(); onSave(); }} disabled={busy || disabled} style={[styles.editBtn, { backgroundColor: colors.ink }, (busy || disabled) && { opacity: 0.45 }]} accessibilityRole="button">
        {busy ? <ActivityIndicator color={colors.onInk} /> : <Text style={{ fontSize: 15, fontWeight: '700', color: colors.onInk }}>Kaydet</Text>}
      </Pressable>
    </View>
  );
}

/* ---------- Posta: sohbet listesi ---------- */

const listTime = (iso: string) => {
  const d = new Date(iso);
  return toISO(d) === todayISO()
    ? clock(d)
    : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
};

function Mail() {
  const { children, messages } = useStore();
  const navigation = useNavigation<any>();
  const bar = useTabBarScroll();
  if (!children.length) {
    return (
      <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 40, paddingHorizontal: 32 }}>
        Mesajlaşmak için önce sağ üstteki + ile bir çocuk ekle.
      </Text>
    );
  }
  return (
    <ScrollView keyboardShouldPersistTaps="handled" {...bar.scrollProps} contentContainerStyle={{ padding: 20, paddingBottom: bar.contentInsetBottom }}>
      <Card style={{ padding: 0 }}>
        {children.map((c, i) => {
          const thread = messages.filter((m) => m.childId === c.id);
          const last = thread[thread.length - 1];
          const n = thread.filter((m) => m.sender === 'child' && !m.readAt).length;
          return (
            <Pressable accessibilityRole="button"
              key={c.id}
              onPress={() => navigation.navigate('Chat', { childId: c.id })}
              style={styles.convRow}
              accessibilityLabel={`${c.name} ile sohbet`}
            >
              {i > 0 && <View style={[styles.rowSep, { left: 14 }]} />}
              <Avatar id={c.avatar} size={48} />
              <View style={{ flex: 1, gap: 3 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ flex: 1, fontSize: 15, fontWeight: '700', color: colors.text }}>{c.name}</Text>
                  {last && <Text style={styles.cap}>{listTime(last.at)}</Text>}
                </View>
                <Text numberOfLines={1} style={{ fontSize: 13, color: n ? colors.text : colors.muted, fontWeight: n ? '600' : '400' }}>
                  {last ? `${last.sender === 'parent' ? 'Sen: ' : ''}${messagePreview(last)}` : 'Sohbeti başlatmak için dokun'}
                </Text>
              </View>
              {n > 0 && <View style={styles.count}><Text style={styles.countText}>{n}</Text></View>}
              <Ionicons name="chevron-forward" size={16} color={colors.faint} />
            </Pressable>
          );
        })}
      </Card>
    </ScrollView>
  );
}

/* ---------- Hesap ---------- */

type AccountRow = 'manage' | 'password' | 'security' | 'join' | 'clinic' | 'notifications' | 'notifSettings' | 'guide' | 'legal' | 'feedback' | 'other' | 'consent' | 'suggestions';

// Moyo ücretsiz (8 Aralık 2026): Üyelik satırı yok; App Store aboneliği olan aile iOS Ayarlar › Abonelikler'den yönetir.
// "Yakında" satırları (Uygulamayı puanla, Ebeveyn kaynakları, Ebeveyn topluluğu, Yardım merkezi) 1.0.0'da yok: App Review
// yer tutucu özelliği eksik sayabilir (Guideline 2.1; Koordinatör taraması 14 Aralık 2026). Geri bildirim destek sayfasını açar.
const accountRows: { icon: keyof typeof Ionicons.glyphMap; label: string; id: AccountRow }[] = [
  { icon: 'person-outline', label: 'Hesabı yönet', id: 'manage' },
  { icon: 'key-outline', label: 'Şifre değiştir', id: 'password' }, // ortak akislar.md 31
  { icon: 'lock-closed-outline', label: 'İki adımlı doğrulama', id: 'security' }, // ortak uzman-guvenligi.md §1: yalnız özellik bu hesapta açıkken
  { icon: 'keypad-outline', label: 'Kod gir', id: 'join' },
  { icon: 'notifications-outline', label: 'Bildirimler', id: 'notifications' },
  { icon: 'options-outline', label: 'Bildirim ayarları', id: 'notifSettings' },
  { icon: 'briefcase-outline', label: 'Uzmanım', id: 'clinic' },
  { icon: 'heart-outline', label: 'Destek önerileri', id: 'suggestions' }, // ortak admin.md "1B kapatma": metin yayımlanınca
  { icon: 'compass-outline', label: 'Nasıl kullanılır?', id: 'guide' },
  { icon: 'shield-checkmark-outline', label: 'Yasal ve gizlilik', id: 'legal' },
  { icon: 'create-outline', label: 'Geri bildirim gönder', id: 'feedback' },
];

function Account({ onLogout }: { onLogout?: () => void }) {
  const [open, setOpen] = useState<AccountRow | null>(null);
  const navigation = useNavigation<any>();
  const bar = useTabBarScroll();
  const { session } = useAuth();
  const suggestions = showSuggestions(useSupportSuggestions().data);
  const mfa = !!useMfa().data;
  const passwordless = isPasswordless(session?.user); // yalnız Google / Apple: şifre yok
  const rows = accountRows.filter((r) => (r.id !== 'password' || !passwordless) && (r.id !== 'security' || mfa)
    && (r.id !== 'suggestions' || suggestions || open === 'suggestions'));
  const pick = (id: AccountRow) => (id === 'notifications' ? navigation.navigate('Notifications')
    : id === 'notifSettings' ? navigation.navigate('NotificationSettings')
    : id === 'clinic' ? navigation.navigate('Uzmanım')
    : id === 'legal' ? navigation.navigate('LegalDocs')
    : id === 'password' ? navigation.navigate('PasswordChange')
    : id === 'security' ? navigation.navigate('Security')
    : id === 'feedback' ? (track('settings.feedback'), Linking.openURL(SUPPORT_URL).catch(() => Alert.alert('Açılamadı', SUPPORT_URL)))
    : setOpen(id));
  return (
    <ScrollView keyboardShouldPersistTaps="handled" {...bar.scrollProps} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: bar.contentInsetBottom }}>
      <Card style={{ padding: 0 }}>
        {rows.map((r, i) => (
          <Pressable accessibilityRole="button" key={r.label} onPress={() => pick(r.id)} style={styles.accRow}>
            {i > 0 && <View style={[styles.rowSep, { left: 50 }]} />}
            <Ionicons name={r.icon} size={20} color={colors.ink} />
            <Text style={{ flex: 1, fontSize: 15, color: colors.text }}>{r.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.faint} />
          </Pressable>
        ))}
      </Card>
      <Pressable accessibilityRole="button"
        onPress={() => Alert.alert('Çıkış yapılsın mı?', '', [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Çıkış yap', style: 'destructive', onPress: onLogout }])}
        style={styles.logout}
      >
        <Text style={{ color: colors.danger, fontWeight: '700' }}>Çıkış Yap</Text>
      </Pressable>
      {/* Apple 5.1.1(v): silme kolay bulunur; tek dokunuşla silme ekranı (abonelik uyarısı orada) */}
      <Pressable onPress={() => navigation.navigate('DeleteAccount')} hitSlop={8} style={{ alignSelf: 'center', paddingVertical: 12 }}
        accessibilityRole="button" accessibilityLabel="Hesabımı sil">
        <Text style={{ color: colors.danger, fontSize: 14 }}>Hesabımı sil</Text>
      </Pressable>
      <ManageSheet visible={open === 'manage'} onClose={() => setOpen(null)} />
      <CodeSheet visible={open === 'join'} onClose={() => setOpen(null)} />
      <SupportSuggestionsSheet visible={open === 'suggestions'} onClose={() => setOpen(null)} />
      <Onboarding visible={open === 'guide'} mode="full" onClose={() => setOpen(null)} />
    </ScrollView>
  );
}

/* ---------- Kod gir (uzman kodu ya da eşin aile kodu; tür kendiliğinden anlaşılır) ---------- */

function CodeSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const navigation = useNavigation<any>();
  const [busy, setBusy] = useState(false);
  const done = (r: CodeResult) => {
    onClose();
    if (r.kind === 'invite') afterModal(() => navigation.navigate('Invite', { invite: r.invite }));
    else if (r.kind === 'family') Alert.alert('Aileye katıldın', 'Ailenin çocuklarını, rutinlerini ve bildirimlerini artık görüyorsun.');
    else Alert.alert('Bu daveti zaten kabul ettin', `${r.invite.clinician || r.invite.clinic} ile paylaşım Uzmanım sekmesinde.`);
  };
  return (
    <Sheet visible={visible} title="Kod gir" onClose={() => { if (!busy) onClose(); }}>
      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={{ flex: 1, fontSize: 13, color: colors.muted }}>{CODE_SOURCE}</Text>
          <Info title="Hangi kod?" text={'Uygulama kodun kimden geldiğini kendisi anlar.\n\n• Uzman kodu (6 karakter): uzmanın davet ekranı açılır; onaylarsan çocuğunun rutinleri onunla paylaşılır.\n• Eşinin kodu (6 karakter): aynı aileye katılırsın. Eşin kodu Aile › + › Ebeveyn bölümünden üretir; kod 15 dakika geçerlidir.'} />
        </View>
        <CodeEntry onResult={done} onBusy={setBusy} />
      </View>
    </Sheet>
  );
}

/* ---------- Hesabı yönet ---------- */

function ManageSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { session } = useAuth();
  const navigation = useNavigation<any>();
  // Silme ayrı ekranda (hukuk/50 §5.1: abonelik uyarısı, aile durumuna göre metin, "SİL" yazarak onay)
  const toDelete = () => { onClose(); afterModal(() => navigation.navigate('DeleteAccount')); };
  // Yalnız ailede başka ebeveyn varken: tek ebeveyn ayrılamaz
  const canLeave = useParentTasks().members.length > 1;
  const toLeave = () => { onClose(); afterModal(() => navigation.navigate('LeaveFamily')); };
  return (
    <Sheet visible={visible} title="Hesabı yönet" onClose={onClose}>
      <View style={{ gap: 14 }}>
        <View>
          <Text style={styles.cap}>E-posta</Text>
          <Text style={{ fontSize: 15, color: colors.text, marginTop: 4 }}>{session?.user.email}</Text>
        </View>
        {canLeave && (
          <Pressable accessibilityRole="button" onPress={toLeave} style={styles.logout} accessibilityLabel="Aileden ayrıl">
            <Text style={{ color: colors.text, fontWeight: '700' }}>Aileden ayrıl</Text>
          </Pressable>
        )}
        <Pressable accessibilityRole="button" onPress={toDelete} style={styles.logout} accessibilityLabel="Hesabımı sil">
          <Text style={{ color: colors.danger, fontWeight: '700' }}>Hesabımı sil</Text>
        </Pressable>
        <Text style={{ fontSize: 11, color: colors.muted, textAlign: 'center' }}>
          Hesabı silmek tüm kişisel verini kalıcı olarak kaldırır.
        </Text>
      </View>
    </Sheet>
  );
}

/* ---------- Ekle (alttan açılan tek sayfa) ---------- */

function AddSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { addChild, createInviteCode, familyId, children } = useStore();
  const navigation = useNavigation<any>();
  const [photo, setPhoto] = useState<LocalPhoto | null>(null);
  const [kind, setKind] = useState<'child' | 'parent'>('child');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'kız' | 'erkek'>('kız');
  const [birthday, setBirthday] = useState<string | undefined>();
  const [band, setBand] = useState<AgeBand | null>(null); // null: otomatik
  const [avatar, setAvatarState] = useState(() => defaultChildAvatar(children));
  const touched = useRef(false); // resim elle seçilmediyse kardeşlerde olmayan ilk karakter
  const setAvatar = (a: string) => { touched.current = true; setAvatarState(a); };
  useEffect(() => { if (visible && !touched.current) setAvatarState(defaultChildAvatar(children)); }, [visible]);
  const [code, setCode] = useState<IssuedCode | undefined>();
  const [busy, setBusy] = useState(false);
  const once = useOnce();
  const invite = async () => {
    setBusy(true);
    try { setCode(await createInviteCode()); }
    catch (e) { Alert.alert('Kod üretilemedi', errorText(e)); }
    finally { setBusy(false); }
  };

  const close = () => { setName(''); setBirthday(undefined); setBand(null); setCode(undefined); setKind('child'); setPhoto(null);
    setGender('kız'); touched.current = false; onClose(); };

  // Aynı ad uyarısı (akislar.md 10 adım 6c): uzmanın bekleyen davetinde ya da ailede bu adda çocuk varsa önce sor
  const save = async () => {
    const nm = name.trim();
    if (!nm) return Alert.alert('İsim gerekli');
    const same = (x?: string) => !!x && trLower(x.trim()) === trLower(nm);
    const inv = (await pendingInvites().catch(() => [] as PendingInvite[])).find((i) => same(i.childName));
    if (inv) {
      return Alert.alert(`Uzmanının davetinde ${inv.childName} zaten var`,
        `${inv.clinician || inv.clinic} ${inv.childName} için davet gönderdi. Bilgileri davette kontrol edip tek adımda ekleyebilirsin.`, [
          { text: 'Vazgeç', style: 'cancel' },
          { text: 'Yine de ekle', onPress: () => { once('do', doSave); } },
          { text: 'Davete git', onPress: () => { close(); afterModal(() => navigation.navigate('Invite', { invite: inv })); } },
        ]);
    }
    const dup = children.find((c) => same(c.name));
    if (dup) {
      return Alert.alert(`Kayıtlarında ${dup.name} adında bir çocuk var`, 'Aynı çocuğu iki kez eklemek istemiyorsan vazgeç.', [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Yine de ekle', onPress: () => { once('do', doSave); } },
      ]);
    }
    await once('do', doSave);
  };

  const doSave = async () => {
    let av = avatar;
    if (photo && familyId) {
      setBusy(true);
      try { av = await uploadChildPhoto(familyId, photo.uri, photo.mime); }
      catch (e) { setBusy(false); return Alert.alert('Fotoğraf yüklenemedi', errorText(e)); }
      setBusy(false);
    }
    addChild({ name: name.trim(), avatar: av, gender, birthday, ageBand: band ?? undefined });
    close();
  };

  return (
    <Sheet
      visible={visible}
      title="Ekle"
      onClose={close}
      header={
        <Segmented
          options={[{ id: 'child', label: 'Çocuk' }, { id: 'parent', label: 'Ebeveyn' }]}
          value={kind}
          onChange={(k) => { setKind(k); setCode(undefined); }}
        />
      }
    >
      {kind === 'child' ? (
        <>
          <Text style={styles.cap}>Avatar</Text>
          <ChildAvatarPicker avatar={avatar} photo={photo} onAvatar={setAvatar} onPhoto={setPhoto} />
          <Field label="İsim" value={name} onChange={setName} placeholder="Çocuğunun adı" />
          <View>
            <Text style={[styles.cap, { marginBottom: 6 }]}>Cinsiyet</Text>
            <Segmented options={[{ id: 'kız', label: 'Kız' }, { id: 'erkek', label: 'Erkek' }]} value={gender}
              onChange={(g) => { setGender(g); }} />
          </View>
          <View>
            <Text style={[styles.cap, { marginBottom: 6 }]}>Doğum günü (isteğe bağlı)</Text>
            <DateField
              mode="date"
              value={birthday}
              onChange={setBirthday}
              placeholder="Tarih seç"
              bg={colors.inset}
              clearable
              maximumDate={new Date()}
            />
          </View>
          <View>
            <Text style={[styles.cap, { marginBottom: 6 }]}>Oyundaki yaş grubu</Text>
            <AgeBandPicker value={band ?? undefined} birthday={birthday} onChange={setBand} />
          </View>
          <Pressable accessibilityRole="button" needsOffscreenAlphaCompositing style={[styles.cta, { backgroundColor: colors.cta }, busy && { opacity: 0.6 }]} disabled={busy} onPress={() => { tap(); once('save', save); }}><Text style={[styles.ctaText, { color: colors.onCta }]}>Çocuğu ekle</Text></Pressable>
          {/* Veli beyanı satırı kaldırıldı (kullanıcı kararı 3 Kasım 2026): beyan Kullanım Koşulları'nda (hukuk/50 §1.4) */}
        </>
      ) : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ flex: 1, fontSize: 13, color: colors.muted }}>Diğer ebeveyn bu kodla aileye katılır.</Text>
            <Info title="Ebeveyn daveti" text="Her yeni ebeveyn için ayrı bir kod üretilir. Diğer ebeveyn Leikki'yi açıp Başla'ya dokunur, “Davet kodun var mı?” sorusuna Evet der ve kodu yazar. Hesabı varsa Aile › Hesap › Kod gir bölümüne yazar. Çocuklar ve rutinler ona hazır gelir. Kod 15 dakika geçerlidir." />
          </View>
          {code ? (
            <CodeBox code={code} busy={busy} onRenew={invite} shareText={`Leikki'ye katılmak için davet kodun: ${code.code}\nLeikki'yi aç, Başla'ya dokun, "Davet kodun var mı?" sorusuna Evet de ve kodu yaz. Hesabın varsa Aile > Hesap > Kod gir bölümüne yaz. Kod 15 dakika geçerli.`} />
          ) : (
            <Pressable accessibilityRole="button" needsOffscreenAlphaCompositing
              style={[styles.cta, { backgroundColor: colors.cta }, busy && { opacity: 0.6 }]}
              disabled={busy}
              onPress={() => { tap(); invite(); }}
            >
              <Text style={[styles.ctaText, { color: colors.onCta }]}>Davet kodu üret</Text>
            </Pressable>
          )}
        </>
      )}
    </Sheet>
  );
}

// Oyun yaş grubu: "Otomatik" (doğum gününden, çocuk büyüdükçe değişir) ya da bilerek seçilen grup
function AgeBandPicker({ value, birthday, onChange }: { value?: AgeBand; birthday?: string; onChange: (b: AgeBand | null) => void }) {
  const auto = suggestAgeBand(birthday);
  const chip = (on: boolean, label: string, onPress: () => void) => (
    <Pressable key={label} onPress={() => { if (!on) tick(); onPress(); }} accessibilityRole="button" {...stateProps({ selected: on })}
      style={{ height: 38, paddingHorizontal: 14, borderRadius: 19, justifyContent: 'center', borderWidth: 1,
        borderColor: 'transparent', backgroundColor: on ? colors.sel : colors.inset }}>
      <Text style={{ fontSize: 13, fontWeight: '600', color: on ? colors.onSel : colors.text }}>{label}</Text>
    </Pressable>
  );
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {chip(!value, `Otomatik · ${ageBandLabel(auto)}`, () => onChange(null))}
        {ageBands.map((b) => chip(value === b.id, b.label, () => onChange(b.id)))}
      </View>
      <Text style={{ fontSize: 12, color: colors.muted }}>
        {!value ? (birthday ? 'Doğum gününden; çocuk büyüdükçe kendiliğinden değişir.' : 'Doğum günü girilmediği için 6–8 sayılır.') : 'Elle seçildi; doğum günü değişse de bu grup kalır.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pencil: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  editBtn: { flex: 1, height: 46, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  link: { fontSize: 13, fontWeight: '700', color: colors.link },
  stoneDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.gold, borderWidth: 3, borderColor: colors.amberEdge },
  shopBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 48, borderRadius: radius.pill, backgroundColor: colors.inset },
  stats: { flexDirection: 'row', alignItems: 'stretch', paddingTop: 14, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  statsSep: { width: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  mini: { fontSize: 17, fontWeight: '800' },
  abcRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: radius.md, backgroundColor: colors.card, ...glass.card },
  safe: { flex: 1 },
  plus: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  tabs: { flexDirection: 'row', justifyContent: 'center', gap: 36, paddingVertical: 4, flexShrink: 0 },
  h: { fontSize: 16, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  input: { letterSpacing: 0, backgroundColor: colors.inset, borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text, marginTop: 4 },
  convRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 14 },
  accRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 16 },
  // Ayırıcı satırın iç boşluğu kadar içeriden başlar (öteki ekranlardaki gibi)
  rowSep: { position: 'absolute', top: 0, right: 0, height: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  logout: { height: 50, borderRadius: radius.pill, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  coins: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.amberBg, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  coinDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.gold },
  count: { minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 5, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
  countText: { fontSize: 11, fontWeight: '800', color: colors.black },
});
