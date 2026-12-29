// Başka aileye erişim taraması 2: işlevler. Girişli kullanıcıya açık her işlev, kurban ailenin gerçek kimlikleriyle çağrılır;
// yanıtta kurbanın başka bir kimliği, boş olmayan bir yanıt ya da değişen satır varsa bulgu sayılır.
// Bulgular bilinen.json ile karşılaştırılır (elle incelenmiş, zararsız olanlar; nedeni yanında). Yeni bulgu = hata.
//   node tests/guvenlik/islev.mjs            KARSI=1: saldırgan yerine ailenin kendisi (denemenin çalıştığının kanıtı: çok bulgu çıkmalı)
import fs from 'node:fs';
const { db, q, kim, A, kurban, tablolar, UU, fam, sonuc } = await import('./tablo.mjs');
const fns = await q(`select p.oid::int o, p.proname n, p.provolatile v, coalesce(p.proargnames,'{}') an, (select array_agg(format_type(t,null) order by i) from unnest(p.proargtypes::oid[]) with ordinality u(t,i)) at, p.pronargdefaults d, p.proretset rs from pg_proc p join pg_namespace s on s.oid=p.pronamespace where nspname='public' and p.prokind='f' and format_type(p.prorettype,null)<>'trigger' and (has_function_privilege('authenticated',p.oid,'execute')) order by 2`);
const adlar = Object.fromEntries([...kurban].map(([u, s]) => [u, [...s]]));
// parametre adına göre aday kurban kimlikleri
const tabloda = (re) => Object.entries(adlar).filter(([, s]) => s.some((t) => re.test(t))).map(([u]) => u);
const idOf = async (t) => (await q(`select id::text id from public."${t}"`).catch(() => [])).map((r) => r.id).filter((x) => kurban.has(x));
const havuz = {}; for (const t of tablolar) { const c = await q(`select 1 from information_schema.columns where table_schema='public' and table_name=$1 and column_name='id' and data_type='uuid'`, [t]); if (c.length) { const x = await idOf(t); if (x.length) havuz[t] = x; } }
const aday = (ad) => { const k = ad.replace(/^p_/, '').replace(/_?ids?$/, ''); const u = [];
  if (/child|kid/.test(k)) u.push(...(havuz.children ?? [])); if (/family/.test(k)) u.push(...(havuz.families ?? [])); if (/clinic$/.test(k)) u.push(...(havuz.clinics ?? []));
  for (const [t, x] of Object.entries(havuz)) if (k.length > 2 && (t.includes(k) || k.split('_').some((w) => w.length > 3 && t.includes(w)))) u.push(...x);
  return [...new Set(u)]; };
