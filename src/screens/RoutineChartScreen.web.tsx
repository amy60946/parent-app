import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { IconButton, Segmented } from '../components/ui';
import { useStore, Task } from '../store';
import { todayISO } from '../dates';
import { taskDayPartOf } from '../data/dayParts';
import { chartGroups, emojiKey, ChartGroup } from '../lib/routineChart';
import pictures, { Picture } from '../chart/pictures';
import duzenleyici, { Choice, Drafts } from '../chart/editor';
import { HTML, CSS, LOGO } from '../chart/markup';

// Uygulamadaki rutinlerden hazır gelen, yazdırılabilir çizelge (22 Aralık 2026). Düzenleyici tanıtım sayfasındakiyle aynı
// (tools/sync-chart-editor.mjs). Yalnız okur: buradaki değişiklik kaydedilmez, uygulamadaki rutini değiştirmez.
const partOf = (t: Task) => t.dayPart ?? (t.reminder ? taskDayPartOf(t.reminder) : undefined);

const STYLE = `.r-uyg { --beyaz: #FFFFFF; --sis: #F3F3F5; --cizgi: #E6E6E9; --lacivert: #171717; --yazi-2: #5C5C5C; --k-ara: 0px;
  --golge-kart: 0 1px 2px rgba(0,0,0,.06); --golge-yuzen: 0 18px 50px rgba(0,0,0,.2);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 16px; line-height: 1.5; color: #171717; }
.r-uyg *, .r-hayal { box-sizing: border-box; } .r-uyg p { margin: 0; }
${CSS}
.r-uyg .r-not { margin-top: 8px; } .r-uyg .r-sag { top: 0; }
.r-uyg .b-cip { font: inherit; font-size: 15px; font-weight: 700; min-height: 44px; border: 0; border-radius: 999px; background: #E9E9EC; color: #171717; cursor: pointer; }
.r-uyg .b-cip[aria-pressed="true"] { background: #171717; color: #FFFFFF; }
.r-uyg .hap { font: inherit; font-size: 16px; font-weight: 700; min-height: 50px; padding: 0 20px; border: 0; border-radius: 999px; cursor: pointer; }
.r-uyg .hap.dolu { background: #171717; color: #FFFFFF; } .r-uyg .hap.cizgi { background: #E9E9EC; color: #171717; }
@media (max-width: 899px) { .r-uyg .r-iki { grid-template-columns: minmax(0, 1fr); } }
#r-baski { display: none; }
@page { size: A4 portrait; margin: 0; }
@media print {
  html, body { height: auto !important; overflow: visible !important; background: #FFFFFF !important; margin: 0 !important; }
  body.r-basiliyor > :not(#r-baski) { display: none !important; }
  body.r-basiliyor > #r-baski { display: block; }
  #r-baski canvas { display: block; width: auto; height: auto; max-width: 100%; max-height: 99vh; margin: 0 auto; break-inside: avoid; }
  #r-baski canvas + canvas { break-before: page; }
}`;

type Kept = { drafts: Drafts; choice: Choice }; // çocuk başına: düzenlenen adımlar, ad, biçim ve seçili rutin

function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (let p = el?.parentElement ?? null; p; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

function Editor({ groups, kept }: { groups: ChartGroup[]; kept: Kept }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    el.innerHTML = HTML; // sabit metin (kendi dosyamız); ailenin yazdıkları aşağıda textContent / value ile girer
    const bar = el.querySelector('.r-secim')!;
    groups.forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'b-cip'; b.dataset.rutin = g.key; b.textContent = g.title; bar.append(b);
    });
    (el.querySelector('#r-cocuk') as HTMLInputElement).value = kept.choice.cocuk ?? '';
    const resim: Record<string, Picture> = { ...pictures };
    groups.forEach((g) => g.steps.forEach((s) => {
      if (resim[s.r]) return;
      const safe = s.r.slice(emojiKey('').length).replace(/[<>&"]/g, '');
      resim[s.r] = { ad: 'Uygulamadaki simge', zemin: '#EAE4FF', ara: null, parca: [], simge: safe };
    }));
    const rutin = Object.fromEntries(groups.map((g) => [g.key, [g.title, g.steps, ['yuz', 'dis', 'giyin', 'kahvalti', 'canta', 'el', 'odev', 'kitap']] as [string, ChartGroup['steps'], string[]]]));
    const editor = duzenleyici({ resim, rutin, veri: kept.drafts, secim: kept.choice, kaydir: scrollParent(el), logo: LOGO });

    // Baskıda uygulamanın kendisi değil yalnız kâğıtlar: tuvallerin kopyası gövdenin altına konur, sonra kaldırılır
    const after = () => { document.getElementById('r-baski')?.remove(); document.body.classList.remove('r-basiliyor'); };
    const before = () => {
      after(); editor.tamamla();
      const box = document.createElement('div'); box.id = 'r-baski';
      el.querySelectorAll<HTMLCanvasElement>('#r-kagitlar canvas').forEach((c) => {
        const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d')?.drawImage(c, 0, 0); box.append(k);
      });
      document.body.append(box); document.body.classList.add('r-basiliyor');
    };
    window.addEventListener('beforeprint', before); window.addEventListener('afterprint', after);
    return () => { window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); after(); editor.kapat(); el.textContent = ''; };
  }, [groups, kept]);
  return <div ref={host} id="hazirla" className="r-uyg" />;
}

export default function RoutineChartScreen({ navigation, route }: any) {
  const { tasks, children } = useStore();
  const [childId, setChildId] = useState<string | undefined>(route.params?.childId);
  const child = children.find((c) => c.id === childId) ?? children[0];
  const drafts = useRef<Record<string, Kept>>({}); // çocuk değişince düzenleme kaybolmasın (yalnız bellekte)
  // Ekran açıldığındaki adımlar: arkada yenilenen liste düzenlemeyi silmesin
  const [snap, setSnap] = useState(tasks);
  useEffect(() => { if (!snap.length && tasks.length) setSnap(tasks); }, [tasks, snap.length]);
  const groups = useMemo(() => (child ? chartGroups(snap, child.id, todayISO(), partOf, pictures) : []), [snap, child?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const kept = child ? (drafts.current[child.id] ??= { drafts: {}, choice: { cocuk: child.name } }) : null;
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <style>{STYLE}</style>
      <View style={styles.head}>
        <IconButton name="chevron-back" label="Geri" onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Tabs'))} />
        <Text style={styles.title}>Çizelgeyi yazdır</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 48, gap: 16 }}>
        {children.length > 1 && !!child && (
          <Segmented value={child.id} onChange={(v: string) => setChildId(v)} options={children.map((c) => ({ id: c.id, label: c.name }))} />
        )}
        {groups.length > 0 && !!child && !!kept
          ? <Editor key={child.id} groups={groups} kept={kept} />
          : <Text style={styles.empty}>{child ? `${child.name} için tekrar eden adım yok. Rutinler'de adım ekleyince çizelgesi burada hazır gelir.` : 'Önce Aile bölümünden çocuğunu ekle.'}</Text>}
        {groups.length > 0 && <Text style={styles.note}>Tek seferlik ve ayda bir yapılan adımlar çizelgeye girmez.</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  empty: { fontSize: 16, lineHeight: 23, color: colors.text, textAlign: 'center', paddingVertical: 48, paddingHorizontal: 24 },
  note: { fontSize: 14, color: colors.muted, textAlign: 'center' },
});
