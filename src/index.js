// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)

// مصرّف — تصريف الأفعال العربية بالقواعد، بلا خادم ولا نموذج.
// كل صيغة تحمل ملاحظة القاعدة التي أنتجتها (حذف، إعلال، قلب، إدغام...).
// القوالب تستخدم 1 و2 و3 مواضع لفاء الفعل وعينه ولامه.

import { LEX } from './lexicon.js';

const TASH = /[ً-ْٰ]/g;
const bare = (w) => String(w || '').replace(TASH, '').trim();

// ---------- الضمائر بالترتيب الثابت ----------
export const PRONOUNS = [
  { id: 'ana', ar: 'أنا' }, { id: 'nahnu', ar: 'نحن' },
  { id: 'anta', ar: 'أنتَ' }, { id: 'anti', ar: 'أنتِ' }, { id: 'antuma', ar: 'أنتما' },
  { id: 'antum', ar: 'أنتم' }, { id: 'antunna', ar: 'أنتنَّ' },
  { id: 'huwa', ar: 'هو' }, { id: 'hiya', ar: 'هي' },
  { id: 'huma_m', ar: 'هما (م)' }, { id: 'huma_f', ar: 'هما (ف)' },
  { id: 'hum', ar: 'هم' }, { id: 'hunna', ar: 'هنَّ' },
];
const MADI_MK = { ana: 'تُ', nahnu: 'نَا', anta: 'تَ', anti: 'تِ', antuma: 'تُمَا', antum: 'تُمْ', antunna: 'تُنَّ', hunna: 'نَ' };
const MADI_GH = { hiya: 'تْ', huma_m: 'ا', huma_f: 'تَا' };

// ---------- أنواع الجذر ----------
export const TYPES = {
  sound: 'سالم', hamzF: 'مهموز الفاء', hamzA: 'مهموز العين', hamzL: 'مهموز اللام',
  mudaf: 'مضعّف', mithalW: 'مثال واوي', mithalY: 'مثال يائي',
  ajwafW: 'أجوف واوي', ajwafY: 'أجوف يائي', naqisW: 'ناقص واوي', naqisY: 'ناقص يائي',
  lafifW: 'لفيف مفروق', lafifM: 'لفيف مقرون',
};
// أجوف تُكتب عينه ألفًا وهو يائي الأصل
const AJWAF_Y = new Set(['باع', 'سار', 'عاش', 'طار', 'خاب']);

export const detectType = (root, opt = {}) => {
  let b = bare(root);
  const w = opt.weak; // 'w' أو 'y' عند الالتباس
  if (b.length === 2) b = b[0] + b[1] + b[1]; // مضعف بإدخال حرفين: مد ← مدد
  if (b.length !== 3) return { error: 'الجذر ثلاثي من ثلاثة أحرف: ' + b };
  const out = (o) => ({ ...o, root3: b });
  const hamz = (ch) => 'أإءؤئ'.includes(ch);
  if (b[1] === b[2]) return out({ type: 'mudaf' });
  if (hamz(b[0])) return out({ type: 'hamzF' });
  if (hamz(b[1])) return out({ type: 'hamzA' });
  if (hamz(b[2])) return out({ type: 'hamzL' });
  const weakL = (ch) => 'وياى'.includes(ch);
  if (weakL(b[1]) && weakL(b[2])) return out({ type: 'lafifM' });
  if (weakL(b[0]) && weakL(b[2])) return out({ type: 'lafifW' });
  if (b[1] === 'و') return out({ type: 'ajwafW' });
  if (b[1] === 'ي') return out({ type: 'ajwafY' });
  if (b[1] === 'ا') {
    const y = w ? w === 'y' : AJWAF_Y.has(b);
    return out({ type: y ? 'ajwafY' : 'ajwafW', unsure: !w && !AJWAF_Y.has(b) });
  }
  if (b[2] === 'و') return out({ type: 'naqisW' });
  if (b[2] === 'ي') return out({ type: 'naqisY' });
  if (b[2] === 'ا') return out({ type: w === 'y' ? 'naqisY' : 'naqisW', unsure: !w });
  if (b[2] === 'ى') return out({ type: 'naqisY' });
  if (b[0] === 'و') return out({ type: 'mithalW' });
  if (b[0] === 'ي') return out({ type: 'mithalY' });
  return out({ type: 'sound' });
};

