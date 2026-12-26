/* Dialogue 20. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-20',
  number: 20,
  title: 'Making plans',
  titleFr: 'On fait des projets',
  characters: {
    T: { en: 'Tom', fr: 'au téléphone' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'pla-1', speaker: 'T',
      parts: [['What are you doing on Saturday?', 'What are you doing this Saturday?', 'What are you doing Saturday?', 'What are you up to on Saturday?']],
      fr: 'Qu’est-ce que tu fais samedi ?',
      traps: [
        { contains: 'what do you do', message: 'Un projet pour un jour précis : What **are you doing**…?' },
        { contains: 'the saturday', message: 'Samedi prochain = **on Saturday**.' },
        { contains: 'what you are', message: 'Dans une question, on inverse : What **are you** doing?' }
      ] },
    { id: 'pla-2', speaker: 'C',
      parts: [['Nothing special.', 'Nothing in particular.', 'Nothing much.'], ['Why?', 'Why do you ask?']],
      fr: 'Rien de spécial. Pourquoi ?',
      traps: [
        { contains: 'nothing of', message: '« rien de » = **nothing**, sans « of » : nothing **special**.' },
        { contains: 'because', message: '*because* = parce que. La question : **Why?**' }
      ] },
    { id: 'pla-3', speaker: 'T',
      parts: [['We’re going to the beach'], ['if the weather is nice.', 'if the weather’s nice.', 'if the weather is good.', 'if the weather’s good.', 'if it’s nice.', 'if it’s sunny.']],
      fr: 'On va à la plage s’il fait beau.',
      traps: [
        { contains: 'if it makes', message: '« il fait beau » = **the weather is** nice.' },
        { contains: 'will be', message: 'Après **if**, le présent, comme en français : if the weather **is** nice.' },
        { contains: 'we go', message: 'C’est prévu : we**’re going**.' },
        { contains: 'time is', message: 'Le temps qu’il fait = **the weather**. *time*, c’est le temps qui passe.' }
      ] },
    { id: 'pla-4', speaker: 'C',
      parts: [['Great!', 'Super!', 'Fantastic!', 'Brilliant!'], ['What time shall we meet?', 'What time should we meet?', 'When shall we meet?', 'What time do we meet?', 'What time are we meeting?', 'At what time shall we meet?', 'What time shall we meet up?']],
      fr: 'Super ! On se retrouve à quelle heure ?',
      traps: [
        { contains: 'meet us', message: '« se retrouver » = **meet**, sans pronom.' },
        { contains: 'hour', message: '« à quelle heure » = **what time**.' },
        { contains: 'find', message: '« se retrouver » (un rendez-vous) = **meet**.' }
      ] },
    { id: 'pla-5', speaker: 'T',
      parts: [['At ten,', 'At ten o’clock,', 'Ten o’clock,'], ['in front of the café.', 'outside the café.']],
      fr: 'À dix heures, devant le café.',
      traps: [
        { contains: 'before', message: '*before* = avant (le temps). Devant (le lieu) = **in front of**.' },
        { contains: 'in front the', message: 'Il faut **of** : in front **of** the café.' },
        { contains: 'coffee', message: '*coffee* se boit. Le lieu : the **café**.' }
      ] },
    { id: 'pla-6', speaker: 'C',
      parts: [['Perfect.'], ['I’ll bring something to eat.', 'I’ll bring some food.']],
      fr: 'Parfait. J’apporterai quelque chose à manger.',
      traps: [
        { contains: 'some thing', message: 'En un seul mot : **something**.' },
        { contains: 'at eat', message: '« à manger » = **to** eat.' },
        { contains: 'i bring', message: '« j’apporterai » : le futur, **I’ll** bring.' }
      ] }
  ],
  transforms: [
    { id: 'pla-t1', from: 'pla-1', swap: ['on Saturday', 'tonight'], uses: 'knw-6',
      fr: 'Qu’est-ce que tu fais **ce soir** ?',
      parts: [['What are you doing tonight?', 'What are you doing this evening?', 'What are you up to tonight?']],
      traps: [{ contains: 'what do you do', message: 'Un projet pour un moment précis : What **are you doing**…?' }] },
    { id: 'pla-t2', from: 'pla-3', swap: ['beach', 'theatre'], uses: 'wor-5',
      fr: 'On va **au théâtre** s’il fait beau.',
      parts: [['We’re going to the theatre'], ['if the weather is nice.', 'if the weather’s nice.', 'if the weather is good.', 'if the weather’s good.', 'if it’s nice.', 'if it’s sunny.']],
      traps: [{ contains: 'will be', message: 'Après **if**, le présent : if the weather **is** nice.' }] },
    { id: 'pla-t3', from: 'pla-5', swap: ['café', 'hospital'], uses: 'new-3',
      fr: 'À dix heures, devant **l’hôpital**.',
      parts: [['At ten,', 'At ten o’clock,', 'Ten o’clock,'], ['in front of the hospital.', 'outside the hospital.']],
      traps: [{ contains: 'before', message: 'Devant (le lieu) = **in front of**.' }] },
    { id: 'pla-t4', from: 'pla-6', swap: ['eat', 'drink'], uses: 'pla-6',
      fr: 'Parfait. J’apporterai quelque chose à **boire**.',
      parts: [['Perfect.'], ['I’ll bring something to drink.', 'I’ll bring some drinks.']],
      traps: [{ contains: 'i bring', message: '« j’apporterai » : le futur, **I’ll** bring.' }] }
  ],
  notes: [
    'Un projet déjà décidé : le présent en **-ing**. What **are you doing** on Saturday? We**’re going** to the beach.',
    'Après **if**, pas de futur : if the weather **is** nice, we’ll go. Comme en français : *s’il fait beau*.',
    '**the weather** = le temps qu’il fait ; **time** = le temps qui passe, l’heure.',
    '**Shall we…?** = on… ? pour proposer : **Shall we go?** = on y va ?',
    '**in front of** = devant ; **behind** = derrière ; **opposite** = en face de.',
    '**something** (quelque chose), **nothing** (rien), **anything** (quelque chose, dans une question).'
  ]
});
