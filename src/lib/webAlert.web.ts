// Web sürümünde Alert.alert hiçbir şey göstermez (react-native-web).
// Uyarı ve onay pencerelerini telefondakine benzer bir kutuyla gösterir.
import { Alert, AlertButton } from 'react-native';
import { colors } from '../theme';

let count = 0;

function show(title: string, message?: string, buttons?: AlertButton[]) {
  if (typeof document === 'undefined') return;
  const list: AlertButton[] = buttons?.length ? buttons : [{ text: 'Tamam' }];
  const overlay = document.createElement('div');
  overlay.style.cssText =
    `position:fixed;inset:0;background:${colors.scrim};display:flex;` +
    'align-items:center;justify-content:center;' +
    'z-index:99999;padding:32px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
  // Ekran okuyucu ve klavye: pencere kendini tanıtır, odak içeride kalır, Esc vazgeçer, kapanınca odak geri döner
  const before = document.activeElement as HTMLElement | null;
  const id = `uyari-${++count}`;
  overlay.setAttribute('role', 'alertdialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', id);
  if (message) overlay.setAttribute('aria-describedby', `${id}-metin`);
  // Arkada açık bir alt sayfa (react-native-web Modal) varsa odağı kendine çeker; uyarı açıkken buna izin verilmez
  const keepFocus = (e: FocusEvent) => { if (overlay.contains(e.target as Node)) e.stopPropagation(); };
  window.addEventListener('focus', keepFocus, true);
  const close = (b: AlertButton) => {
    overlay.remove();
    window.removeEventListener('focus', keepFocus, true);
    if (before?.isConnected) before.focus({ preventScroll: true });
    b.onPress?.();
  };
  overlay.onkeyup = (e) => {
    e.stopPropagation(); // alttaki pencere de Esc'i tuş bırakılınca dinler; ikisi birden kapanmasın
    if (e.key !== 'Escape') return;
    const b = list.find((x) => x.style === 'cancel') ?? (list.length === 1 ? list[0] : undefined);
    if (b) close(b);
  };
  overlay.onkeydown = (e) => {
    if (e.key !== 'Tab') return;
    const all = [...overlay.querySelectorAll('button')];
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    e.preventDefault();
    all[(at + (e.shiftKey ? all.length - 1 : 1)) % all.length]?.focus();
  };
  const box = document.createElement('div');
  box.style.cssText = `background:${colors.card};border-radius:16px;width:100%;max-width:280px;max-height:100%;overflow:auto;text-align:center`;
  const body = document.createElement('div');
  body.style.cssText = 'padding:20px 18px 16px';
  const h = document.createElement('div');
  h.textContent = title;
  h.id = id;
  h.style.cssText = `font-size:15px;font-weight:700;color:${colors.text}`;
  body.appendChild(h);
  if (message) {
    const p = document.createElement('div');
    p.textContent = message;
    p.id = `${id}-metin`;
    p.style.cssText = `font-size:13px;line-height:18px;color:${colors.muted};margin-top:6px`;
    body.appendChild(p);
  }
  box.appendChild(body);
  const row = document.createElement('div');
  row.style.cssText = `display:flex;flex-direction:${list.length > 2 ? 'column' : 'row'};border-top:1px solid ${colors.line}`;
  list.forEach((b, i) => {
    const btn = document.createElement('button');
    btn.textContent = b.text ?? 'Tamam';
    const color = b.style === 'destructive' ? colors.danger : colors.text;
    const sep = i === 0 ? '' : list.length > 2 ? `border-top:1px solid ${colors.line};` : `border-left:1px solid ${colors.line};`;
    btn.style.cssText =
      `flex:1;padding:13px 8px;border:0;${sep}background:${colors.card};cursor:pointer;font-size:15px;` +
      `font-weight:${b.style === 'cancel' ? 400 : 700};color:${color};font-family:inherit`;
    btn.onclick = () => close(b);
    row.appendChild(btn);
  });
  box.appendChild(row);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  // Silme gibi geri dönüşü olmayan işte odak Vazgeç'te başlar
  const first = Math.max(0, list.findIndex((b) => b.style === 'cancel'));
  row.querySelectorAll('button')[first]?.focus({ preventScroll: true });
}

(Alert as unknown as { alert: typeof show }).alert = show;

export {};
