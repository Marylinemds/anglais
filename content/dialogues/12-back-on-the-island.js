/* Dialogue 12, premier du niveau 2. Format expliqué en haut de 01-cafe.js.
   Niveau 2 : on peut y commencer directement. Les mots du niveau 1 sont supposés connus,
   mais « uses » doit toujours désigner une réplique du niveau 2 (node tests/run.js le vérifie). */
ANGLAIS.addLesson({
  id: 'dlg-12',
  number: 12,
  title: 'Back on the island',
  titleFr: 'De retour sur l’île',
  characters: {
    T: { en: 'Tom', fr: 'le patron du café' },
    C: { en: 'Claire', fr: 'une Française, déjà venue l’an dernier' }
  },
  lines: [
    { id: 'bac-1', speaker: 'T',
      parts: [['Claire, you’re back!', 'You’re back, Claire!', 'Claire, you came back!', 'Claire, you’ve come back!'], ['How have you been?']],
      fr: 'Claire, te revoilà ! Comment vas-tu, depuis le temps ?',
      lit: 'Claire, tu es de retour ! Comment as-tu été ?',
      traps: [
        { contains: 'how are you', message: '« depuis le temps » : on couvre toute la période avec **have been** : How **have you been**?' }
      ] },
    { id: 'bac-2', speaker: 'C',
      parts: [['Very well, thanks.', 'Very well, thank you.', 'I’m very well, thanks.', 'Really well, thanks.'], ['I arrived yesterday evening.', 'I arrived last night.', 'I got here yesterday evening.', 'I got here last night.']],
      fr: 'Très bien, merci. Je suis arrivée hier soir.',
      traps: [
        { contains: 'am arrived', message: '« je suis arrivée » = **I arrived**. Le passé anglais ne se fait pas avec « be ».' },
        { contains: 'have arrived', message: 'Avec une date passée (yesterday), le prétérit : I **arrived** yesterday.' },
        { contains: 'yesterday night', message: 'On dit **yesterday evening** ou **last night**.' }
      ] },
    { id: 'bac-3', speaker: 'T',
      parts: [['Did you have a good trip?', 'Did you have a good journey?', 'Did you have a nice trip?', 'Did you have a nice journey?', 'Was it a good trip?']],
      fr: 'Tu as fait bon voyage ?',
      lit: 'As-tu eu un bon voyage ?',
      traps: [
        { contains: 'did you had', message: 'Le passé est déjà dans **did** : did you **have**?' },
        { contains: 'did you make', message: '« faire bon voyage » = **have** a good trip.' },
        { contains: 'did you do', message: '« faire bon voyage » = **have** a good trip.' },
        { contains: 'travel', message: '*travel* = voyager, en général. Un voyage précis : **a trip**, **a journey**.' }
      ] },
    { id: 'bac-4', speaker: 'C',
      parts: [['Yes, but the sea was rough', 'Yes, but the sea was choppy'], ['and I didn’t sleep.', 'and I couldn’t sleep.']],
      fr: 'Oui, mais la mer était agitée et je n’ai pas dormi.',
      traps: [
        { contains: 'not slept', message: 'Après **didn’t**, le verbe reste à la forme de base : I didn’t **sleep**.' },
        { contains: 'agitated', message: 'Pour la mer, on dit **rough** (ou *choppy*).' }
      ] },
    { id: 'bac-5', speaker: 'T',
      parts: [['Sit down,', 'Have a seat,', 'Take a seat,'], ['I’ll make you a cup of tea.', 'I’ll make a cup of tea for you.', 'I’ll get you a cup of tea.']],
      fr: 'Assieds-toi, je te prépare une tasse de thé.',
      traps: [
        { contains: 'i make', message: 'On le décide sur le moment, on propose : **I’ll** make you…' },
        { contains: 'prepare', message: 'Pour le thé ou le café : **make**.' },
        { contains: 'sit you', message: '« Assieds-toi » = **Sit down**.' }
      ] },
    { id: 'bac-6', speaker: 'C',
      parts: [['You haven’t changed at all!', 'You haven’t changed a bit!']],
      fr: 'Tu n’as pas changé du tout !',
      traps: [
        { contains: 'did not change', message: 'Le résultat compte maintenant : le present perfect, You **haven’t changed**.' },
        { contains: 'of all', message: '« du tout » = **at all**.' }
      ] }
  ],
  transforms: [
    { id: 'bac-t1', from: 'bac-2', swap: ['evening', 'morning'], uses: 'bac-2',
      fr: 'Très bien, merci. Je suis arrivée hier **matin**.',
      parts: [['Very well, thanks.', 'Very well, thank you.', 'I’m very well, thanks.', 'Really well, thanks.'], ['I arrived yesterday morning.', 'I got here yesterday morning.']],
      traps: [{ contains: 'am arrived', message: '« je suis arrivée » = **I arrived**.' }] },
    { id: 'bac-t2', from: 'bac-3', swap: ['trip', 'evening'], uses: 'bac-2',
      fr: 'Tu as passé **une bonne soirée** ?',
      parts: [['Did you have a good evening?', 'Did you have a nice evening?', 'Was it a good evening?']],
      traps: [{ contains: 'did you pass', message: '« passer une bonne soirée » = **have** a good evening.' }, { contains: 'did you spend', message: '« passer une bonne soirée » = **have** a good evening.' }] },
    { id: 'bac-t3', from: 'bac-5', swap: ['cup of tea', 'salad'], uses: 'bac-5',
      fr: 'Assieds-toi, je te prépare **une salade**.',
      parts: [['Sit down,', 'Have a seat,', 'Take a seat,'], ['I’ll make you a salad.', 'I’ll make a salad for you.', 'I’ll get you a salad.']],
      traps: [{ contains: 'i make', message: 'On le décide sur le moment : **I’ll** make you…' }] },
    { id: 'bac-t4', from: 'bac-4', swap: ['sleep', 'eat'], uses: 'bac-4',
      fr: 'Oui, mais la mer était agitée et je n’ai pas **mangé**.',
      parts: [['Yes, but the sea was rough', 'Yes, but the sea was choppy'], ['and I didn’t eat.', 'and I couldn’t eat.']],
      traps: [{ contains: 'not ate', message: 'Après **didn’t**, le verbe reste à la forme de base : I didn’t **eat**.' }, { contains: 'not eaten', message: 'La traversée est finie : le prétérit, I **didn’t eat**.' }] }
  ],
  notes: [
    '**Prétérit** : une action finie, à un moment passé. I arrive → I arriv**ed** ; have → **had** ; sleep → **slept**. Jamais avec « be » : *je suis arrivée* = **I arrived**.',
    'Question et négation au passé : **did** et **didn’t** portent le passé, le verbe reste à la forme de base : did you **have**? I didn’t **sleep**.',
    '**Present perfect** (have + participe) : un lien avec maintenant. **How have you been?** (jusqu’à aujourd’hui), **you haven’t changed** (je le vois).',
    '**I’ll** (I will) : on propose ou on décide sur le moment. *Je te prépare un thé* = **I’ll make you** a cup of tea.',
    '**trip** = un voyage. *travel* est surtout un verbe, et *a journey*, le trajet.',
    '**rough** se dit [rœf] : ici, *gh* se prononce « f », comme dans *enough*.'
  ]
});
