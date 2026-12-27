/*
  Collection « Mes mots » : mots débloqués, exactitude, maîtrise, choix des cartes rapides.
  Fonctions pures (testées dans tests/run.js). Rien ici ne touche au calendrier de révision (srs.js).
  Les mots sont comparés contractions dépliées : « I’m » compte pour I et pour am.

  Suivi d'un mot : { d, e } (dire, écrire), et pour chaque moitié { n, k, h: [{ d, ok, m }] }
    n : réponses ; k : justes ;
    h : les dernières réponses. m : 'e' écrit, 'h' écrit avec un indice, 'o' à voix haute, 'i' à voix haute avec un indice,
        'c' carte rapide.
*/
(function (root) {
  'use strict';
  var Compare = typeof require === 'function' ? require('./compare.js') : root.Compare;
  var Hints = typeof require === 'function' ? require('./hints.js') : root.Hints;

  var KEEP = 20, RECENT = 10, STREAK = 3;
  // Façon de répondre → moitié de la carte : d (dire) ou e (écrire).
  var SIDE = { o: 'd', i: 'd', c: 'd', e: 'e', h: 'e' };

  /*
    Tous les mots du cours, dans l'ordre des leçons :
    { id, en, fr, ask, say (question et réponse de la carte rapide), sound, tip, note, also (autres réponses justes), quick, lesson, forms }
  */
  function build(G) {
    var list = [], byId = {}, single = {}, phrases = [];
    function form(w, f) {
      f = Compare.canonical(f);
      if (w.forms.indexOf(f) === -1) w.forms.push(f);
      if (f.indexOf(' ') === -1) single[f] = w.id;
      else phrases.push({ t: f.split(' '), id: w.id });
    }
    G.course.forEach(function (lid) {
      (G.words[lid] || []).forEach(function (x) {
        var w = byId[x.id];
        if (!w) {
          var say = x.seen || x.en;
          w = { id: x.id, en: x.en, fr: x.fr, ask: x.ask || x.fr, say: say, sound: Hints.sound((G.ipa || {})[say]), tip: x.tip || null,
                also: x.also || [], note: x.note || null, quick: x.quick !== false, lesson: lid, forms: [] };
          byId[w.id] = w;
          list.push(w);
          form(w, x.en);
          form(w, say);
        }
        (x.forms || []).forEach(function (f) { form(w, f); });
      });
    });
    phrases.sort(function (a, b) { return b.t.length - a.t.length; });
    return { list: list, byId: byId, single: single, phrases: phrases };
  }

  // Mots reconnus dans une réponse. tokens : [{ k, ok }] → [{ id, ok, from, to }] (id null si inconnu).
  function spot(index, tokens) {
    var out = [], i = 0;
    while (i < tokens.length) {
      var hit = index.phrases.filter(function (p) {
        return p.t.every(function (t, j) { return tokens[i + j] && tokens[i + j].k === t; });
      })[0];
      var len = hit ? hit.t.length : 1;
      out.push({ id: hit ? hit.id : index.single[tokens[i].k] || null, from: i, to: i + len,
                 ok: tokens.slice(i, i + len).every(function (t) { return t.ok; }) });
      i += len;
    }
    return out;
  }

  // Résultat par mot : { id: juste ? }. Un mot présent deux fois doit être juste les deux fois.
  function credit(index, tokens) {
    var out = {};
    spot(index, tokens).forEach(function (x) { if (x.id) out[x.id] = out[x.id] !== false && x.ok; });
    return out;
  }

  /*
    Texte à lire, découpé en morceaux à toucher : [{ before, word, after, id, long, name }].
    Mis bout à bout avec une espace, ils redonnent le texte. id : mot de la collection ou null ;
    long : forme dépliée d'une contraction (she’s → she is) ; name : prénom.
  */
  function readText(index, text, near, names) {
    var raw = text.split(' '), flat = [], out = [], isName = {};
    names.forEach(function (n) { isName[Compare.basic(n)] = true; });
    Compare.tokens(text).forEach(function (x, r) { x.c.forEach(function (k) { flat.push({ k: k, ok: true, r: r }); }); });
    spot(index, flat).forEach(function (s) {
      var a = flat[s.from].r, b = flat[s.to - 1].r, last = out[out.length - 1];
      var id = s.id || near[flat[s.from].k] || null;
      if (last && a <= last.b) {   // deuxième moitié d'une contraction
        last.b = Math.max(last.b, b);
        if (!last.name) last.id = last.id || id;
      } else out.push({ a: a, b: b, id: id, name: !!isName[flat[s.from].k] });
    });
    return out.map(function (u) {
      var m = /^([^\p{L}]*)(.*?)([^\p{L}]*)$/u.exec(raw.slice(u.a, u.b + 1).join(' '));
      var long = Compare.canonical(m[2]);
      return { before: m[1], word: m[2], after: m[3], id: u.id, name: u.name,
               long: !u.name && /[’']/.test(m[2]) && long.indexOf("'") === -1 ? long : null };
    });
  }

  function add(rec, ok, day, how) {
    rec = rec || { n: 0, k: 0, h: [] };
    return { n: rec.n + 1, k: rec.k + (ok ? 1 : 0), h: rec.h.concat([{ d: day, ok: !!ok, m: how }]).slice(-KEEP) };
  }

  // Suivi d'un mot : { d: dire, e: écrire }. Une réponse ne compte que pour sa moitié.
  function record(word, ok, day, how) {
    var out = { d: (word && word.d) || null, e: (word && word.e) || null };
    out[SIDE[how]] = add(out[SIDE[how]], ok, day, how);
    return out;
  }

  function half(word, side) { return (word && word[side]) || null; }

  function recentRate(rec) {
    var h = rec.h.slice(-RECENT);
    return h.filter(function (x) { return x.ok; }).length / h.length;
  }

  /*
    Une moitié est maîtrisée quand les 3 dernières réponses sont justes, sans indice, sur 2 jours différents au moins.
    Plus précisément : la série de réponses justes en cours.
    left : réponses justes qui manquent ; otherDay : il en faut une un autre jour.
  */
  function missing(rec) {
    var h = rec ? rec.h : [], n = 0, days = {};
    for (var i = h.length - 1; i >= 0 && h[i].ok && 'hi'.indexOf(h[i].m) === -1; i--) { n++; days[h[i].d] = true; }
    var otherDay = Object.keys(days).length < 2 && n >= STREAK - 1;
    return { left: Math.max(STREAK - n, otherDay ? 1 : 0), otherDay: otherDay };
  }

  function sideMastered(rec) { return missing(rec).left === 0; }
  function mastered(word) { return sideMastered(half(word, 'd')) && sideMastered(half(word, 'e')); }

  function percent(rec) { return rec && rec.n ? Math.round(100 * rec.k / rec.n) : null; }

  function unlocked(w, lessonsDone) { return !!lessonsDone[w.lesson]; }
  // 'locked' (pas débloqué), 'mastered', 'learning'
  function status(w, rec, lessonsDone) {
    return !unlocked(w, lessonsDone) ? 'locked' : mastered(rec) ? 'mastered' : 'learning';
  }

  // Mots de l'entraînement : débloqués, sauf les petits mots impossibles à deviner seuls.
  function trainable(w, lessonsDone) { return w.quick && unlocked(w, lessonsDone); }

  // Où en est la collection : { total, both, d, e (maîtrisés), leftD, leftE (à maîtriser à l'entraînement) }
  function counts(index, recs, lessonsDone) {
    var c = { total: 0, both: 0, d: 0, e: 0, leftD: 0, leftE: 0 };
    index.list.forEach(function (w) {
      if (!unlocked(w, lessonsDone)) return;
      var d = sideMastered(half(recs[w.id], 'd')), e = sideMastered(half(recs[w.id], 'e'));
      c.total++;
      if (d) c.d++;
      if (e) c.e++;
      if (d && e) c.both++;
      if (!d && trainable(w, lessonsDone)) c.leftD++;
      if (!e && trainable(w, lessonsDone)) c.leftE++;
    });
    return c;
  }

  /*
    Une série d'entraînement : les ids des mots. side : 'd' (dire) ou 'e' (écrire).
    Les moins maîtrisés d'abord ; un mot auquel il ne manque qu'une réponse un autre jour attend demain ;
    les mots maîtrisés en dernier.
  */
  function pickSeries(index, recs, o, random) {
    function weight(w) {
      var r = half(recs[w.id], o.side), m = missing(r);
      if (!r) return 0;
      if (!m.left) return 10 + recentRate(r);
      return (m.otherDay && m.left === 1 && r.h[r.h.length - 1].d === o.today ? 5 : 0) + recentRate(r);
    }
    function shuffled(l) {
      return l.map(function (x) { return { x: x, r: random() }; })
        .sort(function (a, b) { return a.r - b.r; }).map(function (y) { return y.x; });
    }
    return shuffled(shuffled(index.list.filter(function (w) { return trainable(w, o.done); }))
      .sort(function (a, b) { return weight(a) - weight(b); }).slice(0, o.max)).map(function (w) { return w.id; });
  }

  /*
    Mots mal prononcés, touchés dans une phrase. Suivi : { id (mot de la collection ou null), w (forme touchée), line (réplique), d (date), ok: [dates réussies] }
    Un mot sort de la liste après deux jours réussis sans échec entre les deux.
  */
  var DAYS = 2;
  function mark(id, form, line, day) { return { id: id || null, w: form, line: line, d: day, ok: [] }; }
  // Après un essai : le nouveau suivi, ou null si le mot est acquis.
  function said(m, ok, day) {
    var days = !ok ? [] : m.ok.indexOf(day) === -1 ? m.ok.concat(day) : m.ok;
    return days.length >= DAYS ? null : { id: m.id, w: m.w, line: m.line, d: m.d, ok: days };
  }
  // Les mots à travailler maintenant, les plus anciens d'abord. Déjà réussis aujourd'hui : seulement s'il ne reste qu'eux.
  function toSay(marks, day, max) {
    var keys = Object.keys(marks).sort(function (a, b) { return marks[a].d < marks[b].d ? -1 : marks[a].d > marks[b].d ? 1 : 0; });
    var left = keys.filter(function (k) { return marks[k].ok.indexOf(day) === -1; });
    return { left: left.length, keys: (left.length ? left : keys).slice(0, max) };
  }

  // Forme enregistrée d'un mot touché : sans la majuscule de début de phrase. name : prénom ou lieu.
  function sayForm(word, name) { return name || /^I(’|$)/.test(word) ? word : word.toLowerCase(); }

  var api = { sayForm: sayForm, mark: mark, said: said, toSay: toSay, build: build, spot: spot, credit: credit, readText: readText, record: record, half: half, missing: missing, sideMastered: sideMastered,
              mastered: mastered, percent: percent, unlocked: unlocked, status: status, counts: counts, pickSeries: pickSeries };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Words = api;
})(this);
