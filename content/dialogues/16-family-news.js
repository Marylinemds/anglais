/* Dialogue 16. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-16',
  number: 16,
  title: 'Family news',
  titleFr: 'Des nouvelles de la famille',
  characters: {
    B: { en: 'Mrs Brown', fr: 'la mère de Tom et d’Emma' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'new-1', speaker: 'B',
      parts: [['Emma is getting married in September!', 'Emma’s getting married in September!', 'Emma is going to get married in September!']],
      fr: 'Emma se marie en septembre !',
      traps: [
        { contains: 'marries', message: '« se marier » = **get married** : Emma is **getting married**.' },
        { contains: 'is marrying', message: '« se marier » (sans dire avec qui) = **get married**.' },
        { contains: 'herself', message: '« se » ne se traduit pas : Emma is **getting married**.' }
      ] },
    { id: 'new-2', speaker: 'C',
      parts: [['That’s wonderful!', 'How wonderful!', 'It’s wonderful!', 'Wonderful!'], ['Who’s she marrying?', 'Who is she getting married to?', 'Who is she going to marry?']],
      fr: 'C’est merveilleux ! Avec qui se marie-t-elle ?',
      lit: '… Qui épouse-t-elle ?',
      traps: [
        { contains: 'with who', message: '*marry* se construit sans « with » : **Who’s she marrying?**' },
        { contains: 'marrying with', message: '*marry* se construit sans « with » : **Who’s she marrying?**' },
        { contains: 'married with', message: '« marié avec » = married **to**.' }
      ] },
    { id: 'new-3', speaker: 'B',
      parts: [['A man she met at the hospital.', 'A man that she met at the hospital.', 'A man who she met at the hospital.', 'A man whom she met at the hospital.', 'A man she met in the hospital.', 'A man she met in hospital.']],
      fr: 'Un homme qu’elle a rencontré à l’hôpital.',
      traps: [
        { contains: 'has met', message: 'L’action est finie : elle l’a rencontré = she **met**.' },
        { contains: 'which', message: 'Pour une personne : **who**, **that**… ou rien du tout.' },
        { contains: 'encountered', message: '« rencontrer » = **meet** (passé : **met**).' }
      ] },
    { id: 'new-4', speaker: 'C',
      parts: [['Is he a doctor as well?', 'Is he a doctor too?', 'Is he also a doctor?']],
      fr: 'Il est médecin, lui aussi ?',
      traps: [
        { contains: 'he is a doctor', message: 'Dans une question, on inverse : **Is he** a doctor?' },
        { contains: 'he doctor', message: 'Devant un métier, il faut **a** : **a** doctor.' }
      ] },
    { id: 'new-5', speaker: 'B',
      parts: [['No, he was her patient.'], ['He had broken his leg.', 'He broke his leg.']],
      fr: 'Non, c’était son patient. Il s’était cassé la jambe.',
      traps: [
        { contains: 'the leg', message: 'Une partie du corps prend un possessif : **his** leg.' },
        { contains: 'his patient', message: 'Le patient d’Emma, une femme : **her** patient. L’anglais regarde le possesseur.' },
        { contains: 'her leg', message: 'La jambe de l’homme : **his** leg.' },
        { contains: 'it was', message: '« c’était » pour une personne connue : **he** was her patient.' }
      ] },
    { id: 'new-6', speaker: 'C',
      parts: [['What a lovely story!', 'What a beautiful story!', 'What a nice story!', 'Such a lovely story!'], ['Am I invited?']],
      fr: 'Quelle belle histoire ! Je suis invitée ?',
      traps: [
        { contains: 'what lovely', message: 'Il faut **a** : What **a** lovely story!' },
        { contains: 'what beautiful', message: 'Il faut **a** : What **a** beautiful story!' },
        { contains: 'which', message: '« Quelle… ! » (exclamation) = **What a**… !' },
        { contains: 'history', message: '*history* = l’Histoire. Une histoire qu’on raconte : **a story**.' },
        { contains: 'i am invited', message: 'Dans une question, on inverse : **Am I** invited?' }
      ] }
  ],
  transforms: [
    { id: 'new-t1', from: 'new-1', swap: ['September', 'August'], uses: 'knw-4',
      fr: 'Emma se marie en **août** !',
      parts: [['Emma is getting married in August!', 'Emma’s getting married in August!', 'Emma is going to get married in August!']],
      traps: [{ contains: 'is marrying', message: '« se marier » (sans dire avec qui) = **get married**.' }] },
    { id: 'new-t2', from: 'new-4', swap: ['doctor', 'waiter'], uses: 'new-4',
      fr: 'Il est **serveur**, lui aussi ?',
      parts: [['Is he a waiter as well?', 'Is he a waiter too?', 'Is he also a waiter?']],
      traps: [{ contains: 'he waiter', message: 'Devant un métier, il faut **a** : **a** waiter.' }] },
    { id: 'new-t3', from: 'new-5', swap: ['leg', 'window'], uses: 'mis-6',
      fr: 'Non, c’était son patient. Il avait cassé **sa fenêtre**.',
      parts: [['No, he was her patient.'], ['He had broken his window.', 'He broke his window.']],
      traps: [{ contains: 'his patient', message: 'Le patient d’Emma, une femme : **her** patient.' }] },
    { id: 'new-t4', from: 'new-6', swap: ['story', 'trip'], uses: 'bac-3',
      fr: 'Quel beau **voyage** ! Je suis invitée ?',
      parts: [['What a lovely trip!', 'What a beautiful trip!', 'What a nice trip!', 'What a lovely journey!', 'What a beautiful journey!'], ['Am I invited?']],
      traps: [{ contains: 'what lovely', message: 'Il faut **a** : What **a** lovely trip!' }] }
  ],
  notes: [
    '**get** + adjectif = devenir, « se… » : get **married** (se marier), get **tired** (se fatiguer), get **lost** (se perdre).',
    '**his** ou **her** ? L’anglais regarde le possesseur, pas l’objet : le patient d’Emma = **her** patient ; la jambe de l’homme = **his** leg.',
    'Le corps prend un possessif : *il s’est cassé la jambe* = he broke **his** leg.',
    '**had broken** (plus-que-parfait) : une action avant une autre action passée.',
    'a man **(that)** she met : « que » peut disparaître. À l’oral, il disparaît presque toujours.',
    '**What a** lovely story! Pour s’exclamer, n’oubliez pas **a**.'
  ]
});
