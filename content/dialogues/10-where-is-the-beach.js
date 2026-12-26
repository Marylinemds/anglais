/* Dialogue 10. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-10',
  number: 10,
  title: 'Where’s the beach?',
  titleFr: 'Où est la plage ?',
  characters: {
    C: { en: 'Claire', fr: 'une Française' },
    O: { en: 'Old man', fr: 'un vieux monsieur' }
  },
  lines: [
    { id: 'dir-1', speaker: 'C',
      parts: [['Excuse me,', 'Sorry,', 'Pardon me,'], ['where’s the beach?']],
      fr: 'Pardon, où est la plage ?',
      traps: [
        { contains: 'where the beach is', message: 'Dans une question, le verbe passe devant : **where’s** the beach?' }
      ] },
    { id: 'dir-2', speaker: 'O',
      parts: [['Go straight on,', 'Go straight ahead,', 'Go straight,', 'Keep straight on,'], ['then turn right.', 'and then turn right.', 'then turn to the right.', 'then go right.']],
      fr: 'Allez tout droit, puis tournez à droite.',
      traps: [
        { contains: 'at right', message: '« tourner à droite » = **turn right**, sans préposition.' },
        { contains: 'at the right', message: '« tourner à droite » = **turn right**, sans préposition.' },
        { contains: 'all right', message: '*all right* = d’accord. « tout droit » = **straight on**.' }
      ] },
    { id: 'dir-3', speaker: 'C',
      parts: [['Is it far?', 'Is it far away?']],
      fr: 'C’est loin ?',
      traps: [
        { contains: 'it is far', message: 'Dans une question, on inverse : **Is it** far?' }
      ] },
    { id: 'dir-4', speaker: 'O',
      parts: [['No, it’s five minutes on foot.', 'No, it’s five minutes by foot.', 'No, it’s a five-minute walk.', 'No, it’s five minutes away on foot.', 'No, five minutes on foot.']],
      fr: 'Non, c’est à cinq minutes à pied.',
      traps: [
        { contains: 'is at five', message: 'Le « à » de la distance ne se traduit pas : it’s **five minutes** on foot.' },
        { contains: 'at foot', message: '« à pied » = **on foot**.' },
        { contains: 'on feet', message: '« à pied » = **on foot**, au singulier.' }
      ] },
    { id: 'dir-5', speaker: 'C',
      parts: [['Is there a pub there?', 'Is there a pub over there?']],
      fr: 'Il y a un pub là-bas ?',
      traps: [
        { contains: 'there is a', message: 'Dans une question, on inverse : **Is there** a pub?' },
        { contains: 'it is there', message: '« il y a » = **there is**, donc : **Is there** a pub?' }
      ] },
    { id: 'dir-6', speaker: 'O',
      parts: [['Yes, on the left.'], ['It’s my pub!', 'It’s my own pub!']],
      fr: 'Oui, à gauche. C’est mon pub !',
      traps: [
        { contains: 'at left', message: '« à gauche » = **on the** left.' },
        { contains: 'at the left', message: '« à gauche » = **on the** left.' },
        { contains: 'to the left', message: 'Pour dire où se trouve une chose : **on** the left.' }
      ] }
  ],
  transforms: [
    { id: 'dir-t1', from: 'dir-1', swap: ['beach', 'pub'], uses: 'dir-5',
      fr: 'Pardon, où est **le pub** ?',
      parts: [['Excuse me,', 'Sorry,', 'Pardon me,'], ['where’s the pub?']],
      traps: [{ contains: 'where the pub is', message: 'Dans une question, le verbe passe devant : **where’s** the pub?' }] },
    { id: 'dir-t2', from: 'dir-2', swap: ['right', 'left'], uses: 'dir-6',
      fr: 'Allez tout droit, puis tournez **à gauche**.',
      parts: [['Go straight on,', 'Go straight ahead,', 'Go straight,', 'Keep straight on,'], ['then turn left.', 'and then turn left.', 'then turn to the left.', 'then go left.']],
      traps: [{ contains: 'on the left', message: 'Après **turn**, pas de préposition : turn **left**.' }] },
    { id: 'dir-t3', from: 'dir-4', swap: ['five', 'nine'], uses: 'tim-4',
      fr: 'Non, c’est à **neuf** minutes à pied.',
      parts: [['No, it’s nine minutes on foot.', 'No, it’s nine minutes by foot.', 'No, it’s a nine-minute walk.', 'No, nine minutes on foot.']],
      traps: [{ contains: 'is at nine', message: 'Le « à » de la distance ne se traduit pas : it’s **nine minutes** on foot.' }] },
    { id: 'dir-t4', from: 'dir-5', swap: ['pub', 'shop'], uses: 'tim-3',
      fr: 'Il y a **un magasin** là-bas ?',
      parts: [['Is there a shop there?', 'Is there a shop over there?', 'Is there a store there?']],
      traps: [{ contains: 'there is a', message: 'Dans une question, on inverse : **Is there** a shop?' }] }
  ],
  notes: [
    '**Excuse me** pour aborder quelqu’un ; **sorry** pour s’excuser après une bousculade.',
    'L’ordre est très simple : le verbe seul. **Go** = va, allez ; **turn** = tourne, tournez.',
    '**right** = la droite, et aussi « juste, correct ». **straight on** = tout droit.',
    'turn **right** (tourner à droite), mais **on the right** (sur la droite, pour situer).',
    'there is → **Is there…?** : la même inversion qu’avec « être ».',
    '**beach** se dit avec un « î » bien long : [bîtch]. Trop court, cela devient un gros mot !',
    'Et attention en traversant : ici, les voitures roulent à gauche.'
  ]
});
