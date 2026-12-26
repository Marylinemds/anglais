/* Dialogue 9. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-9',
  number: 9,
  title: 'What time is it?',
  titleFr: 'Quelle heure est-il ?',
  characters: {
    C: { en: 'Claire', fr: 'une Française' },
    T: { en: 'Tom', fr: 'le serveur' }
  },
  lines: [
    { id: 'tim-1', speaker: 'C',
      parts: [['Tom, what time is it?', 'Tom, what’s the time?', 'What time is it, Tom?', 'What’s the time, Tom?']],
      fr: 'Tom, quelle heure est-il ?',
      lit: 'Tom, quel temps est-il ?',
      traps: [
        { contains: 'hour', message: '*hour* = une durée d’une heure. L’heure qu’il est : **time**.' },
        { contains: 'what time it is', message: 'Dans une question, on inverse : What time **is it**?' }
      ] },
    { id: 'tim-2', speaker: 'T',
      parts: [['It’s half past eight.', 'It’s eight thirty.', 'It’s half eight.']],
      fr: 'Il est huit heures et demie.',
      lit: 'Il est demie passé huit.',
      traps: [
        { contains: 'hours', message: 'L’heure se dit sans « hours » : It’s **half past eight**.' },
        { contains: 'he is', message: '« Il est » (heure) = **It’s**.' },
        { contains: 'and half', message: 'La demie passe devant : **half past** eight.' },
        { contains: 'and a half', message: 'La demie passe devant : **half past** eight.' }
      ] },
    { id: 'tim-3', speaker: 'C',
      parts: [['Is the shop open now?', 'Is the store open now?', 'Is the shop open at the moment?']],
      fr: 'Le magasin est ouvert maintenant ?',
      traps: [
        { contains: 'the shop is', message: 'Dans une question, le verbe passe devant : **Is the shop** open?' },
        { contains: 'opened', message: 'L’adjectif est **open** : the shop is **open**.' }
      ] },
    { id: 'tim-4', speaker: 'T',
      parts: [['No, it’s closed.', 'No, it’s shut.'], ['It opens at nine o’clock.', 'It opens at nine.']],
      fr: 'Non, il est fermé. Il ouvre à neuf heures.',
      traps: [
        { contains: 'he is', message: 'Un magasin est une chose : **it’s**, pas « he’s ».' },
        { contains: 'it open', message: 'Avec it, le verbe prend un **-s** : it open**s**.' },
        { contains: 'nine hours', message: 'Pour l’heure : nine **o’clock**.' },
        { contains: 'is close', message: '« fermé » = close**d**, avec un -d.' }
      ] },
    { id: 'tim-5', speaker: 'C',
      parts: [['And what do we do until nine o’clock?', 'And what do we do until nine?', 'And what shall we do until nine o’clock?', 'And what do we do till nine o’clock?', 'So what do we do until nine o’clock?', 'And what can we do until nine o’clock?']],
      fr: 'Et qu’est-ce qu’on fait jusqu’à neuf heures ?',
      traps: [
        { contains: 'what we do', message: 'Il manque le **do** de la question : what **do** we do?' },
        { contains: 'to nine', message: '« jusqu’à » (temps) = **until**.' }
      ] },
    { id: 'tim-6', speaker: 'T',
      parts: [['Nothing!'], ['It’s time for tea.', 'It’s tea time.', 'It’s teatime.']],
      fr: 'Rien ! C’est l’heure du thé.',
      lit: 'Aucune-chose ! C’est temps pour thé.',
      traps: [
        { contains: 'hour', message: 'C’est l’heure de… = it’s **time** for…' },
        { contains: 'time of', message: 'C’est l’heure de… = it’s time **for**…' }
      ] }
  ],
  transforms: [
    { id: 'tim-t1', from: 'tim-2', swap: ['eight', 'nine'], uses: 'tim-4',
      fr: 'Il est **neuf** heures et demie.',
      parts: [['It’s half past nine.', 'It’s nine thirty.', 'It’s half nine.']],
      traps: [{ contains: 'hours', message: 'L’heure se dit sans « hours » : It’s **half past nine**.' }] },
    { id: 'tim-t2', from: 'tim-3', swap: ['shop', 'school'], uses: 'job-2',
      fr: '**L’école** est ouverte maintenant ?',
      parts: [['Is the school open now?', 'Is the school open at the moment?']],
      traps: [{ contains: 'the school is', message: 'Dans une question, le verbe passe devant : **Is the school** open?' }] },
    { id: 'tim-t3', from: 'tim-4', swap: ['nine', 'eight'], uses: 'tim-2',
      fr: 'Non, il est fermé. Il ouvre à **huit** heures.',
      parts: [['No, it’s closed.', 'No, it’s shut.'], ['It opens at eight o’clock.', 'It opens at eight.']],
      traps: [{ contains: 'it open', message: 'Avec it, le verbe prend un **-s** : it open**s**.' }] },
    { id: 'tim-t4', from: 'tim-6', swap: ['tea', 'cake'], uses: 'caf-6',
      fr: 'Rien ! C’est l’heure **du gâteau**.',
      parts: [['Nothing!'], ['It’s time for cake.', 'It’s cake time.']],
      traps: [{ contains: 'time of', message: 'C’est l’heure de… = it’s time **for**…' }] }
  ],
  notes: [
    '**It’s nine o’clock** = il est neuf heures pile. **o’clock** ne s’utilise que pour les heures justes.',
    '**half past eight** = huit heures et demie, mot à mot « demie après huit ». Et **a quarter past eight** = 8 h 15, **a quarter to nine** = 8 h 45.',
    'L’heure va jusqu’à douze. Pour préciser : **a.m.** (le matin) et **p.m.** (l’après-midi et le soir).',
    'Une chose se dit **it**, jamais *he* ni *she* : the shop → **it**’s closed.',
    '**nothing** = rien, **everything** = tout : *thing* = chose.',
    '**we** = nous, et souvent « on ».'
  ]
});
