/* Dialogue 15. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-15',
  number: 15,
  title: 'Your English is much better!',
  titleFr: 'Votre anglais est bien meilleur !',
  characters: {
    B: { en: 'Mrs Brown', fr: 'la mère de Tom' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'mis-1', speaker: 'B',
      parts: [['Your English is much better than last year!', 'Your English is a lot better than last year!', 'Your English is far better than last year!', 'Your English is so much better than last year!']],
      fr: 'Votre anglais est bien meilleur que l’an dernier !',
      traps: [
        { contains: 'more good', message: 'Comparatif irrégulier : good → **better**.' },
        { contains: 'more better', message: 'Une seule marque : **better**, sans « more ».' },
        { contains: 'very better', message: 'Pour renforcer un comparatif : **much** better.' },
        { contains: 'the last year', message: 'Pas d’article : **last year**.' }
      ] },
    { id: 'mis-2', speaker: 'C',
      parts: [['Thank you, but I still make a lot of mistakes.', 'Thanks, but I still make a lot of mistakes.', 'Thank you, but I still make lots of mistakes.', 'Thanks, but I still make lots of mistakes.', 'Thank you, but I still make many mistakes.']],
      fr: 'Merci, mais je fais encore beaucoup de fautes.',
      traps: [
        { contains: 'do', message: '« faire une faute » = **make** a mistake.' },
        { contains: 'again', message: '« encore » (toujours maintenant) = **still**. *again* = de nouveau.' },
        { contains: 'faults', message: 'Une faute de langue : **a mistake**.' },
        { contains: 'make still', message: '**still** se place avant le verbe : I **still** make.' }
      ] },
    { id: 'mis-3', speaker: 'B',
      parts: [['How long have you been learning English?', 'How long have you been studying English?', 'How long have you been learning English for?', 'For how long have you been learning English?']],
      fr: 'Depuis combien de temps apprenez-vous l’anglais ?',
      lit: 'Combien longtemps avez-vous été apprenant anglais ?',
      traps: [
        { contains: 'since', message: '« Depuis combien de temps » = **How long**, sans « since ».' },
        { contains: 'do you learn', message: 'L’action a commencé avant et continue : **have you been learning**.' },
        { contains: 'are you learning', message: 'L’action a commencé avant et continue : **have you been learning**.' }
      ] },
    { id: 'mis-4', speaker: 'C',
      parts: [['I’ve been learning it for two years.', 'I’ve been studying it for two years.', 'I have been learning English for two years.', 'I’ve learnt it for two years.', 'For two years.']],
      fr: 'Je l’apprends depuis deux ans.',
      lit: 'J’ai été apprenant cela pour deux ans.',
      traps: [
        { contains: 'since two', message: 'Une durée : **for** two years. **since** va avec un point de départ : since 2024.' },
        { contains: 'i learn', message: 'L’action continue depuis le passé : I**’ve been learning**.' },
        { contains: 'i am learning', message: 'Avec « depuis », le présent français devient **I’ve been learning**.' }
      ] },
    { id: 'mis-5', speaker: 'B',
      parts: [['Could you say that again?', 'Can you say that again?', 'Could you repeat that?', 'Can you repeat that?', 'Could you repeat?', 'Can you repeat?', 'Could you repeat, please?', 'Could you say that again, please?'], ['I didn’t hear you.', 'I couldn’t hear you.']],
      fr: 'Vous pouvez répéter ? Je ne vous ai pas entendue.',
      lit: 'Pourriez-vous dire cela à nouveau ? …',
      traps: [
        { contains: 'not heard', message: 'Après **didn’t**, la forme de base : I didn’t **hear** you.' },
        { contains: 'not listen', message: '*listen* = écouter ; entendre = **hear**.' }
      ] },
    { id: 'mis-6', speaker: 'C',
      parts: [['I said it’s raining, and your window is open!', 'I said that it’s raining, and that your window is open!', 'I said that it’s raining and your window is open!', 'I said it’s raining and that your window is open!', 'I said it was raining, and your window was open!']],
      fr: 'J’ai dit qu’il pleut, et que votre fenêtre est ouverte !',
      traps: [
        { contains: 'it rains', message: 'En ce moment, là, dehors : it**’s raining**.' },
        { contains: 'i have said', message: 'L’action est finie : **I said**.' },
        { contains: 'opened', message: 'L’adjectif est **open** : your window is **open**.' },
        { contains: 'i told', message: '*tell* demande une personne : I told **you**. Sinon : **I said**.' }
      ] }
  ],
  transforms: [
    { id: 'mis-t1', from: 'mis-1', swap: ['year', 'summer'], uses: 'knw-2',
      fr: 'Votre anglais est bien meilleur que **l’été** dernier !',
      parts: [['Your English is much better than last summer!', 'Your English is a lot better than last summer!', 'Your English is far better than last summer!']],
      traps: [{ contains: 'more better', message: 'Une seule marque : **better**, sans « more ».' }] },
    { id: 'mis-t2', from: 'mis-3', swap: ['English', 'Spanish'], uses: 'mis-3',
      fr: 'Depuis combien de temps apprenez-vous **l’espagnol** ?',
      parts: [['How long have you been learning Spanish?', 'How long have you been studying Spanish?', 'How long have you been learning Spanish for?', 'For how long have you been learning Spanish?']],
      traps: [{ contains: 'since', message: '« Depuis combien de temps » = **How long**, sans « since ».' }] },
    { id: 'mis-t3', from: 'mis-4', swap: ['two', 'five'], uses: 'mis-4',
      fr: 'Je l’apprends depuis **cinq** ans.',
      parts: [['I’ve been learning it for five years.', 'I’ve been studying it for five years.', 'I have been learning English for five years.', 'I’ve learnt it for five years.']],
      traps: [{ contains: 'since five', message: 'Une durée : **for** five years.' }] }
  ],
  notes: [
    '**Depuis** : l’action continue, donc **have been + -ing**. *J’apprends depuis deux ans* = I**’ve been learning** for two years. C’est l’erreur numéro un des francophones.',
    '**for** + une durée (for two years), **since** + un point de départ (since 2024, since Monday).',
    'good → **better** → the best ; bad → **worse** → the worst. On renforce avec **much** ou **a lot**.',
    '**make** a mistake, **make** tea, mais **do** the shopping, **do** the washing-up.',
    '**still** = encore (ça continue), **again** = encore (une autre fois).',
    '**say** something, **tell** someone : I **said** it’s raining, I **told you** it’s raining.'
  ]
});
