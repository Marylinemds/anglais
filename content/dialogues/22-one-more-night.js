/* Dialogue 22. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-22',
  number: 22,
  title: 'No ferry today',
  titleFr: 'Pas de ferry aujourd’hui',
  characters: {
    T: { en: 'Tom', fr: 'au port' },
    C: { en: 'Claire', fr: 'une Française, avec sa valise' }
  },
  lines: [
    { id: 'bye-1', speaker: 'T',
      parts: [['The ferry is cancelled', 'The ferry has been cancelled', 'The ferry was cancelled'], ['because of the wind.', 'due to the wind.']],
      fr: 'Le ferry est annulé à cause du vent.',
      traps: [
        { contains: 'because the', message: 'Devant un nom : because **of** the wind.' },
        { contains: 'annulled', message: 'Annuler un trajet, un rendez-vous = **cancel**.' }
      ] },
    { id: 'bye-2', speaker: 'C',
      parts: [['Oh no!'], ['When is the next one?', 'When does the next one leave?', 'What time is the next one?']],
      fr: 'Oh non ! C’est quand, le prochain ?',
      traps: [
        { contains: 'when the next', message: 'Dans une question, le verbe passe devant : When **is** the next one?' },
        { notContains: 'one', message: '**one** remplace le nom : the next **one**.' }
      ] },
    { id: 'bye-3', speaker: 'T',
      parts: [['Not before tomorrow morning, I’m afraid.', 'Not until tomorrow morning, I’m afraid.', 'Not before tomorrow morning, unfortunately.', 'Unfortunately, not before tomorrow morning.', 'Unfortunately, not until tomorrow morning.', 'I’m afraid not before tomorrow morning.']],
      fr: 'Pas avant demain matin, malheureusement.',
      lit: 'Pas avant demain matin, j’ai peur.',
      traps: [
        { contains: 'the tomorrow', message: '« demain matin » = **tomorrow morning**, sans article.' },
        { contains: 'unhappily', message: '« malheureusement » = **unfortunately**, ou plus naturel : **I’m afraid**.' }
      ] },
    { id: 'bye-4', speaker: 'C',
      parts: [['What am I going to do?', 'What will I do?', 'What shall I do?', 'What am I gonna do?']],
      fr: 'Qu’est-ce que je vais faire ?',
      traps: [
        { contains: 'what i am', message: 'Dans une question, on inverse : What **am I** going to do?' },
        { contains: 'going do', message: 'Il faut **to** : going **to** do.' },
        { contains: 'make', message: '« faire » (agir) = **do**.' }
      ] },
    { id: 'bye-5', speaker: 'T',
      parts: [['If I were you, I’d stay a few more days.', 'If I was you, I’d stay a few more days.', 'I’d stay a few more days if I were you.', 'If I were you, I’d stay for a few more days.', 'If I were you, I’d stay a few days more.']],
      fr: 'Si j’étais toi, je resterais quelques jours de plus.',
      traps: [
        { contains: 'if i would', message: 'Jamais **would** après **if** : If I **were** you, I’d stay.' },
        { contains: 'i will stay', message: '« je resterais » (conditionnel) = I**’d** stay (I would).' },
        { contains: 'some days', message: '« quelques jours » = **a few** days.' },
        { contains: 'i would rest', message: 'Rester = **stay**. *rest* = se reposer.' }
      ] },
    { id: 'bye-6', speaker: 'C',
      parts: [['You know what?', 'Do you know what?', 'Guess what?'], ['I think I’ll stay for good!', 'I think I’m going to stay for good!', 'I think that I’ll stay for good!', 'I think I’ll stay forever!']],
      fr: 'Tu sais quoi ? Je crois que je vais rester pour de bon !',
      traps: [
        { contains: 'i believe', message: '« je crois que » (une idée, une envie) = **I think**.' },
        { contains: 'think to', message: 'On répète le sujet : I think **I’ll** stay.' },
        { contains: 'of good', message: '« pour de bon » = **for good**.' }
      ] }
  ],
  transforms: [
    { id: 'bye-t1', from: 'bye-3', swap: ['tomorrow morning', 'Saturday'], uses: 'pla-1',
      fr: 'Pas avant **samedi**, malheureusement.',
      parts: [['Not before Saturday, I’m afraid.', 'Not until Saturday, I’m afraid.', 'Not before Saturday, unfortunately.', 'Unfortunately, not before Saturday.', 'Unfortunately, not until Saturday.', 'I’m afraid not before Saturday.']] },
    { id: 'bye-t2', from: 'bye-5', swap: ['a few more days', 'until Monday'], uses: 'knw-5',
      fr: 'Si j’étais toi, je resterais **jusqu’à lundi**.',
      parts: [['If I were you, I’d stay until Monday.', 'If I was you, I’d stay until Monday.', 'I’d stay until Monday if I were you.', 'If I were you, I’d stay till Monday.']],
      traps: [{ contains: 'if i would', message: 'Jamais **would** après **if** : If I **were** you, I’d stay.' }] },
    { id: 'bye-t3', from: 'bye-6', swap: ['stay', 'leave'], uses: 'hom-4',
      fr: 'Tu sais quoi ? Je crois que je vais **partir** pour de bon !',
      parts: [['You know what?', 'Do you know what?', 'Guess what?'], ['I think I’ll leave for good!', 'I think I’m going to leave for good!', 'I think that I’ll leave for good!', 'I think I’ll leave forever!']],
      traps: [{ contains: 'think to', message: 'On répète le sujet : I think **I’ll** leave.' }] }
  ],
  notes: [
    '**because of** + nom (because of the wind), **because** + phrase (because it’s windy).',
    '**I’m afraid** = j’ai peur, et surtout « je regrette, malheureusement » : la façon polie d’annoncer une mauvaise nouvelle.',
    '**If I were you, I’d…** = si j’étais toi, je… Le passé après **if**, **would** dans l’autre moitié. Jamais *would* juste après *if*.',
    '**were** pour toutes les personnes, ici : If I **were**, if he **were**. À l’oral, on entend aussi *if I was*.',
    '**a few** days = quelques jours (on peut les compter) ; **a little** time = un peu de temps.',
    '**going to** = aller faire : What am I **going to** do?',
    '**for good** = pour de bon, pour toujours. Vous avez fini le niveau 2 : **congratulations, you deserve it!**'
  ]
});
