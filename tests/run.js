/* Tests : node tests/run.js */
'use strict';
var assert = require('assert');
var path = require('path');
var fs = require('fs');
var vm = require('vm');
var S = require('../js/srs.js');
var C = require('../js/compare.js');
var R = require('../js/rounds.js');
var H = require('../js/hints.js');
var W = require('../js/words.js');
var ST = require('../js/storage.js');
var AL = require('../tools/audio-list.js');

var passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); }
  catch (e) { failed++; console.log('  ÉCHEC  ' + name + '\n        ' + e.message); }
}

// Charge le vrai contenu du cours, comme le navigateur.
var root = path.join(__dirname, '..');
var G = AL.load();
vm.runInNewContext(fs.readFileSync(path.join(root, 'content/audio.js'), 'utf8'), { ANGLAIS: G });
var WX = W.build(G);
var A1 = G.levels[0].lessons, A2 = G.levels[1].lessons;
function line(id) {
  for (var k in G.lessons) {
    var l = G.lessons[k], x = l.lines.concat(l.transforms || []).filter(function (y) { return y.id === id; })[0];
    if (x) return x;
  }
  throw new Error('réplique inconnue ' + id);
}

console.log('\nCalendrier de révision');

test('un élément appris aujourd’hui revient demain', function () {
  var it = S.newItem('2027-01-01');
  assert.strictEqual(it.due, '2027-01-02');
});

test('réussites successives : 1, 3, 7, 21, 60 jours, puis tous les 60 jours', function () {
  var it = S.newItem('2027-01-01');
  var day = it.due, gaps = [];
  for (var k = 0; k < 6; k++) {
    it = S.review(it, true, day);
    gaps.push(S.daysBetween(day, it.due));
    day = it.due;
  }
  assert.deepStrictEqual(gaps, [3, 7, 21, 60, 60, 60]);
  // avec le jour d'apprentissage : 1, 3, 7, 21, 60
});

test('un raté fait revenir l’élément le lendemain, puis 3, 7… à nouveau', function () {
  var it = S.newItem('2027-01-01');
  it = S.review(it, true, '2027-01-02');   // → +3
  it = S.review(it, true, '2027-01-05');   // → +7
  it = S.review(it, false, '2027-01-12');  // raté
  assert.strictEqual(it.due, '2027-01-13');
  it = S.review(it, true, '2027-01-13');
  assert.strictEqual(it.due, '2027-01-16');
});

test('un élément vu aujourd’hui n’est plus dû aujourd’hui', function () {
  var it = S.review(S.newItem('2027-01-01'), false, '2027-01-02');
  assert.strictEqual(S.isDue(it, '2027-01-02'), false);
  assert.strictEqual(S.isDue(it, '2027-01-03'), true);
});

test('en retard : l’intervalle suivant compte depuis le jour de la réponse', function () {
  var it = S.newItem('2027-01-01');            // dû le 02
  it = S.review(it, true, '2027-01-10');      // répondu 8 jours plus tard
  assert.strictEqual(it.due, '2027-01-13');
});

test('les éléments dus sont triés, les plus en retard d’abord', function () {
  var items = {
    b: { stage: 0, due: '2027-01-05', history: [] },
    a: { stage: 0, due: '2027-01-03', history: [] },
    c: { stage: 0, due: '2027-01-09', history: [] }
  };
  assert.deepStrictEqual(S.dueIds(items, '2027-01-06'), ['a', 'b']);
});

test('passage d’année et années bissextiles', function () {
  assert.strictEqual(S.addDays('2027-12-31', 1), '2028-01-01');
  assert.strictEqual(S.addDays('2028-02-28', 1), '2028-02-29');
  assert.strictEqual(S.daysBetween('2027-12-25', '2028-01-04'), 10);
});

console.log('\nRègle des 80 %');

test('rien à tester → accepté', function () { assert.ok(S.decision(0, 0).newAllowed); });
test('4/5 = 80 % → réussi', function () { assert.ok(S.decision(5, 4).newAllowed); });
test('8/10 → réussi', function () { assert.ok(S.decision(10, 8).newAllowed); });
test('3/4 = 75 % → raté', function () { assert.ok(!S.decision(4, 3).newAllowed); });
test('7/9 = 78 % → raté', function () { assert.ok(!S.decision(9, 7).newAllowed); });
test('0/1 → raté', function () { assert.ok(!S.decision(1, 0).newAllowed); });
test('pourcentage arrondi affiché', function () { assert.strictEqual(S.decision(9, 7).percent, 78); });

console.log('\nTest rapide et leçons sans limite quotidienne');

var D1 = '2027-01-01', D2 = '2027-01-02';
function idsOf(lid) {
  var l = G.lessons[lid];
  return l.lines.map(function (x) { return x.id; });
}
function learnt(st, lid, day) {
  idsOf(lid).forEach(function (id) { [id, S.sayKey(id)].forEach(function (k) { if (!st.items[k]) st.items[k] = S.newItem(day); }); });
  st.lessonsDone[lid] = day;
}
function fresh() { return { items: {}, lessonsDone: {}, days: {}, errors: {}, quiz: null, lessonProgress: null }; }
function up(st, day, course, now) { return S.nextUp(st, course || G.course, day, now); }
// Dialogue 1 appris, révisions loin, et une réplique ratée à l'écrit le premier jour.
function withError() {
  var st = fresh(); learnt(st, 'dlg-1', D1); later(st);
  S.mark(st.errors, 'caf-1', false, false, D1);
  return st;
}
function later(st) { Object.keys(st.items).forEach(function (k) { st.items[k].due = '2027-06-01'; }); }

