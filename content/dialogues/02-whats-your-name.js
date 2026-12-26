/* Dialogue 2. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-2',
  number: 2,
  title: 'What’s your name?',
  titleFr: 'Comment tu t’appelles ?',
  characters: {
    T: { en: 'Tom', fr: 'le serveur' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'nam-1', speaker: 'T',
      parts: [['Hello!', 'Good morning!', 'Hi!'], ['What’s your name?']],
      fr: 'Bonjour ! Comment tu t’appelles ?',
      lit: 'Bonjour ! Quel est ton nom ?',
      traps: [
        { contains: 'how', message: 'On demande le nom avec **what** : **What’s** your name?' },
        { contains: 'you call', message: '« s’appeler » ne se traduit pas mot à mot : What’s your **name**?' }
      ] },
    { id: 'nam-2', speaker: 'C',
      parts: [['My name’s Claire.', 'I’m Claire.', 'I’m called Claire.'], ['And you?', 'What about you?', 'And yours?', 'What’s yours?']],
      fr: 'Je m’appelle Claire. Et toi ?',
      lit: 'Mon nom est Claire. Et toi ?',
      traps: [
        { contains: 'i call', message: '« Je m’appelle » se dit « mon nom est » : **My name’s** Claire.' },
        { contains: 'i am call', message: '« Je m’appelle » se dit « mon nom est » : **My name’s** Claire.' }
      ] },
    { id: 'nam-3', speaker: 'T',
      parts: [['I’m Tom.', 'My name’s Tom.'], ['Nice to meet you!', 'Pleased to meet you!', 'It’s nice to meet you!']],
      fr: 'Moi, c’est Tom. Enchanté !',
      lit: 'Je suis Tom. Agréable de te rencontrer !',
      traps: [
        { contains: 'enchanted', message: 'Faux ami : *enchanted* = ensorcelé. On dit **Nice to meet you!**' },
        { contains: 'me it', message: '« Moi, c’est… » se dit simplement **I’m**…' }
      ] },
    { id: 'nam-4', speaker: 'C',
      parts: [['Nice to meet you too!', 'You too!', 'Pleased to meet you too!'], ['Are you from here?']],
      fr: 'Enchantée, moi aussi ! Tu es d’ici ?',
      lit: 'Agréable de te rencontrer aussi ! Es-tu de ici ?',
      traps: [
        { contains: 'you are from here', message: 'Pour poser une question, on inverse : **Are you** from here?' },
        { contains: 'me too', message: 'Ici, **Nice to meet you too!** « Me too » répondrait « moi aussi, je suis content ».' }
      ] },
    { id: 'nam-5', speaker: 'T',
      parts: [['Yes, I’m from the island.'], ['Are you a tourist?']],
      fr: 'Oui, je suis de l’île. Tu es touriste ?',
      lit: 'Oui, je suis de l’île. Es-tu un touriste ?',
      traps: [
        { contains: 'are you tourist', message: 'Il faut l’article : are you **a** tourist?' },
        { contains: 'you are a tourist', message: 'Pour poser une question, on inverse : **Are you** a tourist?' },
        { contains: 'of the island', message: 'L’origine se dit avec **from** : **from** the island.' }
      ] },
    { id: 'nam-6', speaker: 'C',
      parts: [['No, I’m not a tourist.'], ['I’m a friend!']],
      fr: 'Non, je ne suis pas touriste. Je suis une amie !',
      traps: [
        { contains: 'not tourist', message: 'Il faut l’article : I’m not **a** tourist.' },
        { contains: 'am friend', message: 'Il faut l’article : I’m **a** friend.' },
        { notContains: 'not', message: 'La négation se dit **not**, après le verbe : I’m **not**.' }
      ] }
  ],
  transforms: [
    { id: 'nam-t1', from: 'nam-3', swap: ['Tom', 'Claire'], uses: 'nam-2',
      fr: 'Moi, c’est **Claire**. Enchantée !',
      parts: [['I’m Claire.', 'My name’s Claire.'], ['Nice to meet you!', 'Pleased to meet you!', 'It’s nice to meet you!']] },
    { id: 'nam-t2', from: 'nam-5', swap: ['tourist', 'friend'], uses: 'nam-6',
      fr: 'Oui, je suis de l’île. Tu es **une amie** ?',
      parts: [['Yes, I’m from the island.'], ['Are you a friend?']],
      traps: [{ contains: 'are you friend', message: 'Il faut l’article : are you **a** friend?' }] },
    { id: 'nam-t3', from: 'nam-4', swap: ['here', 'the island'], uses: 'nam-5',
      fr: 'Enchantée, moi aussi ! Tu es de **l’île** ?',
      parts: [['Nice to meet you too!', 'You too!', 'Pleased to meet you too!'], ['Are you from the island?']],
      traps: [{ contains: 'you are from', message: 'Pour poser une question, on inverse : **Are you** from the island?' }] },
    { id: 'nam-t4', from: 'nam-1', swap: ['your', 'my'], uses: 'nam-2',
      fr: 'Bonjour ! Comment je **m’**appelle ?',
      parts: [['Hello!', 'Good morning!', 'Hi!'], ['What’s my name?']],
      traps: [{ contains: 'your', message: '**your** = ton, ta. Ici, « mon » : What’s **my** name?' }] }
  ],
  notes: [
    '**I’m** = I am, **you’re** = you are, **it’s** = it is, **what’s** = what is. En parlant, on contracte presque toujours. Le **I** (je) prend toujours une majuscule.',
    'Pour poser une question avec « être », on inverse : you are → **are you?**',
    'Pour dire non, on ajoute **not** : I’m → **I’m not**.',
    '**I’m a tourist, I’m a friend** : contrairement au français, il faut toujours **a** devant ce que l’on est.',
    '**friend** = ami ou amie. Rien ne change au féminin.',
    '**from** = de (origine). **too** = aussi, en fin de phrase.',
    '**island** : le *s* ne se prononce pas. On dit [AÏleund].'
  ]
});
