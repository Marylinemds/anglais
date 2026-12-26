/* Dialogue 21. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-21',
  number: 21,
  title: 'The lost phone',
  titleFr: 'Le téléphone perdu',
  characters: {
    C: { en: 'Claire', fr: 'une Française' },
    O: { en: 'Old man', fr: 'un vieux monsieur' }
  },
  lines: [
    { id: 'los-1', speaker: 'C',
      parts: [['I’ve lost my phone.', 'I lost my phone.', 'I’ve lost my mobile.'], ['Can you help me?', 'Could you help me?']],
      fr: 'J’ai perdu mon téléphone. Vous pouvez m’aider ?',
      traps: [
        { contains: 'me help', message: 'Le complément vient après le verbe : help **me**.' },
        { contains: 'loosed', message: 'lose → **lost** : I’ve **lost** my phone.' },
        { contains: 'losed', message: 'lose → **lost** : I’ve **lost** my phone.' },
        { contains: 'you can', message: 'Dans une question, on inverse : **Can you** help me?' }
      ] },
    { id: 'los-2', speaker: 'O',
      parts: [['When did you last use it?', 'When did you use it last?', 'When was the last time you used it?', 'When did you use it for the last time?']],
      fr: 'Quand l’avez-vous utilisé pour la dernière fois ?',
      traps: [
        { contains: 'have you', message: 'Avec **when**, le prétérit : When **did you** last use it?' },
        { contains: 'did you used', message: 'Le passé est déjà dans **did** : did you **use**?' },
        { contains: 'last used', message: 'Le passé est déjà dans **did** : did you last **use** it?' }
      ] },
    { id: 'los-3', speaker: 'C',
      parts: [['I was taking a photo of the lighthouse.', 'I was taking a picture of the lighthouse.', 'I was photographing the lighthouse.']],
      fr: 'J’étais en train de prendre le phare en photo.',
      traps: [
        { contains: 'in train', message: '« être en train de » = **be + -ing** : I **was taking**…' },
        { contains: 'i took', message: '« j’étais en train de » = I **was taking**.' },
        { contains: 'making', message: '« prendre une photo » = **take** a photo.' }
      ] },
    { id: 'los-4', speaker: 'O',
      parts: [['Then go back there.', 'So go back there.', 'Go back there, then.'], ['It’s behind the church, past the bridge.', 'It’s behind the church, after the bridge.', 'It’s behind the church, just past the bridge.']],
      fr: 'Alors, retournez-y. C’est derrière l’église, après le pont.',
      traps: [
        { contains: 'return', message: '« retournez-y » = **go back there**.' },
        { contains: 'behind of', message: '**behind**, sans « of ».' }
      ] },
    { id: 'los-5', speaker: 'C',
      parts: [['Wait…', 'Hold on…', 'Hang on…'], ['it’s in my pocket!']],
      fr: 'Attendez… il est dans ma poche !',
      traps: [
        { contains: 'he is', message: 'Un téléphone est une chose : **it’s** in my pocket.' },
        { contains: 'attend', message: 'Faux ami : *attend* = assister à. Attendre = **wait**.' }
      ] },
    { id: 'los-6', speaker: 'O',
      parts: [['It happens to everyone!', 'It happens to everybody!', 'That happens to everyone!', 'It can happen to anyone!', 'It happens to us all!']],
      fr: 'Ça arrive à tout le monde !',
      traps: [
        { contains: 'arrives', message: '*arrive* = arriver quelque part. Un événement qui arrive : **happen**.' },
        { contains: 'world', message: '« tout le monde » = **everyone**.' },
        { contains: 'it happen', message: 'Avec it, le verbe prend un **-s** : it happen**s**.' }
      ] }
  ],
  transforms: [
    { id: 'los-t1', from: 'los-1', swap: ['phone', 'raincoat'], uses: 'sho-1',
      fr: 'J’ai perdu mon **imperméable**. Vous pouvez m’aider ?',
      parts: [['I’ve lost my raincoat.', 'I lost my raincoat.'], ['Can you help me?', 'Could you help me?']],
      traps: [{ contains: 'me help', message: 'Le complément vient après le verbe : help **me**.' }] },
    { id: 'los-t2', from: 'los-3', swap: ['lighthouse', 'seagulls'], uses: 'hom-6',
      fr: 'J’étais en train de prendre **les mouettes** en photo.',
      parts: [['I was taking a photo of the seagulls.', 'I was taking a picture of the seagulls.', 'I was photographing the seagulls.', 'I was taking a photo of the gulls.']],
      traps: [{ contains: 'i took', message: '« j’étais en train de » = I **was taking**.' }] },
    { id: 'los-t3', from: 'los-4', swap: ['church', 'theatre'], uses: 'wor-5',
      fr: 'Alors, retournez-y. C’est derrière **le théâtre**, après le pont.',
      parts: [['Then go back there.', 'So go back there.', 'Go back there, then.'], ['It’s behind the theatre, past the bridge.', 'It’s behind the theatre, after the bridge.', 'It’s behind the theatre, just past the bridge.']],
      traps: [{ contains: 'behind of', message: '**behind**, sans « of ».' }] }
  ],
  notes: [
    '**I’ve lost my phone** : je l’ai perdu et je ne l’ai toujours pas. Le résultat dure, donc le present perfect.',
    'Avec **when**, toujours le prétérit : When **did** you last use it?',
    '« Être en train de » = **be + -ing** : I **was taking** a photo (passé), I**’m taking** a photo (présent).',
    '**take** a photo : on « prend » une photo, comme en français.',
    'light (lumière) + house (maison) = **lighthouse**, le phare.',
    '**happen** = arriver, se produire. **arrive** = arriver quelque part.',
    '**everyone** se conjugue au singulier, comme « tout le monde » : everyone **is** here.'
  ]
});
