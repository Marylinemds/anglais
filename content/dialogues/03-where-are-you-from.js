/* Dialogue 3. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-3',
  number: 3,
  title: 'Where are you from?',
  titleFr: 'Tu es d’où ?',
  characters: {
    T: { en: 'Tom', fr: 'le serveur' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'ori-1', speaker: 'T',
      parts: [['Where are you from, Claire?', 'Where do you come from, Claire?', 'Claire, where are you from?']],
      fr: 'Tu es d’où, Claire ?',
      lit: 'Où es-tu de, Claire ?',
      traps: [
        { contains: 'from where', message: '**from** va à la fin : Where are you **from**?' },
        { contains: 'where you are', message: 'Dans une question, on inverse : Where **are you** from?' }
      ] },
    { id: 'ori-2', speaker: 'C',
      parts: [['I’m from France.', 'I come from France.'], ['I live in Paris.']],
      fr: 'Je suis de France. J’habite à Paris.',
      traps: [
        { contains: 'at paris', message: 'Devant une ville, « à » se dit **in** : I live **in** Paris.' },
        { contains: 'to paris', message: 'Devant une ville où l’on habite, « à » se dit **in** : **in** Paris.' },
        { contains: 'am live', message: '« j’habite » = **I live**, sans « am ».' }
      ] },
    { id: 'ori-3', speaker: 'T',
      parts: [['Paris is big!'], ['Do you like it?']],
      fr: 'Paris est grand ! Ça te plaît ?',
      lit: 'Paris est grand ! Est-ce que tu aimes ça ?',
      traps: [
        { contains: 'are you like', message: 'Avec un verbe d’action ou de goût, la question commence par **do** : **Do** you like it?' },
        { notContains: 'do', message: 'La question commence par **do** : **Do** you like it?' },
        { notContains: 'it', message: '« ça » est obligatoire en anglais : Do you like **it**?' }
      ] },
    { id: 'ori-4', speaker: 'C',
      parts: [['Yes, but there’s no sea.', 'Yes, but there isn’t any sea.']],
      fr: 'Oui, mais il n’y a pas la mer.',
      lit: 'Oui, mais là est aucune mer.',
      traps: [
        { contains: 'it has', message: '« il y a » = **there is** : there’s no sea.' },
        { contains: 'no the sea', message: 'Après **no**, pas d’article : **no sea**.' },
        { contains: 'have not', message: '« il n’y a pas » = **there’s no**.' }
      ] },
    { id: 'ori-5', speaker: 'T',
      parts: [['Here, there’s the sea, the sun… and tea!', 'There’s the sea, the sun… and tea here!', 'Here, we have the sea, the sun… and tea!', 'Here, we’ve got the sea, the sun… and tea!', 'Here, you have the sea, the sun… and tea!']],
      fr: 'Ici, il y a la mer, le soleil… et du thé !',
      traps: [
        { contains: 'it has', message: '« il y a » = **there’s**.' },
        { contains: 'and the tea', message: '« du thé » se dit sans article : and **tea**.' },
        { contains: 'of the tea', message: '« du thé » se dit sans article : and **tea**.' }
      ] },
    { id: 'ori-6', speaker: 'C',
      parts: [['Then I’m staying here!', 'So I’m staying here!', 'I’m staying here, then!', 'Then I’ll stay here!', 'So I’ll stay here!']],
      fr: 'Alors, je reste ici !',
      lit: 'Alors je suis restant ici !',
      traps: [
        { contains: 'i stay', message: 'C’est une décision, là, maintenant : **I’m staying** (be + -ing).' },
        { contains: 'i rest', message: 'Faux ami : *to rest* = se reposer. Rester = **to stay**.' }
      ] }
  ],
  transforms: [
    { id: 'ori-t1', from: 'ori-1', swap: ['Claire', 'Tom'], uses: 'nam-3',
      fr: 'Tu es d’où, **Tom** ?',
      parts: [['Where are you from, Tom?', 'Where do you come from, Tom?', 'Tom, where are you from?']] },
    { id: 'ori-t2', from: 'ori-3', swap: ['Paris', 'The island'], uses: 'nam-5',
      fr: '**L’île** est grande ! Ça te plaît ?',
      parts: [['The island is big!'], ['Do you like it?']],
      traps: [{ notContains: 'do', message: 'La question commence par **do** : **Do** you like it?' }] },
    { id: 'ori-t3', from: 'ori-4', swap: ['sea', 'sun'], uses: 'ori-5',
      fr: 'Oui, mais il n’y a pas **de soleil**.',
      parts: [['Yes, but there’s no sun.', 'Yes, but there isn’t any sun.']],
      traps: [{ contains: 'it has', message: '« il y a » = **there is** : there’s no sun.' }] },
    { id: 'ori-t4', from: 'ori-5', swap: ['tea', 'cake'], uses: 'caf-6',
      fr: 'Ici, il y a la mer, le soleil… et **du gâteau** !',
      parts: [['Here, there’s the sea, the sun… and cake!', 'There’s the sea, the sun… and cake here!', 'Here, we have the sea, the sun… and cake!', 'Here, we’ve got the sea, the sun… and cake!']] }
  ],
  notes: [
    '**Where are you from?** Le petit mot **from** reste à la fin de la question. C’est normal en anglais.',
    'Questions : avec « être », on inverse (**are you?**). Avec les autres verbes, on commence par **do** : you like → **do you like?**',
    '**there’s** (there is) = il y a, au singulier. **there are** au pluriel. **there’s no** + nom = il n’y a pas de.',
    '**I live** = j’habite, en général. **I’m staying** = je reste, en ce moment : *be* + verbe en **-ing**.',
    '**here** = ici, avec un vrai *h* soufflé.',
    '**sea** (mer) se prononce [sî], exactement comme *see* (voir).'
  ]
});
