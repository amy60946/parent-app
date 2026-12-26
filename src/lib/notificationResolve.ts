import type { AppNotification } from './notifications';

type Event =
  | { kind: 'review'; childId: string; taskId: string; date: string; pending: boolean }
  | { kind: 'reward'; requestId: string }
  | { kind: 'thread'; childId: string };

export function resolvedIds(items: AppNotification[], event: Event): number[] {
  return items.filter(({ readAt, kind, data, childId }) => {
    if (readAt) return false;
    if (event.kind === 'reward') return kind === 'reward_request' && data.request_id === event.requestId;
    if (childId !== event.childId) return false;
    // Sohbet açılınca çocuğun bütün mesajları görünür: o çocuğun mesaj bildirimleri kapanır
    // (mesajları başka ebeveyn ya da başka cihaz okumuş olsa da).
    if (event.kind === 'thread') return kind === 'message';
    if (data.date !== event.date) return false;
    // Rutin bildirimlerini (routine_done, routine_left) rutinin son kararı kapatır: onu sunucu yapar, burada en geç gün bitince
    if (kind === 'day_complete' || kind === 'routine_done' || kind === 'routine_left') return !event.pending;
    return (kind === 'task_done' || kind === 'retry_done') && data.task_id === event.taskId;
  }).map(n => n.id);
}

// Tek oturumun bildirim kutusu. Çağrı sürerken hesap değişirse eski sonucu aktarma.
type Listener = (event: Event) => void;
let listener: Listener | undefined;
export function listenForResolution(fn: Listener) {
  listener = fn;
  return () => { if (listener === fn) listener = undefined; };
}
export function notificationResolver() {
  const current = listener;
  return (event: Event) => { if (current === listener) current?.(event); };
}
