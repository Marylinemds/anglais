/*
  Vérification des réponses tapées. Fonctions pures (testées dans tests/run.js).

  Règles :
  - majuscules, accents, ponctuation et espaces en trop sont ignorés ;
  - forme contractée ou longue (I’m / I am), chiffres ou lettres (3 / three), orthographe
    britannique ou américaine (neighbour / neighbor) → la même réponse ;
  - réponse exacte (référence ou variante listée) → juste ;
  - apostrophe oubliée ou mal placée (dont, its) → juste, petite faute ;
  - sinon → raté, avec les différences et, si elle existe, l'explication de l'erreur fréquente.

  « canonical » est la forme comparée : tout en minuscules, contractions dépliées.
    « I’m Claire’s friend » → « i am claire 's friend »
*/
(function (root) {
  'use strict';

  var PUNCT = /[.,;:!?…«»"“”()\[\]\-–—\/]/g;

  var CONTRACTIONS = { "can't": 'can not', cannot: 'can not', "won't": 'will not', "shan't": 'shall not', "i'm": 'i am', "let's": 'let us' };
  // Après ces mots, ’s = is (ou has devant « got » et « been »). Après les autres, c'est la possession.
  var IS_AFTER = ['it', 'he', 'she', 'that', 'what', 'where', 'who', 'when', 'how', 'why', 'there', 'here', 'everything'];
  var ENDINGS = { "'re": 'are', "'ve": 'have', "'ll": 'will', "'d": 'would' };
  var SPELLING = { ok: 'okay', color: 'colour', favorite: 'favourite', neighbor: 'neighbour', neighborhood: 'neighbourhood',
                   theater: 'theatre', center: 'centre', practicing: 'practising', canceled: 'cancelled', traveled: 'travelled',
                   traveling: 'travelling', alright: 'all right' };
  var ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  var TENS = { 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty' };
  // Contractions tapées sans apostrophe et sans ambiguïté.
  var BARE = {};
  ("i'm don't doesn't didn't isn't aren't wasn't weren't can't couldn't wouldn't shouldn't haven't hasn't hadn't won't " +
   "i've you've we've they've you're they're what's that's where's who's he's she's there's o'clock").split(' ')
    .forEach(function (w) { BARE[w.replace("'", '')] = w; });

  function basic(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[‘’`´ʼ]/g, "'").replace(/£\s*(\d+)/g, '$1 pounds')
      .replace(PUNCT, ' ')
      .replace(/(^|[^a-z0-9])'(?!s(?![a-z]))/g, '$1 ').replace(/'(?![a-z])/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function number(w) {
    var n = +w;
    if (n < 20) return ONES[n];
    var ten = TENS[n - n % 10];
    return ten ? ten + (n % 10 ? ' ' + ONES[n % 10] : '') : w;
  }

  // Un mot (forme « basic ») → ses mots dépliés. next : le mot suivant, pour choisir entre is et has.
  function expand(w, next) {
    if (/^\d+$/.test(w)) return number(w).split(' ');
    if (SPELLING[w]) return SPELLING[w].split(' ');
    if (CONTRACTIONS[w]) return CONTRACTIONS[w].split(' ');
    if (/n't$/.test(w)) return [w.slice(0, -3), 'not'];
    var m = /^([a-z]+)('(?:re|ve|ll|d|s))$/.exec(w);
    if (!m) return [w];
    if (ENDINGS[m[2]]) return [m[1], ENDINGS[m[2]]];
    if (IS_AFTER.indexOf(m[1]) === -1) return [m[1], "'s"];
    return [m[1], next === 'got' || next === 'been' ? 'has' : 'is'];
  }

  /*
    Découpe un texte en mots, tels qu'ils sont écrits : [{ t: texte d'origine, k: basic, c: [mots dépliés] }].
    relaxed : une contraction tapée sans apostrophe (dont) est comprise.
  */
  function tokens(text, relaxed) {
    var list = String(text || '').split(/\s+/).map(function (t) { return { t: t, k: basic(t) }; })
      .filter(function (x) { return x.k !== ''; });
    var words = [];
    list.forEach(function (x) { x.k.split(' ').forEach(function (w) { words.push(w); }); });
    var i = 0;
    list.forEach(function (x) {
      x.c = [];
      x.k.split(' ').forEach(function (w) {
        i++;
        x.c = x.c.concat(expand(relaxed && BARE[w] || w, words[i]));
      });
    });
    return list;
  }

  function words(text, relaxed) {
    return tokens(text, relaxed).reduce(function (a, x) { return a.concat(x.c); }, []);
  }
  function canonical(text, relaxed) { return words(text, relaxed).join(' '); }

  // Toutes les réponses acceptées. La première est la référence.
  function candidates(spec) {
    if (!spec.parts) return [spec.en].concat(spec.alts || []);
    return spec.parts.reduce(function (list, opts) {
      var next = [];
      list.forEach(function (pre) {
        opts.forEach(function (o) { next.push(pre ? pre + ' ' + o : o); });
      });
      return next;
    }, ['']);
  }

  function reference(spec) {
    return spec.parts ? spec.parts.map(function (p) { return p[0]; }).join(' ') : spec.en;
  }

  // Plus longue sous-suite commune : renvoie les indices gardés de a et de b.
  function lcs(a, b) {
    var n = a.length, m = b.length, i, j, t = [];
    for (i = 0; i <= n; i++) { t.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) {
      t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    }
    var ka = {}, kb = {};
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { ka[i] = true; kb[j] = true; i++; j++; }
      else if (t[i + 1][j] >= t[i][j + 1]) i++;
      else j++;
    }
    return { a: ka, b: kb };
  }

  function distance(a, b) {
    return a.length + b.length - 2 * Object.keys(lcs(a, b).a).length;
  }

  // Marque des lettres d'un mot d'origine, d'après leur position (ponctuation non comptée).
  function markChars(orig, marked, cls) {
    var out = [], pos = 0;
    Array.from(orig).forEach(function (ch) {
      var on = basic(ch) !== '' && marked[pos++];
      var last = out[out.length - 1], c = on ? cls : '';
      if (last && last.cls === c) last.t += ch; else out.push({ t: ch, cls: c });
    });
    return out;
  }

  // Mots d'origine, marqués quand fn(mot, rang) est vrai.
  function markWords(list, cls, fn) {
    var out = [];
    list.forEach(function (x, i) {
      if (i) out.push({ t: ' ', cls: '' });
      out.push({ t: x.t, cls: fn(x, i) ? cls : '' });
    });
    return out;
  }

  // Mots d'origine dont un des mots dépliés n'a pas été gardé par lcs.
  function missing(list, kept) {
    var i = 0;
    return list.map(function (x) {
      return x.c.filter(function () { return !kept[i++]; }).length > 0;
    });
  }

  // Raté : mots manquants dans l'attendu, mots en trop dans la réponse.
  function wrongMarks(answer, cand) {
    var at = tokens(answer, true), ct = tokens(cand);
    if (at.length === 1 && ct.length === 1) {
      var a = Array.from(at[0].k), c = Array.from(ct[0].k), k1 = lcs(c, a);
      return {
        expected: markChars(ct[0].t, c.map(function (_, i) { return !k1.a[i]; }), 'miss'),
        given: markChars(at[0].t, a.map(function (_, i) { return !k1.b[i]; }), 'bad')
      };
    }
    var keep = lcs(words(cand), words(answer, true));
    var miss = missing(ct, keep.a), extra = missing(at, keep.b);
    return {
      expected: markWords(ct, 'miss', function (x, i) { return miss[i]; }),
      given: markWords(at, 'bad', function (x, i) { return extra[i]; })
    };
  }

  // Un piège se teste sur des mots entiers, contractions dépliées.
  function trapped(answer, trap) {
    if (trap.ends) return (' ' + canonical(answer, true)).slice(-canonical(trap.ends).length - 1) === ' ' + canonical(trap.ends);
    var has = (' ' + canonical(answer, true) + ' ').indexOf(' ' + canonical(trap.contains || trap.notContains) + ' ') !== -1;
    return trap.contains ? has : !has;
  }
  function traps(answer, spec) {
    return (spec.traps || []).filter(function (tr) { return trapped(answer, tr); }).map(function (tr) { return tr.message; });
  }

  // Mot par mot, sur la réponse acceptée la plus proche : [{ k, ok }], contractions dépliées.
  function wordResults(answer, cand) {
    var cw = words(cand), keep = lcs(cw, words(answer, true));
    return cw.map(function (k, i) { return { k: k, ok: !!keep.a[i] }; });
  }

  // Mots qui prennent toujours une majuscule (I, French, Monday…), tapés en minuscules. Une remarque, pas une faute.
  function capitals(answer, cand) {
    var typed = {}, out = [], start = true;
    tokens(answer).forEach(function (x) { typed[x.k] = typed[x.k] || /^[^A-Za-z]*[A-Z]/.test(x.t); });
    tokens(cand).forEach(function (x) {
      var word = x.t.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
      if (/^[A-Z]/.test(word) && (!start || /^I(?![a-z])/.test(word)) && typed[x.k] === false && out.indexOf(word) === -1) out.push(word);
      start = /[.!?…]["”]?$/.test(x.t);
    });
    return out;
  }

  function flat(s) { return basic(s).replace(/'/g, ''); }

  /*
    Résultat :
      ok        : true si accepté
      level     : 'exact' | 'small' | 'wrong'
      variant   : accepté via une variante (et non la référence)
      apostrophe : petite faute relevée
      long      : juste, mais I am au lieu de I’m (ou l'inverse)
      capitals  : mots qui demandaient une majuscule
      reference : la réponse de référence
      matched   : la réponse acceptée la plus proche
      expected  : segments [{t, cls}] à afficher pour la réponse attendue
      given     : segments pour la réponse donnée (si raté)
      messages  : explications des erreurs fréquentes
  */
  function check(answer, spec) {
    var ref = reference(spec), cands = candidates(spec);
    var res = { ok: false, level: 'wrong', variant: false, apostrophe: false, long: false, capitals: [],
                reference: ref, matched: ref, expected: [{ t: ref, cls: '' }], given: [], messages: [] };
    if (!basic(answer)) return res;

    // Mot seul : « the water », « to work » sont justes aussi.
    var forms = [answer], bare = spec.parts ? null : answer.replace(/^\s*(?:the|an?|to)\s+(?=\S)/i, '');
    if (bare && bare !== answer) forms.push(bare);

    function accept(cand, form, small) {
      res.ok = true; res.matched = cand; res.variant = cand !== ref;
      res.level = small ? 'small' : 'exact';
      res.apostrophe = small;
      res.long = !small && tokens(form).length !== tokens(cand).length && /['’]/.test(form + cand);
      res.capitals = capitals(form, cand);
      var typed = tokens(form).map(function (x) { return x.k; });
      res.expected = markWords(tokens(cand), 'acc', function (x) { return small && x.k.indexOf("'") !== -1 && typed.indexOf(x.k) === -1; });
      return res;
    }

    var i, f, form;
    for (f = 0; f < forms.length; f++) for (i = 0; i < cands.length; i++) {
      if (canonical(forms[f]) === canonical(cands[i])) return accept(cands[i], forms[f], false);
    }
    for (f = 0; f < forms.length; f++) for (i = 0; i < cands.length; i++) {
      form = forms[f];
      if (canonical(form, true) === canonical(cands[i]) || flat(form) === flat(cands[i])) return accept(cands[i], form, true);
    }

    // Raté : comparer avec la réponse acceptée la plus proche.
    var best = ref, bestD = Infinity, one = words(answer, true).length === 1;
    cands.forEach(function (c) {
      var d = one ? distance(Array.from(canonical(answer, true)), Array.from(canonical(c))) : distance(words(answer, true), words(c));
      if (d < bestD) { bestD = d; best = c; }
    });
    res.matched = best;
    var m = wrongMarks(bare || answer, best);
    res.expected = m.expected;
    res.given = m.given;
    res.messages = traps(answer, spec);
    return res;
  }

  var api = { basic: basic, tokens: tokens, words: words, canonical: canonical, trapped: trapped,
              candidates: candidates, reference: reference, check: check, wordResults: wordResults };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Compare = api;
})(this);
