/* Dialogue 5. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-5',
  number: 5,
  title: 'My family',
  titleFr: 'Ma famille',
  characters: {
    B: { en: 'Mrs Brown', fr: 'la voisine' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'fam-1', speaker: 'B',
      parts: [['Do you have', 'Have you got'], ['any brothers or sisters, Claire?', 'any brothers and sisters, Claire?', 'brothers and sisters, Claire?', 'brothers or sisters, Claire?']],
      fr: 'Vous avez des frères et sœurs, Claire ?',
      lit: 'Avez-vous (des) frères ou sœurs, Claire ?',
      traps: [
        { contains: 'have you any', message: 'Forme ancienne. Aujourd’hui : **Do you have** any… ?' },
        { contains: 'some brothers', message: 'Dans une question, « des » = **any** : **any** brothers or sisters.' }
      ] },
    { id: 'fam-2', speaker: 'C',
      parts: [['Yes, I have', 'Yes, I’ve got'], ['a brother and a sister.', 'one brother and one sister.', 'a brother and sister.']],
      fr: 'Oui, j’ai un frère et une sœur.' },
    { id: 'fam-3', speaker: 'B',
      parts: [['I have two children.', 'I’ve got two children.', 'I have two kids.', 'I’ve got two kids.'], ['Tom is my son!']],
      fr: 'Moi, j’ai deux enfants. Tom est mon fils !',
      traps: [
        { contains: 'childs', message: 'Pluriel irrégulier : one child, two **children**.' },
        { contains: 'childrens', message: '**children** est déjà un pluriel : pas de -s.' },
        { contains: 'two child', message: 'Pluriel irrégulier : one child, two **children**.' }
      ] },
    { id: 'fam-4', speaker: 'C',
      parts: [['Really?', 'Is it true?', 'Is that true?'], ['And your daughter?', 'What about your daughter?']],
      fr: 'C’est vrai ? Et votre fille ?',
      traps: [
        { contains: 'your girl', message: '*girl* = une fille, une jeune fille. La fille de quelqu’un : **daughter**.' }
      ] },
    { id: 'fam-5', speaker: 'B',
      parts: [['Emma lives in London.'], ['She’s a doctor.']],
      fr: 'Emma habite à Londres. Elle est médecin.',
      lit: 'Emma habite dans Londres. Elle est un médecin.',
      traps: [
        { contains: 'emma live', message: 'Avec he, she ou it, le verbe prend un **-s** : Emma live**s**.' },
        { contains: 'is doctor', message: 'Devant un métier, il faut **a** : She’s **a** doctor.' },
        { contains: 'at london', message: 'Devant une ville, « à » = **in** : **in** London.' },
        { contains: 'medicine', message: 'Faux ami : *medicine* = médicament. Un médecin : **a doctor**.' }
      ] },
    { id: 'fam-6', speaker: 'C',
      parts: [['You have a', 'You’ve got a'], ['lovely family!', 'beautiful family!', 'nice family!']],
      fr: 'Vous avez une belle famille !',
      traps: [
        { contains: 'family lovely', message: 'L’adjectif se place avant le nom : a **lovely family**.' }
      ] }
  ],
  transforms: [
    { id: 'fam-t1', from: 'fam-1', swap: ['brothers or sisters', 'children'], uses: 'fam-3',
      fr: 'Vous avez **des enfants**, Claire ?',
      parts: [['Do you have', 'Have you got'], ['any children, Claire?', 'children, Claire?', 'any kids, Claire?', 'kids, Claire?']],
      traps: [{ contains: 'childs', message: 'Pluriel irrégulier : one child, two **children**.' }, { contains: 'childrens', message: '**children** est déjà un pluriel : pas de -s.' }] },
    { id: 'fam-t2', from: 'fam-2', swap: ['sister', 'daughter'], uses: 'fam-4',
      fr: 'Oui, j’ai un frère et **une fille**.',
      parts: [['Yes, I have', 'Yes, I’ve got'], ['a brother and a daughter.', 'one brother and one daughter.']] },
    { id: 'fam-t3', from: 'fam-5', swap: ['London', 'Paris'], uses: 'ori-2',
      fr: 'Emma habite à **Paris**. Elle est médecin.',
      parts: [['Emma lives in Paris.'], ['She’s a doctor.']],
      traps: [{ contains: 'emma live', message: 'Avec he, she ou it, le verbe prend un **-s** : Emma live**s**.' }, { contains: 'is doctor', message: 'Devant un métier, il faut **a** : She’s **a** doctor.' }] },
    { id: 'fam-t4', from: 'fam-6', swap: ['family', 'island'], uses: 'nam-5',
      fr: 'Vous avez une belle **île** !',
      parts: [['You have a', 'You’ve got a'], ['lovely island!', 'beautiful island!', 'nice island!']],
      traps: [{ contains: 'island lovely', message: 'L’adjectif se place avant le nom : a **lovely island**.' }] }
  ],
  notes: [
    'Le **-s** de la 3e personne : I live, you live, mais Emma live**s**, she live**s**. C’est la seule terminaison du présent… et la plus oubliée.',
    '**any** = des, du, dans une question.',
    '**one child**, **two children** : pluriel irrégulier, comme *man → men*, *woman → women*.',
    '**She’s a doctor** : devant un métier, toujours **a**.',
    '**daughter** : *gh* ne se prononce pas. On dit [DÔteu].',
    'L’adjectif va toujours avant le nom, et ne s’accorde jamais : a **lovely** family, two **lovely** children.'
  ]
});
