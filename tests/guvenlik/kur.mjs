import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import fs from 'node:fs';
// ortak deposunun göçlerini bellekteki boş PostgreSQL'e (PGlite) uygular; canlı sunucuya bağlanmaz.
// ORTAK: ortak deposunun yolu (varsayılan ../ortak). HAZIR=dosya: kurulu hâl saklanır, ikinci koşuda hızlı açılır.
export const ORTAK = process.env.ORTAK || '../ortak';
export async function kur() {
  const snap = process.env.HAZIR;
  if (snap && fs.existsSync(snap)) return new PGlite({ loadDataDir: new Blob([fs.readFileSync(snap)]), extensions: { pgcrypto } });
  const db = new PGlite({ extensions: { pgcrypto } });
  const dir = ORTAK + '/supabase/migrations/'; let hata = 0;
  await db.exec(fs.readFileSync(ORTAK + '/supabase/test/supabase_stub.sql', 'utf8'));
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.sql')).sort()) {
    const s = fs.readFileSync(dir + f, 'utf8').split('\n').filter((l) => !/^\\/.test(l)).join('\n');
    try { await db.exec(s); } catch (e) { hata++; console.log('HATA', f, e.message.slice(0, 160)); try { await db.exec('rollback'); } catch {} }
  }
  if (hata) throw new Error(`${hata} göç uygulanamadı`);
  if (snap) fs.writeFileSync(snap, Buffer.from(await (await db.dumpDataDir('none')).arrayBuffer()));
  return db;
}
