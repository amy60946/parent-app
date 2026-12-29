import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { fetchAll } from './lib/fetchAll';
import { Alert, AppState } from 'react-native';
import { supabase } from './lib/supabase';
import { createWriteGate, type WriteGate } from './lib/writeGate';
import { useStore } from './store';
import { Difficulty } from './theme';
import { track } from './lib/track';
import { errorText } from './lib/errors';

// Ebeveyn görevleri ve ebeveynin Güneş Taşı (ortak/sozlesme/akislar.md 18, öneri 20261027140000_parent_tasks_gifts.sql).
// Görev ebeveyne de atanır (kendine ya da eşine); ebeveyn "Yaptım" der, zorluğa göre taş kazanır, taşla çocuğa oyunda hediye yollar.
// Sunucuda tablo yoksa (öneri uygulanmadı) ready = false: ekranlar bu bölümleri göstermez, bugünkü akış sürer.

export type ParentAssign = { userId: string; difficulty: Difficulty };
export type Member = { id: string; nickname: string; name: string; avatar: string };
export type StoneRow = { id: number; userId: string; amount: number; reason: 'task' | 'task_undo' | 'gift' | 'lesson' | 'lesson_undo'; ref: string;
  itemId?: string; childId?: string; createdAt: string };

type Ctx = {
  ready: boolean | null; // null: yükleniyor
  me: string | null;
  members: Member[]; // ailedeki ebeveynler, ben önce
  assigns: Record<string, ParentAssign[]>; // görev → ebeveyn atamaları
  done: Record<string, true>; // `${görev}|${kişi}|${gün}`
  ledger: StoneRow[]; // ailedeki ebeveynlerin taş hareketleri (yeni önce)
  balance: (userId: string) => number;
  saveAssigns: (taskId: string, list: ParentAssign[]) => Promise<boolean>;
  applyAssigns: (taskId: string, list: ParentAssign[]) => void; // sunucu görevle birlikte yazdı: yalnız yerel durum
  markDone: (taskId: string, date: string, done: boolean) => Promise<void>;
  reload: () => void;
};

const C = createContext<Ctx | null>(null);
export const doneKey = (taskId: string, userId: string, date: string) => `${taskId}|${userId}|${date}`;
export const memberName = (m?: Member) => (m ? m.nickname || m.name || 'Ebeveyn' : 'Ebeveyn');

