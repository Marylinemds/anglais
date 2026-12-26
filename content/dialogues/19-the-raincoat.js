/* Dialogue 19. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-19',
  number: 19,
  title: 'The raincoat',
  titleFr: 'L’imperméable',
  characters: {
    C: { en: 'Claire', fr: 'une Française' },
    A: { en: 'Assistant', fr: 'la vendeuse' }
  },
  lines: [
    { id: 'sho-1', speaker: 'C',
      parts: [['I’m looking for a raincoat.', 'I’m looking for a waterproof jacket.']],
      fr: 'Je cherche un imperméable.',
      traps: [
        { contains: 'search', message: '« chercher » quelque chose = **look for** : I’m **looking for**…' },
        { contains: 'looking a', message: '« chercher » = look **for** : looking **for** a raincoat.' },
        { contains: 'i look for', message: 'En ce moment : I**’m looking** for.' }
      ] },
    { id: 'sho-2', speaker: 'A',
      parts: [['What size are you?', 'What size do you take?', 'What size do you wear?', 'What’s your size?', 'Which size are you?']],
      fr: 'Vous faites quelle taille ?',
      lit: 'Quelle taille êtes-vous ?',
      traps: [
        { contains: 'you make', message: '« faire du 38 » = **be** a 38 : What size **are you**?' },
        { contains: 'you do', message: '« faire du 38 » = **be** a 38 : What size **are you**?' },
        { contains: 'size you are', message: 'Dans une question, on inverse : What size **are you**?' }
      ] },
    { id: 'sho-3', speaker: 'C',
      parts: [['Medium, I think.', 'A medium, I think.', 'I think medium.'], ['Can I try this one on?', 'Can I try this on?', 'May I try this one on?', 'Could I try this one on?', 'Can I try on this one?']],
      fr: 'Du M, je crois. Je peux essayer celui-ci ?',
      traps: [
        { contains: 'i believe', message: '« je crois » (une supposition) = **I think**.' },
        { notContains: 'on', message: 'Essayer un vêtement = try **on** : Can I try this one **on**?' },
        { contains: 'can i to', message: 'Après **can**, pas de « to » : Can I **try**…' }
      ] },
    { id: 'sho-4', speaker: 'A',
      parts: [['The fitting rooms are', 'The changing rooms are'], ['at the back, on the right.', 'in the back, on the right.', 'at the back on the right-hand side.']],
      fr: 'Les cabines sont au fond, à droite.',
      traps: [
        { contains: 'cabins', message: 'Faux ami : *cabin* = une cabane. Cabine d’essayage : **fitting room**.' },
        { contains: 'at the bottom', message: '« au fond » d’un magasin = **at the back**.' },
        { contains: 'at right', message: '« à droite » = **on the** right.' }
      ] },
    { id: 'sho-5', speaker: 'C',
      parts: [['It’s too big.', 'It’s too large.'], ['Do you have a smaller one?', 'Have you got a smaller one?', 'Do you have one in a smaller size?', 'Do you have a smaller size?']],
      fr: 'Il est trop grand. Vous en avez un plus petit ?',
      lit: 'Il est trop grand. Avez-vous un plus petit un ?',
      traps: [
        { contains: 'he is', message: 'Un vêtement est une chose : **it’s** too big.' },
        { contains: 'more small', message: 'Adjectif court : small → **smaller**.' },
        { ends: 'smaller', message: '**one** remplace le nom : a smaller **one**.' },
        { contains: 'littler', message: 'Pour une taille : **smaller**.' }
      ] },
    { id: 'sho-6', speaker: 'A',
      parts: [['Yes, and it’s the last one!', 'Yes, and this is the last one!', 'Yes, and that’s the last one!']],
      fr: 'Oui, et c’est le dernier !',
      traps: [
        { contains: 'latest', message: '*latest* = le plus récent. Le dernier qui reste : the **last** one.' },
        { notContains: 'one', message: '**one** remplace le nom : the last **one**.' }
      ] }
  ],
  transforms: [
    { id: 'sho-t1', from: 'sho-1', swap: ['raincoat', 'job'], uses: 'wor-5',
      fr: 'Je cherche **un travail**.',
      parts: [['I’m looking for a job.']],
      traps: [{ contains: 'a work', message: 'Un travail, un emploi = **a job**.' }, { contains: 'search', message: '« chercher » = **look for**.' }] },
    { id: 'sho-t2', from: 'sho-5', swap: ['big', 'expensive'], uses: 'hom-2',
      fr: 'Il est trop **cher**. Vous en avez un plus petit ?',
      parts: [['It’s too expensive.'], ['Do you have a smaller one?', 'Have you got a smaller one?', 'Do you have one in a smaller size?', 'Do you have a smaller size?']],
      traps: [{ contains: 'too much', message: 'Devant un adjectif : **too** expensive.' }] },
    { id: 'sho-t3', from: 'sho-4', swap: ['right', 'left'], uses: 'sho-4',
      fr: 'Les cabines sont au fond, à **gauche**.',
      parts: [['The fitting rooms are', 'The changing rooms are'], ['at the back, on the left.', 'in the back, on the left.', 'at the back on the left-hand side.']],
      traps: [{ contains: 'at left', message: '« à gauche » = **on the** left.' }] }
  ],
  notes: [
    'Le verbe change de sens avec le petit mot qui le suit : **look for** (chercher), **look at** (regarder), **look after** (s’occuper de).',
    '**try on** = essayer un vêtement. Le vêtement peut se glisser au milieu : try **this one** on.',
    '**one** évite de répéter le nom : this **one** (celui-ci), a smaller **one** (un plus petit), the last **one** (le dernier).',
    '**What size are you?** On *est* une taille : I’m a medium.',
    'rain (pluie) + coat (manteau) = **raincoat**. L’anglais colle volontiers deux noms : le second est le principal.',
    'Les tailles changent : un 38 français est un **10** au Royaume-Uni.'
  ]
});