test('premier jour : la première leçon du niveau choisi s’ouvre sans test', function () {
  assert.deepStrictEqual(up(fresh(), D1), { mode: 'lesson', lesson: 'dlg-1' });
  assert.deepStrictEqual(up(fresh(), D1, A2), { mode: 'lesson', lesson: 'dlg-12' });
});
test('tout le parcours le même jour, avec des erreurs : jamais de test rapide entre deux leçons', function () {
  var st = fresh(); st.errors = { 'caf-1': '2026-12-01' };
  G.course.forEach(function (lid) {
    assert.deepStrictEqual(up(st, D1), { mode: 'lesson', lesson: lid });
    learnt(st, lid, D1); later(st);
    idsOf(lid).forEach(function (id) { S.mark(st.errors, id, false, false, '2026-12-01'); });
  });
  assert.strictEqual(up(st, D1).mode, 'finished');
  assert.strictEqual(up(st, D2).mode, 'finished');
});
test('première leçon d’un autre jour : test rapide s’il reste une erreur, une seule fois', function () {
  var st = withError();
  assert.deepStrictEqual(up(st, D2), { mode: 'quiz', lesson: 'dlg-2' });
  st.quiz = { day: D2, done: false };
  assert.strictEqual(up(st, D2).mode, 'quiz', 'commencé : on le finit');
  st.quiz.done = true;
  assert.strictEqual(up(st, D2).mode, 'lesson', 'fait : même si une erreur reste');
  assert.strictEqual(up(st, '2027-05-01').mode, 'quiz', 'un autre jour : de nouveau');
});
test('aucune erreur : pas de test rapide', function () {
  var st = withError(); S.mark(st.errors, 'caf-1', true, false, D2);
  assert.strictEqual(up(st, D2).mode, 'lesson');
});
test('leçon commencée, ou leçon finie juste avant minuit : pas de test rapide', function () {
  var st = withError(), T = 1800000000000;
  st.lastLesson = T - 3600000;
  assert.strictEqual(up(st, D2, null, T).mode, 'lesson');
  st.lastLesson = null; st.lessonProgress = { id: 'dlg-2', step: 1, ex: null };
  assert.strictEqual(up(st, D2).mode, 'lesson');
});
test('contenu : seulement des erreurs d’un autre jour, sous la même forme, 10 au plus', function () {
  var st = withError(); learnt(st, 'dlg-2', D1); learnt(st, 'dlg-3', D1); later(st);
  st.errors = { 'caf-1': D1, 'caf-2:dire': D1, 'caf-3': D2, inconnu: D1 };
  assert.strictEqual(S.quizItems(st, D2).join(), 'caf-2:dire,caf-1');
  st.errors['caf-1:dire'] = D1;
  assert.strictEqual(S.quizItems(st, D2).join(), 'caf-1:dire,caf-2:dire', 'dire et écrire jamais le même jour');
  Object.keys(st.items).forEach(function (k) { st.errors[k] = D1; });
  var q = S.quizItems(st, D2);
  assert.strictEqual(q.length, 10);
  assert.strictEqual(new Set(q.map(S.base)).size, 10);
});
test('contenu : un mot raté à l’entraînement revient aussi, sans calendrier', function () {
  var st = withError();
  st.errors = { 'what:dire': D1, 'caf-1': D1, disparu: D1 };
  function known(id) { return id === 'what' || id === 'caf-1'; }
  assert.strictEqual(S.quizItems(st, D2, known).join(), 'what:dire,caf-1');
  assert.strictEqual(S.nextUp(st, G.course, D2, null, known).mode, 'quiz');
});
test('un mot et une réplique n’ont jamais le même identifiant', function () {
  WX.list.forEach(function (w) { G.course.forEach(function (l) { assert.ok(idsOf(l).indexOf(w.id) === -1, w.id); }); });
});
test('contenu : rien de ce que les révisions du jour demandent', function () {
  var st = withError();
  st.items['caf-1'].due = D2;
  assert.strictEqual(S.quizItems(st, D2).length, 0, 'à revoir aujourd’hui');
  st.items['caf-1'] = S.review(st.items['caf-1'], false, D2);
  assert.strictEqual(S.quizItems(st, D2).length, 0, 'déjà revu aujourd’hui');
});
test('erreurs : une réponse juste avec un indice ne suffit pas à en retirer une', function () {
  var e = {};
  S.mark(e, 'a', true, true, D1); assert.deepStrictEqual(e, {});
  S.mark(e, 'a', false, false, D1); S.mark(e, 'a', true, true, D2); assert.deepStrictEqual(e, { a: D1 });
  S.mark(e, 'a', true, false, D2); assert.deepStrictEqual(e, {});
  assert.deepStrictEqual(S.pastErrors({ a: { history: [{ d: D1, ok: true }, { d: D2, ok: false }] }, b: { history: [{ d: D1, ok: false }, { d: D2, ok: true }] }, c: { history: [] } }), { a: D2 });
});
test('le test rapide ne touche pas au calendrier', function () {
  var st = withError(), before = JSON.stringify(st);
  S.quizItems(st, D2); up(st, D2);
  assert.strictEqual(JSON.stringify(st), before);
});
test('changer de point de départ après des leçons : rien n’est perdu, le niveau 1 reprend au début', function () {
  var st = fresh(); learnt(st, 'dlg-12', D1); learnt(st, 'dlg-13', D1);
  assert.strictEqual(up(st, D1, A2).lesson, 'dlg-14');
  assert.deepStrictEqual(up(st, D1), { mode: 'lesson', lesson: 'dlg-1' });
  A1.forEach(function (l) { learnt(st, l, D1); });
  assert.strictEqual(up(st, D1).lesson, 'dlg-14');
});
test('parcours terminé : révision seulement', function () {
  var st = fresh(); G.course.forEach(function (l) { learnt(st, l, D1); });
  assert.strictEqual(up(st, D2).mode, 'finished');
});

console.log('\nAcquis');

function hist(list) { return { history: list.map(function (x) { return { d: x[0], ok: x[1] }; }) }; }
test('deux réussites à 3 jours d’écart → pas encore', function () {
  assert.ok(!S.isSolid(hist([['2027-01-02', true], ['2027-01-05', true]])));
});
test('réussites les jours 2, 5 et 12 → acquis', function () {
  assert.ok(S.isSolid(hist([['2027-01-02', true], ['2027-01-05', true], ['2027-01-12', true]])));
});
test('raté après les réussites → plus acquis', function () {
  assert.ok(!S.isSolid(hist([['2027-01-02', true], ['2027-01-12', true], ['2027-02-02', false]])));
});
test('raté, puis deux nouvelles réussites à 7 jours → acquis', function () {
  assert.ok(S.isSolid(hist([['2027-01-02', false], ['2027-01-03', true], ['2027-01-10', true]])));
});
test('jamais revu → pas acquis', function () { assert.ok(!S.isSolid(undefined)); });
test('« je sais » vert seulement si tous ses éléments sont acquis', function () {
  var good = hist([['2027-01-02', true], ['2027-01-09', true]]);
  var weak = hist([['2027-01-02', true]]);
  assert.deepStrictEqual(S.canDoStatus(['x', 'y'], { x: good, 'x:dire': good, y: good, 'y:dire': weak }), { solid: 1, total: 2, green: false });
  assert.ok(S.canDoStatus(['x', 'y'], { x: good, 'x:dire': good, y: good, 'y:dire': good }).green);
});
test('un indice ne casse pas « acquis » et ne le donne pas', function () {
  function h() { return { history: Array.prototype.slice.call(arguments).map(function (x) { return { d: x[0], ok: true, h: x[1] }; }) }; }
  assert.ok(!S.isSolid(h(['2027-01-02', false], ['2027-01-12', true])));
  assert.ok(S.isSolid(h(['2027-01-02', false], ['2027-01-12', true], ['2027-01-13', false])));
});
test('juste avec un indice : revient demain, puis retrouve son intervalle', function () {
  var it = { stage: 2, due: '2027-01-10', learned: '2027-01-01', history: [{ d: '2027-01-03', ok: true }] };
  var a = S.review(it, true, '2027-01-10', true);
  assert.strictEqual(a.due, '2027-01-11');
  assert.ok(!S.isProducible(a));
  var b = S.review(a, true, '2027-01-11');
  assert.strictEqual(b.due, '2027-01-18');
  assert.ok(S.isProducible(b));
  assert.strictEqual(S.review(S.newItem('2027-01-01'), true, '2027-01-02', true).due, '2027-01-03');
  assert.strictEqual(S.review(it, false, '2027-01-10', true).stage, 0);
});

