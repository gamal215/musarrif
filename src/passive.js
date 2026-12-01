// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)
// المبني للمجهول: تُضم الفاء (وما قبلها من حروف الزيادة) ويُكسر ما قبل الآخر في الماضي،
// وتُضم حرف المضارعة ويُفتح ما قبل الآخر في المضارع.
import { _h } from './index.js';

const { PRONOUNS, detectType, fill, nz, stripEnd, deSukun, FORM_NAMES, TYPES } = _h;

// [ماضي الغائب, ماضي المتكلم/المخاطب, ساق المضارع, بادئة المضارع]
const P = {
  1: {
    sound: ['1ُ2ِ3َ', '1ُ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    hamzF: ['أُ2ِ3َ', 'أُ2ِ3ْ', 'أْ2َ3ُ', 'u'],
    hamzA: ['1ُ2ِ3َ', '1ُ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    hamzL: ['1ُ2ِ3َ', '1ُ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    mudaf: ['1ُ2َّ', '1ُ2ِ2ْ', '1ُ2ُّ', 'u'],
    mithalW: ['1ُ2ِ3َ', '1ُ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    mithalY: ['1ُ2ِ3َ', '1ُ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    ajwafW: ['1ِي3َ', '1ِي3ْ', '1َا3ُ', 'u'],
    ajwafY: ['1ِي3َ', '1ِي3ْ', '1َا3ُ', 'u'],
    naqisW: ['1ُ2ِيَ', '1ُ2ِي', '1ْ2َى', 'u'],
    naqisY: ['1ُ2ِيَ', '1ُ2ِي', '1ْ2َى', 'u'],
  },
  2: {
    sound: ['1ُ2ِّ3َ', '1ُ2ِّ3ْ', '1َ2َّ3ُ', 'u'],
    hamzF: ['1ُ2ِّ3َ', '1ُ2ِّ3ْ', '1َ2َّ3ُ', 'u'],
    hamzA: ['1ُ2ِّ3َ', '1ُ2ِّ3ْ', '1َ2َّ3ُ', 'u'],
    hamzL: ['1ُ2ِّ3َ', '1ُ2ِّ3ْ', '1َ2َّ3ُ', 'u'],
    mudaf: ['1ُ2ِّ2َ', '1ُ2ِّ2ْ', '1َ2َّ2ُ', 'u'],
    mithalW: ['1ُ2ِّ3َ', '1ُ2ِّ3ْ', '1َ2َّ3ُ', 'u'],
    mithalY: ['1ُ2ِّ3َ', '1ُ2ِّ3ْ', '1َ2َّ3ُ', 'u'],
    ajwafW: ['1ُوِّ3َ', '1ُوِّ3ْ', '1َوَّ3ُ', 'u'],
    ajwafY: ['1ُيِّ3َ', '1ُيِّ3ْ', '1َيَّ3ُ', 'u'],
    naqisW: ['1ُ2ِّيَ', '1ُ2ِّي', '1َ2َّى', 'u'],
    naqisY: ['1ُ2ِّيَ', '1ُ2ِّي', '1َ2َّى', 'u'],
  },
  3: {
    sound: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    hamzF: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    hamzA: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    hamzL: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    mudaf: ['1ُو2َّ', '1ُو2ِ2ْ', '1َا2ُّ', 'u'],
    mithalW: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    mithalY: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    ajwafW: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    ajwafY: ['1ُو2ِ3َ', '1ُو2ِ3ْ', '1َا2َ3ُ', 'u'],
    naqisW: ['1ُو2ِيَ', '1ُو2ِي', '1َا2َى', 'u'],
    naqisY: ['1ُو2ِيَ', '1ُو2ِي', '1َا2َى', 'u'],
  },
  4: {
    sound: ['أُ1ْ2ِ3َ', 'أُ1ْ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    hamzF: ['أُ2ِ3َ', 'أُ2ِ3ْ', '2َ3ُ', 'u'],
    hamzA: ['أُ1ْ2ِ3َ', 'أُ1ْ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    hamzL: ['أُ1ْ2ِ3َ', 'أُ1ْ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    mudaf: ['أُ1ِ2َّ', 'أُ1ِ2ِ2ْ', '1ِ2ُّ', 'u'],
    mithalW: ['أُ1ْ2ِ3َ', 'أُ1ْ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    mithalY: ['أُ1ْ2ِ3َ', 'أُ1ْ2ِ3ْ', '1ْ2َ3ُ', 'u'],
    ajwafW: ['أُ1ِي3َ', 'أُ1ِي3ْ', '1َا3ُ', 'u'],
    ajwafY: ['أُ1ِي3َ', 'أُ1ِي3ْ', '1َا3ُ', 'u'],
    naqisW: ['أُ1ْ2ِيَ', 'أُ1ْ2ِي', '1ْ2َى', 'u'],
    naqisY: ['أُ1ْ2ِيَ', 'أُ1ْ2ِي', '1ْ2َى', 'u'],
  },
  5: {
    sound: ['تُ1ُ2ِّ3َ', 'تُ1ُ2ِّ3ْ', 'تَ1َ2َّ3ُ', 'u'],
    hamzF: ['تُ1ُ2ِّ3َ', 'تُ1ُ2ِّ3ْ', 'تَ1َ2َّ3ُ', 'u'],
    hamzA: ['تُ1ُ2ِّ3َ', 'تُ1ُ2ِّ3ْ', 'تَ1َ2َّ3ُ', 'u'],
    hamzL: ['تُ1ُ2ِّ3َ', 'تُ1ُ2ِّ3ْ', 'تَ1َ2َّ3ُ', 'u'],
    mudaf: ['تُ1ُ2ِّ2َ', 'تُ1ُ2ِّ2ْ', 'تَ1َ2َّ2ُ', 'u'],
    mithalW: ['تُ1ُ2ِّ3َ', 'تُ1ُ2ِّ3ْ', 'تَ1َ2َّ3ُ', 'u'],
    mithalY: ['تُ1ُ2ِّ3َ', 'تُ1ُ2ِّ3ْ', 'تَ1َ2َّ3ُ', 'u'],
    ajwafW: ['تُ1ُوِّ3َ', 'تُ1ُوِّ3ْ', 'تَ1َوَّ3ُ', 'u'],
    ajwafY: ['تُ1ُيِّ3َ', 'تُ1ُيِّ3ْ', 'تَ1َيَّ3ُ', 'u'],
    naqisW: ['تُ1ُ2ِّيَ', 'تُ1ُ2ِّي', 'تَ1َ2َّى', 'u'],
    naqisY: ['تُ1ُ2ِّيَ', 'تُ1ُ2ِّي', 'تَ1َ2َّى', 'u'],
  },
  6: {
    sound: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    hamzF: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    hamzA: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    hamzL: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    mudaf: ['تُ1ُ2َّ', 'تُ1ُ2ِ2ْ', 'تَ1َا2ُّ', 'u'],
    mithalW: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    mithalY: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    ajwafW: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    ajwafY: ['تُ1ُ2ِ3َ', 'تُ1ُ2ِ3ْ', 'تَ1َا2َ3ُ', 'u'],
    naqisW: ['تُ1ُ2ِيَ', 'تُ1ُ2ِيْ', 'تَ1َا2َى', 'u'],
    naqisY: ['تُ1ُ2ِيَ', 'تُ1ُ2ِيْ', 'تَ1َا2َى', 'u'],
  },
  7: {
    sound: ['اُنْ1ُ2ِ3َ', 'اُنْ1ُ2ِ3ْ', 'نْ1َ2َ3ُ', 'u'],
    hamzF: ['اُنْ1ُ2ِ3َ', 'اُنْ1ُ2ِ3ْ', 'نْ1َ2َ3ُ', 'u'],
    hamzA: ['اُنْ1ُ2ِ3َ', 'اُنْ1ُ2ِ3ْ', 'نْ1َ2َ3ُ', 'u'],
    hamzL: ['اُنْ1ُ2ِ3َ', 'اُنْ1ُ2ِ3ْ', 'نْ1َ2َ3ُ', 'u'],
    mudaf: ['اُنْ1ُ2َّ', 'اُنْ1ُ2ِ2ْ', 'نْ1َ2ُّ', 'u'],
    mithalW: null,
    mithalY: ['اُنْ1ُ2ِ3َ', 'اُنْ1ُ2ِ3ْ', 'نْ1َ2َ3ُ', 'u'],
    ajwafW: ['اُنْ1ِي3َ', 'اُنْ1ِي3ْ', 'نْ1َا3ُ', 'u'],
    ajwafY: ['اُنْ1ِي3َ', 'اُنْ1ِي3ْ', 'نْ1َا3ُ', 'u'],
    naqisW: ['اُنْ1ُ2ِيَ', 'اُنْ1ُ2ِي', 'نْ1َ2َى', 'u'],
    naqisY: ['اُنْ1ُ2ِيَ', 'اُنْ1ُ2ِي', 'نْ1َ2َى', 'u'],
  },
  8: {
    sound: ['اُ1ْتُ2ِ3َ', 'اُ1ْتُ2ِ3ْ', '1ْتَ2َ3ُ', 'u'],
    hamzF: ['اُتُّ2ِ3َ', 'اُتُّ2ِ3ْ', 'تُّ2َ3ُ', 'u'],
    hamzA: ['اُ1ْتُ2ِ3َ', 'اُ1ْتُ2ِ3ْ', '1ْتَ2َ3ُ', 'u'],
    hamzL: ['اُ1ْتُ2ِ3َ', 'اُ1ْتُ2ِ3ْ', '1ْتَ2َ3ُ', 'u'],
    mudaf: ['اُ1ْتُ2َّ', 'اُ1ْتُ2ِ2ْ', '1ْتَ2ُّ', 'u'],
    mithalW: ['اُتُّ2ِ3َ', 'اُتُّ2ِ3ْ', 'تُّ2َ3ُ', 'u'],
    mithalY: ['اُ1ْتُ2ِ3َ', 'اُ1ْتُ2ِ3ْ', '1ْتَ2َ3ُ', 'u'],
    ajwafW: ['اُ1ْتِي3َ', 'اُ1ْتِي3ْ', '1ْتَا3ُ', 'u'],
    ajwafY: ['اُ1ْتِي3َ', 'اُ1ْتِي3ْ', '1ْتَا3ُ', 'u'],
    naqisW: ['اُ1ْتُ2ِيَ', 'اُ1ْتُ2ِي', '1ْتَ2َى', 'u'],
    naqisY: ['اُ1ْتُ2ِيَ', 'اُ1ْتُ2ِي', '1ْتَ2َى', 'u'],
  },
  9: {
    _any: ['اُ1ْ2ُ3َّ', 'اُ1ْ2ُ3ِ3ْ', '1ْ2َ3ُّ', 'u'],
  },
  10: {
    sound: ['اُسْتُ1ْ2ِ3َ', 'اُسْتُ1ْ2ِ3ْ', 'سْتَ1ْ2َ3ُ', 'u'],
    hamzF: ['اُسْتُ1ْ2ِ3َ', 'اُسْتُ1ْ2ِ3ْ', 'سْتَ1ْ2َ3ُ', 'u'],
    hamzA: ['اُسْتُ1ْ2ِ3َ', 'اُسْتُ1ْ2ِ3ْ', 'سْتَ1ْ2َ3ُ', 'u'],
    hamzL: ['اُسْتُ1ْ2ِ3َ', 'اُسْتُ1ْ2ِ3ْ', 'سْتَ1ْ2َ3ُ', 'u'],
    mudaf: ['اُسْتُ1ِ2َّ', 'اُسْتُ1ِ2ِ2ْ', 'سْتَ1ِ2ُّ', 'u'],
    mithalW: ['اُسْتُ1ْ2ِ3َ', 'اُسْتُ1ْ2ِ3ْ', 'سْتَ1ْ2َ3ُ', 'u'],
    mithalY: ['اُسْتُ1ْ2ِ3َ', 'اُسْتُ1ْ2ِ3ْ', 'سْتَ1ْ2َ3ُ', 'u'],
    ajwafW: ['اُسْتُ1ِي3َ', 'اُسْتُ1ِي3ْ', 'سْتَ1َا3ُ', 'u'],
    ajwafY: ['اُسْتُ1ِي3َ', 'اُسْتُ1ِي3ْ', 'سْتَ1َا3ُ', 'u'],
    naqisW: ['اُسْتُ1ْ2ِيَ', 'اُسْتُ1ْ2ِي', 'سْتَ1ْ2َى', 'u'],
    naqisY: ['اُسْتُ1ْ2ِيَ', 'اُسْتُ1ْ2ِي', 'سْتَ1ْ2َى', 'u'],
  },
};

export const conjugatePassive = (root, opt = {}) => {
  const form = opt.form || 1;
  const det = detectType(root, opt);
  if (det.error) return { error: det.error };
  const type = form === 9 ? 'any' : det.type;
  const cell = form === 9 ? P[9]._any : (P[form] && P[form][type]);
  if (!cell) {
    if (form === 7 && det.type === 'mithalW') return { error: 'المثال الواوي لا يجيء على وزن اِنْفَعَلَ قياسًا', root: det.root3 };
    return { error: 'هذا التركيب غير مدعوم في المبني للمجهول: ' + FORM_NAMES[form] + ' مع ' + (TYPES[det.type] || det.type) };
  }
  const b = det.root3;
  const r = [b[0], b[1], b[2]];
  const [ghT, mkT, muT, pre] = cell;
  const gh = fill(ghT, r), mk = fill(mkT, r), mu = fill(muT, r);
  const naqis = det.type === 'naqisW' || det.type === 'naqisY';
  const ajwaf = det.type === 'ajwafW' || det.type === 'ajwafY';
  const mudaf = det.type === 'mudaf' || form === 9;
  const rows = [];
  const row = (id, word, note) => ({ pron: PRONOUNS.find((p) => p.id === id).ar, word, note: note || undefined });

  // ---------- الماضي ----------
  const madi = PRONOUNS.map((p) => {
    const id = p.id;
    if (id === 'huwa') return row(id, gh, 'ضُمّت الفاء وكُسر ما قبل الآخر');
    if (id === 'huma_m') return row(id, gh + 'ا');
    if (id === 'hiya') return row(id, naqis ? gh + 'تْ' : gh + 'تْ');
    if (id === 'huma_f') return row(id, gh + 'تَا');
    if (id === 'hum') {
      if (naqis) return row(id, gh.replace(/ِيَ$/, 'ُوا'), 'حُذفت الياء قبل واو الجماعة، وكُتبت ألف فارقة');
      if (mudaf && gh.endsWith('\u0651')) return row(id, gh.slice(0, -2) + 'ُ' + '\u0651' + 'وا');
      return row(id, stripEnd(gh) + 'ُوا', 'واو الجماعة تتبعها ألف فارقة');
    }
    if (id === 'hunna') {
      if (naqis) return row(id, gh.replace(/ِيَ$/, 'ِينَ'));
      return row(id, mk + 'نَ');
    }
    const MK = { ana: 'تُ', nahnu: 'نَا', anta: 'تَ', anti: 'تِ', antuma: 'تُمَا', antum: 'تُمْ', antunna: 'تُنَّ' };
    return row(id, mk + MK[id]);
  });

  // ---------- المضارع ----------
  const preV = 'ُ';
  const pre3 = { ana: 'أ', nahnu: 'ن', anta: 'ت', anti: 'ت', antuma: 'ت', antum: 'ت', antunna: 'ت', huwa: 'ي', hiya: 'ت', huma_m: 'ي', huma_f: 'ت', hum: 'ي', hunna: 'ي' };
  let jzm;
  if (ajwaf) jzm = mu.replace(/([َُِ])[اوي](.?)[َُِ]$/, '$1$2ْ');
  else if (naqis) jzm = mu.replace(/[ويى]$/, '');
  else if (mudaf) jzm = mu.replace(/(.)ّ([َُِ])$/, '$1$2$1ْ');
  else jzm = mu.replace(/[َُِ]$/, '') + 'ْ';
  const is5 = (id) => ['anti', 'antuma', 'antum', 'huma_m', 'huma_f', 'hum'].includes(id);
  const FIVE = { anti: 'ِينَ', antuma: 'َانِ', antum: 'ُونَ', huma_m: 'َانِ', huma_f: 'َانِ', hum: 'ُونَ' };
  const SH_F = '\u0651\u064E', SH_I = '\u0651\u0650';
  const build = (state) => PRONOUNS.map((p) => {
    const id = p.id, P0 = pre3[id] + preV;
    if (state === 'marfu') {
      if (is5(id)) {
        if (id === 'anti' && naqis && mu.endsWith('َى')) return row(id, P0 + mu.replace(/َى$/, 'َيْ') + 'نَ');
        if ((id === 'antuma' || id === 'huma_m' || id === 'huma_f') && naqis && mu.endsWith('َى')) return row(id, P0 + mu.replace(/َى$/, 'َيَا') + 'نِ');
        if ((id === 'antum' || id === 'hum') && naqis) return row(id, P0 + mu.replace(/َى$/, 'ُونَ'), 'حُذفت الألف قبل واو الجماعة ودلّت عليها الضمة');
        if ((id === 'antum' || id === 'hum') && mudaf && mu.endsWith('\u0651')) return row(id, P0 + mu + 'ونَ');
        if (id === 'anti' && mudaf && mu.endsWith('\u0651')) return row(id, P0 + mu.slice(0, -2) + SH_I + 'ينَ');
        if ((id === 'antuma' || id === 'huma_m' || id === 'huma_f') && mudaf && mu.endsWith('\u0651')) return row(id, P0 + mu.slice(0, -2) + SH_F + 'انِ');
        return row(id, P0 + stripEnd(mu) + FIVE[id]);
      }
      if (id === 'antunna' || id === 'hunna') {
        if (ajwaf) return row(id, P0 + jzm + 'نَ');
        if (mudaf) {
          let ex = mu.replace(/(.)ّ([َُِ])$/, '$1\u064E$1\u0652');
          if (form === 1) ex = ex.replace(/^(.)[َُِ]/, '$1\u0652');
          return row(id, P0 + ex + 'نَ', 'فُكّ الإدغام قبل نون النسوة');
        }
        if (naqis) return row(id, P0 + mu.replace(/َى$/, 'َي') + 'نَ');
        return row(id, P0 + stripEnd(mu) + 'ْ' + 'نَ');
      }
      return row(id, P0 + mu);
    }
    if (state === 'mansub') {
      if (id === 'antunna' || id === 'hunna') return row(id, build('marfu').find((x) => x.pron === p.ar).word);
      if (is5(id)) {
        const w0 = build('marfu').find((x) => x.pron === p.ar).word;
        const w = w0.endsWith('ونَ') ? w0.slice(0, -3) + 'وا' : w0.replace(/ن[َِ]$/, '');
        return row(id, w, 'حُذفت النون للنصب');
      }
      return row(id, stripEnd(mu) + 'َ');
    }
    if (is5(id)) {
      const w0 = build('marfu').find((x) => x.pron === p.ar).word;
      const w = w0.endsWith('ونَ') ? w0.slice(0, -3) + 'وا' : w0.replace(/ن[َِ]$/, '');
      return row(id, w, 'حُذفت النون للجزم');
    }
    if (id === 'antunna' || id === 'hunna') return row(id, build('marfu').find((x) => x.pron === p.ar).word);
    return row(id, P0 + jzm, ajwaf || naqis ? 'حُذفت لام الفعل للجزم' : undefined);
  });
  const mudari = { marfu: build('marfu'), mansub: build('mansub'), majzum: build('majzum') };
  return {
    root: b, form, formName: FORM_NAMES[form], type: det.type, typeName: TYPES[det.type],
    voice: 'passive',
    typeNote: 'المبني للمجهول: تُضم الفاء وما قبلها من الزيادة ويُكسر ما قبل الآخر ماضيًا، وتُضم المضارعة ويُفتح ما قبل الآخر مضارعًا',
    madi, mudari, amr: null,
    masdar: { word: null, note: 'لا أمر ولا مصدر للمبني للمجهول' },
    warnings: det.unsure ? ['عين الجذر ألف: افترضنا الواوي؛ مرّر weak:"y" إن كان يائيًا.'] : [],
  };
};
