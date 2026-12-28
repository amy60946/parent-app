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
// iPhone'da klavye açılınca yazı alanı ve alttaki düğme klavyenin arkasında kalmasın: yazı alanı ve kaydırma alanı olan her dosya
// ya kaydırma payı verir (automaticallyAdjustKeyboardInsets), ya KeyboardAvoidingView / Sheet içindedir, ya da listede nedeniyle yazılıdır.
test('yazı alanı olan her ekranda klavye payı var', () => {
  const muaf = { 'src/screens/CreateTaskScreen.tsx': 'arama kutusu üstte, liste kaydırınca klavye kapanır' };
  const eksik = dosyalar('src').filter((f) => { const t = fs.readFileSync(f, 'utf8'); return /<TextInput\b/.test(t) && /<(ScrollView|FlatList)\b/.test(t) && !/automaticallyAdjustKeyboardInsets|<KeyboardAvoidingView|<Sheet\b|useKeyboardHeight\(/.test(t) && !muaf[f]; });
  assert.deepEqual(eksik, []);
});
test('uygulama içi pencere iPhone ve iPad\'de kendi güvenli alanını ölçer', () => {
  assert.match(fs.readFileSync('src/components/KeyboardSpace.tsx', 'utf8'), /Platform\.OS === 'ios'\) return <RNModal \{\.\.\.props\}><SafeAreaProvider>/);
  const dogrudan = dosyalar('src').filter((f) => !f.endsWith('KeyboardSpace.tsx') && /import \{[^}]*\bModal\b[^}]*\} from 'react-native'/.test(fs.readFileSync(f, 'utf8')));
  assert.deepEqual(dogrudan, []);
});
// iPad ve geniş tarayıcı: sayfa ortadaki sütunda dursa da kenar boşluğundan sürükleyince kaymalı; bunu PageScroll sağlar.
test('kaydırma alanları PageScroll\'dan gelir, genişlik içerik kabına maxWidth ile verilmez', () => {
  const rn = dosyalar('src').filter((f) => !f.endsWith('PageScroll.tsx') && /import \{[^}]*\b(ScrollView|FlatList|SectionList)\b[^}]*\} from 'react-native'/.test(fs.readFileSync(f, 'utf8')));
  assert.deepEqual(rn, []);
  const dar = dosyalar('src').filter((f) => /contentContainerStyle=\{(\{[^}]*maxWidth|[^\n]*styles\.narrow)/.test(fs.readFileSync(f, 'utf8')));
  assert.deepEqual(dar, []);
});