console.log('\nVérification des réponses');

function chk(a, id) { return C.check(a, typeof id === 'string' ? line(id) : id); }
test('forme dépliée : contractions, possession, chiffres, orthographe américaine', function () {
  [['I’m', 'i am'], ["don't", 'do not'], ['can’t', 'can not'], ['cannot', 'can not'], ['won’t', 'will not'], ['It’s 8:30.', 'it is eight thirty'],
   ['Claire’s friend', "claire 's friend"], ['He’s got it', 'he has got it'], ['I’d like £5', 'i would like five pounds'], ['my favorite neighbor', 'my favourite neighbour'],
   ['nine o’clock', "nine o'clock"], ['at the café', 'at the cafe'], ['“Hello!”', 'hello'], ['Then… just', 'then just'], ['21 days', 'twenty one days']]
    .forEach(function (x) { assert.strictEqual(C.canonical(x[0]), x[1]); });
});
test('forme longue ou courte : juste, avec une remarque', function () {
  var r = chk('No, I am not a tourist. I am a friend!', 'nam-6');
  assert.ok(r.ok && r.level === 'exact' && r.long && !r.variant);
  assert.ok(!chk('No, I’m not a tourist. I’m a friend!', 'nam-6').long);
});
test('majuscules et ponctuation ignorées ; les mots qui en demandent une sont signalés', function () {
  var r = chk('i speak french spanish and english', 'lan-4');
  assert.ok(r.ok && r.level === 'exact');
  assert.deepStrictEqual(r.capitals, ['I', 'French', 'Spanish', 'English']);
  assert.deepStrictEqual(chk('I speak French, Spanish and English', 'lan-4').capitals, []);
});
test('apostrophe oubliée → juste, petite faute surlignée', function () {
  ['More slowly please I dont understand', 'more slowly, please! I don t understand'].slice(0, 1).forEach(function (a) {
    var r = chk(a, 'lan-6');
    assert.ok(r.ok && r.level === 'small' && r.apostrophe);
    assert.ok(r.expected.some(function (s) { return s.cls === 'acc' && s.t === 'don’t'; }));
  });
  assert.strictEqual(chk('Its half past eight', 'tim-2').level, 'small');
  assert.strictEqual(chk('at nine oclock', { parts: [['At nine o’clock.']] }).level, 'small');
});
test('chiffres acceptés', function () {
  assert.ok(chk('2 pounds. And the water is free.', 'caf-3').ok);
  assert.ok(chk('It’s 8:30', 'tim-2').ok);
});
test('variante : juste, et la référence est montrée', function () {
  var r = chk('Hi! What’s your name?', 'nam-1');
  assert.ok(r.ok && r.variant && r.reference === 'Hello! What’s your name?');
});
test('faute → raté, mot manquant signalé', function () {
  var r = chk('Two pounds. The water is free.', 'caf-3');
  assert.ok(!r.ok && r.expected.some(function (s) { return s.cls === 'miss' && s.t === 'And'; }));
  assert.ok(!chk('', 'caf-3').ok && !chk('   ', 'caf-3').ok);
});
test('erreurs de francophones : raté, avec la bonne explication', function () {
  [['Emma live in London. She is doctor.', 'fam-5', ['live**s**', '**a** doctor']], ['How much it is?', 'caf-2', ['**is it**']],
   ['Very well, thanks. I am arrived yesterday evening.', 'bac-2', ['**I arrived**']], ['I learn it since two years', 'mis-4', ['**for** two years']],
   ['What time does the boat leaves?', 'fer-3', ['**does**']], ['If I would be you, I’d stay a few more days.', 'bye-5', ['**were**']],
   ['Yes, but the sea was rough and I didnt slept.', 'bac-4', ['**sleep**']], ['I have fourty', 'fam-3', []]].forEach(function (x) {
    var r = chk(x[0], x[1]), m = r.messages.join(' ');
    assert.ok(!r.ok, x[0]);
    x[2].forEach(function (t) { assert.ok(m.indexOf(t) !== -1, x[0] + ' → ' + m); });
  });
});
test('mot seul : « the water », « to go » acceptés ; une lettre fausse, non', function () {
  assert.ok(chk('the water', { en: 'water' }).ok && chk('to go', { en: 'go' }).ok);
  var r = chk('watter', { en: 'water' });
  assert.ok(!r.ok && r.given.some(function (s) { return s.cls === 'bad' && s.t === 't'; }));
});

console.log('\nContenu');

