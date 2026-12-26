/*
  Indices : des aides de plus en plus précises. La réponse reste à écrire en entier.
  Fonctions pures (testées dans tests/run.js).

  Mot : [son], conseil s'il y en a un, mot à trous.
  Phrase : première lettre de chaque mot, première moitié, puis tout sauf le mot le plus long.
*/
(function (root) {
  'use strict';

  var WORD = /[A-Za-zÀ-ÿ]+(?:[’'][A-Za-z]+)*/g;
  // Groupes de lettres qui font souvent un seul son.
  var GROUP = /tch|igh|th|sh|ch|ph|wh|ck|ng|ee|oo|ea|ou|ow|ai|ay|oa|[a-z]|[’']/gi;

  // water → w _ t _ r : une lettre (ou un groupe) sur deux ; un trait par lettre cachée.
  function gaps(text) {
    return text.split(/[ -]/).map(function (word) {
      var n = 0;
      return (word.match(GROUP) || []).map(function (u) {
        if (u === '’' || u === "'") return u;
        return n++ % 2 ? Array.from(u).map(function () { return '_'; }).join(' ') : u;
      }).join(' ');
    }).join('   ');
  }

  /*
    Le son d'un mot en lettres françaises, syllabe accentuée en majuscules : wˈɔːtə → WÔteu.
    La phonétique vient de la voix elle-même (content/audio.js, écrit par tools/make-audio.py).
  */
  var SOUNDS = [   // les plus longs d'abord ; v : voyelle
    ['tʃ', 'tch'], ['dʒ', 'dj'], ['aɪ', 'aï', 1], ['aʊ', 'aw', 1], ['ɔɪ', 'oï', 1], ['əʊ', 'ôw', 1], ['eɪ', 'éï', 1],
    ['eə', 'èeu', 1], ['iə', 'ieu', 1], ['ɪə', 'ieu', 1], ['ʊə', 'oueu', 1], ['iː', 'î', 1], ['uː', 'oû', 1], ['ɔː', 'ô', 1],
    ['ɑː', 'â', 1], ['ɜː', 'eû', 1], ['i', 'i', 1], ['ɪ', 'i', 1], ['ɛ', 'è', 1], ['e', 'è', 1], ['a', 'a', 1], ['æ', 'a', 1], ['ɒ', 'o', 1],
    ['ʊ', 'ou', 1], ['u', 'ou', 1], ['ʌ', 'œ', 1], ['ə', 'eu', 1], ['ɐ', 'eu', 1], ['ɔ', 'o', 1], ['θ', 'th'], ['ð', 'dh'], ['ʃ', 'ch'], ['ʒ', 'j'],
    ['ŋ', 'ng'], ['ɹ', 'r'], ['ɡ', 'g'], ['j', 'y'], ['ɾ', 't'], ['ʔ', 't']
  ];

  function pieces(word) {
    var out = [], accent = false, i = 0;
    while (i < word.length) {
      if (word[i] === 'ˈ') { accent = true; i++; continue; }
      var hit = SOUNDS.filter(function (s) { return word.substr(i, s[0].length) === s[0]; })[0];
      if (hit) {
        out.push({ s: hit[1], v: !!hit[2], a: accent && !!hit[2] });
        if (hit[2]) accent = false;
        i += hit[0].length;
      } else {
        if (/[a-z]/.test(word[i])) out.push({ s: word[i], v: false, a: false });
        i++;
      }
    }
    return out;
  }

  function sound(ipa) {
    return String(ipa || '').split(/\s+/).filter(Boolean).map(function (word) {
      var p = pieces(word), at = p.map(function (x) { return x.a; }).indexOf(true);
      function say(from, to) { return p.map(function (x, i) { return i >= from && i <= to ? x.s.toUpperCase() : x.s; }).join(''); }
      if (at === -1 || p.filter(function (x) { return x.v; }).length < 2) return say(1, 0);
      var first = at;
      while (first && !p[first - 1].v) first--;
      var from = first;
      if (first) {   // au milieu du mot : la dernière consonne, ou deux si elles se disent ensemble (tr, pl, kw…)
        from = Math.max(first, at - 1);
        if (from > first && /^[rlyw]$/.test(p[from].s) && !/^([rlmnyw]|ng)$/.test(p[from - 1].s)) from--;
      }
      return say(from, at);
    }).join(' ');
  }

  // Remplace chaque mot d'une phrase, sans toucher à la ponctuation.
  function each(text, fn) {
    var i = 0;
    return text.replace(WORD, function (w) { return fn(w, i++); });
  }

  function start(text, size) {
    return each(text, function (w) {
      var l = Array.from(w), n = size(l.length);
      return n >= l.length ? w : l.slice(0, n).join('').replace(/[’']$/, '') + '…';
    }).replace(/…[.…]/g, '…');
  }

  function firstLetters(text) { return start(text, function () { return 1; }); }
  function halves(text) { return start(text, function (n) { return n < 3 ? n : Math.ceil(n / 2); }); }

  function oneMissing(text) {
    var longest = -1, max = 0;
    each(text, function (w, i) { if (w.length > max) { max = w.length; longest = i; } return w; });
    return each(text, function (w, i) { return i === longest ? '____' : w; });
  }

  // Aides d'un élément : [{ text, kind }], kind : 'sound', 'tip' ou 'english'.
  function list(spec) {
    if (spec.kind === 'word') {
      var holes = gaps(spec.en);
      return [spec.sound ? { kind: 'sound', text: '[' + spec.sound + ']' } : null,
              spec.tip ? { kind: 'tip', text: spec.tip } : null,
              holes.indexOf('_') !== -1 ? { kind: 'english', text: holes } : null].filter(Boolean);
    }
    return [firstLetters, halves, oneMissing].map(function (f) { return { kind: 'english', text: f(spec.audio) }; });
  }

  // Défi « dire » : seulement la première lettre.
  function first(spec) {
    return [{ kind: 'english', text: spec.audio.match(WORD)[0][0] + '…' }];
  }

  var api = { sound: sound, gaps: gaps, firstLetters: firstLetters, halves: halves, oneMissing: oneMissing, list: list, first: first };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Hints = api;
})(this);
