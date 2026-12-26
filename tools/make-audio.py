"""
Génère les fichiers audio des leçons (normal + lent) avec la voix Cori (anglais britannique).

    ..\\grec\\tools\\voice\\venv\\Scripts\\python tools\\make-audio.py

Ne crée que ce qui manque, supprime ce qui ne sert plus, et réécrit content/audio.js
(la liste des fichiers, et la phonétique des mots, d'où viennent les indices de prononciation).
Installation sur un nouvel ordinateur : voir README.md, « Adding a lesson ».
"""
import hashlib, json, re, subprocess, sys, unicodedata, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICE = ROOT / 'tools' / 'voice'
AUDIO = ROOT / 'audio'
MODEL = 'en_GB-cori-high.onnx'
URL = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/cori/high/'
SHA = {
    MODEL: '470b4dd634c98f8a4850d7626ffc3dfc90774628eeef6605a6dd8f88f30a5903',
    MODEL + '.json': '9e7fb5b5671612c22f3c81cbe46c1ae87b031a4632bcb509e499dad6f1e2adec',
}
RECIPE = 'cori-1'                         # à changer si la voix ou les réglages changent
SPEEDS = {'n': 1.1, 'l': 1.6}             # normal, lent (plus grand = plus lent)

# La voix a appris sur de longues phrases : un mot dit seul est moins clair. On lui fait donc dire
# « The next word is, … » et on ne garde que la fin, coupée grâce aux durées qu'elle calcule.
CARRIER_WORD = 'The next word is, '
CARRIER_LINE = 'The next sentence is, '
# Prononciation imposée, quand l'orthographe est ambiguë : live (verbe) et non live (« en direct »).
FORCED = {'live': '[[lˈɪv]]', 'a': '[[ɐ]]', 'have': '[[hˈav]]', 'use': '[[jˈuːz]]'}
# La même chose à l'intérieur d'un texte : lives (verbe, et non le pluriel de life), use (verbe), used to, excuse me.
# La ponctuation qui suit va dans les crochets, sinon la voix l'oublie.
INSIDE = {r'\blives\b': '[[lˈɪvz]]', r'\buse it\b(\??)': r'[[jˈuːz ɪt\1]]', r'\bused to it\b': '[[jˈuːst tʊ ɪt]]',
          r'\bused to\b(?! it)': '[[jˈuːst tə]]', r'\bexcuse me\b(,? ?)': r'[[ɛkskjˈuːz mˌiː\1]]'}
sys.stdout.reconfigure(encoding='utf-8')


def spoken(text):
    if text in FORCED:
        return FORCED[text]
    for word, sound in INSIDE.items():
        text = re.sub(word, sound, text, flags=re.I)
    return text


def model():
    VOICE.mkdir(parents=True, exist_ok=True)
    for name, sha in SHA.items():
        p = VOICE / name
        if not p.exists():
            print('Téléchargement de', name)
            p.write_bytes(urllib.request.urlopen(URL + name).read())
        if hashlib.sha256(p.read_bytes()).hexdigest() != sha:
            sys.exit(f'{p} ne correspond pas au fichier attendu : supprimez-le et relancez.')
    # Copie de la voix qui donne aussi la durée de chaque son.
    timed = VOICE / 'cori-timed.onnx'
    if not timed.exists():
        import onnx
        from piper_tts.patch_voice_with_alignment import add_alignment_output
        m = onnx.load(str(VOICE / MODEL))
        add_alignment_output(m)
        onnx.save(m, str(timed))
        (VOICE / 'cori-timed.onnx.json').write_bytes((VOICE / (MODEL + '.json')).read_bytes())
    return timed


def base(text):
    """Nom lisible + empreinte du texte exact : un texte modifié donne un nouveau fichier."""
    plain = unicodedata.normalize('NFD', text.lower()).replace('’', '')
    slug = '-'.join(re.findall('[a-z]+', plain))[:32].strip('-')
    return slug + '-' + hashlib.sha256((RECIPE + '|' + text + (spoken(text) if spoken(text) != text else '')).encode()).hexdigest()[:8]


