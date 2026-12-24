// Tanışmadaki dokuz sorunun izni, saf kural (ortak akislar.md 36; testi tests/intakeConsent.test.mjs).
// Liste sunucudaki public.intake_sensitive ile aynıdır.
export const SENSITIVE_KEYS = [
  'child_therapists', 'child_organizing', 'child_effort_avoid', 'child_waiting', 'child_rules_argue',
  'child_tantrums', 'child_feelings', 'child_worry', 'child_transitions',
] as const;

type StepLike = { kind: string; key?: string };
export const isSensitive = (s: StepLike | undefined) => s?.kind === 'question' && (SENSITIVE_KEYS as readonly string[]).includes(s.key ?? '');

export type IntakeConsents = { available: boolean; children: { childId: string; version: string; at: string }[] };
export const NO_CONSENTS: IntakeConsents = { available: false, children: [] };

export function toConsents(d: any): IntakeConsents {
  if (!d || !Array.isArray(d.children)) return NO_CONSENTS;
  return {
    available: d.available === true,
    children: d.children.filter((c: any) => typeof c?.child_id === 'string').map((c: any) => ({ childId: c.child_id, version: String(c.version ?? ''), at: String(c.at ?? '') })),
  };
}

// İzin sorulacak mı? Okunan durum yoksa (henüz gelmedi ya da okunamadı) bayrağa bakılır: bilinmeyen durumda izin yeniden sorulur,
// verilmiş izin ikinci kez onaylanırsa sunucu yeni kayıt yazmaz.
export const mustAsk = (childId: string | null, c: IntakeConsents | undefined, flag: boolean) =>
  !!childId && (c ? c.available : flag) && !c?.children.some((x) => x.childId === childId);

// Gidilecek adım: izin gerekiyorsa dokuz sorudan herhangi birinin yerine ilkine gidilir (izin ekranı orada durur, geri tuşu dokuz kez dönmez)
export const landingStep = (steps: StepLike[], to: number, ask: boolean) => (ask && isSensitive(steps[to]) ? steps.findIndex(isSensitive) : to);

// "Atla": dokuz sorudan sonraki ilk adım
export function afterSensitive(steps: StepLike[]) {
  let last = -1;
  steps.forEach((s, i) => { if (isSensitive(s)) last = i; });
  return last + 1;
}