test('22 leçons, deux niveaux, numéros dans l’ordre, 6 répliques chacune', function () {
  assert.deepStrictEqual([].concat(A1, A2), Array.from(G.course));
  assert.strictEqual(Object.keys(G.lessons).length, G.course.length);
  G.course.forEach(function (id, i) {
    var l = G.lessons[id];
    assert.strictEqual(l.number, i + 1);
    assert.strictEqual(l.lines.length, 6, id);
    l.lines.forEach(function (x) { assert.ok(l.characters[x.speaker], x.id); });
  });
});
test('chaque réponse acceptée est juste, et aucune erreur expliquée ne la contredit', function () {
  G.course.forEach(function (lid) {
    var l = G.lessons[lid];
    l.lines.concat(l.transforms).forEach(function (x) {
      C.candidates(x).forEach(function (c) {
        assert.strictEqual(C.check(c, x).level, 'exact', x.id + ' : ' + c);
        assert.ok(C.check(c.replace(/’/g, ''), x).ok, x.id + ' sans apostrophes : ' + c);
        (x.traps || []).forEach(function (t) { assert.ok(!C.trapped(c, t), x.id + ' : « ' + t.message + ' » contredit « ' + c + ' »'); });
      });
      assert.ok(!/'/.test(C.candidates(x).join('')), x.id + ' : apostrophe droite');
      assert.strictEqual(new Set(C.candidates(x).map(function (c) { return C.canonical(c); })).size, C.candidates(x).length, x.id + ' : variante en double');
    });
  });
});
// Chaque phrase à transformer, avec ce qui est appris jusqu'à sa leçon comprise. Au niveau 2, le niveau 1 est supposé connu.
function eachTransform(fn) {
  var known = {}, forms = {}, n = 0;
  G.course.forEach(function (lid) {
    G.lessons[lid].lines.forEach(function (x) {
      known[x.id] = { text: C.reference(x), lesson: lid };
      C.words(C.reference(x)).forEach(function (w) { forms[w] = true; });
    });
    G.lessons[lid].transforms.forEach(function (t) { n++; fn(t, known, forms, lid); });
  });
  return n;
}
test('phrases à transformer : uniquement des mots et des formes déjà appris', function () {
  assert.ok(eachTransform(function (t, known, forms) {
    C.words(C.reference(t)).forEach(function (w) { assert.ok(forms[w], t.id + ' : « ' + w + ' » n’est pas encore appris'); });
  }) >= 80);
});
test('un seul élément change, et c’est celui annoncé', function () {
  eachTransform(function (t, known, forms, lid) {
    var from = known[t.from], uses = known[t.uses];
    assert.ok(from && uses, t.id + ' : « from » ou « uses » inconnu');
    assert.strictEqual(from.lesson, lid, t.id);
    assert.ok(A2.indexOf(lid) === -1 || A2.indexOf(uses.lesson) !== -1, t.id + ' : « uses » doit être du niveau 2');
    var a = ' ' + C.canonical(from.text) + ' ', x = ' ' + C.canonical(t.swap[0]) + ' ', y = ' ' + C.canonical(t.swap[1]) + ' ';
    assert.strictEqual(a.split(x).length, 2, t.id + ' : « ' + t.swap[0] + ' » doit être une fois dans la réplique');
    assert.strictEqual(a.replace(x, y), ' ' + C.canonical(C.reference(t)) + ' ', t.id);
    if (A1.indexOf(lid) !== -1) assert.ok((' ' + C.canonical(uses.text) + ' ').indexOf(y.replace(/^ (a|the) /, ' ')) !== -1, t.id + ' : « uses » n’apprend pas ce mot');
    assert.strictEqual(t.fr.split('**').length, 3, t.id + ' : un seul passage en gras');
    assert.ok(!C.check(from.text, t).ok, t.id);
  });
});
test('identifiants uniques ; les phrases transformées n’entrent pas dans les révisions', function () {
  var ids = [];
  G.course.forEach(function (l) { G.lessons[l].lines.concat(G.lessons[l].transforms).forEach(function (x) { ids.push(x.id); }); });
  ids = ids.concat(WX.list.map(function (w) { return w.id; }));
  assert.strictEqual(new Set(ids).size, ids.length);
});
test('« je sais » : des répliques qui existent, toutes du même niveau', function () {
  G.canDo.forEach(function (c) {
    var levels = c.items.map(function (id) { line(id); return G.course.findIndex(function (l) { return idsOf(l).indexOf(id) !== -1; }) < A1.length; });
    assert.strictEqual(new Set(levels).size, 1, c.id);
  });
});
test('gras et italique bien fermés dans les notes et les messages', function () {
  function ok(t, id) { assert.strictEqual(t.split('**').length % 2, 1, id + ' : ' + t); assert.strictEqual(t.replace(/\*\*/g, '').split('*').length % 2, 1, id + ' : ' + t); }
  G.course.forEach(function (l) {
    G.lessons[l].notes.forEach(function (n) { ok(n, l); });
    G.lessons[l].lines.concat(G.lessons[l].transforms).forEach(function (x) { (x.traps || []).forEach(function (t) { ok(t.message, x.id); }); });
  });
  WX.list.forEach(function (w) { ok(w.note || '', w.id); ok(w.tip || '', w.id); });
});

console.log('\nJe transforme une phrase');

var TL = [{ id: 't1', from: 'a', uses: 'x' }, { id: 't2', from: 'a', uses: 'y' }, { id: 't3', from: 'b', uses: 'x' }, { id: 't4', from: 'b', uses: 'y' }];
function seen(ok) { return { history: [{ d: '2027-01-01', ok: ok }] }; }
var SEEN = { a: seen(true), b: seen(true), x: seen(true), y: seen(true) };
function pick(items, log, day) { return S.pickTransforms(TL, items, log, day || '2027-01-02', 3); }
test('rien tant que la réplique et le mot n’ont pas été retrouvés au test à froid', function () {
  assert.deepStrictEqual(pick({}, {}), []);
  assert.deepStrictEqual(pick({ a: S.newItem('2027-01-02'), x: seen(true) }, {}), []);
  assert.deepStrictEqual(pick({ a: seen(false), x: seen(true) }, {}), []);
  assert.deepStrictEqual(pick({ a: seen(true), x: seen(true), y: seen(false) }, {}), ['t1']);
});
test('trois au plus par jour, dans l’ordre', function () {
  assert.deepStrictEqual(pick(SEEN, {}), ['t1', 't2', 't3']);
  var log = { t1: [{ d: '2027-01-02', ok: true }], t2: [{ d: '2027-01-02', ok: false }] };
  assert.deepStrictEqual(pick(SEEN, log), ['t3']);
});
test('réussie : terminée ; ratée : elle revient un autre jour, en premier', function () {
  var log = { t1: [{ d: '2027-01-02', ok: true }], t3: [{ d: '2027-01-02', ok: false }] };
  assert.deepStrictEqual(pick(SEEN, log, '2027-01-03'), ['t3', 't2', 't4']);
});


console.log('\nTours de correction');

function play(s, answers) { answers.forEach(function (ok) { s = R.answer(s, ok); }); return s; }
test('tout juste au premier tour → terminé', function () {
  var s = play(R.create(['a', 'b', 'c']), [true, true, true]);
  assert.strictEqual(R.current(s), null);
  assert.deepStrictEqual(R.firstScore(s), { tested: 3, correct: 3 });
});
test('les erreurs reviennent seules, dans l’ordre, au tour suivant', function () {
  var s = play(R.create(['a', 'b', 'c', 'd']), [false, true, false, true]);
  assert.strictEqual(s.round, 2);
  assert.deepStrictEqual(s.queue, ['a', 'c']);
  assert.deepStrictEqual(R.current(s), { type: 'item', id: 'a', retry: true, left: 2 });
});
test('on recommence jusqu’à ce que tout soit juste', function () {
  var s = play(R.create(['a', 'b']), [false, false]);   // tour 1
  s = play(s, [true, false]);                             // tour 2 : b encore faux
  assert.deepStrictEqual(s.queue, ['b']);
  assert.strictEqual(R.current(s).type, 'pause');
  s = R.pauseDone(s);
  s = play(s, [false]);                                   // tour 3 : encore faux
  assert.strictEqual(R.current(s).type, 'pause');         // pause à nouveau
  s = play(R.pauseDone(s), [true]);
  assert.strictEqual(R.current(s), null);
});
test('seule la première réponse compte', function () {
  var s = play(R.create(['a', 'b']), [false, true]);
  s = play(R.pauseDone(s), [true]);
  assert.deepStrictEqual(s.first, { a: false, b: true });
  assert.deepStrictEqual(R.firstScore(s), { tested: 2, correct: 1 });
});
test('pas de pause au premier tour, même avec un seul élément', function () {
  assert.strictEqual(R.current(R.create(['a'])).type, 'item');
});
test('pause : un autre élément, de préférence réussi', function () {
  var s = play(R.create(['a', 'b', 'c']), [true, false, true]);
  var p = R.pauseCandidate(s, 'b');
  assert.ok(p === 'a' || p === 'c');
  assert.strictEqual(R.pauseCandidate(R.create(['x']), 'x'), null);
});
test('l’état se sauvegarde et se recharge (JSON) sans perte', function () {
  var s = play(R.create(['a', 'b', 'c']), [false, true]);
  var back = JSON.parse(JSON.stringify(s));
  assert.deepStrictEqual(R.current(back), R.current(s));
  assert.deepStrictEqual(play(back, [true, true]), play(s, [true, true]));
});
test('exercice vide → terminé tout de suite', function () { assert.strictEqual(R.current(R.create([])), null); });
test('raté au test à froid puis juste en reprise : revient quand même demain', function () {
  var item = S.newItem('2027-01-01');
  var s = play(R.create(['x']), [false]);
  // Le premier tour est enregistré dans le calendrier, pas la reprise.
  item = S.review(item, s.first.x, '2027-01-02');
  s = play(R.pauseDone(s), [true]);
  assert.strictEqual(item.due, '2027-01-03');
  assert.strictEqual(item.history.length, 1);
});

console.log('\nSauvegarde');

test('sauvegarde vide ou abîmée : valeurs de départ, aucun niveau choisi', function () {
  var d = ST.merge(null);
  assert.strictEqual(d.start, null);
  assert.strictEqual(d.app, 'anglais');
  assert.deepStrictEqual(d.words, {});
  assert.strictEqual(ST.merge({ start: 'a2', items: { x: 1 } }).start, 'a2');
});
test('la clé n’est pas celle de l’application de grec (même site, même stockage)', function () {
  var js = fs.readFileSync(path.join(root, 'js/storage.js'), 'utf8') + fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(js.indexOf("'anglais-progression-v1'") !== -1 && js.indexOf("'anglais-hors-ligne'") !== -1 && js.indexOf('grec') === -1);
});

console.log('\nMes mots');

function toks(text, bad) { return C.words(text).map(function (k) { return { k: k, ok: (bad || []).indexOf(k) === -1 }; }); }
function answers(list) { return list.reduce(function (r, x) { return W.record(r, x[0], x[1], x[2]); }, null); }
var ALL = {}; G.course.forEach(function (id) { ALL[id] = '2027-01-01'; });
function series(recs, o) { return W.pickSeries(WX, recs, Object.assign({ side: 'd', max: 10, today: '2027-01-09', done: ALL }, o), Math.random); }
test('chaque mot des dialogues est dans la collection, débloqué au plus tard dans cette leçon', function () {
  var names = Array.from(G.names).map(C.basic).concat(['mrs', "'s"]);
  G.course.forEach(function (lid, n) {
    G.lessons[lid].lines.forEach(function (x) {
      var t = toks(C.reference(x));
      W.spot(WX, t).forEach(function (s) {
        if (!s.id) { assert.ok(names.indexOf(t[s.from].k) !== -1, x.id + ' : ' + t[s.from].k); return; }
        assert.ok(G.course.indexOf(WX.byId[s.id].lesson) <= n, x.id + ' : ' + s.id);
      });
    });
  });
});
test('l’entraînement ne demande jamais une forme jamais vue', function () {
  var text = '';
  G.course.forEach(function (lid) {
    G.lessons[lid].lines.forEach(function (x) { text += ' ' + C.canonical(C.reference(x)) + ' |'; });
    WX.list.filter(function (w) { return w.lesson === lid && w.quick; }).forEach(function (w) {
      assert.ok(text.indexOf(' ' + C.canonical(w.say) + ' ') !== -1 || ['live', 'make'].indexOf(w.id) !== -1, w.id + ' : ' + w.say);
    });
  });
});
test('deux mots n’ont jamais la même question, ni la même réponse', function () {
  var q = WX.list.filter(function (w) { return w.quick; });
  ['ask', 'say'].forEach(function (k) {
    var seen = {};
    q.forEach(function (w) { assert.ok(!seen[w[k]], w.id + ' et ' + seen[w[k]] + ' : ' + w[k]); seen[w[k]] = w.id; });
  });
});
test('écrire un mot seul : la réponse et ses variantes sont justes ; un son et deux indices au moins', function () {
  WX.list.filter(function (w) { return w.quick; }).forEach(function (w) {
    var spec = { kind: 'word', en: w.say, alts: w.also, sound: w.sound, tip: w.tip };
    [w.say].concat(w.also).forEach(function (a) { assert.ok(C.check(a, spec).ok, w.id + ' : ' + a); });
    assert.ok(w.sound && /^[a-zàâèéêîïôöûüœ ]+$/i.test(w.sound), w.id + ' : ' + w.sound);
    var hs = H.list(spec);
    assert.ok(hs.length >= 2 || w.say.length < 3, w.id);
    hs.forEach(function (x) { if (x.kind !== 'sound') assert.ok(!C.check(x.text, spec).ok, w.id + ' : ' + x.text); });
  });
});
test('phrase ratée : seul le mot manquant est compté faux, même dans une contraction', function () {
  var c = W.credit(WX, C.wordResults('Emma live in London. Shes a doctor', 'Emma lives in London. She’s a doctor.'));
  assert.deepStrictEqual([c.live, c.in, c.she, c.be, c.doctor], [false, true, true, true, true]);
  c = W.credit(WX, C.wordResults('Two pounds. The water is free.', C.reference(line('caf-3'))));
  assert.strictEqual(c.and, false);
  assert.strictEqual(c.water, true);
});
test('« how much » passe avant « much » ; un mot présent deux fois doit être juste deux fois', function () {
  assert.deepStrictEqual(W.credit(WX, toks('how much')), { howmuch: true });
  var t = toks('yes yes'); t[1].ok = false;
  assert.deepStrictEqual(W.credit(WX, t), { yes: false });
});
test('une moitié maîtrisée : 3 justes de suite, 2 jours, sans indice', function () {
  var a = '2027-01-01', b = '2027-01-02';
  function e(l) { return W.sideMastered(W.half(answers(l), 'e')); }
  assert.ok(e([[true, a, 'e'], [true, a, 'e'], [true, b, 'e']]));
  assert.ok(e([[false, a, 'e'], [true, a, 'e'], [true, a, 'e'], [true, b, 'e']]), 'une ancienne erreur ne bloque pas');
  assert.ok(!e([[true, a, 'e'], [true, b, 'e']]), 'deux réponses');
  assert.ok(!e([[true, a, 'e'], [true, a, 'e'], [true, a, 'e']]), 'un seul jour');
  assert.ok(!e([[true, a, 'e'], [true, a, 'e'], [true, b, 'e'], [false, b, 'e']]), 'raté ensuite');
  assert.ok(!e([[true, a, 'e'], [true, b, 'e'], [true, b, 'h']]), 'avec indice');
  assert.ok(e([[true, a, 'e'], [true, b, 'e'], [true, b, 'e'], [true, b, 'e'], [true, b, 'e']]), 'plusieurs le même jour');
});
test('un mot est maîtrisé seulement si on sait le dire et l’écrire', function () {
  var a = '2027-01-01', b = '2027-01-02';
  var write = [[true, a, 'e'], [true, a, 'e'], [true, b, 'e']], say = [[true, a, 'o'], [true, a, 'c'], [true, b, 'c']];
  assert.ok(!W.mastered(answers(write)));
  assert.ok(!W.mastered(answers(say)));
  assert.ok(W.mastered(answers(write.concat(say))));
  assert.ok(!W.mastered(answers(write.concat(say, [[false, b, 'o']]))));
  assert.ok(!W.mastered(null));
  var w = answers([[true, a, 'o'], [false, a, 'e']]);
  assert.strictEqual(W.percent(w.d), 100);
  assert.strictEqual(W.percent(w.e), 0);
});
test('ce qui manque à une moitié', function () {
  var a = '2027-01-01', b = '2027-01-02';
  function m(l) { var x = W.missing(l.length ? answers(l).e : null); return x.left + (x.otherDay ? ' autre jour' : ''); }
  assert.strictEqual(m([]), '3');
  assert.strictEqual(m([[true, a, 'e']]), '2');
  assert.strictEqual(m([[true, a, 'e'], [true, a, 'e']]), '1 autre jour');
  assert.strictEqual(m([[true, a, 'e'], [true, b, 'e']]), '1');
  assert.strictEqual(m([[true, a, 'e'], [true, a, 'e'], [true, a, 'e']]), '1 autre jour');
  assert.strictEqual(m([[true, a, 'e'], [true, a, 'e'], [true, b, 'e']]), '0');
});
test('pourcentage sur toutes les réponses, 20 gardées', function () {
  var l = [], i;
  for (i = 0; i < 15; i++) l.push([false, '2027-01-01', 'e']);
  for (i = 0; i < 10; i++) l.push([true, '2027-01-02', 'e']);
  var r = answers(l).e;
  assert.strictEqual(W.percent(r), 40);
  assert.strictEqual(r.h.length, 20);
});
test('série : 10 mots débloqués, sans doublon, les moins maîtrisés d’abord', function () {
  var done = { 'dlg-1': D1 }, s = series({}, { done: done });
  assert.strictEqual(s.length, 10);
  assert.strictEqual(new Set(s).size, 10);
  s.forEach(function (id) { assert.ok(WX.byId[id].lesson === 'dlg-1' && WX.byId[id].quick, id); });
  assert.deepStrictEqual(series({}, { done: {} }), []);
  var recs = {}; WX.list.forEach(function (w) { recs[w.id] = answers([[true, D1, 'c'], [true, D1, 'c'], [true, D2, 'c']]); });
  recs.water = null;
  assert.ok(series(recs).indexOf('water') !== -1);
});
test('tout le dictionnaire peut être maîtrisé avec le seul entraînement, sauf les petits mots', function () {
  var recs = {}, day = '2027-01-01', n = 0;
  ['d', 'e'].forEach(function (side) {
    for (var i = 0; i < 900; i++) {
      if (i % 5 === 0) day = S.addDays(day, 1);
      var c = W.counts(WX, recs, ALL);
      if (!(side === 'd' ? c.leftD : c.leftE)) break;
      series(recs, { side: side, today: day }).forEach(function (id) { recs[id] = W.record(recs[id], n++ % 7 !== 0, day, side === 'd' ? 'c' : 'e'); });
    }
  });
  var end = W.counts(WX, recs, ALL), small = WX.list.filter(function (w) { return !w.quick; }).length;
  assert.ok(end.both > 0.9 * (end.total - small), JSON.stringify(end));
  assert.ok(small <= 10);
});

console.log('\nIndices');

test('son : phonétique de la voix → lettres françaises, syllabe forte en majuscules', function () {
  [['wˈɔːtə', 'WÔteu'], ['fˈəʊtəʊ', 'FÔWtôw'], ['təɡˈɛðə', 'teuGÈdheu'], ['tˈaʊn', 'tawn'], ['', '']].forEach(function (x) { assert.strictEqual(H.sound(x[0]), x[1]); });
});
test('mot à trous, premières lettres, moitiés, un mot manquant', function () {
  assert.strictEqual(H.gaps('water'), 'w _ t _ r');
  assert.strictEqual(H.gaps('o’clock'), 'o ’ _ l _ ck');
  assert.strictEqual(H.firstLetters('Then… just water, please!'), 'T… j… w…, p…!');
  assert.strictEqual(H.halves('Good morning!'), 'Go… morn…!');
  assert.strictEqual(H.oneMissing('Good morning!'), 'Good ____!');
});
test('aucun indice de phrase ne donne la réponse complète', function () {
  G.course.forEach(function (l) {
    G.lessons[l].lines.forEach(function (x) {
      var spec = { kind: 'line', audio: C.reference(x) }, hs = H.list(spec);
      assert.strictEqual(hs.length, 3);
      hs.concat(H.first(spec)).forEach(function (y) { assert.ok(!C.check(y.text, x).ok, x.id + ' : ' + y.text); });
    });
  });
});

test('aucune fonction de l’application n’est définie deux fois', function () {
  fs.readdirSync(path.join(root, 'js')).forEach(function (f) {
    var names = fs.readFileSync(path.join(root, 'js', f), 'utf8').match(/^  function \w+/gm) || [];
    names.forEach(function (n, i) { assert.strictEqual(names.indexOf(n), i, f + ' :' + n); });
  });
});

console.log('\nDire et écrire');

test('jamais les deux défis d’un élément le même jour : dire d’abord, écrire le lendemain', function () {
  var it = { x: S.newItem(D1), 'x:dire': S.newItem(D1) };
  assert.deepStrictEqual(S.dueIds(it, D2), ['x:dire']);
  it['x:dire'] = S.review(it['x:dire'], false, D2);
  assert.deepStrictEqual(S.dueIds(it, D2), []);
  assert.deepStrictEqual(S.dueIds(it, '2027-01-03'), ['x'], 'le plus en retard passe');
  it.x = S.review(it.x, true, '2027-01-03');
  assert.deepStrictEqual(S.dueIds(it, '2027-01-03'), []);
  assert.deepStrictEqual(S.dueIds(it, '2027-01-04'), ['x:dire']);
});
test('raté à l’écrit : seul « écrire » recule', function () {
  var it = { x: { stage: 3, due: D2, learned: D1, history: [] }, 'x:dire': { stage: 3, due: '2027-01-20', learned: D1, history: [] } };
  it.x = S.review(it.x, false, D2);
  assert.strictEqual(it.x.due, '2027-01-03');
  assert.strictEqual(it['x:dire'].due, '2027-01-20');
});
test('la séance montre d’abord ce qu’il faut dire, puis ce qu’il faut écrire', function () {
  var it = { a: { due: D1, history: [] }, 'b:dire': { due: D2, history: [] }, 'c:dire': { due: D1, history: [] } };
  assert.deepStrictEqual(S.dueIds(it, D2), ['c:dire', 'b:dire', 'a']);
});
test('120 jours simulés : jamais les deux le même jour, aucun défi oublié', function () {
  var it = {}, seed = 7, seen = {};
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var i = 0; i < 30; i++) { it['w' + i] = S.newItem(D1); it['w' + i + ':dire'] = S.newItem(D1); }
  for (var n = 1; n <= 120; n++) {
    var day = S.addDays(D1, n), due = S.dueIds(it, day);
    assert.strictEqual(new Set(due.map(S.base)).size, due.length);
    due.forEach(function (k) {
      assert.ok(S.daysBetween(it[k].due, day) <= 1, k + ' attend plus d’un jour');
      it[k] = S.review(it[k], rnd() < 0.7, day); seen[k] = true;
    });
    assert.deepStrictEqual(S.dueIds(it, day), []);
  }
  assert.strictEqual(Object.keys(seen).length, 60);
});