// ---------- قوالب الصيغ ----------
// [ماضي الغائب(هو), ماضي المتكلم والمخاطب, بادئة المضارع ('u' = ضمة), ساق المضارع, أمر أنتَ, المصدر]
const T = {
  1: {
    sound: ['1َ2َ3َ', '1َ2َ3ْ', null, '1ْ2ُ3ُ', 'اُ1ْ2ُ3ْ', null],
    hamzF: ['أَ2َ3َ', 'أَ2َ3ْ', null, 'أْ2ُ3ُ', '2ُ3ْ', null],
    hamzA: ['1َ2َ3َ', '1َ2َ3ْ', null, '1ْ2َ3ُ', 'اِ1ْ2َ3ْ', null],
    hamzL: ['1َ2َ3َ', '1َ2َ3ْ', null, '1ْ2َ3ُ', 'اِ1ْ2َ3ْ', null],
    mudaf: ['1َ2َّ', '1َ2َ2ْ', null, '1ُ2ُّ', '1ُ2َّ', null],
    mithalW: ['1َ2َ3َ', '1َ2َ3ْ', null, '2ِ3ُ', '2ِ3ْ', null],
    mithalY: ['1َ2َ3َ', '1َ2َ3ْ', null, '1ْ2ِ3ُ', 'أَ1ْ2ِ3ْ', null],
    ajwafW: ['1َا3َ', '1ُ3ْ', null, '1ُو3ُ', '1ُ3ْ', null],
    ajwafY: ['1َا3َ', '1ِ3ْ', null, '1ِي3ُ', '1ِ3ْ', null],
    naqisW: ['1َ2َا', '1َ2َوْ', null, '1ْ2ُو', 'اُ1ْ2ُ', null],
    naqisY: ['1َ2َى', '1َ2َيْ', null, '1ْ2ِي', 'اِ1ْ2ِ', null],
  },
  2: {
    sound: ['1َ2َّ3َ', '1َ2َّ3ْ', 'u', '1َ2ِّ3ُ', '1َ2ِّ3ْ', 'تَ1ْ2ِي3'],
    hamzF: ['1َ2َّ3َ', '1َ2َّ3ْ', 'u', '1َ2ِّ3ُ', '1َ2ِّ3ْ', 'تَ1ْ2ِي3'],
    hamzA: ['1َ2َّ3َ', '1َ2َّ3ْ', 'u', '1َ2ِّ3ُ', '1َ2ِّ3ْ', 'تَ1ْ2ِي3'],
    hamzL: ['1َ2َّ3َ', '1َ2َّ3ْ', 'u', '1َ2ِّ3ُ', '1َ2ِّ3ْ', 'تَ1ْ2ِي3'],
    mudaf: ['1َ2َّ2َ', '1َ2َّ2ْ', 'u', '1َ2ِّ2ُ', '1َ2ِّ2ْ', 'تَ1ْ2ِي2'],
    mithalW: ['1َ2َّ3َ', '1َ2َّ3ْ', 'u', '1َ2ِّ3ُ', '1َ2ِّ3ْ', 'تَ1ْ2ِي3'],
    mithalY: ['1َ2َّ3َ', '1َ2َّ3ْ', 'u', '1َ2ِّ3ُ', '1َ2ِّ3ْ', 'تَ1ْ2ِي3'],
    ajwafW: ['1َوَّ3َ', '1َوَّ3ْ', 'u', '1َوِّ3ُ', '1َوِّ3ْ', 'تَ1ْوِي3'],
    ajwafY: ['1َيَّ3َ', '1َيَّ3ْ', 'u', '1َيِّ3ُ', '1َيِّ3ْ', 'تَ1ْيِي3'],
    naqisW: ['1َ2َّى', '1َ2َّيْ', 'u', '1َ2ِّي', '1َ2ِّ', 'تَ1ْ2ِيَة'],
    naqisY: ['1َ2َّى', '1َ2َّيْ', 'u', '1َ2ِّي', '1َ2ِّ', 'تَ1ْ2ِيَة'],
  },
  3: {
    sound: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    hamzF: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    hamzA: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    hamzL: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    mudaf: ['1َا2َّ', '1َا2َ2ْ', 'u', '1َا2ُّ', '1َا2ِ2ْ', 'مُ1َا2َّة'],
    mithalW: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    mithalY: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    ajwafW: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    ajwafY: ['1َا2َ3َ', '1َا2َ3ْ', 'u', '1َا2ِ3ُ', '1َا2ِ3ْ', 'مُ1َا2َ3َة'],
    naqisW: ['1َا2َى', '1َا2َيْ', 'u', '1َا2ِي', '1َا2ِ', 'مُ1َا2َاة'],
    naqisY: ['1َا2َى', '1َا2َيْ', 'u', '1َا2ِي', '1َا2ِ', 'مُ1َا2َاة'],
  },
  4: {
    sound: ['أَ1ْ2َ3َ', 'أَ1ْ2َ3ْ', 'u', '1ْ2ِ3ُ', 'أَ1ْ2ِ3ْ', 'إِ1ْ2َا3'],
    hamzF: ['آ2َ3َ', 'آ2َ3ْ', 'u', 'ؤْ2ِ3ُ', 'آ2ِ3ْ', 'إِي2َا3'],
    hamzA: ['أَ1ْ2َ3َ', 'أَ1ْ2َ3ْ', 'u', '1ْئِ3ُ', 'أَ1ْئِ3ْ', 'إِ1ْ2َا3'],
    hamzL: ['أَ1ْ2َ3َ', 'أَ1ْ2َ3ْ', 'u', '1ْ2ِئُ', 'أَ1ْ2ِئْ', 'إِ1ْ2َا3'],
    mudaf: ['أَ1َ2َّ', 'أَ1َ2َ2ْ', 'u', '1ِ2ُّ', 'أَ1ْ2ِ2ْ', 'إِ1ْ2َا2'],
    mithalW: ['أَ1ْ2َ3َ', 'أَ1ْ2َ3ْ', 'u', '1ْ2ِ3ُ', 'أَ1ْ2ِ3ْ', 'إِي2َا3'],
    mithalY: ['أَ1ْ2َ3َ', 'أَ1ْ2َ3ْ', 'u', '1ْ2ِ3ُ', 'أَ1ْ2ِ3ْ', 'إِي2َا3'],
    ajwafW: ['أَ1َا3َ', 'أَ1َ3ْ', 'u', '1ِي3ُ', 'أَ1ِ3ْ', 'إِ1َا3َة'],
    ajwafY: ['أَ1َا3َ', 'أَ1َ3ْ', 'u', '1ِي3ُ', 'أَ1ِ3ْ', 'إِ1َا3َة'],
    naqisW: ['أَ1ْ2َى', 'أَ1ْ2َيْ', 'u', '1ْ2ِي', 'أَ1ْ2ِ', 'إِ1ْ2َاء'],
    naqisY: ['أَ1ْ2َى', 'أَ1ْ2َيْ', 'u', '1ْ2ِي', 'أَ1ْ2ِ', 'إِ1ْ2َاء'],
  },
};

