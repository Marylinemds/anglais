/* Dialogue 4. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-4',
  number: 4,
  title: 'Do you speak English?',
  titleFr: 'Vous parlez anglais ?',
  characters: {
    B: { en: 'Mrs Brown', fr: 'la voisine' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'lan-1', speaker: 'B',
      parts: [['Good evening!'], ['Do you speak English?', 'Can you speak English?']],
      fr: 'Bonsoir ! Vous parlez anglais ?',
      traps: [
        { contains: 'are you', message: 'Avec « parler », la question commence par **do** : **Do you** speak English?' },
        { contains: 'good night', message: '*Good night* = bonne nuit. Pour arriver le soir : **Good evening!**' },
        { contains: 'the english', message: 'Pas d’article devant une langue : speak **English**.' }
      ] },
    { id: 'lan-2', speaker: 'C',
      parts: [['A little.', 'A bit.', 'A little bit.'], ['I’m learning English with Tom.', 'I learn English with Tom.']],
      fr: 'Un peu. J’apprends l’anglais avec Tom.',
      lit: 'Un petit (peu). Je suis apprenant anglais avec Tom.',
      traps: [
        { contains: 'the english', message: 'Pas d’article devant une langue : I’m learning **English**.' },
        { contains: 'am learn', message: 'Après **I’m**, le verbe prend **-ing** : I’m **learning**.' }
      ] },
    { id: 'lan-3', speaker: 'B',
      parts: [['Well done!', 'Bravo!', 'Good job!'], ['What languages do you speak?', 'Which languages do you speak?', 'What languages can you speak?']],
      fr: 'Bravo ! Quelles langues parlez-vous ?',
      lit: 'Bien fait ! …',
      traps: [
        { contains: 'languages you speak', message: 'La question garde **do** : What languages **do** you speak?' },
        { contains: 'languages speak you', message: 'On n’inverse pas « speak ». On ajoute **do** : What languages **do you speak**?' },
        { contains: 'tongues', message: '*tongue*, c’est la langue dans la bouche. Une langue qu’on parle : **language**.' }
      ] },
    { id: 'lan-4', speaker: 'C',
      parts: [['I speak French, Spanish and English.', 'I can speak French, Spanish and English.']],
      fr: 'Je parle français, espagnol et anglais.',
      traps: [
        { contains: 'the french', message: 'Pas d’article devant une langue : I speak **French**.' }
      ] },
    { id: 'lan-5', speaker: 'B',
      parts: [['I only speak English…', 'I speak only English…', 'I just speak English…'], ['but I speak a lot!', 'but I talk a lot!']],
      fr: 'Moi, je parle seulement anglais… mais je parle beaucoup !',
      traps: [
        { contains: 'speak much', message: 'Dans une phrase affirmative, « beaucoup » = **a lot**.' },
        { contains: 'me i', message: '« Moi, je » se dit simplement **I**.' }
      ] },
    { id: 'lan-6', speaker: 'C',
      parts: [['More slowly, please!', 'Slower, please!'], ['I don’t understand.']],
      fr: 'Plus lentement, s’il vous plaît ! Je ne comprends pas.',
      lit: 'Plus lentement, s’il vous plaît ! Je fais-pas comprendre.',
      traps: [
        { contains: 'i not understand', message: 'La négation se fait avec **don’t** : I **don’t** understand.' },
        { contains: 'more slow', message: '« lentement » = **slowly**, avec -ly : more **slowly**.' }
      ] }
  ],
  transforms: [
    { id: 'lan-t1', from: 'lan-1', swap: ['English', 'French'], uses: 'lan-4',
      fr: 'Bonsoir ! Vous parlez **français** ?',
      parts: [['Good evening!'], ['Do you speak French?', 'Can you speak French?']],
      traps: [{ contains: 'are you', message: 'Avec « parler », la question commence par **do** : **Do you** speak French?' }] },
    { id: 'lan-t2', from: 'lan-2', swap: ['English', 'Spanish'], uses: 'lan-4',
      fr: 'Un peu. J’apprends **l’espagnol** avec Tom.',
      parts: [['A little.', 'A bit.', 'A little bit.'], ['I’m learning Spanish with Tom.', 'I learn Spanish with Tom.']],
      traps: [{ contains: 'the spanish', message: 'Pas d’article devant une langue : **Spanish**.' }] },
    { id: 'lan-t3', from: 'lan-5', swap: ['English', 'French'], uses: 'lan-4',
      fr: 'Moi, je parle seulement **français**… mais je parle beaucoup !',
      parts: [['I only speak French…', 'I speak only French…', 'I just speak French…'], ['but I speak a lot!', 'but I talk a lot!']] },
    { id: 'lan-t4', from: 'lan-2', swap: ['Tom', 'a friend'], uses: 'nam-6',
      fr: 'Un peu. J’apprends l’anglais avec **un ami**.',
      parts: [['A little.', 'A bit.', 'A little bit.'], ['I’m learning English with a friend.', 'I learn English with a friend.']],
      traps: [{ contains: 'with friend', message: 'Il faut l’article : with **a** friend.' }] }
  ],
  notes: [
    '**do** sert à poser les questions, **don’t** (do not) à dire non : **Do** you speak? I **don’t** understand.',
    'Langues et nationalités prennent une majuscule : **English**, **French**, **Spanish**. Et pas d’article : *l’anglais* = **English**.',
    '**I’m learning** = je suis en train d’apprendre. Le français dit simplement « j’apprends ».',
    '**a little** = un peu ; **a lot** = beaucoup.',
    'slow (lent) → **slowly** (lentement) : **-ly** est le « -ment » français.',
    '**Mrs** Brown = Madame Brown, prononcé [MIsiz]. Pour un homme : **Mr** [MISteu].'
  ]
});
