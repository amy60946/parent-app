import type { MfaAnswer } from './mfaCore';

export type AppleGrant = { code: string; receivedAt: number };

// Apple kodu yaklaşık 5 dakika geçerli. İstek için 30 saniye pay bırak.
export function appleDeleteStep(uid: string, current: string | undefined, mfa: MfaAnswer, ageMs: number) {
  if (!uid || current !== uid) return 'changed';
  if (mfa.kind === 'error') return 'error';
  if (mfa.kind === 'state' && !mfa.state.ok) return 'verify';
  if (ageMs < 0 || ageMs >= 270_000) return 'restart';
  return 'revoke';
}
