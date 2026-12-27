/*
  Liste de tous les textes anglais que l'application fait entendre, lue dans les leçons.
  Utilisée par tools/make-audio.py (pour générer) et tests/run.js (pour vérifier que rien ne manque).
  { lines: répliques et phrases transformées, words: mots de la collection (leur phonétique est gardée aussi) }
*/
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var C = require('../js/compare.js'), W = require('../js/words.js');
var root = path.join(__dirname, '..');

function load() {
  var box = { window: {} };
  vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.join(root, 'content/index.js'), 'utf8'), box);
  box.ANGLAIS = box.window.ANGLAIS;
  box.ANGLAIS.files.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), box); });
  return box.ANGLAIS;
}

function texts(G) {
  var out = { lines: [], words: [] };
  function put(list, t) { if (t && list.indexOf(t) === -1) list.push(t); }
  Object.keys(G.lessons).forEach(function (id) {
    var l = G.lessons[id];
    l.lines.concat(l.transforms || []).forEach(function (x) { put(out.lines, C.reference(x)); });
  });
  Object.keys(G.words).forEach(function (id) { G.words[id].forEach(function (w) { put(out.words, w.en); put(out.words, w.seen); }); });
  // Chaque mot qu'on peut toucher dans une réplique, sous sa forme exacte (« haven’t », et pas seulement « have »).
  var X = W.build(G), have = {};
  out.words.forEach(function (t) { have[C.basic(t)] = true; });
  Object.keys(G.lessons).forEach(function (id) {
    (G.lessons[id].lines || []).forEach(function (x) {
      W.readText(X, C.reference(x), {}, G.names).forEach(function (u) {
        if (have[C.basic(u.word)]) return;
        have[C.basic(u.word)] = true;
        put(out.words, W.sayForm(u.word, u.name));
      });
    });
  });
  return out;
}

module.exports = { load: load, texts: texts };
if (require.main === module) process.stdout.write(JSON.stringify(texts(load())));