console.log('\nTextes');

function read(t) { return W.readText(WX, t.en, G.nearForms, Array.from(G.names).concat(Array.from(G.textNames))); }
test('un texte après chaque dialogue', function () {
  assert.strictEqual(G.texts.map(function (t) { return t.after; }).join(), G.course.join());
  assert.strictEqual(new Set(G.texts.map(function (t) { return t.id; })).size, G.texts.length);
});
test('les morceaux à toucher redonnent exactement le texte, sans ponctuation dans les mots', function () {
  G.texts.forEach(function (t) {
    var u = read(t);
    assert.strictEqual(u.map(function (x) { return x.before + x.word + x.after; }).join(' '), t.en, t.id);
    u.forEach(function (x) { assert.ok(/^\p{L}.*\p{L}$|^\p{L}$/u.test(x.word) && !/[“”.,!?:;…]/.test(x.word), t.id + ' : ' + x.word); });
  });
});
test('contractions dans un texte : le mot est reconnu, et sa forme longue donnée', function () {
  var u = W.readText(WX, 'She’s here, but I don’t know. Tom’s friend', {}, ['Tom']);
  assert.deepStrictEqual(u.map(function (x) { return x.long; }), ['she is', null, null, null, 'do not', null, null, null]);
  assert.strictEqual(u[0].id, 'she');
  assert.ok(u[6].name);
});
test('formes proches : le mot existe, et la forme n’est pas déjà connue ni inutile', function () {
  var used = {}; G.texts.forEach(function (t) { C.words(t.en).forEach(function (w) { used[w] = true; }); });
  Object.keys(G.nearForms).forEach(function (f) {
    assert.ok(WX.byId[G.nearForms[f]], f);
    assert.ok(!WX.single[f], f + ' est déjà dans la collection');
    assert.ok(used[f], f + ' ne sert à rien');
  });
});
test('au moins 80 % des mots d’un texte sont déjà débloqués', function () {
  G.texts.forEach(function (t) {
    var max = G.course.indexOf(t.after), u = read(t).filter(function (x) { return !x.name; });
    var ok = u.filter(function (x) { return x.id && G.course.indexOf(WX.byId[x.id].lesson) <= max; }).length;
    assert.ok(ok / u.length >= 0.8, t.id + ' : ' + Math.round(100 * ok / u.length) + ' %');
  });
});

