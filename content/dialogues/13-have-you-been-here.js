/* Dialogue 13. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-13',
  number: 13,
  title: 'Have you been here before?',
  titleFr: 'Tu es déjà venue ici ?',
  characters: {
    L: { en: 'Lucy', fr: 'une voyageuse' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'knw-1', speaker: 'L',
      parts: [['Have you been here before?', 'Have you ever been here?', 'Have you ever been here before?', 'Have you already been here?']],
      fr: 'Tu es déjà venue ici ?',
      lit: 'As-tu été ici avant ?',
      traps: [
        { contains: 'are you', message: 'Le passé anglais se fait avec **have**, jamais avec « be » : **Have you been** here before?' },
        { contains: 'did you', message: 'Une fois dans sa vie, sans date : **Have you been** here before?' }
      ] },
    { id: 'knw-2', speaker: 'C',
      parts: [['Yes, I came last summer and I loved it.', 'Yes, I came here last summer and I loved it.', 'Yes, I came last summer and loved it.']],
      fr: 'Oui, je suis venue l’été dernier et j’ai adoré.',
      traps: [
        { contains: 'have come', message: 'Avec une date passée, le prétérit : I **came** last summer.' },
        { contains: 'the last summer', message: 'Pas d’article : **last summer**.' },
        { contains: 'summer last', message: '**last** passe devant : **last summer**.' },
        { contains: 'adored', message: 'On dit plutôt **I loved it**.' },
        { notContains: 'it', message: '« j’ai adoré » a besoin d’un complément : I loved **it**.' }
      ] },
    { id: 'knw-3', speaker: 'L',
      parts: [['How long are you staying?', 'How long are you staying for?', 'How long will you stay?', 'How long are you going to stay?']],
      fr: 'Tu restes combien de temps ?',
      traps: [
        { contains: 'how long time', message: '**how long** suffit : « combien de temps ».' },
        { contains: 'how much time', message: 'Pour une durée : **how long**.' },
        { contains: 'do you stay', message: 'Un séjour prévu : le présent en -ing, How long **are you staying**?' }
      ] },
    { id: 'knw-4', speaker: 'C',
      parts: [['Until the end of August.', 'Till the end of August.'], ['I’m on holiday.', 'I’m on vacation.']],
      fr: 'Jusqu’à la fin du mois d’août. Je suis en vacances.',
      traps: [
        { contains: 'in holiday', message: '« en vacances » = **on** holiday.' },
        { contains: 'in holidays', message: '« en vacances » = **on holiday**, sans -s.' },
        { contains: 'on holidays', message: '« en vacances » = **on holiday**, sans -s.' },
        { contains: 'to the end', message: '« jusqu’à » (temps) = **until**.' }
      ] },
    { id: 'knw-5', speaker: 'L',
      parts: [['Lucky you!', 'You’re lucky!', 'You’re so lucky!'], ['I have to go home on Monday.', 'I must go home on Monday.', 'I’ve got to go home on Monday.', 'I have to go back home on Monday.']],
      fr: 'Quelle chance ! Moi, je dois rentrer chez moi lundi.',
      traps: [
        { contains: 'to home', message: '**go home**, sans « to ».' },
        { contains: 'at home', message: '« rentrer chez soi » = **go home**, sans préposition.' },
        { contains: 'the monday', message: 'Pour lundi prochain : **on Monday**.' },
        { contains: 'chance', message: 'Faux ami : *chance* = une occasion, un hasard. Avoir de la chance : **be lucky**.' }
      ] },
    { id: 'knw-6', speaker: 'C',
      parts: [['Then we should have dinner together tonight!', 'So we should have dinner together tonight!', 'Then we should have dinner together this evening!', 'So we should have dinner together this evening!', 'We should have dinner together tonight, then!']],
      fr: 'Alors, on devrait dîner ensemble ce soir !',
      traps: [
        { contains: 'should to', message: 'Après **should**, le verbe vient seul, sans « to ».' },
        { contains: 'must', message: '« devrait » est un conseil : **should**.' }
      ] }
  ],
  transforms: [
    { id: 'knw-t1', from: 'knw-2', swap: ['last summer', 'yesterday evening'], uses: 'bac-2',
      fr: 'Oui, je suis venue **hier soir** et j’ai adoré.',
      parts: [['Yes, I came yesterday evening and I loved it.', 'Yes, I came last night and I loved it.', 'Yes, I came here yesterday evening and I loved it.', 'Yes, I came here last night and I loved it.']],
      traps: [{ contains: 'have come', message: 'Avec une date passée, le prétérit : I **came**.' }] },
    { id: 'knw-t2', from: 'knw-4', swap: ['August', 'the summer'], uses: 'knw-2',
      fr: 'Jusqu’à la fin **de l’été**. Je suis en vacances.',
      parts: [['Until the end of the summer.', 'Till the end of the summer.', 'Until the end of summer.'], ['I’m on holiday.', 'I’m on vacation.']],
      traps: [{ contains: 'in holiday', message: '« en vacances » = **on** holiday.' }] },
    { id: 'knw-t3', from: 'knw-5', swap: ['on Monday', 'tonight'], uses: 'knw-6',
      fr: 'Quelle chance ! Moi, je dois rentrer chez moi **ce soir**.',
      parts: [['Lucky you!', 'You’re lucky!', 'You’re so lucky!'], ['I have to go home tonight.', 'I must go home tonight.', 'I’ve got to go home tonight.', 'I have to go home this evening.', 'I have to go back home tonight.']],
      traps: [{ contains: 'to home', message: '**go home**, sans « to ».' }] },
    { id: 'knw-t4', from: 'knw-6', swap: ['tonight', 'on Monday'], uses: 'knw-5',
      fr: 'Alors, on devrait dîner ensemble **lundi** !',
      parts: [['Then we should have dinner together on Monday!', 'So we should have dinner together on Monday!', 'We should have dinner together on Monday, then!']],
      traps: [{ contains: 'should to', message: 'Après **should**, le verbe vient seul, sans « to ».' }] }
  ],
  notes: [
    'Sans date, une expérience de la vie : **Have you been** here before? Avec une date : I **came last summer**. C’est la date qui décide.',
    '**been** sert de participe à *go* et *come* quand on parle d’une visite : I’ve **been** to London = je suis déjà allé à Londres.',
    '**How long** = combien de temps. **How far** = à quelle distance. **How often** = tous les combien.',
    'Le présent en **-ing** annonce aussi un projet déjà décidé : I**’m staying** until August.',
    '**on** Monday, **on** holiday, mais **in** August, **in** the summer.',
    '**have to** = devoir (obligation), **should** = devrait (conseil). Après **should**, pas de *to*.',
    '**Lucky you!** = quelle chance tu as ! *a chance* est plutôt une occasion.'
  ]
});
