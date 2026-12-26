/* Dialogue 8. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-8',
  number: 8,
  title: 'At the market',
  titleFr: 'Au marché',
  characters: {
    H: { en: 'Harry', fr: 'le marchand' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'mar-1', speaker: 'H',
      parts: [['Can I help you?', 'May I help you?', 'Could I help you?']],
      fr: 'Je peux vous aider ?',
      traps: [
        { contains: 'can i to', message: 'Après **can**, le verbe vient seul, sans « to » : Can I **help** you?' },
        { contains: 'i can', message: 'Dans une question, on inverse : **Can I** help you?' }
      ] },
    { id: 'mar-2', speaker: 'C',
      parts: [['I’d like', 'I’ll have'], ['a kilo of tomatoes, please.', 'one kilo of tomatoes, please.']],
      fr: 'Je voudrais un kilo de tomates, s’il vous plaît.',
      traps: [
        { contains: 'i want', message: '*I want* = je veux, un peu sec. Pour demander poliment : **I’d like**.' },
        { contains: 'i like', message: '*I like* = j’aime. « Je voudrais » = I**’d** like (I would like).' },
        { contains: 'kilo tomatoes', message: 'Il faut **of** : a kilo **of** tomatoes.' }
      ] },
    { id: 'mar-3', speaker: 'H',
      parts: [['They’re very good!'], ['Would you like some apples too?', 'Would you also like some apples?', 'Would you like some apples as well?', 'Do you want some apples too?', 'Would you like apples too?']],
      fr: 'Elles sont très bonnes ! Vous voulez aussi des pommes ?',
      traps: [
        { contains: 'goods', message: 'L’adjectif ne prend jamais de -s : they’re very **good**.' }
      ] },
    { id: 'mar-4', speaker: 'C',
      parts: [['Yes, half a kilo.', 'Yes, a half kilo.'], ['How much is that in total?', 'How much is that altogether?', 'How much is it in total?', 'How much is it altogether?', 'How much is it all together?']],
      fr: 'Oui, un demi-kilo. Ça fait combien en tout ?',
      lit: 'Oui, demi un kilo. Combien est cela en total ?',
      traps: [
        { contains: 'how many', message: 'Pour un prix : **how much**.' },
        { contains: 'in all', message: 'On dit plutôt **in total** ou **altogether**.' }
      ] },
    { id: 'mar-5', speaker: 'H',
      parts: [['Five pounds.'], ['And here’s a lemon for you!']],
      fr: 'Cinq livres. Et voici un citron pour vous !',
      lit: '… Et ici est un citron pour vous !',
      traps: [
        { contains: 'five pound', message: 'Au pluriel, on ajoute -s : five pound**s**.' }
      ] },
    { id: 'mar-6', speaker: 'C',
      parts: [['Thank you!', 'Thanks!'], ['Is everything free here?']],
      fr: 'Merci ! Tout est gratuit, ici ?',
      lit: 'Merci ! Est chaque-chose gratuit ici ?',
      traps: [
        { contains: 'everything is', message: 'Dans une question, on inverse : **Is everything** free?' },
        { contains: 'all is', message: '« tout » (toutes les choses) = **everything**.' },
        { contains: 'is all', message: '« tout » (toutes les choses) = **everything**.' }
      ] }
  ],
  transforms: [
    { id: 'mar-t1', from: 'mar-2', swap: ['tomatoes', 'apples'], uses: 'mar-3',
      fr: 'Je voudrais un kilo **de pommes**, s’il vous plaît.',
      parts: [['I’d like', 'I’ll have'], ['a kilo of apples, please.', 'one kilo of apples, please.']],
      traps: [{ contains: 'i want', message: 'Pour demander poliment : **I’d like**.' }, { contains: 'i like', message: '« Je voudrais » = I**’d** like (I would like).' }] },
    { id: 'mar-t2', from: 'mar-3', swap: ['apples', 'cake'], uses: 'caf-6',
      fr: 'Elles sont très bonnes ! Vous voulez aussi **du gâteau** ?',
      parts: [['They’re very good!'], ['Would you like some cake too?', 'Would you also like some cake?', 'Would you like some cake as well?', 'Do you want some cake too?', 'Would you like cake too?']] },
    { id: 'mar-t3', from: 'mar-5', swap: ['Five', 'Two'], uses: 'caf-3',
      fr: '**Deux** livres. Et voici un citron pour vous !',
      parts: [['Two pounds.'], ['And here’s a lemon for you!']] },
    { id: 'mar-t4', from: 'mar-5', swap: ['lemon', 'salad'], uses: 'pub-4',
      fr: 'Cinq livres. Et voici **une salade** pour vous !',
      parts: [['Five pounds.'], ['And here’s a salad for you!']] }
  ],
  notes: [
    '**Can I help you?** Après **can**, le verbe vient seul, sans *to*. Et **can** ne change jamais : I can, she can.',
    '**I’d like** = I would like = je voudrais. C’est la formule à garder pour tout demander.',
    '**some** = du, de la, des. Dans une question où l’on propose quelque chose, on garde **some**.',
    'one tomato → two **tomatoes** : après -o, le pluriel prend souvent **-es**.',
    '**half** a kilo : le *l* de *half* ne se prononce pas : [hâf].',
    'Sur les marchés anglais, on voit aussi des prix à la livre (*a pound*, 450 g). **A pound** est donc une monnaie… et un poids !'
  ]
});
