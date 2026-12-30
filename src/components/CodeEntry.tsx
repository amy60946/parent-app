import React, { useCallback, useState } from 'react';
import { Alert, View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radius } from '../theme';
import { useStore } from '../store';
import { useAuth } from '../lib/auth';
import { AppError, hintOf, errorText } from '../lib/errors';
import { PendingInvite, inviteErrorTitle, openInvite } from '../lib/clinic';
import { supabase } from '../lib/supabase';
import { track } from '../lib/track';
import { tap } from '../lib/haptics';
import { clearPendingClinicInvite, getPendingClinicInvite, isInviteToken } from '../lib/clinicInvite';
import { useLive } from '../lib/useLive';

// Tek kod kutusu (kullanıcı kararı 26 Ekim 2026, "B"): ebeveyn kodun türünü bilmek zorunda değil.
// Önce uzman daveti (ClinicApp) denenir; değilse eşin aile kodu (join_family).
export type CodeResult = { kind: 'invite'; invite: PendingInvite } | { kind: 'accepted'; invite: PendingInvite } | { kind: 'family' };

// Kodun kimden geldiği (kod ekranlarının alt başlığı)
export const CODE_SOURCE = 'Eşinden ya da uzmanından aldığın kod';

const NOT_FOUND = 'Kod bulunamadı. Harfleri kontrol et ya da uzmanından/eşinden yeni kod iste.';

// Ailesinde çocuk ve başka ebeveyn olan kişi eşin koduyla o aileden çıkar: sessizce olmaz, önce sorulur
const askSwitch = () => new Promise<boolean>((res) => Alert.alert('Şimdiki ailenden çıkacaksın',
  'Bu kodla başka bir aileye geçersin. Şimdiki ailendeki çocukları artık görmezsin; kayıtları öteki ebeveynde kalır.',
  [{ text: 'Vazgeç', style: 'cancel', onPress: () => res(false) }, { text: 'Aileye geç', onPress: () => res(true) }]));

// Kendi ailesinin kodu mu (sunucu zaten yalnız kişinin kendi ailesine ait kodları okutur). 'used': bu kişi zaten bu kodla katıldı
const ownCode = async (code: string, familyId: string, me: string | undefined): Promise<false | 'own' | 'used'> => {
  const { data, error } = await supabase.from('invite_codes').select('code, used_by').eq('code', code.trim().toUpperCase()).eq('family_id', familyId).eq('kind', 'parent').limit(1);
  if (error) throw new Error('network');
  return !!data?.length && (me && data[0].used_by === me ? 'used' : 'own');
};

// null: kişi vazgeçti
export function useRedeemCode() {
  const { joinFamily, isOnlyParent, currentFamily, familyChildCount } = useStore();
  const me = useAuth().session?.user.id;
  return useCallback(async (code: string): Promise<CodeResult | null> => {
    // 1) Uzman daveti
    try {
      const r = await openInvite(code);
      if (r.kind === 'pending') return { kind: 'invite', invite: r.invite };
      if (r.kind === 'done') return { kind: 'accepted', invite: r.invite };
      // eski sunucu (uzman daveti işlevi yok): aile koduna geç
    } catch (e) {
      if (hintOf(e) !== 'not_found') throw e;
    }
    // 2) Eşin aile kodu. Kendi ailesinde kayıt olan tek ebeveyni sunucu almaz, veri silinmez; ne yapacağını sunucunun metni söyler.
    //    Zaten bu ailedeyse "ailenden çıkacaksın" denmez; sunucu "Zaten bu ailedesin" der.
    //    Çocuk olup olmadığı sunucudan okunur: okunamazsa hata verir, sorulmadan aile değişmez.
    const own = await ownCode(code, await currentFamily(), me);
    // Katıldıktan hemen sonra uygulama kapandıysa kod yeniden gelir: iş bitmiş, "kullanıldı" uyarısı çıkmaz
    if (own === 'used') return { kind: 'family' };
    if (!own && (await familyChildCount()) > 0 && !(await isOnlyParent()) && !(await askSwitch())) return null;
    try {
      await joinFamily(code);
    } catch (e) {
      if (hintOf(e) === 'not_found') throw new AppError(NOT_FOUND, 'not_found');
      throw e;
    }
    return { kind: 'family' };
  }, [joinFamily, isOnlyParent, currentFamily, familyChildCount, me]);
}

export const codeErrorText = (e: unknown) => (hintOf(e) === 'accepted' ? `${inviteErrorTitle('accepted')}.` : errorText(e));

// Kod kutusu + Devam. Hata kutunun altında yazılır (ekran değişmez, ebeveyn aynı yerde düzeltir).
// initial: kayıttan önce yazılan kod kullanılamadıysa kod ve nedeni hazır gelir.
// Elle kod yazılınca bekleyen başka kod düşer: düzeltilen ya da vazgeçilen kod sonraki açılışta kendiliğinden kullanılmasın.
// Uzman bağlantısı kalır.
const dropPending = async (keep?: string) => {
  const k = await getPendingClinicInvite();
  if (k && !isInviteToken(k) && k !== keep) await clearPendingClinicInvite(k);
};

// onBusy: istek sürerken ekrandaki öteki çıkışlar (geri, kodsuz devam, kapat) kapalı kalsın; yoksa kişi çıktıktan sonra ailesi değişir
export default function CodeEntry({ onResult, autoFocus, initial, onBusy }: {
  onResult: (r: CodeResult) => void; autoFocus?: boolean; initial?: { code: string; error?: string }; onBusy?: (busy: boolean) => void;
}) {
  const redeem = useRedeemCode();
  const [code, setCode, codeNow] = useLive(initial?.code ?? '');
  const [busy, setBusy, busyNow] = useLive(false);
  const [error, setError] = useState<string | undefined>(initial?.error);
  const submit = async () => {
    const code = codeNow();
    if (busyNow()) return;
    if (code.length !== 6) return setError('Kod 6 karakter olmalı.');
    setBusy(true);
    onBusy?.(true);
    setError(undefined);
    try {
      const r = await redeem(code);
      if (!r) { await dropPending(); return; } // aile değiştirmekten vazgeçti
      track('code.redeem', { kind: r.kind });
      setCode('');
      onResult(r);
    } catch (e) {
      setError(codeErrorText(e));
    } finally {
      setBusy(false);
      onBusy?.(false);
    }
  };
  return (
    <View style={{ gap: 10 }}>
      <TextInput
        value={code}
        onChangeText={(v) => { const c = v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6); setCode(c); setError(undefined); dropPending(c); }}
        placeholder="KOD"
        placeholderTextColor={colors.faint}
        autoCapitalize="characters"
        autoCorrect={false}
        autoFocus={autoFocus}
        onSubmitEditing={submit}
        accessibilityLabel="Kod"
        style={[styles.input, !!error && { borderColor: colors.danger }]}
      />
      {!!error && <Text style={{ fontSize: 13, color: colors.danger }}>{error}</Text>}
      <Pressable needsOffscreenAlphaCompositing style={[styles.cta, (busy || code.length !== 6) && { opacity: 0.5 }]} disabled={busy} onPress={() => { tap(); submit(); }} accessibilityRole="button">
        {busy ? <ActivityIndicator color={colors.onInk} /> : <Text style={styles.ctaText}>Devam</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: colors.inset, borderRadius: radius.sm, borderWidth: 1.5, borderColor: 'transparent', paddingVertical: 14,
    fontSize: 26, fontWeight: '800', letterSpacing: 8, textAlign: 'center', color: colors.text },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
});
