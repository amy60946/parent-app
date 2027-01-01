import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const read = (path) => fs.readFileSync(path + '.tsx', 'utf8');
const screen = (name) => read('src/screens/' + name + 'Screen');
const setup = screen('Setup');
const incident = screen('Incident');

// Ekrandaki işlemi telefon bileşenlerini yüklemeden, deneme verisiyle çalıştır.
function run(source, scope) {
  const js = ts.transpile(source, { target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React });
  return Function(...Object.keys(scope), js)(...Object.values(scope));
}
function section(source, start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a);
  assert.ok(a >= 0 && b > a);
  return source.slice(a, b);
}

test('kurulumda gösterilen davet çocuk eklerken tekrar açılmaz', async () => {
  const opened = [];
  const invites = [{ code: 'A' }, { code: 'B' }];
  const add = run(section(setup, 'const shown =', '// Başlangıç') +
    section(setup, 'const addChild =', 'const dropCode') + 'showInvite(invites[0]); return addChild;', {
    useRef: current => ({ current }), invites, navigation: { navigate: (_, p) => opened.push(p.invite.code) },
    session: null, takeInvite: async () => null, pendingInvites: async () => invites,
    setBusy() {}, setPhase: p => opened.push(p),
  });
  await add();
  await add();
  assert.deepEqual(opened, ['A', 'B', 'childForm']);
});

test('takma ad kaydı onaylanmadan kurulum bitmez', async () => {
  for (const ok of [false, true]) {
    let done = false;
    const result = Promise.withResolvers();
    const save = run(section(setup.slice(setup.indexOf('function Nickname(')), 'const save =', 'return (') + 'return save;', {
      nick: ' Baba ', avatar: 'a', setSaving() {}, onDone() { done = true; },
      saveNickname: (name, avatar) => { assert.deepEqual([name, avatar], ['Baba', 'a']); return result.promise; },
    });
    const waiting = save();
    assert.equal(done, false);
    result.resolve(ok);
    await waiting;
    assert.equal(done, ok);
  }
});

test('kurulum okunamazsa bağlantı ekranı açılır ve yeniden denenir', async () => {
  const app = read('App');
  let retry, state, attempts = 0;
  run(section(app, 'let live = true;\n    let timer:', '}, [ready, setupAttempt]'), {
    session: { user: { id: 'a' } }, setSetup: s => { state = s; },
    setupDone: async () => { if (!attempts++) throw Error(); return true; },
    setTimeout: fn => { retry = fn; },
  });
  await new Promise(setImmediate);
  assert.equal(state, 'offline');
  assert.match(app, /setup === 'offline'\) return <ConnectionWait onRetry=/);
  await retry();
  assert.equal(state, 'done');
});

test('eski paylaşım yerine tek kalan çocuk seçilmez', () => {
  const links = [{ linkId: 'B' }];
  const select = linkId => run(section(incident, 'const link = links.find', 'useEffect(') + 'return link;', { links, linkId });
  assert.equal(select('A'), undefined);
  assert.equal(select(null), links[0]);
  assert.match(incident, /links.length > 1 \|\| !link/);
});

test('davet kodu değişince formun anahtarı değişir', () => {
  const render = code => run(section(screen('Invite'), 'function InviteScreen', 'function InviteForm') +
    'return InviteScreen({ route: { params: { invite: { code } } } });', {
    code, InviteForm() {}, React: { createElement: (_, props) => props.key },
  });
  assert.notEqual(render('A'), render('B'));
});

const target = run(section(screen('Notifications'), 'function notificationTarget', 'function nudgeTarget') +
  'return notificationTarget;', { declinedTarget: () => null, todayISO: () => '2026-12-31' });

test('rutin bildirimleri eski süzgeçleri temizler ve çocuğu seçer', () => {
  for (const kind of ['day_complete', 'routine_left', 'task_undone']) {
    const data = { child_id: 'B', date: '2026-12-30', unanswered: 2, pending: 0 };
    assert.deepEqual(target({ kind, data })[1].params, { date: data.date, filter: 'B', reset: true });
  }
});

test('yalnız tek geçerli hedef ayrıntıyı açar ve geri dönüşte yeniden açılmaz', () => {
  const params = count => target({ kind: 'target_behavior_added', data: { count, link_id: 'A', behavior_id: 'x' } })[1];
  assert.deepEqual(params(2), { linkId: 'A' });
  assert.deepEqual(params(1), { linkId: 'A', behaviorId: 'x', fromNotification: true });
  let opening = true, steps = [];
  const check = (b, refreshing) => run(section(incident, 'if (!opening', '}, [opening'), {
    b, refreshing, all: [], failed: false, opening, setOpening: x => { opening = x; }, setStep: s => steps.push(s),
  });
  check({}, true);
  assert.deepEqual(steps, []);
  check({}, false);
  check({}, false);
  assert.deepEqual(steps, ['details']);
  opening = true;
  check(undefined, false);
  assert.deepEqual(steps, ['details']);
});
