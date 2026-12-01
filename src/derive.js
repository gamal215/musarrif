// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)

// المشتقات: اسم الفاعل والمفعول، صيغ المبالغة، اسم الزمان والمكان، اسم الآلة، اسم التفضيل.
// المزيد يُشتق من ساق المضارع، والثلاثي المجرد له قوالبه الخاصة.

import { conjugate, detectType, _h } from './index.js';

const { fill, nz, TYPES } = _h;

// ---------- أدوات ----------
const DIAC = /[ً-ّْٰ]/;

// يغيّر حركة الحرف الذي قبل الأخير (بعد إسقاط حركة الإعراب الأخيرة)
const setVowelBeforeLast = (s, v) => {
  const ch = [...s];
  let i = ch.length - 1;
  while (i >= 0 && DIAC.test(ch[i])) i--;
  if (i < 1) return s;
  let k = i - 1;
  while (k >= 0 && DIAC.test(ch[k])) k--;
  for (let m = k + 1; m < i; m++) {
    if ('َُِ'.includes(ch[m])) { ch[m] = v; return ch.join(''); }
  }
  return s;
};

// ---------- الثلاثي المجرد: قوالب اسم الفاعل ----------
const FA1 = {
  sound: '1َا2ِ3', hamzF: 'آ2ِ3', hamzA: '1َائِ3', hamzL: '1َا2ِئ',
  mudaf: '1َا2ّ', mithalW: '1َا2ِ3', mithalY: '1َا2ِ3',
  ajwafW: '1َائِ3', ajwafY: '1َائِ3',
  naqisW: '1َا2ٍ', naqisY: '1َا2ٍ', lafifW: '1َا2ٍ', lafifM: '1َا2ٍ',
};
// ---------- الثلاثي المجرد: قوالب اسم المفعول ----------
const MF1 = {
  sound: 'مَ1ْ2ُو3', hamzF: 'مَأْ2ُو3', hamzA: 'مَ1ْؤُو3', hamzL: 'مَ1ْ2ُوء',
  mudaf: 'مَ1ْ2ُو2', mithalW: 'مَ1ْ2ُو3', mithalY: 'مَ1ْ2ُو3',
  ajwafW: 'مَ1ُو3', ajwafY: 'مَ1ِي3',
  naqisW: 'مَ1ْ2ُوّ', naqisY: 'مَ1ْ2ِيّ', lafifW: 'مَ1ْ2ِيّ', lafifM: 'مَ1ْ2ِيّ',
};
// ---------- صيغ المبالغة (قياسية في الوزن، سماعية في الاستعمال) ----------
const MUB1 = [
  { pattern: '1َ2َّا3', name: 'فَعَّال', note: 'للكثرة: كَتَّاب، قَوَّال' },
  { pattern: '1َ2ُو3', name: 'فَعُول', note: 'للكثرة: أَكُول، شَكُور' },
  { pattern: '1َ2ِي3', name: 'فَعِيل', note: 'للمبالغة: عَلِيم، قَدِير' },
];
const MUB1_WEAK = {
  ajwafW: '1َوَّا3', ajwafY: '1َيَّا3', hamzL: '1َ2َّاء',
  naqisW: '1َ2َّاء', naqisY: '1َ2َّاء', lafifW: '1َ2َّاء', lafifM: '1َ2َّاء',
  mudaf: '1َ2َّا2',
};
// ---------- اسم الزمان والمكان ----------
const ZM1_A = {
  sound: 'مَ1ْ2َ3', hamzF: 'مَأْ2َ3', hamzA: 'مَ1ْ2َ3', hamzL: 'مَ1ْ2َأ',
  mudaf: 'مَ1َ2ّ', mithalY: 'مَ1ْ2َ3',
  ajwafW: 'مَ1َا3', ajwafY: 'مَ1ِي3',
  naqisW: 'مَ1ْ2ًى', naqisY: 'مَ1ْ2ًى', lafifW: 'مَ1ْ2ًى', lafifM: 'مَ1ْ2ًى',
};
const ZM1_I = {
  sound: 'مَ1ْ2ِ3', hamzF: 'مَأْ2ِ3', hamzA: 'مَ1ْ2ِ3', hamzL: 'مَ1ْ2ِئ',
  mudaf: 'مَ1َ2ّ', mithalW: 'مَ1ْ2ِ3', mithalY: 'مَ1ْ2ِ3',
  ajwafW: 'مَ1َا3', ajwafY: 'مَ1ِي3',
  naqisW: 'مَ1ْ2ًى', naqisY: 'مَ1ْ2ًى', lafifW: 'مَ1ْ2ًى', lafifM: 'مَ1ْ2ًى',
};
const ZM_MAFALA = { sound: 'مَ1ْ2َ3َة', hamzF: 'مَأْ2َ3َة', hamzA: 'مَ1ْ2َ3َة', hamzL: 'مَ1ْ2َأَة' };
// أسماء مكان جاءت على غير القياس (سماعية)
const ZM_EXC = {
  'سجد': { word: 'مَسْجِد', note: 'شاذة سماعية على مَفْعِل مع أن مضارعه مضموم العين' },
  'نسك': { word: 'مَنْسِك', note: 'شاذة سماعية' },
  'طلع': { word: 'مَطْلِع', note: 'شاذة سماعية' },
  'شرق': { word: 'مَشْرِق', note: 'شاذة سماعية' },
  'غرب': { word: 'مَغْرِب', note: 'شاذة سماعية' },
};
// ---------- اسم الآلة ----------
const ALA = [
  { pattern: 'مِ1ْ2َ3', name: 'مِفْعَل', note: 'مِنْشَر، مِقْصَل' },
  { pattern: 'مِ1ْ2َا3', name: 'مِفْعَال', note: 'مِفْتَاح، مِقْصَال' },
  { pattern: 'مِ1ْ2َ3َة', name: 'مِفْعَلة', note: 'مِكْنَسَة، مِطْرَقَة' },
];
// ---------- اسم التفضيل ----------
const TAF1 = {
  sound: 'أَ1ْ2َ3', hamzF: 'آ2َ3', hamzA: 'أَ1ْ2َ3', hamzL: 'أَ1ْ2َ3',
  mudaf: 'أَ1َ2ّ', mithalW: 'أَوْ2َ3', mithalY: 'أَيْ2َ3',
  ajwafW: 'أَ1ْوَ3', ajwafY: 'أَ1ْيَ3',
  naqisW: 'أَ1ْ2َى', naqisY: 'أَ1ْ2َى', lafifW: 'أَ1ْ2َى', lafifM: 'أَ1ْ2َى',
};
// أفعل التفضيل الذي جاء على غير قياسه
const TAFDIL_SHADH = {
  'خير': { word: 'خَيْر', note: 'أفعل تفضيل على غير قياس من الخير' },
  'شرر': { word: 'شَرّ', note: 'أفعل تفضيل على غير قياس من الشر' },
  'حبب': { word: 'أَحَبّ', note: 'جاء على أفعل مع حذف همزته في الاستعمال: حَبّ ← أَحَبّ' },
};

