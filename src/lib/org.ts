import { supabase } from './supabase';
import { AppError } from './errors';
import { isMissingRpc } from './clinic';
import { ORG_ERRORS, ORG_NOTICE_VERSION, cleanOrgCode, toMine, toPreview, type OrgMine, type OrgPreview } from './orgCore';

// Kurum programı (ortak sozlesme/kurumsal.md §3): okul / işveren / merkez kodu. Kod hiçbir özelliği açmaz (Apple 3.1.1),
// kurum kimin katıldığını öğrenmez, Moyo hangi kodun kullanıldığını kaydetmez. Ekran yalnız `kurumsal` bayrağı açıkken.
export * from './orgCore';

export const ORG_KEY = 'org-mine';

// Sunucuda işlev yoksa (öneri uygulanmadı) 'missing': ekran ve Hesap satırı gizlenir
export async function loadOrgMine(): Promise<OrgMine | null | 'missing'> {
  const { data, error } = await supabase.rpc('org_mine');
  if (error) { if (isMissingRpc(error)) return 'missing'; throw new AppError(error.message, error.hint); }
  return toMine(data);
}

// Kod hatası gövdesi { error: 'invalid_code' | 'too_many_attempts', message } (HTTP 400 / 429); supabase-js gövdeyi hata nesnesine taşır.
// Sunucunun Türkçe iletisi önce; yoksa nedene göre metin. İşlev sunucuda yoksa (öneri uygulanmadı) teknik metin yerine kısa not.
type RpcErr = { message?: string; hint?: string | null; code?: string; error?: string; status?: number } | null;
function codeError(error: RpcErr, data?: any, status?: number): AppError {
  if (error && isMissingRpc(error)) return new AppError('Kurum programı şu an açık değil.', 'missing');
  const reason = String(data?.error ?? error?.error ?? ((status ?? error?.status) === 429 ? 'too_many_attempts' : ''));
  const msg = (data?.message as string | undefined) || error?.message || ORG_ERRORS[reason] || ORG_ERRORS.invalid_code;
  return new AppError(msg, reason || error?.hint || 'invalid_code');
}

export async function previewOrg(code: string): Promise<OrgPreview> {
  const { data, error, status } = await supabase.rpc('org_preview', { p_code: cleanOrgCode(code) });
  if (error) throw codeError(error, undefined, status);
  if (data?.error) throw codeError(null, data);
  const p = toPreview(data);
  if (!p) throw codeError(null, { error: 'invalid_code' });
  return p;
}

export async function joinOrg(code: string): Promise<OrgMine> {
  const { data, error, status } = await supabase.rpc('org_join', { p_code: cleanOrgCode(code), p_notice_version: ORG_NOTICE_VERSION });
  if (error) throw codeError(error, undefined, status);
  if (data?.error) throw codeError(null, data);
  const m = toMine(data);
  if (!m) throw new AppError('Katılım şu an tamamlanamadı. Biraz sonra tekrar dene.');
  return m;
}

export async function leaveOrg(): Promise<void> {
  const { error } = await supabase.rpc('org_leave');
  if (error) throw isMissingRpc(error) ? codeError(error) : new AppError(error.message, error.hint);
}
