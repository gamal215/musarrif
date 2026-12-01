// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)
// مسح بنيوي: يولّد كل صيغة لكل جذر في المعجم (أوزان 1–10، معلوم ومجهول، ومشتقات)
// ويفحص كل كلمة على قواعد الكتابة الأساسية: لا سكونين، لا حركة في أول الكلمة،
// لا ثلاثة حركات متتالية، ولا كلمة فارغة أو undefined.

import { LEX } from '../src/lexicon.js';
import { conjugate } from '../src/index.js';
import { conjugatePassive } from '../src/passive.js';
import { derive } from '../src/derive.js';

const bad = [];
const allWords = (c) => {
  const out = [];
  if (c.madi) out.push(...c.madi.map((r) => r.word));
  if (c.mudari) for (const k of ['marfu', 'mansub', 'majzum']) out.push(...c.mudari[k].map((r) => r.word));
  if (c.amr) out.push(...c.amr.map((r) => r.word));
  return out;
};
const checkWord = (tag, w) => {
  if (typeof w !== 'string' || !w) { bad.push(tag + ' :: empty'); return; }
  if (/undefined|null|NaN/.test(w)) bad.push(tag + ' :: ' + w);
  if (w.includes('ْْ') || w.includes('َّّ')) bad.push(tag + ' :: double sukun/shadda ' + w);
  if (/[\u064B-\u0650][\u0652]/.test(w)) bad.push(tag + ' :: haraka before sukun ' + w);
  if (/^[\u064B-\u0652]/.test(w)) bad.push(tag + ' :: starts with haraka ' + w);
  if (/[\u0621-\u064A][\u064B-\u0652][\u064B-\u0652][\u064B-\u0652]/.test(w)) bad.push(tag + ' :: 3 diacritics ' + w);
};

let n = 0;
for (const root of Object.keys(LEX)) {
  for (let f = 1; f <= 10; f++) {
    const c = conjugate(root, { form: f });
    if (!c.error) for (const w of allWords(c)) { checkWord(root + '/' + f, w); n++; }
    const p = conjugatePassive(root, { form: f });
    if (!p.error) for (const w of allWords(p)) { checkWord('P:' + root + '/' + f, w); n++; }
    const d = derive(root, { form: f });
    if (!d.error) {
      for (const k of ['fa', 'mf']) if (d[k] && d[k].word) { checkWord('D:' + root + '/' + f, d[k].word); n++; }
      for (const x of [...d.mubalagha, ...d.zamanMakan, ...d.ala]) if (x.word) { checkWord('D:' + root + '/' + f, x.word); n++; }
      if (d.tafdil && d.tafdil.word) { checkWord('D:' + root + '/' + f, d.tafdil.word); n++; }
    }
  }
}

console.log('كلمات مفحوصة: ' + n + ' | مخالفات: ' + bad.length);
for (const b of bad) console.log('  ' + b);
process.exit(bad.length ? 1 : 0);
