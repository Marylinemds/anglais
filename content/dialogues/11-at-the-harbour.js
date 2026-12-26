/* Dialogue 11. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-11',
  number: 11,
  title: 'At the harbour',
  titleFr: 'Au port',
  characters: {
    C: { en: 'Claire', fr: 'une Française' },
    K: { en: 'Clerk', fr: 'au guichet' }
  },
  lines: [
    { id: 'fer-1', speaker: 'C',
      parts: [['A ticket to France, please.', 'One ticket to France, please.']],
      fr: 'Un billet pour la France, s’il vous plaît.',
      traps: [
        { contains: 'for france', message: 'La destination se dit avec **to** : a ticket **to** France.' },
        { contains: 'the france', message: 'Pas d’article devant un pays : to **France**.' }
      ] },
    { id: 'fer-2', speaker: 'K',
      parts: [['Single or return?', 'One-way or return?', 'One-way or round trip?', 'A single or a return?', 'Return or single?']],
      fr: 'Aller simple ou aller-retour ?',
      traps: [
        { contains: 'simple', message: 'Un aller simple = a **single**.' }
      ] },
    { id: 'fer-3', speaker: 'C',
      parts: [['Return, please.', 'A return, please.', 'Round trip, please.'], ['What time does the boat leave?', 'When does the boat leave?', 'At what time does the boat leave?', 'What time does the ferry leave?']],
      fr: 'Aller-retour, s’il vous plaît. À quelle heure part le bateau ?',
      lit: 'Retour, s’il vous plaît. Quel temps fait le bateau partir ?',
      traps: [
        { contains: 'boat leaves', message: 'Le -s est déjà dans **does** : what time **does** the boat **leave**?' },
        { contains: 'time leaves', message: 'La question se fait avec **does** : what time **does** the boat leave?' },
        { contains: 'do the boat', message: 'Avec he, she, it : **does**. What time **does** the boat leave?' },
        { contains: 'hour', message: '« À quelle heure » = **what time**.' }
      ] },
    { id: 'fer-4', speaker: 'K',
      parts: [['It leaves at eight o’clock in the morning.', 'It leaves at eight in the morning.', 'It leaves at eight a.m.']],
      fr: 'Il part à huit heures du matin.',
      traps: [
        { contains: 'it leave', message: 'Avec it, le verbe prend un **-s** : it leave**s**.' },
        { contains: 'he leaves', message: 'Un bateau est une chose : **it** leaves.' },
        { contains: 'of the morning', message: '« du matin » = **in** the morning.' }
      ] },
    { id: 'fer-5', speaker: 'C',
      parts: [['And when does it arrive?', 'And what time does it arrive?', 'And when does it get there?']],
      fr: 'Et quand est-ce qu’il arrive ?',
      traps: [
        { contains: 'it arrives', message: 'Le -s est déjà dans **does** : when **does** it **arrive**?' },
        { contains: 'do it', message: 'Avec it : **does**. When **does** it arrive?' }
      ] },
    { id: 'fer-6', speaker: 'K',
      parts: [['In the evening…'], ['if there’s no wind!', 'if there isn’t any wind!']],
      fr: 'Le soir… s’il n’y a pas de vent !',
      traps: [
        { contains: 'it has', message: '« il y a » = **there is** : if **there’s** no wind.' },
        { notContains: 'in the', message: '« le soir » = **in the** evening.' }
      ] }
  ],
  transforms: [
    { id: 'fer-t1', from: 'fer-1', swap: ['France', 'London'], uses: 'fam-5',
      fr: 'Un billet pour **Londres**, s’il vous plaît.',
      parts: [['A ticket to London, please.', 'One ticket to London, please.']],
      traps: [{ contains: 'for london', message: 'La destination se dit avec **to** : a ticket **to** London.' }] },
    { id: 'fer-t2', from: 'fer-3', swap: ['leave', 'arrive'], uses: 'fer-5',
      fr: 'Aller-retour, s’il vous plaît. À quelle heure **arrive** le bateau ?',
      parts: [['Return, please.', 'A return, please.', 'Round trip, please.'], ['What time does the boat arrive?', 'When does the boat arrive?', 'At what time does the boat arrive?', 'What time does the ferry arrive?']],
      traps: [{ contains: 'boat arrives', message: 'Le -s est déjà dans **does** : what time **does** the boat **arrive**?' }] },
    { id: 'fer-t3', from: 'fer-4', swap: ['eight', 'nine'], uses: 'tim-4',
      fr: 'Il part à **neuf** heures du matin.',
      parts: [['It leaves at nine o’clock in the morning.', 'It leaves at nine in the morning.', 'It leaves at nine a.m.']],
      traps: [{ contains: 'it leave', message: 'Avec it, le verbe prend un **-s** : it leave**s**.' }] },
    { id: 'fer-t4', from: 'fer-6', swap: ['evening', 'morning'], uses: 'fer-4',
      fr: '**Le matin**… s’il n’y a pas de vent !',
      parts: [['In the morning…'], ['if there’s no wind!', 'if there isn’t any wind!']] }
  ],
  notes: [
    '**does** = le **do** de he, she, it. Il prend le **-s**, et le verbe le perd : it leave**s** → when **does** it leave?',
    '**to** = vers une destination : a ticket **to** France, I go **to** Paris.',
    '**single** = aller simple, **return** = aller-retour. Aux États-Unis : *one-way*, *round trip*.',
    '**leave** (partir) se dit [lîv], long ; **live** (habiter) se dit [liv], court.',
    '**wind** (le vent) se dit [wind], avec un « i » court.',
    'Vous avez fini le niveau 1. Bravo… ou plutôt : **well done!**'
  ]
});