Object.assign(T, {
  5: {
    sound: ['تَ1َ2َّ3َ', 'تَ1َ2َّ3ْ', null, 'تَ1َ2َّ3ُ', 'تَ1َ2َّ3ْ', 'تَ1َ2ُّ3'],
    hamzF: ['تَ1َ2َّ3َ', 'تَ1َ2َّ3ْ', null, 'تَ1َ2َّ3ُ', 'تَ1َ2َّ3ْ', 'تَ1َ2ُّ3'],
    hamzA: ['تَ1َ2َّ3َ', 'تَ1َ2َّ3ْ', null, 'تَ1َ2َّ3ُ', 'تَ1َ2َّ3ْ', 'تَ1َ2ُّ3'],
    hamzL: ['تَ1َ2َّ3َ', 'تَ1َ2َّ3ْ', null, 'تَ1َ2َّ3ُ', 'تَ1َ2َّ3ْ', 'تَ1َ2ُّ3'],
    mudaf: ['تَ1َ2َّ2َ', 'تَ1َ2َّ2ْ', null, 'تَ1َ2َّ2ُ', 'تَ1َ2َّ2ْ', 'تَ1َ2ُّ2'],
    mithalW: ['تَ1َ2َّ3َ', 'تَ1َ2َّ3ْ', null, 'تَ1َ2َّ3ُ', 'تَ1َ2َّ3ْ', 'تَ1َ2ُّ3'],
    mithalY: ['تَ1َ2َّ3َ', 'تَ1َ2َّ3ْ', null, 'تَ1َ2َّ3ُ', 'تَ1َ2َّ3ْ', 'تَ1َ2ُّ3'],
    ajwafW: ['تَ1َوَّ3َ', 'تَ1َوَّ3ْ', null, 'تَ1َوَّ3ُ', 'تَ1َوَّ3ْ', 'تَ1َوُّ3'],
    ajwafY: ['تَ1َيَّ3َ', 'تَ1َيَّ3ْ', null, 'تَ1َيَّ3ُ', 'تَ1َيَّ3ْ', 'تَ1َيُّ3'],
    naqisW: ['تَ1َ2َّى', 'تَ1َ2َّيْ', null, 'تَ1َ2َّى', 'تَ1َ2َّ', 'تَ1َ2ُّي'],
    naqisY: ['تَ1َ2َّى', 'تَ1َ2َّيْ', null, 'تَ1َ2َّى', 'تَ1َ2َّ', 'تَ1َ2ُّي'],
  },
  6: {
    sound: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    hamzF: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    hamzA: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    hamzL: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    mudaf: ['تَ1َا2َّ', 'تَ1َا2َ2ْ', null, 'تَ1َا2ُّ', 'تَ1َا2ِ2ْ', 'تَ1َا2ُ2'],
    mithalW: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    mithalY: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    ajwafW: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    ajwafY: ['تَ1َا2َ3َ', 'تَ1َا2َ3ْ', null, 'تَ1َا2َ3ُ', 'تَ1َا2َ3ْ', 'تَ1َا2ُ3'],
    naqisW: ['تَ1َا2َى', 'تَ1َا2َيْ', null, 'تَ1َا2َى', 'تَ1َا2َ', 'تَ1َا2ِي'],
    naqisY: ['تَ1َا2َى', 'تَ1َا2َيْ', null, 'تَ1َا2َى', 'تَ1َا2َ', 'تَ1َا2ِي'],
  },
  7: {
    sound: ['اِنْ1َ2َ3َ', 'اِنْ1َ2َ3ْ', null, 'نْ1َ2ِ3ُ', 'اِنْ1َ2ِ3ْ', 'اِنْ1ِ2َا3'],
    hamzF: ['اِنْ1َ2َ3َ', 'اِنْ1َ2َ3ْ', null, 'نْ1َ2ِ3ُ', 'اِنْ1َ2ِ3ْ', 'اِنْ1ِ2َا3'],
    hamzA: ['اِنْ1َ2َ3َ', 'اِنْ1َ2َ3ْ', null, 'نْ1َ2ِ3ُ', 'اِنْ1َ2ِ3ْ', 'اِنْ1ِ2َا3'],
    hamzL: ['اِنْ1َ2َ3َ', 'اِنْ1َ2َ3ْ', null, 'نْ1َ2ِ3ُ', 'اِنْ1َ2ِ3ْ', 'اِنْ1ِ2َا3'],
    mudaf: ['اِنْ1َ2َّ', 'اِنْ1َ2َ2ْ', null, 'نْ1َ2ُّ', 'اِنْ1َ2ِ2ْ', 'اِنْ1ِ2َا2'],
    mithalW: null,
    mithalY: ['اِنْ1َ2َ3َ', 'اِنْ1َ2َ3ْ', null, 'نْ1َ2ِ3ُ', 'اِنْ1َ2ِ3ْ', 'اِنْ1ِ2َا3'],
    ajwafW: ['اِنْ1َا3َ', 'اِنْ1َ3ْ', null, 'نْ1َا3ُ', 'اِنْ1َ3ْ', 'اِنْ1ِيَا3'],
    ajwafY: ['اِنْ1َا3َ', 'اِنْ1َ3ْ', null, 'نْ1َا3ُ', 'اِنْ1َ3ْ', 'اِنْ1ِيَا3'],
    naqisW: ['اِنْ1َ2َى', 'اِنْ1َ2َيْ', null, 'نْ1َ2ِي', 'اِنْ1َ2ِ', 'اِنْ1ِ2َاء'],
    naqisY: ['اِنْ1َ2َى', 'اِنْ1َ2َيْ', null, 'نْ1َ2ِي', 'اِنْ1َ2ِ', 'اِنْ1ِ2َاء'],
  },
  8: {
    sound: ['اِ1ْتَ2َ3َ', 'اِ1ْتَ2َ3ْ', null, '1ْتَ2ِ3ُ', 'اِ1ْتَ2ِ3ْ', 'اِ1ْتِ2َا3'],
    hamzF: ['اِتَّ2َ3َ', 'اِتَّ2َ3ْ', null, 'تَّ2ِ3ُ', 'اِتَّ2ِ3ْ', 'اِتِّ2َا3'],
    hamzA: ['اِ1ْتَ2َ3َ', 'اِ1ْتَ2َ3ْ', null, '1ْتَ2ِ3ُ', 'اِ1ْتَ2ِ3ْ', 'اِ1ْتِ2َا3'],
    hamzL: ['اِ1ْتَ2َ3َ', 'اِ1ْتَ2َ3ْ', null, '1ْتَ2ِ3ُ', 'اِ1ْتَ2ِ3ْ', 'اِ1ْتِ2َا3'],
    mudaf: ['اِ1ْتَ2َّ', 'اِ1ْتَ2َ2ْ', null, '1ْتَ2ُّ', 'اِ1ْتَ2ِ2ْ', 'اِ1ْتِ2َا2'],
    mithalW: ['اِتَّ2َ3َ', 'اِتَّ2َ3ْ', null, 'تَّ2ِ3ُ', 'اِتَّ2ِ3ْ', 'اِتِّ2َا3'],
    mithalY: ['اِ1ْتَ2َ3َ', 'اِ1ْتَ2َ3ْ', null, '1ْتَ2ِ3ُ', 'اِ1ْتَ2ِ3ْ', 'اِ1ْتِ2َا3'],
    ajwafW: ['اِ1ْتَا3َ', 'اِ1ْتَ3ْ', null, '1ْتَا3ُ', 'اِ1ْتَ3ْ', 'اِ1ْتِيَا3'],
    ajwafY: ['اِ1ْتَا3َ', 'اِ1ْتِ3ْ', null, '1ْتَا3ُ', 'اِ1ْتَ3ْ', 'اِ1ْتِيَا3'],
    naqisW: ['اِ1ْتَ2َى', 'اِ1ْتَ2َيْ', null, '1ْتَ2ِي', 'اِ1ْتَ2ِ', 'اِ1ْتِ2َاء'],
    naqisY: ['اِ1ْتَ2َى', 'اِ1ْتَ2َيْ', null, '1ْتَ2ِي', 'اِ1ْتَ2ِ', 'اِ1ْتِ2َاء'],
  },
  9: {
    _any: ['اِ1ْ2َ3َّ', 'اِ1ْ2َ3َ3ْ', null, '1ْ2َ3ُّ', 'اِ1ْ2َ3ِ3ْ', 'اِ1ْ2ِ3َا3'],
  },
  10: {
    sound: ['اِسْتَ1ْ2َ3َ', 'اِسْتَ1ْ2َ3ْ', null, 'سْتَ1ْ2ِ3ُ', 'اِسْتَ1ْ2ِ3ْ', 'اِسْتِ1ْ2َا3'],
    hamzF: ['اِسْتَ1ْ2َ3َ', 'اِسْتَ1ْ2َ3ْ', null, 'سْتَ1ْ2ِ3ُ', 'اِسْتَ1ْ2ِ3ْ', 'اِسْتِ1ْ2َا3'],
    hamzA: ['اِسْتَ1ْ2َ3َ', 'اِسْتَ1ْ2َ3ْ', null, 'سْتَ1ْ2ِ3ُ', 'اِسْتَ1ْ2ِ3ْ', 'اِسْتِ1ْ2َا3'],
    hamzL: ['اِسْتَ1ْ2َ3َ', 'اِسْتَ1ْ2َ3ْ', null, 'سْتَ1ْ2ِ3ُ', 'اِسْتَ1ْ2ِ3ْ', 'اِسْتِ1ْ2َا3'],
    mudaf: ['اِسْتَ1َ2َّ', 'اِسْتَ1َ2َ2ْ', null, 'سْتَ1ِ2ُّ', 'اِسْتَ1ْ2ِ2ْ', 'اِسْتِ1ْ2َا2'],
    mithalW: ['اِسْتَ1ْ2َ3َ', 'اِسْتَ1ْ2َ3ْ', null, 'سْتَ1ْ2ِ3ُ', 'اِسْتَ1ْ2ِ3ْ', 'اِسْتِ1ْ2َا3'],
    mithalY: ['اِسْتَ1ْ2َ3َ', 'اِسْتَ1ْ2َ3ْ', null, 'سْتَ1ْ2ِ3ُ', 'اِسْتَ1ْ2ِ3ْ', 'اِسْتِ1ْ2َا3'],
    ajwafW: ['اِسْتَ1َا3َ', 'اِسْتَ1َ3ْ', null, 'سْتَ1ِي3ُ', 'اِسْتَ1ِ3ْ', 'اِسْتِ1َا3َة'],
    ajwafY: ['اِسْتَ1َا3َ', 'اِسْتَ1َ3ْ', null, 'سْتَ1ِي3ُ', 'اِسْتَ1ِ3ْ', 'اِسْتِ1َا3َة'],
    naqisW: ['اِسْتَ1ْ2َى', 'اِسْتَ1ْ2َيْ', null, 'سْتَ1ْ2ِي', 'اِسْتَ1ْ2ِ', 'اِسْتِ1ْ2َاء'],
    naqisY: ['اِسْتَ1ْ2َى', 'اِسْتَ1ْ2َيْ', null, 'سْتَ1ْ2ِي', 'اِسْتَ1ْ2ِ', 'اِسْتِ1ْ2َاء'],
  },
});

