/* Dialogue 6. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-6',
  number: 6,
  title: 'What do you do?',
  titleFr: 'Tu fais quoi dans la vie ?',
  characters: {
    T: { en: 'Tom', fr: 'le serveur' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'job-1', speaker: 'T',
      parts: [['What do you do, Claire?', 'What do you do for a living, Claire?', 'What’s your job, Claire?', 'Claire, what do you do?']],
      fr: 'Qu’est-ce que tu fais dans la vie, Claire ?',
      lit: 'Quoi fais-tu faire, Claire ?',
      traps: [
        { contains: 'what you do', message: 'Il manque le **do** de la question : What **do** you do?' },
        { contains: 'in the life', message: '« dans la vie » ne se traduit pas : **What do you do?** suffit.' },
        { contains: 'in life', message: '« dans la vie » ne se traduit pas : **What do you do?** suffit.' }
      ] },
    { id: 'job-2', speaker: 'C',
      parts: [['I’m a teacher.'], ['I work in a school.', 'I work at a school.']],
      fr: 'Je suis professeure. Je travaille dans une école.',
      traps: [
        { contains: 'am teacher', message: 'Devant un métier, il faut **a** : I’m **a** teacher.' },
        { contains: 'professor', message: '*professor* = professeur d’université. À l’école : **teacher**.' },
        { contains: 'am work', message: '« je travaille » = **I work**, sans « am ».' }
      ] },
    { id: 'job-3', speaker: 'T',
      parts: [['In the morning, I’m a waiter.', 'I’m a waiter in the morning.', 'In the mornings, I’m a waiter.']],
      fr: 'Moi, le matin, je suis serveur.',
      lit: 'Dans le matin, je suis un serveur.',
      traps: [
        { contains: 'am waiter', message: 'Devant un métier, il faut **a** : I’m **a** waiter.' },
        { notContains: 'in the', message: '« le matin » = **in the** morning.' }
      ] },
    { id: 'job-4', speaker: 'C',
      parts: [['And in the evening?', 'And in the evenings?'], ['What do you do?']],
      fr: 'Et le soir ? Qu’est-ce que tu fais ?',
      traps: [
        { contains: 'what you do', message: 'Il manque le **do** de la question : What **do** you do?' },
        { contains: 'what are you doing', message: '*What are you doing?* = que fais-tu en ce moment ? Pour une habitude : **What do you do?**' }
      ] },
    { id: 'job-5', speaker: 'T',
      parts: [['In the evening, I’m a musician.', 'I’m a musician in the evening.', 'In the evenings, I’m a musician.'], ['I play the guitar!', 'I play guitar!']],
      fr: 'Le soir, je suis musicien. Je joue de la guitare !',
      traps: [
        { contains: 'am musician', message: 'Devant un métier, il faut **a** : I’m **a** musician.' },
        { contains: 'play of', message: '« jouer de » = **play**, sans « of » : I play **the** guitar.' }
      ] },
    { id: 'job-6', speaker: 'C',
      parts: [['And when do you sleep?', 'So when do you sleep?']],
      fr: 'Et quand est-ce que tu dors ?',
      traps: [
        { contains: 'when you sleep', message: 'La question garde **do** : when **do** you sleep?' },
        { contains: 'are you sleep', message: 'Avec un autre verbe que « être », la question se fait avec **do** : when **do** you sleep?' }
      ] }
  ],
  transforms: [
    { id: 'job-t1', from: 'job-1', swap: ['Claire', 'Tom'], uses: 'nam-3',
      fr: 'Qu’est-ce que tu fais dans la vie, **Tom** ?',
      parts: [['What do you do, Tom?', 'What do you do for a living, Tom?', 'What’s your job, Tom?', 'Tom, what do you do?']],
      traps: [{ contains: 'what you do', message: 'Il manque le **do** de la question : What **do** you do?' }] },
    { id: 'job-t2', from: 'job-3', swap: ['morning', 'evening'], uses: 'job-4',
      fr: 'Moi, **le soir**, je suis serveur.',
      parts: [['In the evening, I’m a waiter.', 'I’m a waiter in the evening.', 'In the evenings, I’m a waiter.']],
      traps: [{ contains: 'am waiter', message: 'Devant un métier, il faut **a** : I’m **a** waiter.' }] },
    { id: 'job-t3', from: 'job-6', swap: ['when', 'where'], uses: 'ori-1',
      fr: 'Et **où** est-ce que tu dors ?',
      parts: [['And where do you sleep?', 'So where do you sleep?']],
      traps: [{ contains: 'where you sleep', message: 'La question garde **do** : where **do** you sleep?' }] },
    { id: 'job-t4', from: 'job-2', swap: ['teacher', 'doctor'], uses: 'fam-5',
      fr: 'Je suis **médecin**. Je travaille dans une école.',
      parts: [['I’m a doctor.'], ['I work in a school.', 'I work at a school.']],
      traps: [{ contains: 'am doctor', message: 'Devant un métier, il faut **a** : I’m **a** doctor.' }] }
  ],
  notes: [
    '**What do you do?** = tu fais quoi dans la vie ? Le premier **do** pose la question, le second veut dire « faire ».',
    '**In the morning** = le matin, **in the evening** = le soir, **in the afternoon** = l’après-midi. Mais **at night** = la nuit.',
    'teach (enseigner) → **teacher** ; wait (attendre) → **waiter** : **-er** fabrique souvent le nom de celui qui fait.',
    '**I play the guitar** = je joue de la guitare. Avec un sport, pas d’article : I play football.',
    '**work** se dit [weûk], avec un « eu » long. À ne pas confondre avec *walk* [wôk], marcher.'
  ]
});
