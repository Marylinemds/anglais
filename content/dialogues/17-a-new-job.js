/* Dialogue 17. Format expliqué en haut de 01-cafe.js. */
ANGLAIS.addLesson({
  id: 'dlg-17',
  number: 17,
  title: 'A new job',
  titleFr: 'Un nouveau travail',
  characters: {
    T: { en: 'Tom', fr: 'serveur et musicien' },
    C: { en: 'Claire', fr: 'une Française' }
  },
  lines: [
    { id: 'wor-1', speaker: 'T',
      parts: [['How’s your new job going?', 'How’s your new job?', 'How’s the new job going?', 'How’s the new job?', 'How is it going with your new job?']],
      fr: 'Comment ça se passe, ton nouveau travail ?',
      lit: 'Comment va ton nouveau travail ?',
      traps: [
        { contains: 'new work', message: '*work* = le travail en général. Un poste, un emploi : **a job**.' },
        { contains: 'pass', message: '« ça se passe » = **it’s going** : How’s your new job **going**?' },
        { contains: 'happen', message: '« ça se passe bien ? » = how is it **going**?' }
      ] },
    { id: 'wor-2', speaker: 'C',
      parts: [['It’s hard,', 'It’s difficult,', 'It’s tough,'], ['but I’m good at it.']],
      fr: 'C’est dur, mais je suis douée.',
      lit: 'C’est dur, mais je suis bonne à ça.',
      traps: [
        { contains: 'good in', message: '« être bon en » = good **at**.' },
        { contains: 'gifted', message: 'Plus simple et plus naturel : I’m **good at** it.' },
        { contains: 'hardly', message: 'Faux ami : *hardly* = à peine. Dur = **hard**.' }
      ] },
    { id: 'wor-3', speaker: 'T',
      parts: [['What time do you have to get up?', 'When do you have to get up?', 'At what time do you have to get up?', 'What time must you get up?', 'What time do you need to get up?']],
      fr: 'À quelle heure dois-tu te lever ?',
      traps: [
        { contains: 'wake up', message: '*wake up* = se réveiller. Se lever = **get up**.' },
        { contains: 'have you to', message: '**have to** se conjugue avec **do** : What time **do you have to** get up?' },
        { contains: 'time you have', message: 'La question garde **do** : What time **do** you have to…' },
        { contains: 'hour', message: '« À quelle heure » = **what time**.' }
      ] },
    { id: 'wor-4', speaker: 'C',
      parts: [['At six.', 'At six o’clock.', 'Six o’clock.'], ['I’m not used to it yet!', 'I’m still not used to it!', 'I haven’t got used to it yet!']],
      fr: 'À six heures. Je n’y suis pas encore habituée !',
      traps: [
        { contains: 'not still', message: '« pas encore » = not… **yet**.' },
        { contains: 'habituated', message: '« être habitué à » = be **used to**.' },
        { contains: 'did not use', message: '« être habitué à » = **be** used to : I**’m** not used to it.' }
      ] },
    { id: 'wor-5', speaker: 'T',
      parts: [['I’ve just been offered a job in a theatre.', 'I’ve just been offered a job at a theatre.', 'They’ve just offered me a job in a theatre.', 'Someone has just offered me a job in a theatre.', 'I was just offered a job in a theatre.', 'They have just offered me a job at a theatre.']],
      fr: 'On vient de me proposer un travail dans un théâtre.',
      lit: 'J’ai juste été offert un travail dans un théâtre.',
      traps: [
        { contains: 'come', message: '« venir de » = have **just** + participe.' },
        { contains: 'a work', message: 'Un travail, un emploi = **a job**.' },
        { contains: 'proposed', message: '« proposer un travail » = **offer** a job.' }
      ] },
    { id: 'wor-6', speaker: 'C',
      parts: [['Congratulations!', 'Congrats!', 'Well done!'], ['You deserve it.', 'You deserved it.']],
      fr: 'Félicitations ! Tu le mérites.',
      traps: [
        { contains: 'merit', message: '« mériter » = **deserve**.' },
        { contains: 'it deserve', message: 'Le complément vient après le verbe : You deserve **it**.' }
      ] }
  ],
  transforms: [
    { id: 'wor-t1', from: 'wor-2', swap: ['hard', 'noisy'], uses: 'hom-5',
      fr: 'C’est **bruyant**, mais je suis douée.',
      parts: [['It’s noisy,', 'It’s loud,'], ['but I’m good at it.']],
      traps: [{ contains: 'good in', message: '« être bon en » = good **at**.' }] },
    { id: 'wor-t2', from: 'wor-3', swap: ['get up', 'go home'], uses: 'knw-5',
      fr: 'À quelle heure dois-tu **rentrer chez toi** ?',
      parts: [['What time do you have to go home?', 'When do you have to go home?', 'At what time do you have to go home?', 'What time must you go home?', 'What time do you need to go home?']],
      traps: [{ contains: 'to home', message: '**go home**, sans « to ».' }] },
    { id: 'wor-t3', from: 'wor-5', swap: ['theatre', 'hospital'], uses: 'new-3',
      fr: 'On vient de me proposer un travail dans un **hôpital**.',
      parts: [['I’ve just been offered a job in a hospital.', 'I’ve just been offered a job at a hospital.', 'They’ve just offered me a job in a hospital.', 'Someone has just offered me a job in a hospital.', 'I was just offered a job in a hospital.', 'They have just offered me a job at a hospital.']],
      traps: [{ contains: 'come', message: '« venir de » = have **just** + participe.' }] },
    { id: 'wor-t4', from: 'wor-4', swap: ['six', 'eight'], uses: 'wor-4',
      fr: 'À **huit** heures. Je n’y suis pas encore habituée !',
      parts: [['At eight.', 'At eight o’clock.', 'Eight o’clock.'], ['I’m not used to it yet!', 'I’m still not used to it!', 'I haven’t got used to it yet!']] }
  ],
  notes: [
    '**a job** = un emploi ; **work** = le travail (sans *a*, sans pluriel). On ne dit jamais *a work*.',
    '**good at** = bon en : good **at** maths, bad **at** cooking.',
    '**I’m used to it** = j’y suis habitué. Après, un nom ou **-ing** : I’m used to **getting** up early.',
    '**not… yet** = pas encore. **already** = déjà.',
    '« Venir de » = **have just** + participe : I**’ve just arrived** = je viens d’arriver.',
    '« On » devient souvent un passif : *on m’a proposé* = I**’ve been offered**.',
    '**get up** = se lever, **wake up** = se réveiller, **stand up** = se mettre debout.'
  ]
});
