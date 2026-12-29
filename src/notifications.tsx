import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, AppState } from 'react-native';
import { supabase } from './lib/supabase';
import { AppNotification, dismissRead, registerForPush, setBadge, toNotification } from './lib/notifications';
import { errorText } from './lib/errors';
import { mergeReload } from './lib/mergeReload';
import { listenForResolution, resolvedIds } from './lib/notificationResolve';

// Uygulama içi bildirim kutusu: sunucunun yazdığı satırlar (notifications) + Realtime ile anında yenileri
type Ctx = {
  items: AppNotification[];
  unread: number;
  markRead: (ids?: number[]) => void;
  remove: (id: number) => void;
  reload: () => Promise<void>;
};

const NotifCtx = createContext<Ctx | null>(null);

export function NotificationsProvider({ userId, children }: { userId: string; children: React.ReactNode }) {
  const [items, setItems] = useState<AppNotification[]>([]);

  const version = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const waiting = useRef<Parameters<typeof resolvedIds>[1][]>([]);
  const latest = useRef(items);
  latest.current = items;

  const reload = useCallback(async () => {
    const ticket = ++version.current;
    const initial = latest.current;
    const query = () => supabase.from('notifications').select('*').eq('user_id', userId).eq('app', 'parent');
    const { data, error } = await query().order('created_at', { ascending: false }).limit(100);
    if (error || !data || ticket !== version.current) return;
    const rows: AppNotification[] = data.map(toNotification);
    // Son 100 satırın dışında kalan okunmamışları da say.
    if (rows.length >= 100) {
      const seen = new Set(rows.map(n => n.id));
      let before: number | undefined;
      while (true) {
        const page = query().is('read_at', null).order('id', { ascending: false }).limit(500);
        if (before !== undefined) page.lt('id', before);
        const result = await page;
        if (result.error || !result.data || ticket !== version.current) return;
        const batch: AppNotification[] = result.data.map(toNotification);
        rows.push(...batch.filter(n => !seen.has(n.id)));
        if (batch.length < 500) break;
        before = batch[batch.length - 1].id;
      }
    }
    // Sorgu sürerken gelen canlı değişiklikleri eski yanıtla ezme.
    setItems(current => {
      if (current === initial) return rows;
      return mergeReload(rows, initial, current).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });
    setLoaded(true);
  }, [userId]);

  useEffect(() => {
    setLoaded(false);
    setItems([]);
    reload();
    registerForPush();
    const table = { schema: 'public', table: 'notifications' };
    const filter = `user_id=eq.${userId}`;
    const apply = (row: Record<string, any>) => {
      if (row.app !== 'parent' || row.user_id !== userId) return;
      const n = toNotification(row);
      setItems(prev => [n, ...prev.filter(x => x.id !== n.id)]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    };
    const channel = supabase.channel(`notif:${userId}`)
      .on('postgres_changes', { ...table, event: 'INSERT', filter }, p => apply(p.new))
      .on('postgres_changes', { ...table, event: 'UPDATE', filter }, p => apply(p.new))
      // DELETE yükünde yalnız birincil anahtar bulunabilir.
      .on('postgres_changes', { ...table, event: 'DELETE' }, p => {
        const id = p.old.id;
        setItems(prev => prev.some(n => n.id === id) ? prev.filter(n => n.id !== id) : prev);
      })
      .subscribe(status => { if (status === 'SUBSCRIBED') reload(); });
    // Bildirim izni telefon ayarlarından sonradan açılırsa anahtar da kaydolsun (sistem penceresi burada açılmaz).
    const sub = AppState.addEventListener('change', s => { if (s === 'active') { reload(); registerForPush(); } });
    return () => { waiting.current = []; version.current++; supabase.removeChannel(channel); sub.remove(); };
  }, [userId, reload]);

  const unread = useMemo(() => items.filter(n => !n.readAt).length, [items]);
  useEffect(() => {
    if (!loaded) return;
    setBadge(unread);
    dismissRead(items, userId);
  }, [items, unread, loaded, userId]);

  const markRead = useCallback((ids?: number[]) => {
    const selected = ids ?? latest.current.filter(n => !n.readAt).map(n => n.id);
    if (!selected.length) return;
    const at = new Date().toISOString();
    const keys = new Set(selected);
    setItems(prev => prev.map(n => !n.readAt && keys.has(n.id) ? { ...n, readAt: at } : n));
    supabase.rpc('mark_notifications_read', { p_ids: selected }).then(({ error }) => {
      if (!error) return;
      // Yazılamadı: yalnız bu işlemin işaretleri geri alınır (bağlantı yoksa yeniden okuma da düzeltemez)
      setItems(prev => prev.map(n => n.readAt === at && keys.has(n.id) ? { ...n, readAt: undefined } : n));
      if (!ids) Alert.alert('Okundu yapılamadı', errorText(error));
      reload();
    });
  }, [reload]);

  // Sohbet, bildirim sorgusundan önce açılabilir. İlk listeyi beklerken kararı kaybetme.
  const ready = useRef(false);
  useEffect(() => {
    ready.current = loaded;
    if (loaded) {
      const events = waiting.current.splice(0);
      markRead(events.flatMap(event => resolvedIds(latest.current, event)));
    }
  }, [loaded, markRead]);

  useEffect(() => listenForResolution(event => {
    if (!ready.current) waiting.current.push(event);
    else markRead(resolvedIds(latest.current, event));
  }), [markRead]);

  const remove = useCallback((id: number) => {
    const gone = latest.current.find((n) => n.id === id);
    setItems((prev) => prev.filter((n) => n.id !== id));
    supabase.from('notifications').delete().eq('id', id).then(({ error }) => {
      if (!error) return;
      if (gone) setItems((prev) => (prev.some((n) => n.id === id) ? prev : [...prev, gone].sort((a, b) => b.id - a.id)));
      Alert.alert('Bildirim silinemedi', errorText(error));
      reload();
    });
  }, [reload]);

  return <NotifCtx.Provider value={{ items, unread, markRead, remove, reload }}>{children}</NotifCtx.Provider>;
}

export const useNotifications = () => {
  const v = useContext(NotifCtx);
  if (!v) throw new Error('NotificationsProvider eksik');
  return v;
};
