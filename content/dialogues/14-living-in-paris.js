/* Dialogue 14. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-14',
  number: 14,
  title: 'Big city, small island',
  titleFr: 'Grande ville, petite île',
  characters: {
    L: { en: 'Lucy', fr: 'une voyageuse' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'hom-1', speaker: 'L',
      parts: [['What’s it like living in Paris?', 'What’s it like to live in Paris?', 'What is living in Paris like?']],
      fr: 'C’est comment, de vivre à Paris ?',
      lit: 'Quoi est-ce comme, vivant à Paris ?',
      traps: [
        { contains: 'how is it', message: 'Pour demander une description : **What’s it like?**' },
        { contains: 'how it is', message: 'Pour demander une description : **What’s it like?**' }
      ] },
    { id: 'hom-2', speaker: 'C',
      parts: [['It’s more expensive than here,'], ['but I like my neighbourhood.', 'but I really like my neighbourhood.', 'but I like my area.', 'but I like my district.']],
      fr: 'C’est plus cher qu’ici, mais j’aime bien mon quartier.',
      traps: [
        { contains: 'expensive that', message: '« plus… que » = more… **than**, pas « that ».' },
        { contains: 'as here', message: '« plus… que » = more… **than**.' },
        { contains: 'quarter', message: 'Faux ami : *quarter* = un quart. Un quartier : **neighbourhood**.' }
      ] },
    { id: 'hom-3', speaker: 'L',
      parts: [['I used to live in a big city, too.', 'I also used to live in a big city.', 'I used to live in a big city as well.']],
      fr: 'Moi aussi, avant, j’habitais dans une grande ville.',
      lit: 'J’avais-l’habitude-de vivre dans une grande ville, aussi.',
      traps: [
        { contains: 'am used to', message: '*I’m used to* = je suis habitué à. « Avant, j’habitais » = **I used to** live.' },
        { contains: 'used to living', message: 'Une habitude d’avant : used to + forme de base, **used to live**.' },
        { contains: 'was living', message: 'Une situation d’avant, finie : **I used to live**.' },
        { contains: 'before', message: '« avant » est déjà dans **used to** : I **used to** live…' }
      ] },
    { id: 'hom-4', speaker: 'C',
      parts: [['Why did you leave?']],
      fr: 'Pourquoi es-tu partie ?',
      traps: [
        { contains: 'did you left', message: 'Le passé est déjà dans **did** : did you **leave**?' },
        { contains: 'why you', message: 'La question garde **did** : why **did** you leave?' },
        { contains: 'are you left', message: 'Le passé anglais ne se fait pas avec « be » : why **did you leave**?' }
      ] },
    { id: 'hom-5', speaker: 'L',
      parts: [['It was too noisy,', 'It was too loud,'], ['and I was always tired.', 'and I was tired all the time.']],
      fr: 'C’était trop bruyant, et j’étais toujours fatiguée.',
      traps: [
        { contains: 'too much', message: 'Devant un adjectif, « trop » = **too** : **too noisy**. « too much » va avec un nom.' },
        { contains: 'still', message: '« toujours » (tout le temps) = **always** ; *still* = encore.' },
        { contains: 'was tired always', message: '**always** se place juste après **was** : I was **always** tired.' }
      ] },
    { id: 'hom-6', speaker: 'C',
      parts: [['Here, the seagulls are noisier than the cars!', 'Here, the seagulls are louder than the cars!', 'Here, seagulls are noisier than cars!', 'Here, the seagulls are more noisy than the cars!', 'The seagulls are noisier than the cars here!', 'Here, the gulls are noisier than the cars!']],
      fr: 'Ici, les mouettes sont plus bruyantes que les voitures !',
      traps: [
        { contains: 'more noisier', message: 'Une seule marque : **noisier**, sans « more ».' },
        { contains: 'that', message: '« plus… que » = … **than**, pas « that ».' }
      ] }
  ],
  transforms: [
    { id: 'hom-t1', from: 'hom-1', swap: ['in Paris', 'on the island'], uses: 'hom-1',
      fr: 'C’est comment, de vivre **sur l’île** ?',
      parts: [['What’s it like living on the island?', 'What’s it like to live on the island?', 'What is living on the island like?']],
      traps: [{ contains: 'how is it', message: 'Pour demander une description : **What’s it like?**' }] },
    { id: 'hom-t2', from: 'hom-2', swap: ['more expensive', 'noisier'], uses: 'hom-6',
      fr: 'C’est plus **bruyant** qu’ici, mais j’aime bien mon quartier.',
      parts: [['It’s noisier than here,', 'It’s louder than here,', 'It’s more noisy than here,'], ['but I like my neighbourhood.', 'but I really like my neighbourhood.', 'but I like my area.', 'but I like my district.']],
      traps: [{ contains: 'that here', message: '« plus… que » = … **than**.' }] },
    { id: 'hom-t3', from: 'hom-5', swap: ['noisy', 'expensive'], uses: 'hom-2',
      fr: 'C’était trop **cher**, et j’étais toujours fatiguée.',
      parts: [['It was too expensive,'], ['and I was always tired.', 'and I was tired all the time.']],
      traps: [{ contains: 'too much', message: 'Devant un adjectif, « trop » = **too** : **too expensive**.' }] },
    { id: 'hom-t4', from: 'hom-5', swap: ['tired', 'on holiday'], uses: 'knw-4',
      fr: 'C’était trop bruyant, et j’étais toujours **en vacances**.',
      parts: [['It was too noisy,', 'It was too loud,'], ['and I was always on holiday.', 'and I was on holiday all the time.', 'and I was always on vacation.']],
      traps: [{ contains: 'in holiday', message: '« en vacances » = **on** holiday.' }] }
  ],
  notes: [
    'Comparer : un adjectif court prend **-er** (noisy → **noisier**, big → **bigger**), un long prend **more** (**more expensive**). « Que » = **than**.',
    '**I used to live** = avant, j’habitais (et c’est fini). À ne pas confondre avec *I’m used to living* = j’ai l’habitude d’habiter.',
    '**What’s it like?** = c’est comment ? On décrit. *How is it?* demande plutôt si ça va.',
    '**too** + adjectif (**too noisy**), **too much** + nom (*too much noise*), **too many** + pluriel (*too many cars*).',
    '**always** = toujours (tout le temps) ; **still** = toujours (encore maintenant).',
    '**neighbour** (voisin) + -hood = **neighbourhood**, le quartier. Les Américains écrivent *neighborhood*.'
  ]
});