const FORM_NAMES = { 1: 'فَعَلَ', 2: 'فَعَّلَ', 3: 'فَاعَلَ', 4: 'أَفْعَلَ', 5: 'تَفَعَّلَ', 6: 'تَفَاعَلَ', 7: 'اِنْفَعَلَ', 8: 'اِفْتَعَلَ', 9: 'اِفْعَلَّ', 10: 'اِسْتَفْعَلَ' };

// ملاحظات القواعد لكل نوع، تُرفق بالصيغ التي أنتجتها القاعدة
const TYPE_NOTE = {
  sound: 'سالم: لا تغيير في بنية الفعل',
  hamzF: 'مهموز الفاء: الهمزة أصلية تُراعى مقاعدها',
  hamzA: 'مهموز العين', hamzL: 'مهموز اللام',
  mudaf: 'مضعّف: أُدغمت العين في اللام مع الغائب، وفُكّ الإدغام مع ضمائر المتكلم والمخاطب',
  mithalW: 'مثال واوي: تُحذف الواو من المضارع والأمر في الثلاثي، وتثبت في المزيد',
  mithalY: 'مثال يائي',
  ajwafW: 'أجوف واوي: أُعلّت العين ألفًا في الماضي، وتظهر الواو في المضارع، وتُحذف في الجزم',
  ajwafY: 'أجوف يائي: أُعلّت العين ألفًا في الماضي، وتظهر الياء في المضارع، وتُحذف في الجزم',
  naqisW: 'ناقص واوي: تظهر الواو مع المتكلم، وتُقلب ألفًا مع الغائب المفرد، وتُحذف في الجزم',
  naqisY: 'ناقص يائي: تظهر الياء مع المتكلم، وتُقلب ألفًا مقصورة مع الغائب المفرد، وتُحذف في الجزم',
  lafifW: 'لفيف مفروق: واو في الفاء وياء في اللام، تُحذف الواو من المضارع والأمر: وَقَى يَقِي، قِ',
  lafifM: 'لفيف مقرون: عين ولام معتلتان، تُقلب اللام ألفًا مع الغائب وتعود ياءً مع المتكلم: طَوَى يَطْوِي',
};
const FORM_NOTE = {
  '4-ajwafW': 'قُلبت الواو ياءً في المضارع لكسرة ما قبلها: يُقِيم',
  '4-ajwafY': 'يُظهر الياء في المضارع: يُبِيع',
  '8-mithalW': 'قُلبت الواو تاءً وأُدغمت في تاء الافتعال: اتَّصل',
  '8-hamzF': 'قُلبت الهمزة تاءً وأُدغمت في تاء الافتعال: اتَّخذ',
  '7-ajwafW': 'الأجوف الواوي على انفعل قليل، ورد في انقاد ونحوها',
  '8-ajwafW': 'الأجوف الواوي على افتعل قليل، ورد في اقتاد ونحوها',
  '9-any': 'افعلَّ للألوان والعيوب، وتُضعَّف العين لامًا',
  '1-hamzF': 'تُحذف همزة الفاء في الأمر: كُلْ، خُذْ، مُرْ',
  '1-mithalW': 'حُذفت الواو من المضارع والأمر: يَعِدُ، عِدْ',
};

