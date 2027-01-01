/* Sauvegarde sur l'appareil (localStorage), export et import en fichier JSON. */
(function (root) {
  'use strict';

  var KEY = 'anglais-progression-v1', APP = 'anglais';

  function defaults() {
    return {
      app: APP,
      version: 1,
      start: null,        // point de départ choisi : 'a1' ou 'a2' (voir content/index.js) ; null tant que rien n'est choisi
      onboarded: false,
      items: {},          // id (à écrire) ou id:dire → élément de révision (voir srs.js)
      lessonsDone: {},    // id de leçon → date
      days: {},           // date → { tested, correct } du test à froid
      transforms: {},     // « Je transforme une phrase » : id → [{ d, ok }], premières réponses
      words: {},          // « Mes mots » : id → suivi (voir words.js)
      hard: {},           // mots mal prononcés, à travailler : forme → suivi (voir words.js)
      texts: {},          // textes lus : id → { d, found, of }, dernière lecture
      settings: { rate: 0.85 },
      errors: null,       // erreurs à reprendre au test rapide : id ou id:dire → date (voir srs.js)
      quiz: null,         // test rapide du jour : { day, done, fix, ex }
      lastLesson: null,     // heure (ms) de la dernière leçon finie
      session: null,        // séance du jour en cours (pour reprendre)
      lessonProgress: null  // leçon commencée et pas finie (pour reprendre)
    };
  }

  function merge(data) {
    var d = defaults();
    if (!data || typeof data !== 'object') return d;
    Object.keys(d).forEach(function (k) {
      if (data[k] === undefined) return;
      if (k === 'settings') {
        Object.keys(data[k]).forEach(function (s) { d[k][s] = data[k][s]; });
      } else d[k] = data[k];
    });
    return d;
  }

  function load() {
    try { return merge(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return defaults(); }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function exportFile(state, today) {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'anglais-progression-' + today + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function importFile(file) {
    return file.text().then(function (txt) {
      var data = JSON.parse(txt);
      if (!data || data.app !== APP || data.version !== 1 || typeof data.items !== 'object') {
        throw new Error('Ce fichier n’est pas une sauvegarde de cette application.');
      }
      return merge(data);
    });
  }

  var api = { load: load, save: save, defaults: defaults, merge: merge, exportFile: exportFile, importFile: importFile };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Storage = api;
})(this);