def synth(voice, text, scale, word):
    import numpy as np
    from piper_tts import SynthesisConfig
    cfg = SynthesisConfig(length_scale=scale, noise_scale=0.4, noise_w_scale=0.0)
    rate = voice.config.sample_rate
    parts = []
    for sentence in [text] if word else re.split(r'(?<=[.?!])\s+', text):
        said = spoken(sentence) + ('' if sentence[-1] in '.?!' else '.')
        chunk, = voice.synthesize((CARRIER_WORD if word else CARRIER_LINE) + said, cfg, include_alignments=True)
        sounds = [(x.phoneme, x.num_samples) for x in chunk.phoneme_alignments]
        comma = next(i for i, (p, _) in enumerate(sounds) if p == ',')
        start, fade = sum(n for _, n in sounds[:comma + 2]), int(.008 * rate)
        before = min(int(.06 * rate), sum(n for _, n in sounds[comma:comma + 2]) // 2)
        piece = chunk.audio_float_array[start - before:].copy()
        piece[:fade] *= np.linspace(0, 1, fade)
        if parts:
            parts.append(np.zeros(int(.2 * rate)))
        parts.append(piece / np.abs(piece).max())
    a = np.concatenate(parts)
    peak = np.abs(a).max()
    on = np.where(np.abs(a) > 0.01 * peak)[0]
    a = a[max(0, on[0] - int(.04 * rate)):on[-1] + int(.1 * rate)] / peak * .85
    # Court silence au début : la sortie audio du téléphone a le temps de se réveiller.
    a = np.concatenate([np.zeros(int(.15 * rate)), a, np.zeros(int(.1 * rate))])
    return a, rate


def mp3(a, rate):
    import lameenc
    e = lameenc.Encoder()
    e.set_bit_rate(64); e.set_in_sample_rate(rate); e.set_channels(1); e.set_quality(2); e.silence()
    return bytes(e.encode((a * 32767).astype('<i2').tobytes()) + e.flush())


def main():
    lists = json.loads(subprocess.run(['node', str(ROOT / 'tools' / 'audio-list.js')],
                                      capture_output=True, check=True).stdout.decode('utf-8'))
    AUDIO.mkdir(exist_ok=True)
    words = lists['words']
    texts = lists['lines'] + [w for w in words if w not in lists['lines']]
    names = {t: base(t) for t in texts}
    from piper_tts import PiperVoice
    voice = PiperVoice.load(str(model()))
    todo = [(t, s) for t in texts for s in SPEEDS if not (AUDIO / f'{names[t]}-{s}.mp3').exists()]
    for i, (t, s) in enumerate(todo, 1):
        a, rate = synth(voice, t, SPEEDS[s], t in words)
        (AUDIO / f'{names[t]}-{s}.mp3').write_bytes(mp3(a, rate))
        print(f'{i}/{len(todo)}  {t}  [{s}]  {len(a) / rate:.2f} s', flush=True)
    keep = {f'{n}-{s}.mp3' for n in names.values() for s in SPEEDS}
    old = [p for p in AUDIO.glob('*.mp3') if p.name not in keep]
    for p in old:
        p.unlink()

    def table(d):
        return ',\n'.join(f'  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in d.items())
    ipa = {w: ' '.join(''.join(s) for s in voice.phonemize(spoken(w))) for w in words}
    (ROOT / 'content' / 'audio.js').write_text(
        '/* Fichier généré par tools/make-audio.py : ne pas modifier à la main.\n'
        '   audio : texte exact → audio/<nom>-n.mp3 (normal) et audio/<nom>-l.mp3 (lent). ipa : phonétique des mots. */\n'
        'ANGLAIS.audio = {\n' + table(names) + '\n};\nANGLAIS.ipa = {\n' + table(ipa) + '\n};\n', encoding='utf-8', newline='\n')
    print(f'\n{len(texts)} textes, {len(todo)} fichiers créés, {len(old)} supprimés.')


main()