const hepsi = [...kurban.keys()]; const deger = (t, ad) => /^(text|character varying)$/.test(t) ? (/date|day/.test(ad) ? '2026-12-20' : /decision|status/.test(ad) ? 'approved' : 'deneme') : t === 'date' ? '2026-12-20' : /int|numeric|double|real/.test(t) ? 1 : t === 'boolean' ? true : t === 'jsonb' || t === 'json' ? '{}' : /timestamp/.test(t) ? '2026-12-28T10:00:00Z' : t === 'time without time zone' ? '10:00' : t.endsWith('[]') ? '{}' : null;
if (process.env.KARSI) { const p = (await q("select id from profiles where family_id is not null and family_id::text = any($1)", ['{' + (havuz.families ?? []).join(',') + '}'])).map((x) => x.id); for (const k of Object.keys(A)) delete A[k]; p.slice(0, 2).forEach((x, i) => { A['sahip' + i] = x; }); console.log('karşı deney', p.length); }
const bulgu = new Map(); let cagri = 0, basarili = 0; const say = tablolar.map((t) => `select '${t}' t, count(*)::int n, count(*) filter (where xmin::text::bigint >= $1::bigint)::int y from public."${t}"`).join(' union all ');
const temel = Object.fromEntries((await q(say, ['9999999999'])).map((x) => [x.t, x.n]));
const degisim = async (tx) => { const o = {}; for (const x of await q(say, [tx])) { if (x.n < temel[x.t]) o[x.t] = 'silindi ' + (temel[x.t] - x.n); if (x.y) { const r = (await q(`select to_jsonb(x)::text j from public."${x.t}" x where xmin::text::bigint >= $1::bigint`, [tx])).filter((z) => (z.j.match(UU) || []).some((u) => kurban.has(u))); if (r.length) o[x.t] = 'kurban satırı ' + r.length; } } return o; };
for (const [ad, uid] of Object.entries(A)) for (const f of fns) {
  const at = f.at ?? [], names = f.an; const ui = at.map((t, i) => (t === 'uuid' ? i : -1)).filter((i) => i >= 0); const ai = at.map((t, i) => (t === 'uuid[]' ? i : -1)).filter((i) => i >= 0);
  let kume;
  if (!ui.length && !ai.length) kume = [[]]; else { const ilk = [...ui, ...ai]; const c = ilk.map((i) => { const x = aday(names[i] ?? ''); return x.length ? x : hepsi; });
    const boy = Math.max(...c.map((x) => x.length)); kume = Array.from({ length: Math.min(Math.max(boy, ilk.length > 1 ? 12 : 1), 60) }, (_, k) => c.map((x) => x[k % x.length]));
    if (ilk.length === 1 && c[0].length < 60 && c[0] !== hepsi) kume.push(...hepsi.slice(0, 40).map((u) => [u])); }
  for (const kk of kume) {
    const ilk = [...ui, ...ai]; const args = at.map((t, i) => { const j = ilk.indexOf(i); return j >= 0 ? (t === 'uuid[]' ? `{${kk[j]}}` : kk[j]) : deger(t, names[i] ?? ''); });
    await kim(uid); await db.exec('begin'); cagri++; let tx = 0;
    try { tx = (await q('select txid_current()::text t'))[0].t; } catch {}
    try {
      const r = await q(`select to_jsonb(x)::text j from public."${f.n}"(${at.map((t, i) => `$${i + 1}::text::${t}`).join(',')}) x`, args.map((v) => (v === null ? null : String(v)))); basarili++;
      const out = r.map((x) => x.j).join('\n'); const sizan = [...new Set((out.match(UU) || []).filter((u) => kurban.has(u) && !kk.includes(u)))];
      await db.exec('reset role'); const d = f.v === 'v' ? await degisim(tx) : {};
      const yaz = Object.keys(d); const bos = /^(null|\[\]|""|\{\}|false|0)?$/.test(out.trim());
      if (sizan.length || yaz.length || (kk.length && !bos)) { const k = `${f.n}|${ad}`; if (!bulgu.has(k)) bulgu.set(k, { sizan: sizan.length, yaz, deg: d, cikti: out.slice(0, 200), arg: args }); }
    } catch {} for (let z = 0; z < 3; z++) try { await db.exec('rollback'); break; } catch {}
  }
}
console.log('işlev', fns.length, 'çağrı', cagri, 'hatasız', basarili, 'incelenecek', bulgu.size);
const anahtar = [...sonuc.map(([is, ad, t]) => `${is}|${ad}|${t}`), ...[...bulgu.keys()].map((k) => `İŞLEV|${k.split('|').reverse().join('|')}`)].sort();
if (process.env.KARSI) { console.log(`karşı deneme: ${anahtar.length} bulgu`); process.exit(anahtar.length > 20 ? 0 : 1); }
const yol = new URL('./bilinen.json', import.meta.url); const bilinen = JSON.parse(fs.readFileSync(yol, 'utf8'));
const yeni = anahtar.filter((k) => !(k in bilinen));
for (const k of yeni) { const b = bulgu.get(k.split('|').slice(1).reverse().join('|')); console.log('YENİ', k, b ? JSON.stringify(b).slice(0, 300) : ''); }
console.log(yeni.length ? `${yeni.length} yeni bulgu: incele; zararsızsa nedeniyle bilinen.json'a ekle` : 'başka aileye erişim yok');
await db.close(); process.exit(yeni.length ? 1 : 0);
