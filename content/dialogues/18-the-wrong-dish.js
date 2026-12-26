/* Dialogue 18. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-18',
  number: 18,
  title: 'The wrong dish',
  titleFr: 'Le mauvais plat',
  characters: {
    C: { en: 'Claire', fr: 'une Française' },
    J: { en: 'Jack', fr: 'le patron du pub' }
  },
  lines: [
    { id: 'res-1', speaker: 'C',
      parts: [['Excuse me,', 'Sorry,', 'I’m sorry,'], ['this isn’t what I ordered.', 'that isn’t what I ordered.', 'it’s not what I ordered.']],
      fr: 'Excusez-moi, ce n’est pas ce que j’ai commandé.',
      traps: [
        { contains: 'commanded', message: 'Faux ami : *command* = donner un ordre. Au restaurant : **order**.' },
        { contains: 'that i', message: '« ce que » = **what** : this isn’t **what** I ordered.' },
        { contains: 'have ordered', message: 'L’action est finie : what I **ordered**.' }
      ] },
    { id: 'res-2', speaker: 'J',
      parts: [['I’m so sorry.', 'I’m really sorry.', 'I’m very sorry.', 'I’m terribly sorry.'], ['What did you order?', 'What had you ordered?']],
      fr: 'Je suis vraiment désolé. Qu’est-ce que vous aviez commandé ?',
      traps: [
        { contains: 'did you ordered', message: 'Le passé est déjà dans **did** : what did you **order**?' },
        { contains: 'desolate', message: 'Faux ami. Désolé = **sorry**.' },
        { contains: 'what you', message: 'La question garde **did** : what **did** you order?' }
      ] },
    { id: 'res-3', speaker: 'C',
      parts: [['The soup.', 'Soup.'], ['And I’m allergic to fish!']],
      fr: 'La soupe. Et je suis allergique au poisson !',
      traps: [
        { contains: 'allergic at', message: '« allergique à » = allergic **to**.' },
        { contains: 'the fish', message: 'Le poisson en général : sans article, allergic to **fish**.' }
      ] },
    { id: 'res-4', speaker: 'J',
      parts: [['I’ll bring you the soup', 'I’ll bring the soup', 'I’ll get you the soup', 'I’ll bring you your soup'], ['right away.', 'straight away.', 'immediately.', 'at once.', 'right now.']],
      fr: 'Je vous apporte la soupe tout de suite.',
      traps: [
        { contains: 'i bring', message: 'On le décide et on le promet sur le moment : **I’ll** bring.' },
        { contains: 'i am bringing', message: 'Une promesse, sur le moment : **I’ll** bring.' },
        { contains: 'all of suite', message: '« tout de suite » = **right away**.' }
      ] },
    { id: 'res-5', speaker: 'C',
      parts: [['Could we have some more bread, too?', 'Could we also have some more bread?', 'Could we have some more bread as well?', 'Can we have some more bread, too?', 'Can we also have some more bread?', 'Could we have a bit more bread, too?', 'Could we also have a bit more bread?']],
      fr: 'On pourrait aussi avoir encore un peu de pain ?',
      traps: [
        { contains: 'again', message: '« encore du pain » (davantage) = **some more** bread.' },
        { contains: 'still', message: '« encore du pain » (davantage) = **some more** bread.' },
        { contains: 'more of bread', message: 'Sans « of » : some more **bread**.' }
      ] },
    { id: 'res-6', speaker: 'J',
      parts: [['Of course.', 'Certainly.', 'Sure.'], ['And dessert is on me tonight.', 'And tonight, dessert is on me.', 'And the dessert is on me tonight.', 'And tonight, the dessert is on me.', 'And dessert is on me this evening.']],
      fr: 'Bien sûr. Et ce soir, le dessert, c’est moi qui l’offre.',
      lit: 'Bien sûr. Et (le) dessert est sur moi ce soir.',
      traps: [
        { contains: 'desert', message: 'Un seul -s-, c’est le désert ! Le dessert : de**ss**ert.' },
        { contains: 'i offer', message: '« C’est moi qui l’offre » = it’s **on me**.' }
      ] }
  ],
  transforms: [
    { id: 'res-t1', from: 'res-4', swap: ['soup', 'bread'], uses: 'res-5',
      fr: 'Je vous apporte **le pain** tout de suite.',
      parts: [['I’ll bring you the bread', 'I’ll bring the bread', 'I’ll get you the bread', 'I’ll bring you your bread'], ['right away.', 'straight away.', 'immediately.', 'at once.', 'right now.']],
      traps: [{ contains: 'i bring', message: 'On le promet sur le moment : **I’ll** bring.' }] },
    { id: 'res-t2', from: 'res-5', swap: ['bread', 'soup'], uses: 'res-3',
      fr: 'On pourrait aussi avoir encore un peu de **soupe** ?',
      parts: [['Could we have some more soup, too?', 'Could we also have some more soup?', 'Could we have some more soup as well?', 'Can we have some more soup, too?', 'Can we also have some more soup?', 'Could we have a bit more soup, too?', 'Could we also have a bit more soup?']],
      traps: [{ contains: 'again', message: '« encore » (davantage) = **some more**.' }] },
    { id: 'res-t3', from: 'res-6', swap: ['dessert', 'dinner'], uses: 'knw-6',
      fr: 'Bien sûr. Et ce soir, **le dîner**, c’est moi qui l’offre.',
      parts: [['Of course.', 'Certainly.', 'Sure.'], ['And dinner is on me tonight.', 'And tonight, dinner is on me.', 'And the dinner is on me tonight.', 'And dinner is on me this evening.']],
      traps: [{ contains: 'i offer', message: '« C’est moi qui l’offre » = it’s **on me**.' }] },
    { id: 'res-t4', from: 'res-3', swap: ['fish', 'wine'], uses: 'res-3',
      fr: 'La soupe. Et je suis allergique **au vin** !',
      parts: [['The soup.', 'Soup.'], ['And I’m allergic to wine!']],
      traps: [{ contains: 'allergic at', message: '« allergique à » = allergic **to**.' }] }
  ],
  notes: [
    '« ce que » = **what** : this isn’t **what** I ordered ; I know **what** you mean.',
    '**order** = commander. *command*, c’est donner des ordres.',
    '**I’ll** pour promettre sur le moment, comme au dialogue du retour : *je vous apporte* = **I’ll bring you**.',
    '**some more** = encore un peu, davantage : some more bread, some more tea.',
    'Les généralités n’ont pas d’article : allergic to **fish**, I love **music**.',
    '**It’s on me** = c’est moi qui paie. **It’s on the house** = c’est la maison qui offre.',
    'dessert [diZEÛT] et desert [DÈzeut] : une lettre de différence, et l’accent change de place.'
  ]
});
