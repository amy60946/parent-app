import { AccessibilityState, Platform } from 'react-native';

// Düğmenin durumu (seçili, işaretli, açık, kapalı, meşgul) ekran okuyucuya: `<Pressable {...stateProps({ selected: on })}>`.
// react-native-web `accessibilityState`'i okumaz (0.19'dan beri); web'de aria-* yazılır, yoksa seçim hiç okunmaz. Doğrudan
// `accessibilityState` yazılmaz (tests/a11y.test.mjs). iPhone'da tek seçim "seçili" özelliğiyle verilir: telefonun dilinde okunur.
type Role = 'button' | 'radio' | 'tab';
export function stateProps(s: AccessibilityState | undefined, role: Role = 'button'): object {
  if (!s) return {};
  if (Platform.OS !== 'web') {
    const { selected, ...rest } = s;
    return { accessibilityState: role === 'radio' && Platform.OS !== 'ios' && selected !== undefined ? { ...rest, checked: selected } : s };
  }
  const out: Record<string, unknown> = {};
  if (s.checked !== undefined) out['aria-checked'] = s.checked;
  if (s.disabled !== undefined && s.disabled !== null) out['aria-disabled'] = s.disabled;
  if (s.expanded !== undefined) out['aria-expanded'] = s.expanded;
  if (s.busy !== undefined) out['aria-busy'] = s.busy;
  if (s.selected !== undefined && s.checked === undefined) out[role === 'radio' ? 'aria-checked' : role === 'tab' ? 'aria-selected' : 'aria-pressed'] = s.selected;
  return out;
}

// Web'de boşluk tuşu: react-native-web boşluğu yalnız role=button'da dinler; onay kutusu, seçenek, anahtar ve sekmede bir şey olmazdı
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.addEventListener('keydown', (e) => {
    const el = e.target as HTMLElement | null;
    if (e.key !== ' ' || e.repeat || !/^(checkbox|radio|switch|tab)$/.test(el?.getAttribute?.('role') ?? '') || /^(INPUT|BUTTON)$/.test(el!.tagName)) return;
    e.preventDefault(); // sayfa kaymasın
    if (el!.getAttribute('aria-disabled') !== 'true') el!.click();
  });
}