console.log('\nAudio et hors ligne');

var FIX = ' — lancez tools/make-audio.py (voir README.md)';
var LIST = AL.texts(G), TEXTS = LIST.lines.concat(LIST.words.filter(function (w) { return LIST.lines.indexOf(w) === -1; }));
test('chaque mot et chaque réplique a son audio, normal et lent ; chaque mot a sa phonétique', function () {
  TEXTS.forEach(function (t) {
    var n = G.audio[t];
    assert.ok(n, 'pas d’audio pour « ' + t + ' »' + FIX);
    ['n', 'l'].forEach(function (s) {
      var f = path.join(root, 'audio', n + '-' + s + '.mp3');
      assert.ok(fs.existsSync(f) && fs.statSync(f).size > 3000, 'fichier manquant ou vide : ' + n + '-' + s + '.mp3' + FIX);
    });
  });
  LIST.words.forEach(function (w) { assert.ok(G.ipa[w], w + FIX); });
});
test('aucun audio en trop, et chaque texte a son propre fichier', function () {
  var names = Object.keys(G.audio).map(function (t) { return G.audio[t]; });
  assert.strictEqual(new Set(names).size, names.length);
  assert.deepStrictEqual(Object.keys(G.audio).sort(), TEXTS.slice().sort());
  assert.strictEqual(fs.readdirSync(path.join(root, 'audio')).filter(function (f) { return /\.mp3$/.test(f); }).length, names.length * 2);
});
test('tous les fichiers de l’application sont gardés pour le mode hors ligne', function () {
  var sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  var used = (html.match(/(?:src|href)="((?:js|css|fonts|content)\/[^"]+)"/g) || []).map(function (m) { return m.split('"')[1]; });
  assert.ok(used.length > 8);
  used.concat('content/audio.js').forEach(function (f) { assert.ok(sw.indexOf("'" + f + "'") !== -1, f); });
  (sw.match(/'(?:js|css|fonts|content)\/[^']+'/g) || []).forEach(function (f) { assert.ok(fs.existsSync(path.join(root, f.slice(1, -1))), f); });
});

console.log('\nTest à froid : avant la première leçon du jour');

test('avant la première leçon du jour, jamais pendant une leçon ni entre deux leçons à la suite', function () {
  var T = 1800000000000, H = 3600000;
  function first(st, now) { return S.reviewFirst(st, 'n', '2027-01-02', now); }
  assert.ok(first({ lessonsDone: { a: '2027-01-01' } }, T));
  assert.ok(first({ lessonsDone: { a: '2027-01-01' }, lastLesson: T - 9 * H }, T));
  assert.ok(!first({ lessonsDone: { a: '2027-01-01' }, lastLesson: T - H }, T), 'minuit vient de passer');
  assert.ok(!first({ lessonsDone: { a: '2027-01-02' } }, T), 'une leçon déjà finie aujourd’hui');
  assert.ok(!first({ lessonsDone: { a: '2027-01-01' }, lessonProgress: { id: 'n', step: 1 } }, T), 'leçon en cours');
  assert.ok(first({ lessonsDone: { a: '2027-01-01' }, lessonProgress: { id: 'a', step: 4 } }, T), 'leçon finie hier, bilan resté ouvert');
});

console.log('\nMots mal prononcés');

test('un mot touché sort de la liste après deux jours réussis de suite', function () {
  var m = W.mark('water', 'water', 'l1', '2027-01-01');
  m = W.said(m, true, '2027-01-01');
  assert.deepStrictEqual(m.ok, ['2027-01-01']);
  assert.deepStrictEqual(W.said(m, true, '2027-01-01').ok, ['2027-01-01'], 'deux fois le même jour ne suffit pas');
  assert.strictEqual(W.said(m, true, '2027-01-02'), null);
  assert.deepStrictEqual(W.said(m, false, '2027-01-02').ok, [], 'raté : on recommence');
});
test('liste du jour : les plus anciens d’abord, puis ceux déjà réussis seulement s’il ne reste qu’eux', function () {
  var marks = { a: W.mark('a', 'a', 'l', '2027-01-03'), b: W.mark('b', 'b', 'l', '2027-01-01'), c: W.said(W.mark('c', 'c', 'l', '2027-01-01'), true, '2027-01-04') };
  assert.deepStrictEqual(W.toSay(marks, '2027-01-04', 10), { left: 2, keys: ['b', 'a'] });
  assert.deepStrictEqual(W.toSay(marks, '2027-01-04', 1), { left: 2, keys: ['b'] });
  assert.deepStrictEqual(W.toSay({ c: marks.c }, '2027-01-04', 10), { left: 0, keys: ['c'] });
  assert.deepStrictEqual(W.toSay({ c: marks.c }, '2027-01-05', 10), { left: 1, keys: ['c'] });
  assert.deepStrictEqual(W.toSay({}, '2027-01-05', 10), { left: 0, keys: [] });
});
test('chaque réplique se découpe en mots à toucher, qui redonnent exactement la phrase', function () {
  Object.keys(G.lessons).forEach(function (k) {
    (G.lessons[k].lines || []).forEach(function (x) {
      var t = C.reference(x), u = W.readText(WX, t, {}, Array.from(G.names));
      assert.strictEqual(u.map(function (y) { return y.before + y.word + y.after; }).join(' '), t, x.id);
      u.forEach(function (y) { assert.ok(y.word && (y.id || y.name), x.id + ' : ' + y.word); });
    });
  });
});
test('chaque mot qu’on peut toucher a son propre enregistrement', function () {
  Object.keys(G.lessons).forEach(function (k) {
    (G.lessons[k].lines || []).forEach(function (x) {
      W.readText(WX, C.reference(x), {}, G.names).forEach(function (u) {
        var w = u.id && WX.byId[u.id];
        var t = [u.word, W.sayForm(u.word, u.name)].concat(w ? [w.say, w.en] : []).filter(function (y) { return C.basic(y) === C.basic(u.word) && G.audio[y]; });
        assert.ok(t.length, x.id + ' : ' + u.word);
      });
    });
  });
});
test('sauvegarde d’avant cette version : liste vide, rien d’autre ne change', function () {
  var d = ST.merge({ version: 1, items: { x: { a: 1 } }, words: { y: 1 } });
  assert.deepStrictEqual(d.hard, {});
  assert.deepStrictEqual(d.items, { x: { a: 1 } });
  assert.deepStrictEqual(ST.merge({ hard: { a: 1 } }).hard, { a: 1 });
});

console.log('\nRelecture');

test('toutes les réponses sont gardées dans l’ordre, avec leur tour', function () {
  var s = R.create(['a', 'b']);
  s = R.answer(s, false, { answer: 'x', hint: true });
  s = R.answer(s, true, { hint: false });
  s = R.answer(R.pauseDone(s), true, { answer: 'y' });
  assert.deepStrictEqual(s.log, [{ id: 'a', ok: false, r: 1, a: 'x', h: true }, { id: 'b', ok: true, r: 1 }, { id: 'a', ok: true, r: 2, a: 'y' }]);
  assert.deepStrictEqual(s.first, { a: false, b: true });
});
test('exercice commencé avant cette version : il continue sans erreur', function () {
  var s = R.create(['a', 'b']); delete s.log;
  assert.strictEqual(R.answer(R.pauseDone(s), true).log.length, 1);
});

console.log('\n' + passed + ' réussis, ' + failed + ' échoués\n');
process.exit(failed ? 1 : 0);