// ترتيب الحركات ترتيبًا قانونيًا: الشدة قبل حركتها
const nz = (s) => s.replace(/([\u064B-\u0652])(\u0651)/g, '\u0651$1');
const fill = (tpl, r) => nz(tpl.replaceAll('1', r[0]).replaceAll('2', r[1]).replaceAll('3', r[2]));
const stripEnd = (s) => s.replace(/[َُِ]$/, '');
const deSukun = (s) => s.replace(/[َُِْ]$/, '');
const sukun = (s) => stripEnd(s) + 'ْ';
const LONG = { 'َ': 'ا', 'ُ': 'و', 'ِ': 'ي' };

export const conjugate = (root, opt = {}) => {
  const form = opt.form || 1;
  let det = detectType(root, opt);
  if (det.error) return { error: det.error };
  // معجم الثلاثي: حركة العين والمصدر السماعي
  const lexEntry = form === 1 ? (LEX[bare(root)] || LEX[det.root3] || null) : null;
  if (lexEntry) {
    const o2 = { ...opt };
    if (o2.madiVowel == null && lexEntry.madiVowel) o2.madiVowel = lexEntry.madiVowel;
    if (o2.mudariVowel == null && lexEntry.mudariVowel) o2.mudariVowel = lexEntry.mudariVowel;
    if (o2.masdar == null && lexEntry.masdar && lexEntry.masdar.length) o2.masdar = lexEntry.masdar[0];
    opt = o2;
    // الألف في العين: حركة المضارع المكسورة تدل على أنها يائية (باع يبيع، ضاق يضيق)
    if (det.unsure && lexEntry.mudariVowel === 'i') det = detectType(root, { ...opt, weak: 'y' });
  }
  const type = form === 9 ? 'any' : det.type;
  const cellKey = (type === 'lafifW' || type === 'lafifM') ? 'naqisY' : type;
  let cell = form === 9 ? T[9]._any : (T[form] && T[form][cellKey]);
  if (form === 9 && ['naqisW', 'naqisY', 'lafifW', 'lafifM', 'mithalW', 'mithalY', 'hamzF'].includes(det.type)) {
    return { error: 'افعلَّ إنما يُبنى من الصحيح والأجوف (احمرّ، اسودّ)، ولا يُبنى من ' + (TYPES[det.type] || det.type), root: bare(root) };
  }
  if (!cell) {
    if (form === 7 && det.type === 'mithalW') return { error: 'المثال الواوي لا يجيء على وزن اِنْفَعَلَ قياسًا', root: bare(root) };
    return { error: 'هذا التركيب غير مدعوم: ' + FORM_NAMES[form] + ' مع ' + (TYPES[det.type] || det.type) };
  }
  const b = det.root3 || bare(root);
  const r = [b[0], b[1], b[2]];
  const note = FORM_NOTE[form + '-' + type] || (form === 9 ? FORM_NOTE['9-any'] : TYPE_NOTE[det.type]);
  const warnings = [];
  if (det.unsure && (det.type === 'ajwafW')) warnings.push('عين الجذر ألف: افترضنا أنه أجوف واوي (قال يقول). إن كان يائيًا (باع يبيع) مرّر weak:"y".');
  if (det.unsure && det.type === 'naqisW') warnings.push('لام الجذر ألف: افترضنا أنه ناقص واوي (دعا يدعو). إن كان يائيًا مرّر weak:"y".');
  if (form === 1) {
    warnings.push(lexEntry
      ? 'الثلاثي: حركة العين والمصدر أُخذتا من معجم داخلي (سماعي)، ويمكن تمرير madiVowel وmudariVowel وmasdar لتجاوزه.'
      : 'الفعل الثلاثي: حركة عين الماضي والمضارع والمصدر غير قياسية؛ استُعمل الافتراضي (فَعَلَ يَفْعُلُ) ويمكن تمرير madiVowel وmudariVowel وmasdar.');
  }

  // خيارات حركة العين للثلاثي
  let [ghT, mkT, pre, muT, amrT, masdT] = cell;
  if (form === 1) {
    const mv = { a: 'َ', i: 'ِ', u: 'ُ' };
    const dv = mv[opt.mudariVowel || 'u'], madiV = mv[opt.madiVowel || 'a'];
    if (['sound', 'mithalY', 'hamzF', 'hamzA', 'hamzL'].includes(det.type)) {
      ghT = ghT.replace('2َ', '2' + madiV);
      mkT = mkT.replace('2َ', '2' + madiV);
      muT = muT.replace(/2[َُِ]/, '2' + dv);
    }
    if (det.type === 'sound') amrT = dv === 'ُ' ? 'اُ1ْ2ُ3ْ' : 'اِ1ْ2' + dv + '3ْ';
    if (det.type === 'mithalW') { muT = '2' + (opt.mudariVowel === 'a' ? 'َ' : 'ِ') + '3ُ'; amrT = '2' + (opt.mudariVowel === 'a' ? 'َ' : 'ِ') + '3ْ'; }
    if (det.type === 'ajwafW' || det.type === 'ajwafY') {
      if (opt.mudariVowel === 'a') { muT = '1َا3ُ'; amrT = '1َ3ْ'; mkT = '1ِ3ْ'; }
      if (opt.mudariVowel === 'i') { muT = '1ِي3ُ'; amrT = '1ِ3ْ'; mkT = '1ِ3ْ'; }
    }
    if (det.type === 'lafifW' && opt.madiVowel === 'i') { ghT = '1َ2ِيَ'; mkT = '1َ2ِي'; }
    if ((det.type === 'naqisY' || det.type === 'lafifW') && opt.madiVowel === 'i') { ghT = '1َ2ِيَ'; mkT = '1َ2ِي'; }
    if (det.type === 'naqisY' && opt.mudariVowel === 'a') { muT = '1ْ2َى'; amrT = 'اِ1ْ2َ'; }
    if (det.type === 'mudaf') { if (opt.mudariVowel === 'i') muT = '1ِ2ُّ'; else if (opt.mudariVowel === 'a') muT = '1َ2ُّ'; amrT = '1' + dv + '2َّ'; }
  }

  let gh = fill(ghT, r), mk = fill(mkT, r), mu = fill(muT, r), amrB = fill(amrT, r);
  // اللفيف المفروق: تُحذف الفاء (الواو) من المضارع والأمر في الثلاثي، وتُدغم في افتعل
  if (det.type === 'hamzA') {
    const seat = (x) => x.replace(/(.)ْئ/g, '$1ْأ');
    gh = seat(gh); mk = seat(mk); mu = seat(mu); amrB = seat(amrB);
  }
  if (det.type === 'lafifW') {
    if (form === 1) {
      mu = mu.replace(/^[وي]ْ/, '');
      amrB = amrB.replace(/^اِ[وي]ْ/, '');
    } else if (form === 8) {
      gh = gh.replace(/^اِ[وي]ْتَ/, 'اِتَّ');
      mk = mk.replace(/^اِ[وي]ْتَ/, 'اِتَّ');
      mu = mu.replace(/^[وي]ْتَ/, 'تَّ');
      amrB = amrB.replace(/^اِ[وي]ْتَ/, 'اِتَّ');
    }
  }
  if (det.type === 'mudaf' && form === 1 && b[0] === 'أ') mu = mu.replace(/^أُ/, 'ؤُ');
  const naqis = det.type === 'naqisW' || det.type === 'naqisY' || det.type === 'lafifW' || det.type === 'lafifM';
  const ajwaf = det.type === 'ajwafW' || det.type === 'ajwafY';
  const mudaf = det.type === 'mudaf' || form === 9;

  // ---------- الماضي ----------
  const yLike = det.type === 'naqisY' || det.type === 'lafifM' || det.type === 'lafifW' || (det.type === 'naqisW' && form > 1);
  // ناقص على فَعِلَ (رَضِيَ، وَلِيَ): تظهر فيه اللام مع الضمائر إلا واو الجماعة
  const naqisI = naqis && /ِيَ$/.test(gh);
  // مضارع الناقص على الألف (يَرْضَى، يَسْعَى): تُقلب الألف ياءً أو واوًا حسب الضمير
  const muAlif = naqis && /[ىا]$/.test(mu);
  const joinMk = (a, b) => {
    const m = a.match(/(.)ْ$/);
    if (m && b.startsWith(m[1])) return a.slice(0, -2) + m[1] + 'ّ' + b.slice(1);
    return a + b;
  };
  const madiRow = (id, word, n) => ({ pron: PRONOUNS.find((p) => p.id === id).ar, word, note: n || undefined });
  const madi = [];
  for (const p of PRONOUNS) {
    const id = p.id;
    if (id === 'huwa') { madi.push(madiRow(id, gh)); continue; }
    if (id === 'huma_m') { madi.push(madiRow(id, naqis ? (naqisI ? gh + 'ا' : gh.slice(0, -1) + (yLike ? 'يَا' : 'وَا')) : gh + 'ا', naqis ? 'تعود لام الفعل (الواو أو الياء) مع ألف الاثنين' : undefined)); continue; }
    if (MADI_MK[id] && id !== 'hunna') { madi.push(madiRow(id, joinMk(mk, MADI_MK[id]))); continue; }
    if (id === 'hunna') {
      const w = naqis ? (naqisI ? gh.slice(0, -2) + 'ينَ' : gh.slice(0, -1) + (yLike ? 'يْنَ' : 'وْنَ')) : mk + 'نَ';
      madi.push(madiRow(id, w)); continue;
    }
    if (id === 'hiya') madi.push(madiRow(id, naqis ? (naqisI ? gh + 'تْ' : gh.slice(0, -1) + 'تْ') : gh + 'تْ'));
    else if (id === 'huma_f') madi.push(madiRow(id, naqis ? (naqisI ? gh + 'تَا' : gh.slice(0, -1) + 'تَا') : gh + 'تَا'));
    else if (id === 'hum') {
      let w;
      if (naqisI) { w = gh.slice(0, -2).replace(/ِ$/, 'ُ') + 'وا'; madi.push(madiRow(id, w, 'حُذفت لام الفعل وضُمّ ما قبل واو الجماعة، وكُتبت ألف فارقة')); continue; }
      if (naqis) { w = gh.slice(0, -1) + 'وْا'; madi.push(madiRow(id, w, 'حُذفت لام الفعل قبل واو الجماعة، وكُتبت ألف فارقة')); continue; }
      if (mudaf && gh.endsWith('َّ')) { w = gh.slice(0, -2) + 'ُّوا'; madi.push(madiRow(id, w, 'بقي الإدغام مع واو الجماعة، وكُتبت ألف فارقة')); continue; }
      w = stripEnd(gh) + 'ُوا';
      madi.push(madiRow(id, w, 'واو الجماعة تتبعها ألف فارقة'));
    }
  }

  const SH_F = '\u0651\u064E', SH_I = '\u0651\u0650', SH_U = '\u0651\u064F';
  // ---------- المضارع ----------
  const preV = pre === 'u' ? 'ُ' : 'َ';
  const muPre = { ana: 'أ' + preV, nahnu: 'ن' + preV, anta: 'ت' + preV, anti: 'ت' + preV, antuma: 'ت' + preV, antum: 'ت' + preV, antunna: 'ت' + preV, huwa: 'ي' + preV, hiya: 'ت' + preV, huma_m: 'ي' + preV, huma_f: 'ت' + preV, hum: 'ي' + preV, hunna: 'ي' + preV };
  // ساق الجزم
  let jzm;
  if (ajwaf) { jzm = mu.replace(/([َُِ])[اوي](.?)[َُِ]$/, '$1$2ْ'); }
  else if (naqis) { jzm = mu.replace(/[ويى]$/, ''); }
  else if (mudaf) { jzm = form === 1 ? mu.replace(/^(.)([َُِ])(.)ّ[َُِ]$/, '$1ْ$3$2$3ْ') : mu.replace(/(.)ّ([َُِ])$/, '$1$2$1ْ'); }
  else jzm = sukun(mu);
  const is5 = (id) => ['anti', 'antuma', 'antum', 'huma_m', 'huma_f', 'hum'].includes(id);
  const FIVE = { anti: 'ِينَ', antuma: 'َانِ', antum: 'ُونَ', huma_m: 'َانِ', huma_f: 'َانِ', hum: 'ُونَ' };
  const muRow = (id, w, n) => ({ pron: PRONOUNS.find((p) => p.id === id).ar, word: w, note: n || undefined });
  const buildMudari = (state) => PRONOUNS.map((p) => {
    const id = p.id, P = muPre[id];
    if (state === 'marfu') {
      if (is5(id)) {
        if (id === 'anti' && naqis && mu.endsWith('ُو')) return muRow(id, P + mu.replace(/ُو$/, 'ِي') + 'نَ', 'قُلبت الواو ياءً لكسرة ما قبلها');
        if (id === 'anti' && naqis && !muAlif) return muRow(id, P + mu + 'نَ');
        if ((id === 'antum' || id === 'hum') && naqis && mu.endsWith('ِي')) return muRow(id, P + mu.replace(/ِي$/, 'ُونَ'), 'حُذفت الياء قبل واو الجماعة ودلّت عليها ضمة');
        if ((id === 'antum' || id === 'hum') && naqis && mu.endsWith('ُو')) return muRow(id, P + mu + 'نَ', 'واو الجماعة هي واو الفعل نفسها');
        if ((id === 'antum' || id === 'hum') && mudaf && mu.endsWith('ّ')) return muRow(id, P + mu + 'ونَ');
        if (id === 'anti' && mudaf && mu.endsWith('ّ')) return muRow(id, P + mu.slice(0, -2) + SH_I + 'ينَ');
        if ((id === 'antuma' || id === 'huma_m' || id === 'huma_f') && mudaf && mu.endsWith('ّ')) return muRow(id, P + mu.slice(0, -2) + SH_F + 'انِ');
        if (det.type === 'hamzL' && /أ[َُِ]?$/.test(mu)) {
          const base = mu.replace(/أ[َُِ]?$/, '');
          if (id === 'anti') return muRow(id, P + base + 'ئِينَ', 'الهمزة على نبرة قبل ياء المخاطبة');
          if (id === 'antuma' || id === 'huma_m' || id === 'huma_f') return muRow(id, P + base + 'ءَانِ', 'الهمزة على السطر قبل ألف الاثنين');
          return muRow(id, P + base + 'ءُونَ', 'الهمزة على السطر قبل واو الجماعة');
        }
        if (muAlif) {
          const base = mu.slice(0, -1);
          if (id === 'anti') return muRow(id, P + base + 'يْنَ', 'قلبت الألف ياءً لكسرة ما قبل ياء المخاطبة');
          if (id === 'antuma' || id === 'huma_m' || id === 'huma_f') return muRow(id, P + base + 'يَانِ', 'قلبت الألف ياءً قبل ألف الاثنين');
          return muRow(id, P + base + 'وْنَ', 'قلبت الألف واوًا قبل واو الجماعة');
        }
        return muRow(id, P + stripEnd(mu) + FIVE[id]);
      }
      if (id === 'antunna' || id === 'hunna') {
        if (ajwaf) return muRow(id, P + jzm + 'نَ', 'حُذفت لام الفعل قبل نون النسوة');
        if (mudaf) {
          let ex = mu.replace(/(.)ّ([َُِ])$/, '$1$2$1ْ');
          if (form === 9) ex = mu.replace(/(.)ّ([َُِ])$/, '$1\u0650$1\u0652');
          else if (form === 1) ex = mu.replace(/^(.)([َُِ])(.)ّ[َُِ]$/, '$1\u0652$3$2$3\u0652');
          return muRow(id, P + ex + 'نَ', 'فُكّ الإدغام قبل نون النسوة');
        }
        if (muAlif) return muRow(id, P + mu.slice(0, -1) + 'يْنَ', 'قلبت الألف ياءً قبل نون النسوة');
        return muRow(id, P + (naqis ? mu : sukun(mu)) + 'نَ');
      }
      if (id === 'ana' && det.type === 'hamzF' && form === 1) return muRow(id, 'آ' + mu.slice(2), 'أُدغمت همزتا المضارع: أَأْكُلُ ← آكُلُ');
      return muRow(id, P + mu);
    }
    if (state === 'mansub') {
      if (id === 'antunna' || id === 'hunna') return muRow(id, buildMudari('marfu').find((x) => x.pron === p.ar).word);
      if (is5(id)) {
        const w0 = buildMudari('marfu').find((x) => x.pron === p.ar).word;
        const w = /و[ُْ]?نَ$/.test(w0) ? w0.replace(/نَ$/, '') + 'ا' : w0.replace(/ن[َِ]$/, '');
        return muRow(id, w, 'حُذفت النون للنصب' + (w.endsWith('وا') ? '، وبقيت الألف الفارقة' : ''));
      }
      if (id === 'ana' && det.type === 'hamzF' && form === 1) return muRow(id, 'آ' + mu.slice(2), 'أُدغمت همزتا المضارع');
      if (naqis && !is5(id)) return muRow(id, P + mu + (/[ىا]$/.test(mu) ? '' : 'َ'), 'تظهر لام الفعل وتُنصب بفتحة ظاهرة' + (/[ىا]$/.test(mu) ? ' مقدّرة على الألف' : ''));
      return muRow(id, P + stripEnd(mu) + 'َ');
    }
    // majzum
    if (is5(id)) {
      const w0 = buildMudari('marfu').find((x) => x.pron === p.ar).word;
      const w = /و[ُْ]?نَ$/.test(w0) ? w0.replace(/نَ$/, '') + 'ا' : w0.replace(/ن[َِ]$/, '');
      return muRow(id, w, 'حُذفت النون للجزم' + (w.endsWith('وا') ? '، وبقيت الألف الفارقة' : ''));
    }
    if (id === 'antunna' || id === 'hunna') return muRow(id, buildMudari('marfu').find((x) => x.pron === p.ar).word);
    if (id === 'ana' && det.type === 'hamzF' && form === 1) return muRow(id, 'آ' + jzm.slice(2), 'أُدغمت همزتا المضارع');
    return muRow(id, P + jzm, ajwaf || naqis ? 'حُذفت لام الفعل (حرف العلة) للجزم' : undefined);
  });
  const mudari = { marfu: buildMudari('marfu'), mansub: buildMudari('mansub'), majzum: buildMudari('majzum') };

  // ---------- الأمر ----------
  const amr = [];
  const AMR_IDS = ['anta', 'anti', 'antuma', 'antum', 'antunna'];
  let longB = amrB;
  if (ajwaf && amrB.endsWith('ْ')) { const m = amrB.match(/([َُِ])(.)ْ$/); if (m) longB = amrB.slice(0, -2) + LONG[m[1]] + m[2]; }
  if (det.type === 'naqisW' || det.type === 'naqisY') longB = amrB;
  for (const id of AMR_IDS) {
    let w, n;
    if (id === 'anta') w = amrB;
    else if (id === 'anti') {
      if (ajwaf) { w = longB + 'ِي'; n = 'عاد حرف العلة قبل ياء المخاطبة'; }
      else if (naqis) w = deSukun(amrB) + 'ِي';
      else if (mudaf && amrB.endsWith(SH_F)) w = amrB.slice(0, -2) + SH_I + 'ي';
      else w = deSukun(amrB) + 'ِي';
    } else if (id === 'antuma') {
      if (ajwaf) w = longB + 'َا';
      else if (naqis) w = deSukun(amrB) + (amrB.endsWith('ُ') ? 'ُوَا' : 'ِيَا');
      else if (mudaf && amrB.endsWith(SH_F)) w = amrB + 'ا';
      else w = deSukun(amrB) + 'َا';
    } else if (id === 'antum') {
      if (ajwaf) w = longB + 'ُوا';
      else if (naqis) { w = deSukun(amrB) + 'ُوا'; n = 'ألف فارقة بعد واو الجماعة'; }
      else if (mudaf && amrB.endsWith(SH_F)) { w = amrB.slice(0, -2) + SH_U + 'وا'; n = 'ألف فارقة بعد واو الجماعة'; }
      else w = deSukun(amrB) + 'ُوا';
    } else {
      if (naqis) w = deSukun(amrB) + (amrB.endsWith('ُ') ? 'ُونَ' : 'ِينَ');
      else if (mudaf && amrB.endsWith(SH_F)) w = amrB.replace(/(.)\u0651\u064E$/, '$1' + (form === 1 && '\u064E\u064F\u0650'.includes(mu[1]) ? mu[1] : '\u064E') + '$1\u0652') + 'نَ';
      else w = amrB + 'نَ';
    }
    amr.push({ pron: PRONOUNS.find((p) => p.id === id).ar, word: w, note: n });
  }

  // ---------- المصدر ----------
  let masdar;
  if (form === 1) {
    if (opt.masdar) {
      const fromLex = !!(lexEntry && lexEntry.masdar && lexEntry.masdar.includes(opt.masdar));
      masdar = { word: opt.masdar, note: fromLex ? 'مصدر سماعي من المعجم الداخلي' : 'مصدر الثلاثي غير قياسي؛ أُدخل يدويًا' };
      if (fromLex && lexEntry.masdar.length > 1) masdar.others = lexEntry.masdar.slice(1);
    } else masdar = { word: null, note: 'مصدر الفعل الثلاثي غير قياسي، يُؤخذ من المعجم (كِتابة، ضَرْب، عِلْم). مرّر masdar لإظهاره.' };
  } else masdar = { word: fill(masdT, r), note: 'قياسي على وزن ' + FORM_NAMES[form] };
  if (det.type === 'lafifW' && form === 8 && masdar.word) masdar.word = masdar.word.replace(/^اِ[وي]ْتِ/, 'اِتِّ');

  return { root: b, form, formName: FORM_NAMES[form], type: det.type, typeName: TYPES[det.type] || TYPES[det.type], typeNote: note, madi, mudari, amr, masdar, warnings,
    meta: { madiVowel: opt.madiVowel || null, mudariVowel: opt.mudariVowel || null, fromLex: !!lexEntry } };
};

export const listForms = () => Object.entries(FORM_NAMES).map(([n, w]) => ({ form: +n, name: w }));
export const listTypes = () => Object.entries(TYPES).map(([id, name]) => ({ id, name }));

// أدوات داخلية تُشاركها وحدة المبني للمجهول
export const _h = { PRONOUNS, detectType, fill, nz, stripEnd, deSukun, sukun, LONG, TASH, FORM_NAMES, TYPES };
