import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const files = []; (function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? walk(path.join(d, f.name)) : /\.tsx?$/.test(f.name) && files.push(path.join(d, f.name)); })('src');
// Koddaki bütün yazılar (tırnak içi, şablon, ekrandaki metin); yorumlar sayılmaz
export function yazilar(f) {
  const out = []; (function gez(n) { if (ts.isStringLiteralLike(n) || ts.isJsxText(n) || n.kind === ts.SyntaxKind.TemplateHead || n.kind === ts.SyntaxKind.TemplateMiddle || n.kind === ts.SyntaxKind.TemplateTail) out.push(n.text.trim()); ts.forEachChild(n, gez); })(ts.createSourceFile(f, fs.readFileSync(f, 'utf8'), ts.ScriptTarget.Latest, true, f.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS));
  return out;
}
// supabase.ts yalnız geliştirici günlüğüne yazar
test('ekrana teknik söz çıkmaz (bağlantı yokken Hediye dükkânında "SQL dosyası Supabase\'de…" görünüyordu)', () => {
  const bul = files.filter((f) => f !== 'src/lib/supabase.ts').flatMap((f) => yazilar(f).filter((x) => / /.test(x) && /[çğıöşüÇĞİÖŞÜ]|\b(ve|bir|için|sonra)\b/.test(x) && /(SQL|Supabase|RPC|undefined|TestFlight|Anonymous|ClinicApp|ParentApp|GameApp)/.test(x)).map((x) => `${f}: ${x.slice(0, 90)}`));
  assert.deepEqual(bul, []);
});
