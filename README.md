# مصرّف — Arabic verb conjugator

![Rule-based Arabic verb conjugator: the ten forms, passive, four-root verbs and derived nouns, with the grammar rule attached to every form. Offline. — نسخة تجريبية](assets/screenshot.png)


Rule-based conjugation of Arabic verbs in the ten forms (الأوزان العشرة), for all thirteen pronouns, with the grammar rule attached to each form. Also: the passive, the four-root verb, the derived nouns (المشتقات), and a hand-written set of irregular and frozen verbs. No server, no model, no dependencies.

**Version 0.2.1.** The tool is called مصرّف; the name is settled.

## What it does

- **Ten forms:** فَعَلَ، فَعَّلَ، فَاعَلَ، أَفْعَلَ، تَفَعَّلَ، تَفَاعَلَ، اِنْفَعَلَ، اِفْتَعَلَ، اِفْعَلَّ، اِسْتَفْعَلَ.
- **Thirteen pronouns:** أنا، نحن، أنتَ، أنتِ، أنتما، أنتم، أنتنَّ، هو، هي، هما (م/ف)، هم، هنَّ.
- **Tables per verb:** الماضي، المضارع المرفوع، المنصوب، المجزوم، الأمر، المصدر.
- **Root types:** سالم، مهموز (الفاء/العين/اللام)، مضعّف، مثال واوي/يائي، أجوف واوي/يائي، ناقص واوي/يائي، لفيف مفروق، لفيف مقرون.
- **Passive (المبني للمجهول)** for the ten forms: `conjugatePassive`.
- **Four-root verbs (الرباعي)** in its four forms: `conjugateQuad`, plus `conjugateQuadPassive`.
- **Derived nouns (المشتقات)** from `derive`: اسم الفاعل، اسم المفعول، صيغ المبالغة، اسم الزمان والمكان، اسم الآلة، اسم التفضيل.
- **Irregular and frozen verbs**, written out form by form rather than derived: ليس، عسى، نعم، بئس، رأى، أرى، وأى — plus lists of كان وأخواتها and أفعال الرجاء والشروع.
- **A small lexicon** of 210 common triliteral verbs carrying the two vowels of the عين and the masdar, so form I comes out right instead of defaulting to فَعَلَ يَفْعُلُ.
- **A note on every form** naming the rule that shaped it: حذف حرف العلة، قلب، إدغام، ألف فارقة، حذف النون، همزة وصل.
- **A rulebook page** in the demo: one card per rule family, written for a teacher to read aloud.

## What it does not do

These are real limits, not disclaimers:

1. **Form I is lexical at heart.** Whether a triliteral verb is فَعَلَ/فَعِلَ/فَعُلَ, whether its مضارع takes فتحة or كسرة, and its مصدر all come from the dictionary. The lexicon covers 210 verbs; outside it the engine defaults to فَعَلَ يَفْعُلُ with a warning, and `madiVowel`, `mudariVowel`, `masdar` override it.
2. **Alif-middle roots are ambiguous.** `قال` (واوي) and `باع` (يائي) both look like أ-ا-ع. A short list of common يائي verbs is built in; anything else defaults to واوي with a warning, and `weak: 'y'` overrides it.
3. **Alif-final roots** default by spelling: `...ا` is treated as ناقص واوي (دعا) and `...ى` as ناقص يائي (رمى). Common, not universal.
4. **صيغ المبالغة and اسم الآلة are candidates, not verdicts.** The weights are قياسية but their use is سماعية; the tool lists them and says so.
5. **اسم الزمان والمكان** follows the rule (مَفْعَل، مَفْعِل، مَفْعَلة) with five memorised exceptions (مسجد، منسك، مطلع، مشرق، مغرب). The rest of the exceptions are not listed.
6. **المضعّف المهموز الفاء** (أَمَّ) and a few doubly-weak combinations are handled by rule, not by a table; treat their output as a proposal.
7. **انفعل/افتعل with أجوف واوي** (انقاد، اقتاد) are generated with a note: the school rule discourages them, but they occur.
8. **No إعراب, no agreement, no syntax.** This is morphology only.
9. **The root is the input, not the verb.** Pass `خرج` with `{form: 10}`, not `استخرج`.

## Use

```js
import { conjugate, conjugatePassive, conjugateQuad, derive, conjugateAny } from './src/all.js';  // path relative to a clone of this repo; or load dist/musarrif.js with a script tag (global: Musarrif)

const c = conjugate('كتب');
c.madi[7].word;           // كَتَبَ  (هو)
c.mudari.majzum[0].word;  // أَكْتُبْ (أنا)
c.masdar.word;            // كِتَابَة (from the lexicon)

conjugate('قال').amr.map((x) => x.word);
// قُلْ قُولِي قُولَا قُولُوا قُلْنَ

conjugatePassive('خرج', { form: 10 }).madi[7].word; // اُسْتُخْرِجَ
conjugateQuad('دحرج').fa.word;                      // مُدَحْرِج

derive('كتب').mf.word;                              // مَكْتُوب
derive('علم', { form: 2 }).fa.word;                 // مُعَلِّم

conjugateAny('ليس').madi[0].word;                   // لَسْتُ
```