// ---------- اشتقاق المزيد من ساق المضارع ----------
const fromMudari = (muWord, form, naqis, kind) => {
  let s = nz(muWord).replace(/^[يتنأ][َُِ]/, 'مُ');
  s = s.replace(/[ُ]$/, '');
  if (naqis) {
    let t = s.replace(/[ىي]$/, '');
    if (kind === 'fa') {
      if (t.endsWith('ِّ')) t = t.slice(0, -2) + 'ٍّ';
      else t = t.replace(/[َُِ]$/, 'ٍ');
      return t;
    }
    if (t.endsWith('ِّ')) t = t.slice(0, -2) + 'ًّ' + 'ى';
    else t = t.replace(/[َُِ]$/, 'ً') + 'ى';
    return t;
  }
  if (kind === 'fa') return (form === 5 || form === 6) ? setVowelBeforeLast(s, 'ِ') : s;
  if (form === 9) return s;
  return setVowelBeforeLast(s, 'َ');
};

/**
 * اشتقاق مشتقات الفعل.
 * @param {string} root الجذر
 * @param {{form?:number, weak?:string, madiVowel?:string, mudariVowel?:string, masdar?:string}} opt
 */
export const derive = (root, opt = {}) => {
  const form = opt.form || 1;
  const c = conjugate(root, opt);
  if (c.error) return { error: c.error };
  const det = detectType(root, opt);
  const type = det.type;
  const b = det.root3;
  const r = [b[0], b[1], b[2]];
  const naqis = ['naqisW', 'naqisY', 'lafifW', 'lafifM'].includes(type);
  const warnings = [];

  let fa, mf, zamanMakan = [], ala = [], mubalagha = [], tafdil = null;

  if (form === 1) {
    const tpl = (t) => (t ? fill(t, r) : null);
    const faw = tpl(FA1[type]);
    fa = faw ? { word: faw, note: 'اسم الفاعل من الثلاثي على وزن ' + (type === 'mudaf' ? 'فاعِل' : 'فاعِل') } : null;
    const mfw = tpl(MF1[type]);
    mf = mfw ? { word: mfw, note: 'اسم المفعول من الثلاثي على وزن مَفْعُول' } : null;

    // المبالغة
    const weakTpl = MUB1_WEAK[type];
    if (weakTpl) {
      mubalagha.push({ word: tpl(weakTpl), pattern: 'فَعَّال', note: 'للكثرة مع الناقص والأجوف', candidate: true });
    } else {
      for (const p of MUB1) mubalagha.push({ word: tpl(p.pattern), pattern: p.name, note: p.note, candidate: true });
    }

    // الزمان والمكان
    const useKasra = type === 'mithalW' || (c.meta && c.meta.mudariVowel === 'i');
    const zmTpl = (useKasra ? ZM1_I : ZM1_A)[type];
    const exc = ZM_EXC[b];
    if (exc) zamanMakan.push({ word: exc.word, pattern: 'مَفْعِل', kind: 'زمان ومكان', note: exc.note });
    else if (zmTpl) zamanMakan.push({ word: tpl(zmTpl), pattern: useKasra ? 'مَفْعِل' : 'مَفْعَل', kind: 'زمان ومكان' });
    const mafalaTpl = ZM_MAFALA[type];
    if (mafalaTpl) zamanMakan.push({ word: tpl(mafalaTpl), pattern: 'مَفْعَلة', kind: 'مكان' });
    if (!zmTpl && !mafalaTpl) warnings.push('اسم الزمان والمكان من هذا النوع يُؤخذ سماعًا.');

    // الآلة: من الثلاثي الصحيح غالبًا
    if (type === 'sound' || type === 'hamzA') {
      for (const p of ALA) ala.push({ word: tpl(p.pattern), pattern: p.name, note: p.note, candidate: true });
    } else warnings.push('اسم الآلة قياسي في الثلاثي الصحيح السالم، ويُؤخذ سماعًا في المعتل والمهموز.');

    // التفضيل
    const shadh = TAFDIL_SHADH[b];
    if (shadh) tafdil = { word: shadh.word, note: shadh.note, shadh: true };
    else if (TAF1[type]) tafdil = { word: tpl(TAF1[type]), note: 'اسم التفضيل على وزن أَفْعَل، ولا يُشتق إلا من فعل ثلاثي تام متصرف مثبت معلوم.' };
    else tafdil = null;
  } else {
    const muWord = c.mudari.marfu.find((x) => x.pron === 'هو').word;
    const FA_W = { 2: 'مُفَعِّل', 3: 'مُفَاعِل', 4: 'مُفْعِل', 5: 'مُتَفَعِّل', 6: 'مُتَفَاعِل', 7: 'مُنْفَعِل', 8: 'مُفْتَعِل', 9: 'مُفْعَلّ', 10: 'مُسْتَفْعِل' };
    const MF_W = { 2: 'مُفَعَّل', 3: 'مُفَاعَل', 4: 'مُفْعَل', 5: 'مُتَفَعَّل', 6: 'مُتَفَاعَل', 7: 'مُنْفَعَل', 8: 'مُفْتَعَل', 9: 'مُفْعَلّ', 10: 'مُسْتَفْعَل' };
    fa = { word: fromMudari(muWord, form, naqis, 'fa'), note: 'اسم الفاعل من ' + c.formName + ' على وزن ' + (FA_W[form] || '') };
    mf = { word: fromMudari(muWord, form, naqis, 'mf'), note: 'اسم المفعول من ' + c.formName + ' على وزن ' + (MF_W[form] || '') };
    zamanMakan.push({ word: mf.word, pattern: 'اسم المفعول', kind: 'زمان ومكان', note: 'المزيد يُشتق اسم الزمان والمكان منه على وزن اسم المفعول' });
    tafdil = null;
    warnings.push('صيغ المبالغة واسم الآلة واسم التفضيل تُؤخذ من الثلاثي المجرد، لا من المزيد.');
  }

  return {
    root: b, form, formName: c.formName, type, typeName: TYPES[type] || type,
    fa, mf, mubalagha, zamanMakan, ala, tafdil,
    masdar: c.masdar,
    warnings: warnings.concat(c.warnings || []),
  };
};

export const listDerivatives = () => [
  { id: 'fa', name: 'اسم الفاعل' },
  { id: 'mf', name: 'اسم المفعول' },
  { id: 'mubalagha', name: 'صيغ المبالغة' },
  { id: 'zamanMakan', name: 'اسم الزمان والمكان' },
  { id: 'ala', name: 'اسم الآلة' },
  { id: 'tafdil', name: 'اسم التفضيل' },
];
