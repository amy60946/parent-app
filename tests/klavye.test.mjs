// Klavye açıkken düğmeye ilk dokunuş çalışsın: kaydırma alanı bu ayarı taşımazsa ilk dokunuş yalnız klavyeyi kapatır. Pencerenin
// arkasındaki sayfa da sayılır (React ağacında pencere onun içindedir), bu yüzden her kaydırma alanında yazılı olmalı. (Moyo Mercek'le aynı kural)
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const dosyalar = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? dosyalar(`${d}/${f.name}`) : /\.tsx$/.test(f.name) ? [`${d}/${f.name}`] : []));
test('her kaydırma alanı keyboardShouldPersistTaps taşır', () => {
  const eksik = []; let n = 0;
  for (const f of dosyalar('src')) {
    const t = fs.readFileSync(f, 'utf8');
    for (const m of t.matchAll(/(?<!Ref)<(?:ScrollView|FlatList|SectionList|Animated\.ScrollView|Animated\.FlatList)\b/g)) {
      let i = m.index, d = 0; n++;
      for (; i < t.length && !(t[i] === '>' && d === 0 && t[i - 1] !== '='); i++) d += t[i] === '{' ? 1 : t[i] === '}' ? -1 : 0;
      if (!/keyboardShouldPersistTaps=/.test(t.slice(m.index, i))) eksik.push(`${f}:${t.slice(0, m.index).split('\n').length}`);
    }
  }
  assert.ok(n > 40, `yalnız ${n} kaydırma alanı bulundu`); assert.deepEqual(eksik, []);
});
// Hızlı yazarken harf kaybı (React Native 0.86, github.com/react/react-native/issues/58904): modules/yazi-korumasi yaması iç adlara
// dayanır; ad değişirse sessizce devreden çıkar. Bu deneme kırılırsa: hata düzelmişse yama kalkar, düzelmemişse yeni ada uyarlanır.
test('yazı alanı yaması: karşılaştırma işlevi ve alanın adı React Native\'de duruyor', () => {
  const s = fs.readFileSync('node_modules/react-native/React/Fabric/Mounting/ComponentViews/TextInput/RCTTextInputComponentView.mm', 'utf8');
  assert.match(s, /- \(BOOL\)_textOf:\(NSAttributedString \*\)newText equals:\(NSAttributedString \*\)oldText/);
  assert.match(s, /\*_backedTextInputView;/); assert.match(s, /if \(\[self _textOf:attributedString equals:_backedTextInputView\.attributedText\]\) \{\s*return;/);
});
