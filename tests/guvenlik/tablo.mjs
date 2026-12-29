// Başka aileye erişim taraması 1: tablolar. İki aile kurulur (ortak supabase/test/ senaryosu = kurban); dört saldırgan (yabancı ebeveyn,
// yabancı çocuk, yabancı uzman, ailesiz oturum) ve girişsiz istek her tabloyu okumayı, değiştirmeyi, silmeyi dener.
import fs from 'node:fs'; import { kur, ORTAK } from './kur.mjs';
const SEED = (process.env.SENARYO || 'test_e2e_lansman.sql').split(','); const db = await kur();
const oku = (t) => fs.readFileSync(ORTAK + '/supabase/test/' + t, 'utf8').split('\n').filter((l) => l[0] !== '\\').join('\n');
const q = async (s, p) => (await db.query(s, p)).rows; const UU = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;
const tablolar = (await q("select tablename t from pg_tables where schemaname='public' order by 1")).map((x) => x.t);
const uuidler = async () => { const m = new Map(); for (const t of [...tablolar.map((x) => `public."${x}"`), 'auth.users', 'storage.objects']) for (const { j } of await q(`select to_jsonb(x)::text j from ${t} x`)) for (const u of j.match(UU) || []) { if (!m.has(u)) m.set(u, new Set()); m.get(u).add(t.replace(/public\.|"/g, '')); } return m; };
const genel = await uuidler();
for (const t of SEED) { await db.exec(oku(t)); await db.exec('reset role'); }
const kurban = await uuidler(); for (const u of genel.keys()) kurban.delete(u);
// saldırganlar
const A = { ebeveyn: '99999999-0000-4000-8000-0000000000a9', cocuk: '99999999-0000-4000-8000-0000000000c9', uzman: '99999999-0000-4000-8000-0000000000d9', bos: '99999999-0000-4000-8000-0000000000e9' };
await db.exec(`insert into auth.users (id,is_anonymous,email,raw_user_meta_data,email_confirmed_at) values ('${A.ebeveyn}',false,'s1@ornek.test','{"nickname":"Anne","name":"Saldırgan"}',now()),('${A.cocuk}',true,null,'{}',null),('${A.uzman}',false,'s2@ornek.test','{"account":"clinician","clinic_name":"Kötü","name":"Dr. Kötü"}',now()),('${A.bos}',true,null,'{}',null)`);
const fam = (await q(`select family_id f from profiles where id='${A.ebeveyn}'`))[0]?.f;
await db.exec(`insert into children (id,family_id,name,avatar,user_id) values ('99999999-0000-4000-8000-00000000c109','${fam}','Kötü','kedi','${A.cocuk}')`);
console.log('kurban kimliği', kurban.size, 'saldırgan aile', fam);
const kim = async (uid, rol = 'authenticated') => { await db.exec(`reset role; select set_config('request.jwt.claim.sub','${uid ?? ''}',false); select set_config('request.jwt.claims','${uid ? JSON.stringify({ sub: uid, role: rol, is_anonymous: uid === A.cocuk || uid === A.bos }) : ''}',false); set role ${rol};`); };
const sonuc = [];
const kurbanSatiri = async (t, kosul = '') => (await q(`select to_jsonb(x)::text j from ${t} x ${kosul}`)).filter((r) => (r.j.match(UU) || []).some((u) => kurban.has(u))).length;
const ilk = new Map(), sutun = new Map();
for (const t of [...tablolar.map((x) => `public."${x}"`), 'storage.objects']) { ilk.set(t, await kurbanSatiri(t)); sutun.set(t, (await q('select column_name c from information_schema.columns where table_schema||\'.\'||table_name=$1', [t.replace(/"/g, '')])).map((x) => x.c)); }
// 1) Doğrudan tablo okuma / yazma
for (const [ad, uid] of [...Object.entries(A), ['girissiz', null]]) {
  for (const t of [...tablolar.map((x) => `public."${x}"`), 'storage.objects']) {
    await kim(uid, uid ? 'authenticated' : 'anon');
    try { const r = await q(`select to_jsonb(x)::text j from ${t} x`); const s = r.filter((x) => (x.j.match(UU) || []).some((u) => kurban.has(u))); if (s.length) sonuc.push(['OKUMA', ad, t, s.length, s[0].j.slice(0, 160)]); } catch {}
    // Silme ve değiştirme: kendi satırı serbest; kurbanın kimliğini taşıyan tek satır bile etkilenirse bulgu
    await db.exec('begin');
    try {
      const n = (await db.query(`delete from ${t}`)).affectedRows; await db.exec('reset role');
      if (n) { const kalan = await kurbanSatiri(t); if (kalan < ilk.get(t)) sonuc.push(['SİLME', ad, t, ilk.get(t) - kalan]); }
    } catch {} await db.exec('rollback');
    await db.exec('begin');
    try {
      const [{ x }] = await q('select txid_current()::text x'); await kim(uid, uid ? 'authenticated' : 'anon'); let n = 0;
      for (const c of sutun.get(t)) { await db.exec('savepoint s'); try { const m = (await db.query(`update ${t} set "${c}"="${c}"`)).affectedRows; if (m) { await db.exec('reset role'); n = Math.max(n, await kurbanSatiri(t, `where xmin::text::bigint >= ${x}`)); } } catch {} await db.exec('rollback to s'); await kim(uid, uid ? 'authenticated' : 'anon'); }
      if (n) sonuc.push(['DEĞİŞTİRME', ad, t, n]);
    } catch {} await db.exec('rollback');
  }
}
await db.exec('reset role');

export { db, q, kim, A, kurban, tablolar, UU, fam, sonuc };
