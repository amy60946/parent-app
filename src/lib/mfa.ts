// İki adımlı doğrulamanın sunucu çağrıları (Supabase TOTP; ortak sozlesme/uzman-guvenligi.md §1). Kodlar hiçbir kayda ya da ölçüme yazılmaz.
import { supabase } from './supabase';
import { useAuth, authErrorText } from './auth';
import { useCached } from './cached';
import { errorText } from './errors';
import { halfTotp, isWrongCode, readMfaState, verifiedTotp, WRONG_CODE, type MfaAnswer, type MfaState } from './mfaCore';

export const mfaState = async (): Promise<MfaAnswer> => {
  try { return readMfaState(await supabase.rpc('account_mfa_state')); } catch { return { kind: 'error' }; }
};

// Hesap satırı ve ayar ekranı. null: sunucuda işlev yok ya da özellik bu hesapta kapalı, satır görünmez
export type MfaInfo = { state: MfaState; apps: { id: string; created_at?: string }[] };
export const mfaKey = (uid: string) => `mfa:${uid}`;
export async function loadMfa(): Promise<MfaInfo | null> {
  const r = await mfaState();
  if (r.kind === 'absent') return null;
  if (r.kind === 'error') throw new Error('Güvenlik bilgileri okunamadı.');
  if (!r.state.offer) return null;
  return { state: r.state, apps: verifiedTotp(await listTotp()) };
}
export function useMfa() {
  const uid = useAuth().session?.user.id;
  return useCached(uid ? mfaKey(uid) : null, loadMfa);
}

export async function listTotp() {
  const { data, error } = await supabase.auth.mfa.listFactors();
  if (error) throw error;
  return data.all;
}
export const hasTotp = async () => verifiedTotp(await listTotp()).length > 0;

export async function verifyCode(code: string, factorId?: string) {
  // Birden çok doğrulama uygulaması olabilir: kod hangisinindir bilinmez, sırayla denenir
  const ids = factorId ? [factorId] : verifiedTotp(await listTotp()).map((f) => f.id);
  if (!ids.length) throw new Error('Bu hesapta doğrulama uygulaması kayıtlı değil.');
  let last: unknown;
  for (const id of ids) {
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: id, code });
    if (!error) return;
    last = error;
    if (!isWrongCode(error)) break;
  }
  throw last;
}

export type NewTotp = { id: string; uri: string; secret: string };
export async function startTotp(): Promise<NewTotp> {
  const all = await listTotp();
  // Yarım kalmış kurulum silinir; silinemezse yenisi yine açılır (ad farklı)
  for (const f of halfTotp(all)) await supabase.auth.mfa.unenroll({ factorId: f.id });
  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: 'totp', issuer: 'Leikki', friendlyName: `Doğrulama ${verifiedTotp(all).length + 1} · ${new Date().toISOString().slice(0, 19)}`,
  });
  if (error) throw error;
  return { id: data.id, uri: data.totp.uri, secret: data.totp.secret };
}
// Kapatılınca sunucu kalan kurtarma kodlarını account_mfa_state çağrısında siler: çağıran ardından yeniden okur
export async function removeTotp(id: string) {
  const { error } = await supabase.auth.mfa.unenroll({ factorId: id });
  if (error) throw error;
}

export async function newRecoveryCodes(): Promise<string[]> {
  const { data, error } = await supabase.rpc('account_mfa_recovery_create');
  if (error) throw error;
  if (!Array.isArray(data) || !data.length) throw new Error('Kurtarma kodları alınamadı.');
  return data as string[];
}
export async function spendRecoveryCode(code: string) {
  const { error } = await supabase.rpc('account_mfa_recover', { p_code: code });
  if (error) throw error;
}

export const needsCode = (e: unknown) => {
  const x = e as { code?: string; hint?: string } | null;
  return x?.code === 'insufficient_aal' || x?.hint === 'mfa_required';
};
export const mfaErrorText = (e: unknown) => (isWrongCode(e) || (e as { code?: string } | null)?.code === 'validation_failed' ? WRONG_CODE
  : (e as { name?: string } | null)?.name?.startsWith('Auth') ? authErrorText(e) : errorText(e));

// Hesap silinirken oturum bilerek yenilenir ve ilk adıma düşer; kapı (MfaGate) o sırada araya girmez, bitince yeniden bakar
let holds = 0;
const waiting = new Set<() => void>();
export const mfaHeld = () => holds > 0;
export const onMfaRelease = (f: () => void) => { waiting.add(f); return () => { waiting.delete(f); }; };
// Sunucu bir işlemi "önce kodu gir" diye reddetti (doğrulama başka cihazda açılmış): kapı hemen yeniden bakar, kod ekranı açılır
export const askMfa = () => { if (!holds) waiting.forEach((f) => f()); };
export function holdMfa() {
  holds += 1;
  let done = false;
  return () => { if (done) return; done = true; holds -= 1; if (!holds) waiting.forEach((f) => f()); };
}
