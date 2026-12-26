/*
  Contenu du cours — séparé du code.

  Pour ajouter une leçon :
    1. créer son fichier dans content/dialogues/ (copier un fichier existant comme modèle) ;
    2. ajouter son chemin dans ANGLAIS.files ci-dessous ;
    3. ajouter son id dans « lessons » du bon niveau, à la place voulue ;
    4. ajouter ses mots nouveaux dans content/words.js, et un texte dans content/texts.js ;
    5. générer son audio : voir README.md (node tests/run.js échoue tant qu'un audio manque).
*/
window.ANGLAIS = {
  lessons: {},
  addLesson: function (lesson) { this.lessons[lesson.id] = lesson; },

  // Fichiers de contenu à charger.
  files: [
    'content/dialogues/01-cafe.js',
    'content/dialogues/02-whats-your-name.js',
    'content/dialogues/03-where-are-you-from.js',
    'content/dialogues/04-do-you-speak-english.js',
    'content/dialogues/05-my-family.js',
    'content/dialogues/06-what-do-you-do.js',
    'content/dialogues/07-at-the-pub.js',
    'content/dialogues/08-at-the-market.js',
    'content/dialogues/09-what-time-is-it.js',
    'content/dialogues/10-where-is-the-beach.js',
    'content/dialogues/11-at-the-harbour.js',
    'content/dialogues/12-back-on-the-island.js',
    'content/dialogues/13-have-you-been-here.js',
    'content/dialogues/14-living-in-paris.js',
    'content/dialogues/15-your-english-is-better.js',
    'content/dialogues/16-family-news.js',
    'content/dialogues/17-a-new-job.js',
    'content/dialogues/18-the-wrong-dish.js',
    'content/dialogues/19-the-raincoat.js',
    'content/dialogues/20-making-plans.js',
    'content/dialogues/21-the-lost-phone.js',
    'content/dialogues/22-one-more-night.js',
    'content/words.js',
    'content/texts.js'
  ],

  /*
    Les deux points de départ, un bouton chacun sur le premier écran.
    Commencer au niveau 1 : les deux niveaux, à la suite. Commencer au niveau 2 : seulement le niveau 2.
  */
  levels: [
    { id: 'a1', title: 'Niveau 1 — depuis zéro', button: 'Je pars de zéro',
      about: 'Se présenter, commander, demander son chemin. Puis le niveau 2, à la suite.',
      example: 'A cup of tea, please.',
      lessons: ['dlg-1', 'dlg-2', 'dlg-3', 'dlg-4', 'dlg-5', 'dlg-6', 'dlg-7', 'dlg-8', 'dlg-9', 'dlg-10', 'dlg-11'] },
    { id: 'a2', title: 'Niveau 2 — anglais de l’école, à réveiller', button: 'J’ai fait de l’anglais à l’école',
      about: 'C’est rouillé, mais il en reste. Raconter au passé, comparer, faire des projets.',
      example: 'How long have you been learning English?',
      lessons: ['dlg-12', 'dlg-13', 'dlg-14', 'dlg-15', 'dlg-16', 'dlg-17', 'dlg-18', 'dlg-19', 'dlg-20', 'dlg-21', 'dlg-22'] }
  ],

  // Page « Progrès ». Un objectif devient vert quand chacune de ses répliques
  // a deux rappels réussis à au moins 7 jours d'écart, sans raté après. Un objectif = un seul niveau.
  canDo: [
    { id: 'saluer', text: 'Je sais saluer et remercier', items: ['caf-1', 'caf-6', 'lan-1'] },
    { id: 'commander', text: 'Je sais commander et demander un prix', items: ['caf-2', 'caf-3', 'caf-4'] },
    { id: 'presenter', text: 'Je sais me présenter et dire d’où je viens', items: ['nam-1', 'nam-2', 'nam-3', 'ori-1', 'ori-2'] },
    { id: 'langues', text: 'Je sais dire quelles langues je parle, et que je ne comprends pas', items: ['lan-2', 'lan-4', 'lan-6'] },
    { id: 'famille', text: 'Je sais parler de ma famille', items: ['fam-1', 'fam-2', 'fam-3', 'fam-5'] },
    { id: 'metier', text: 'Je sais parler de mon travail', items: ['job-1', 'job-2', 'job-4'] },
    { id: 'pub', text: 'Je sais commander au pub et demander l’addition', items: ['pub-2', 'pub-4', 'pub-6'] },
    { id: 'marche', text: 'Je sais faire mes courses au marché', items: ['mar-2', 'mar-4'] },
    { id: 'heure', text: 'Je sais demander l’heure et les horaires d’un magasin', items: ['tim-1', 'tim-2', 'tim-3', 'tim-4'] },
    { id: 'chemin', text: 'Je sais demander mon chemin et comprendre la réponse', items: ['dir-1', 'dir-2', 'dir-4', 'dir-5'] },
    { id: 'bateau', text: 'Je sais acheter un billet et demander les horaires', items: ['fer-1', 'fer-3', 'fer-4'] },
    { id: 'passe', text: 'Je sais raconter un voyage au passé', items: ['bac-2', 'bac-3', 'bac-4', 'knw-2'] },
    { id: 'experience', text: 'Je sais demander si quelqu’un a déjà fait quelque chose', items: ['knw-1', 'bac-6'] },
    { id: 'comparer', text: 'Je sais comparer deux endroits et dire comment c’était avant', items: ['hom-2', 'hom-3', 'hom-6', 'mis-1'] },
    { id: 'depuis', text: 'Je sais dire « depuis »', items: ['mis-3', 'mis-4'] },
    { id: 'repeter', text: 'Je sais faire répéter et rapporter ce que j’ai dit', items: ['mis-5', 'mis-6'] },
    { id: 'nouvelles', text: 'Je sais donner des nouvelles de quelqu’un', items: ['new-1', 'new-3', 'new-5'] },
    { id: 'poste', text: 'Je sais parler de mon poste et de mes horaires', items: ['wor-2', 'wor-3', 'wor-4', 'wor-5'] },
    { id: 'probleme', text: 'Je sais régler un problème au restaurant', items: ['res-1', 'res-3', 'res-5'] },
    { id: 'vetement', text: 'Je sais acheter un vêtement', items: ['sho-1', 'sho-3', 'sho-5'] },
    { id: 'projets', text: 'Je sais proposer une sortie et fixer un rendez-vous', items: ['pla-1', 'pla-3', 'pla-4', 'pla-5'] },
    { id: 'aide', text: 'Je sais demander de l’aide et expliquer ce que je faisais', items: ['los-1', 'los-3'] },
    { id: 'conseil', text: 'Je sais donner un conseil avec « si j’étais toi »', items: ['bye-5', 'knw-6'] }
  ]
};
window.ANGLAIS.course = window.ANGLAIS.levels[0].lessons.concat(window.ANGLAIS.levels[1].lessons);