export function ParentTasksProvider({ children }: { children: React.ReactNode }) {
  const { familyId, parent } = useStore();
  const me = parent.id || null;
  const [ready, setReady] = useState<boolean | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [assigns, setAssigns] = useState<Record<string, ParentAssign[]>>({});
  const [done, setDone] = useState<Record<string, true>>({});
  const [ledger, setLedger] = useState<StoneRow[]>([]);
  const [myBalance, setMyBalance] = useState<number | null>(null); // sunucudan (parent_stone_balance); yoksa defterden

  const familyRef = useRef(familyId);
  familyRef.current = familyId;

  // Okuma, sürerken yapılan bir işaretin ya da atamanın üstüne eski hâli yazmaz (lib/writeGate.ts, testli)
  const gateRef = useRef<WriteGate>(undefined);
  const loadRef = useRef<(f: string) => void>(undefined);
  gateRef.current ??= createWriteGate(() => { if (familyRef.current) loadRef.current?.(familyRef.current); });
  const gate = gateRef.current;
  const load = useCallback(async (f: string) => {
    const mine = gate.begin();
    const [pr, pa, pc, pl, pb] = await Promise.all([
      supabase.from('profiles').select('id, nickname, name, avatar').eq('family_id', f),
      supabase.from('parent_assignments').select('task_id, user_id, difficulty').eq('family_id', f),
      // Tek istek 1000 satırda kesilir: bugünün işareti düşmesin diye sayfa sayfa (fetchAll.ts)
      fetchAll<any>((from, to) => supabase.from('parent_completions').select('task_id, user_id, date').eq('family_id', f)
        .order('date', { ascending: false }).order('task_id').order('user_id').range(from, to)),
      supabase.from('parent_stone_ledger').select('id, user_id, amount, reason, ref, item_id, child_id, created_at')
        .eq('family_id', f).order('created_at', { ascending: false }).limit(500),
      supabase.rpc('parent_stone_balance'),
    ]);
    if (familyRef.current !== f || !gate.accept(mine)) return; // bu arada aile / hesap ya da veri değişti
    // Bakiye bütün defterden sunucuda hesaplanır (liste son 500 hareketle sınırlı). İşlev yoksa (PGRST202) eskisi gibi
    // listeden; geçici hatada son doğru değer kalır.
    if (!pb.error && typeof pb.data === 'number') setMyBalance(pb.data);
    else if (pb.error?.code === 'PGRST202') setMyBalance(null);
    if (!pr.error && pr.data) {
      const list = (pr.data as any[]).map((r) => ({ id: r.id, nickname: r.nickname ?? '', name: r.name ?? '', avatar: r.avatar ?? '' }));
      setMembers(list.sort((a, b) => (a.id === me ? -1 : b.id === me ? 1 : 0)));
    }
    // Üyeler okunamadıysa ebeveyn atamaları hazır sayılmaz: boş üye listesiyle kayıt, atamaları silmesin
    if (pa.error || pr.error) { setReady(false); return; }
    const a: Record<string, ParentAssign[]> = {};
    (pa.data as any[]).forEach((r) => { (a[r.task_id] ??= []).push({ userId: r.user_id, difficulty: r.difficulty }); });
    setAssigns(a);
    const d: Record<string, true> = {};
    ((pc.data ?? []) as any[]).forEach((r) => { d[doneKey(r.task_id, r.user_id, r.date)] = true; });
    if (!pc.error) setDone(d); // okunamadıysa eldeki işaretler durur
    if (!pl.error) setLedger(((pl.data ?? []) as any[]).map((r) => ({ id: r.id, userId: r.user_id, amount: r.amount, reason: r.reason, ref: r.ref,
      itemId: r.item_id ?? undefined, childId: r.child_id ?? undefined, createdAt: r.created_at }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    setReady(true);
  }, [me, gate]);
  loadRef.current = load;

  useEffect(() => {
    gate.reset();
    setReady(null); setMembers([]); setAssigns({}); setDone({}); setLedger([]); setMyBalance(null);
    if (!familyId) return;
    const f = familyId;
    load(f);
    let t: ReturnType<typeof setTimeout> | undefined;
    const later = () => { clearTimeout(t); t = setTimeout(() => load(f), 250); };
    const filter = `family_id=eq.${f}`;
    const ch = supabase.channel(`parent-tasks:${f}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'parent_assignments', filter }, later)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'parent_completions', filter }, later)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'parent_stone_ledger', filter }, later)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles', filter }, later)
      .subscribe();
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') later(); });
    return () => { clearTimeout(t); supabase.removeChannel(ch); sub.remove(); };
  }, [familyId, load, gate]);

  const balance = useCallback((userId: string) =>
    (userId === me && myBalance != null ? Math.max(0, myBalance)
      : Math.max(0, ledger.filter((r) => r.userId === userId).reduce((s, r) => s + r.amount, 0))), [ledger, me, myBalance]);

  // Görevin ebeveyn atamalarını verilen listeye eşitle (yeni görevde de, düzenlemede de)
  const saveAssigns = useCallback(async (taskId: string, list: ParentAssign[]) => {
    if (!familyId || ready === false) return list.length === 0;
    const prev = assigns[taskId] ?? [];
    setAssigns((p) => ({ ...p, [taskId]: list }));
    const keep = list.map((x) => x.userId);
    let del = supabase.from('parent_assignments').delete().eq('task_id', taskId);
    if (keep.length) del = del.not('user_id', 'in', `(${keep.join(',')})`);
    const u = await gate.write(async () => {
      const d = prev.some((x) => !keep.includes(x.userId)) ? await del : { error: null };
      return !d.error && list.length
        ? await supabase.from('parent_assignments').upsert(list.map((x) => ({ task_id: taskId, user_id: x.userId, family_id: familyId, difficulty: x.difficulty })))
        : { error: d.error };
    });
    if (u.error) {
      setAssigns((p) => ({ ...p, [taskId]: prev }));
      Alert.alert('Ebeveyn ataması kaydedilemedi', errorText(u.error));
      return false;
    }
    return true;
  }, [familyId, ready, assigns, gate]);

  const applyAssigns = useCallback((taskId: string, list: ParentAssign[]) => {
    gate.write(async () => {}); // yazmadan önce yola çıkmış okuma bu listeyi geri almasın
    setAssigns((p) => ({ ...p, [taskId]: list }));
  }, [gate]);

  const markDone = useCallback(async (taskId: string, date: string, on: boolean) => {
    if (!me) return;
    track('task.parent_done', { on });
    const k = doneKey(taskId, me, date);
    setDone((p) => { const n = { ...p }; if (on) n[k] = true; else delete n[k]; return n; });
    const { error } = await gate.write(() => supabase.rpc('parent_task_done', { p_task_id: taskId, p_date: date, p_done: on }));
    if (error) {
      setDone((p) => { const n = { ...p }; if (on) delete n[k]; else n[k] = true; return n; });
      Alert.alert('Kaydedilemedi', errorText(error));
    }
    if (familyId) load(familyId);
  }, [me, familyId, load, gate]);

  const reload = useCallback(() => { if (familyId) load(familyId); }, [familyId, load]);
  const value = useMemo(() => ({ ready, me, members, assigns, done, ledger, balance, saveAssigns, applyAssigns, markDone, reload }),
    [ready, me, members, assigns, done, ledger, balance, saveAssigns, applyAssigns, markDone, reload]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export const useParentTasks = () => {
  const v = useContext(C);
  if (!v) throw new Error('ParentTasksProvider eksik');
  return v;
};