Every row is `{ pron, word, note? }`. The top-level object also carries `typeName`, `typeNote`, `meta`, `warnings` and `masdar`.

Other exports: `detectType`, `PRONOUNS`, `listForms()`, `listTypes()`, `listDerivatives()`, `listIrregular()`, `isIrregular()`, `SISTERS`, `PHASE`, `LEX`, and the internals under `_h`.

## Build and test

```
npm install        # esbuild only, for the browser bundle
npm test           # node test/test.mjs        → 192 assertions
node test/heldout-a.mjs   # 80 held-out checks
node test/heldout-b.mjs   # 59 held-out checks
node test/heldout-c.mjs   # 106 held-out checks
node test/sweep.mjs       # 228,144 generated words, structural check
npm run build      # dist/musarrif.js from src/all.js
```

The main suite (192 assertions) is **self-written**: the expected tables were typed next to the code, so it proves the code still does what I intended, not that what I intended is right. The two held-out files are the independent check.

## Accuracy, measured

Three held-out sets were written from the standard schoolbook paradigms and the classical rules, each **before** the engine was run on it, each on different verbs, and none of them using verbs from the main suite.

| Set | Checks | First run | After fixes |
|---|---|---|---|
| A (`test/heldout-a.mjs`) | 80 | **74/80 = 92.5%** | 80/80 |
| B (`test/heldout-b.mjs`) | 59 | **54/59 = 91.5%** | 59/59 |
| C (`test/heldout-c.mjs`) | 106 | **89/106 = 84.0%** | 106/106 |
| **Total** | **245** | **217/245 = 88.6%** | **245/245** |

There is also a structural sweep (`test/sweep.mjs`): every root in the lexicon x the ten forms x active and passive x the derived nouns, **228,144 words**, checked for impossible writing (two sukuns, a vowel at the start of a word, three vowels on one letter, empty output). It reports 0.

What the three first runs caught, and what changed:

- **A real engine bug, affecting a large share of form I:** every sound verb whose عين is not fatha used the wrong vowel with the speaker and addressee pronouns (كَرُمْتُ came out كَرَمْتُ, فَهِمْتُ came out فَهُمْتُ).
- **إدغام المتماثلين:** مُتْتُ to مُتُّ, and the same in every doubled meeting of stem and pronoun (تعاونّا).
- **همزة مفتوحة بعد ساكن:** يَيْئَسُ to يَيْأَسُ.
- **الألف المتوسطة:** the lexicon's مضارع vowel now decides whether the alif is واوية or يائية (ضاق يضيق, not يَضُوق), instead of defaulting to واوي.
- **Orthography before واو الجماعة:** يَقْرَءُونَ، يَقْرَءَانِ، تَقْرَئِينَ.
- **Form IX (افعلَّ)** was producing impossible output for weak roots; it now refuses them with a message instead.
- **Lexicon coverage** was the biggest single weakness: 14 of set C's 17 failures were simply verbs whose form-I vowels were missing. The lexicon is now 210 verbs.

Three of set C's first-run failures were the documented alif-middle ambiguity, and two failures across A and B were **my own errors, not the engine's**: يَنْمُوْنَ for نما (the rule drops the لام before واو الجماعة: يَنْمُونَ) and مَضْرَب for اسم المكان from ضرب (the rule gives مَفْعِل when the مضارع is مكسور العين: مَضْرِب). Both expectations were corrected in the files, with a comment saying so.

**Disclosure:** after the fixes, none of the three sets is held out any more — their failures drove the changes. The honest reading is: **88.6% on the first run of three independent sets, 100% after fixing what they found.** A clean number for a future version needs a fourth set written from scratch and run once.

## Where the engine guesses

These are the places where a form is a proposal, not a verdict. Every one of them also says so in the `warnings` array on the result.

1. **Form I outside the lexicon (210 verbs).** The two vowels of the عين and the masdar are lexical. Outside the lexicon the engine assumes فَعَلَ يَفْعُلُ and warns; pass `madiVowel`, `mudariVowel`, `masdar` to correct it.
2. **An alif in the middle of a root that is not in the lexicon.** `قال` and `باع` look identical. The engine assumes واوي, warns, and takes `weak: 'y'`.
3. **An alif at the end of a root.** `...ا` is read as ناقص واوي and `...ى` as ناقص يائي, by spelling.
4. **صيغ المبالغة and اسم الآلة.** The weights are قياسية but their use is سماعية; they are listed as candidates, marked `candidate: true`.
5. **اسم الزمان والمكان.** Follows the rule, with five memorised exceptions (مسجد، منسك، مطلع، مشرق، مغرب). The rest are not listed.
6. **Compound weak roots** (لفيف، مضعّف مهموز الفاء، مهموز معتل) are produced by rule, not from a table. Treat them as a proposal and check them.
7. **Nothing about syntax.** No إعراب, no agreement, no case government. Morphology only.

## On review

The forms are checked against the standard paradigms and the rules of الصرف, form by form, and every generated form carries the rule that produced it so a teacher can audit it. No human reviewer has read the output yet. That is the next step before this is used with students.

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.

Copyright 2026 جمال أيمن (Gamal Ayman).
