/* Dialogue 7. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-7',
  number: 7,
  title: 'At the pub',
  titleFr: 'Au pub',
  characters: {
    J: { en: 'Jack', fr: 'le patron' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'pub-1', speaker: 'J',
      parts: [['Good evening!'], ['A table for two?']],
      fr: 'Bonsoir ! Une table pour deux ?' },
    { id: 'pub-2', speaker: 'C',
      parts: [['Yes, please.'], ['Near the window, if possible.', 'By the window, if possible.', 'Next to the window, if possible.', 'Close to the window, if possible.', 'Near the window, if it’s possible.']],
      fr: 'Oui, s’il vous plaît. Près de la fenêtre, si possible.',
      traps: [
        { contains: 'near of', message: '« près de » = **near**, sans « of » : **near the** window.' },
        { contains: 'near to', message: 'Plus simple : **near the** window.' }
      ] },
    { id: 'pub-3', speaker: 'J',
      parts: [['Of course!', 'Certainly!', 'Sure!'], ['What would you like to eat?', 'What do you want to eat?']],
      fr: 'Bien sûr ! Qu’est-ce que vous voulez manger ?',
      traps: [
        { contains: 'like eat', message: 'Entre les deux verbes, il faut **to** : would you like **to** eat.' },
        { contains: 'want eat', message: 'Entre les deux verbes, il faut **to** : want **to** eat.' },
        { contains: 'what you', message: 'La question commence par **What would you**…' }
      ] },
    { id: 'pub-4', speaker: 'C',
      parts: [['Fish and chips and a salad, please.', 'The fish and chips and a salad, please.', 'Fish and chips with a salad, please.', 'Some fish and chips and a salad, please.']],
      fr: 'Un poisson-frites et une salade, s’il vous plaît.',
      traps: [
        { contains: 'fries', message: '*fries* est américain. Au pub anglais : **chips**.' }
      ] },
    { id: 'pub-5', speaker: 'J',
      parts: [['And to drink?', 'And what would you like to drink?'], ['Wine or beer?', 'Some wine or some beer?', 'Some wine or beer?']],
      fr: 'Et à boire ? Du vin ou de la bière ?',
      traps: [
        { contains: 'the wine', message: '« du vin », en général, se dit sans article : **wine**.' },
        { contains: 'at drink', message: '« à boire » = **to** drink.' }
      ] },
    { id: 'pub-6', speaker: 'C',
      parts: [['Wine, please.', 'Some wine, please.'], ['And then, the bill!', 'And after that, the bill!', 'And then the check!', 'And afterwards, the bill!']],
      fr: 'Du vin, s’il vous plaît. Et après, l’addition !',
      traps: [
        { contains: 'addition', message: 'Faux ami : *addition* sert au calcul. Au restaurant : **the bill**.' },
        { contains: 'and after the bill', message: '« after » a besoin d’une suite. « Et après… » = and **then**.' }
      ] }
  ],
  transforms: [
    { id: 'pub-t1', from: 'pub-2', swap: ['window', 'sea'], uses: 'ori-4',
      fr: 'Oui, s’il vous plaît. Près de **la mer**, si possible.',
      parts: [['Yes, please.'], ['Near the sea, if possible.', 'By the sea, if possible.', 'Next to the sea, if possible.', 'Close to the sea, if possible.']],
      traps: [{ contains: 'near of', message: '« près de » = **near**, sans « of ».' }] },
    { id: 'pub-t2', from: 'pub-4', swap: ['salad', 'cup of tea'], uses: 'caf-2',
      fr: 'Un poisson-frites et **une tasse de thé**, s’il vous plaît.',
      parts: [['Fish and chips and a cup of tea, please.', 'The fish and chips and a cup of tea, please.', 'Fish and chips with a cup of tea, please.']] },
    { id: 'pub-t3', from: 'pub-5', swap: ['beer', 'water'], uses: 'caf-3',
      fr: 'Et à boire ? Du vin ou **de l’eau** ?',
      parts: [['And to drink?', 'And what would you like to drink?'], ['Wine or water?', 'Some wine or some water?', 'Some wine or water?']],
      traps: [{ contains: 'the water', message: '« de l’eau » se dit sans article : **water**.' }] },
    { id: 'pub-t4', from: 'pub-6', swap: ['Wine', 'Beer'], uses: 'pub-5',
      fr: '**De la bière**, s’il vous plaît. Et après, l’addition !',
      parts: [['Beer, please.', 'Some beer, please.', 'A beer, please.'], ['And then, the bill!', 'And after that, the bill!', 'And then the check!', 'And afterwards, the bill!']] }
  ],
  notes: [
    '**near the window** = près de la fenêtre. Pas de « of » après **near**.',
    '**would you like to eat** : entre deux verbes, l’anglais met souvent **to**.',
    '**fish and chips** : du poisson frit et de grosses frites, souvent avec du vinaigre. En Angleterre, *crisps* = des chips (en paquet).',
    '**the bill** = l’addition. Aux États-Unis : *the check*.',
    'Au pub, on commande et on paie souvent au comptoir (*the bar*). Pas la peine d’attendre le serveur !',
    '**beer** [bieu] = bière. Attention à *bear* [bèeu], un ours.'
  ]
});
