/*
  Dialogue. Chaque réplique est un élément de révision : on voit le français, on retrouve l'anglais.

  « parts » : la réponse découpée en morceaux. Le premier choix de chaque morceau
  est la réponse de référence ; les suivants sont des variantes acceptées.
  Les morceaux se combinent librement. Contractions (I’m / I am), chiffres (3 / three), majuscules et
  orthographe américaine sont déjà acceptés partout (js/compare.js) : ne pas les lister.

  « traps » : erreurs fréquentes, avec une explication. On compare des mots entiers, contractions dépliées.
    contains    : l’erreur est présente si la réponse contient ces mots ;
    notContains : l’erreur est présente si la réponse ne contient pas ces mots ;
    ends        : l’erreur est présente si la réponse finit par ces mots.

  « transforms » (« Je transforme une phrase ») : une réplique connue, avec UN SEUL élément changé.
  N’utiliser que des mots et des formes déjà appris (node tests/run.js le vérifie).
    from : la réplique de départ ;  swap : [élément de départ, nouvel élément] ;
    uses : l’élément de révision qui a appris le nouvel élément ;
    fr   : la consigne, avec l’élément changé en **gras** ;  parts, traps : comme ci-dessus.
  Elles sont proposées dans l’ordre de la liste, et n’entrent pas dans les révisions.
*/
ANGLAIS.addLesson({
  id: 'dlg-1',
  number: 1,
  title: 'At the café',
  titleFr: 'Au café de l’île',
  characters: {
    T: { en: 'Tom', fr: 'le serveur' },
    C: { en: 'Claire', fr: 'une touriste française' }
  },
  lines: [
    { id: 'caf-1', speaker: 'T',
      parts: [['Good morning!', 'Hello!', 'Hi!'], ['What would you like?']],
      fr: 'Bonjour ! Qu’est-ce que vous désirez ?',
      lit: 'Bon matin ! Quoi aimeriez-vous ?',
      traps: [
        { contains: 'what you would', message: 'Dans une question, **would** passe avant **you** : What **would you** like?' }
      ] },
    { id: 'caf-2', speaker: 'C',
      parts: [['A cup of tea, please.'], ['How much is it?', 'How much is that?', 'How much does it cost?']],
      fr: 'Une tasse de thé, s’il vous plaît. C’est combien ?',
      lit: '… Combien est-ce ?',
      traps: [
        { contains: 'how many', message: 'Pour un prix : **how much**. « How many » sert à compter des objets.' },
        { contains: 'how much it is', message: 'Dans une question, le verbe passe devant : How much **is it**?' },
        { contains: 'cup tea', message: 'Il faut **of** : a cup **of** tea.' }
      ] },
    { id: 'caf-3', speaker: 'T',
      parts: [['Two pounds.'], ['And the water is free.']],
      fr: 'Deux livres. Et l’eau est gratuite.',
      traps: [
        { contains: 'two pound', message: 'Au pluriel, on ajoute -s : two pound**s**.' },
        { notContains: 'and', message: 'Le français dit « **Et** l’eau… » : n’oubliez pas **And**.' }
      ] },
    { id: 'caf-4', speaker: 'C',
      parts: [['Then… just water, please!', 'So… just water, please!', 'Then… only water, please!', 'So… only water, please!', 'Just water, then, please!', 'Then… just some water, please!']],
      fr: 'Alors… juste de l’eau, s’il vous plaît !',
      lit: 'Alors… juste eau, s’il vous plaît !',
      traps: [
        { contains: 'of the water', message: '« de l’eau » ne se traduit pas mot à mot : just **water**.' },
        { contains: 'of water', message: '« de l’eau » ne se traduit pas mot à mot : just **water**.' }
      ] },
    { id: 'caf-5', speaker: 'T', stage: 'il rit',
      parts: [['All right, all right!', 'OK, OK!', 'Okay, all right!'], ['The tea is on the house.', 'The tea is free.']],
      fr: 'D’accord, d’accord ! Le thé est offert par la maison.',
      lit: '… Le thé est sur la maison.',
      traps: [
        { contains: 'offered', message: 'L’expression anglaise est **on the house**, mot à mot « sur la maison ».' },
        { contains: 'by the house', message: 'L’expression anglaise est **on the house**, mot à mot « sur la maison ».' }
      ] },
    { id: 'caf-6', speaker: 'C',
      parts: [['Thank you very much!', 'Thanks very much!', 'Thank you so much!', 'Thanks a lot!'],
              ['And… a piece of cake?', 'And… a slice of cake?']],
      fr: 'Merci beaucoup ! Et… une part de gâteau ?',
      traps: [
        { contains: 'a part', message: 'Une part de gâteau : **a piece** of cake.' }
      ] }
  ],
  transforms: [
    { id: 'caf-t1', from: 'caf-3', swap: ['water', 'tea'], uses: 'caf-5',
      fr: 'Deux livres. Et **le thé** est gratuit.',
      parts: [['Two pounds.'], ['And the tea is free.']],
      traps: [{ notContains: 'and', message: 'Le français dit « **Et** le thé… » : n’oubliez pas **And**.' }] },
    { id: 'caf-t2', from: 'caf-4', swap: ['water', 'tea'], uses: 'caf-2',
      fr: 'Alors… juste **du thé**, s’il vous plaît !',
      parts: [['Then… just tea, please!', 'So… just tea, please!', 'Then… only tea, please!', 'So… only tea, please!', 'Just tea, then, please!', 'Then… just some tea, please!']],
      traps: [{ contains: 'the tea', message: '« du thé » se dit sans article : just **tea**.' }] },
    { id: 'caf-t3', from: 'caf-2', swap: ['cup of tea', 'piece of cake'], uses: 'caf-6',
      fr: '**Une part de gâteau**, s’il vous plaît. C’est combien ?',
      parts: [['A piece of cake, please.', 'A slice of cake, please.'], ['How much is it?', 'How much is that?', 'How much does it cost?']],
      traps: [{ contains: 'how many', message: 'Pour un prix : **how much**.' }] },
    { id: 'caf-t4', from: 'caf-5', swap: ['tea', 'water'], uses: 'caf-3',
      fr: 'D’accord, d’accord ! **L’eau** est offerte par la maison.',
      parts: [['All right, all right!', 'OK, OK!', 'Okay, all right!'], ['The water is on the house.', 'The water is free.']] }
  ],
  notes: [
    '**Good morning** = bonjour, jusqu’à midi. L’après-midi : **good afternoon**. Le soir : **good evening**. **Hello** marche à toute heure. *Good night* sert seulement à dire « bonne nuit ».',
    '**What would you like?** mot à mot « qu’aimeriez-vous ? ». **You** veut dire « tu » et « vous » : pas besoin de choisir.',
    '**How much?** = combien (prix, quantité). **How many?** = combien, quand on compte des objets.',
    'Pas de masculin ni de féminin : **the** = le, la, les ; **a** = un, une. Et l’adjectif ne change jamais : **free** = gratuit, gratuite, gratuits.',
    '« De l’eau, du thé » : l’anglais ne met rien. **Just water** = juste de l’eau.',
    '**On the house** = offert par la maison. **Free** veut dire « gratuit », et aussi « libre ».',
    '**Thank you** : le *th* se dit la langue entre les dents, en soufflant.'
  ]
});
