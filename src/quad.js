// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)
// الرباعي المجرد ومزيده: فَعْلَلَ، تَفَعْلَلَ، اِفْعَنْلَلَ، اِفْعَلَلَّ
// القوالب تستخدم 1 2 3 4 لمواضع الحروف الأصلية الأربعة.
import { _h } from './index.js';
const { PRONOUNS, nz, stripEnd, deSukun } = _h;
const fill4 = (tpl, r) => nz(tpl.replaceAll('1', r[0]).replaceAll('2', r[1]).replaceAll('3', r[2]).replaceAll('4', r[3]));

export const QUAD_FORMS = {
  1: { name: 'فَعْلَلَ', note: 'الرباعي المجرد', masdar: 'فَعْلَلَة (دَحْرَجَة) وفِعْلال (زِلْزال)' },
  2: { name: 'تَفَعْلَلَ', note: 'مزيد بحرف: تاء', masdar: 'تَفَعْلُل (تَدَحْرُج)' },
  3: { name: 'اِفْعَنْلَلَ', note: 'مزيد بحرفين: همزة ونون', masdar: 'اِفْعِنْلال (اِحْرِنْجَام)' },
  4: { name: 'اِفْعَلَلَّ', note: 'مزيد بحرفين مع تضعيف اللام', masdar: 'اِفْعِلْلال (اِطْمِئْنَان)' },
};

// [ماضي، ساق المضارع، الأمر، المصدر، اسم الفاعل، اسم المفعول، ماضي المجهول، ساق مضارع المجهول]
const TPL = {
  1: ['1َ2ْ3َ4َ', '1َ2ْ3ِ4ُ', '1َ2ْ3ِ4ْ', '1َ2ْ3َ4َة', 'مُ1َ2ْ3ِ4', 'مُ1َ2ْ3َ4', '1ُ2ْ3ِ4َ', '1َ2ْ3َ4ُ'],
  2: ['تَ1َ2ْ3َ4َ', 'تَ1َ2ْ3َ4ُ', 'تَ1َ2ْ3َ4ْ', 'تَ1َ2ْ3ُ4', 'مُتَ1َ2ْ3ِ4', 'مُتَ1َ2ْ3َ4', 'تُ1ُ2ْ3ِ4َ', 'تَ1َ2ْ3َ4ُ'],
  3: ['اِ1ْ2َنْ3َ4َ', '1ْ2َنْ3ِ4ُ', 'اِ1ْ2َنْ3ِ4ْ', 'اِ1ْ2ِنْ3َا4', 'مُ1ْ2َنْ3ِ4', 'مُ1ْ2َنْ3َ4', 'اُ1ْ2ُنْ3ِ4َ', '1ْ2َنْ3َ4ُ'],
  4: ['اِ1ْ2َ3َ4َّ', '1ْ2َئِ4ُّ', 'اِ1ْ2َئِ4َّ', 'اِ1ْ2ِئْ4َا4', 'مُ1ْ2َئِ4ّ', 'مُ1ْ2َ3َ4ّ', 'اُ1ْ2ُئِ4َّ', '1ْ2َ3َ4ُّ'],
};

const MK = { ana: 'تُ', nahnu: 'نَا', anta: 'تَ', anti: 'تِ', antuma: 'تُمَا', antum: 'تُمْ', antunna: 'تُنَّ' };
const PRE = { ana: 'أُ', nahnu: 'نُ', anta: 'تُ', anti: 'تُ', antuma: 'تُ', antum: 'تُ', antunna: 'تُ', huwa: 'يُ', hiya: 'تُ', huma_m: 'يُ', huma_f: 'تُ', hum: 'يُ', hunna: 'يُ' };
const PRE_FATHA = { ana: 'أَ', nahnu: 'نَ', anta: 'تَ', anti: 'تَ', antuma: 'تَ', antum: 'تَ', antunna: 'تَ', huwa: 'يَ', hiya: 'تَ', huma_m: 'يَ', huma_f: 'تَ', hum: 'يَ', hunna: 'يَ' };
const FIVE = { anti: 'ِينَ', antuma: 'َانِ', antum: 'ُونَ', huma_m: 'َانِ', huma_f: 'َانِ', hum: 'ُونَ' };
const is5 = (id) => ['anti', 'antuma', 'antum', 'huma_m', 'huma_f', 'hum'].includes(id);

const madiTable = (gh, row, mkTpl) => PRONOUNS.map((p) => {
  const id = p.id;
  if (id === 'huwa') return row(id, gh);
  if (id === 'hiya') return row(id, gh + 'تْ');
  if (id === 'huma_m') return row(id, gh + 'ا');
  if (id === 'huma_f') return row(id, gh + 'تَا');
  if (id === 'hum') return row(id, stripEnd(gh) + 'ُوا', 'واو الجماعة تتبعها ألف فارقة');
  const mk = mkTpl || stripEnd(gh) + 'ْ';
  if (id === 'hunna') return row(id, mkTpl ? mk.replace(/نْ$/, 'نَّ') : mk + 'نَ');
  if (mkTpl && id === 'nahnu') return row(id, mk.replace(/نْ$/, 'نَّ') + 'ا');
  return row(id, mk + MK[id]);
});

const mudariStates = (mu, row, pre = PRE) => {
  const build = (state) => PRONOUNS.map((p) => {
    const id = p.id, P = pre[id];
    if (state === 'marfu') {
      if (is5(id)) return row(id, P + stripEnd(mu) + FIVE[id]);
      if (id === 'antunna' || id === 'hunna') return row(id, P + stripEnd(mu) + 'ْنَ');
      return row(id, P + mu);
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
    return row(id, P + stripEnd(mu) + 'ْ');
  });
  return { marfu: build('marfu'), mansub: build('mansub'), majzum: build('majzum') };
};

export const conjugateQuad = (root, opt = {}) => {
  const b = String(root || '').replace(/[ً-ْٰ]/g, '').trim();
  if (b.length !== 4) return { error: 'جذر الرباعي أربعة أحرف: ' + b };
  const form = opt.form || 1;
  const t = TPL[form];
  if (!t) return { error: 'الأوزان الرباعية المدعومة من ١ إلى ٤' };
  const r = [b[0], b[1], b[2], b[3]];
  const row = (id, word, note) => ({ pron: PRONOUNS.find((p) => p.id === id).ar, word: nz(word), note: note || undefined });
  const gh = fill4(t[0], r), mu = fill4(t[1], r), amrBase = fill4(t[2], r);
  const mkTpl = form === 4 ? fill4('اِ1ْ2َ3ْ4َ4ْ', r) : null;
  const madi = madiTable(gh, row, mkTpl);
  const mudari = mudariStates(mu, row, form === 1 ? PRE : PRE_FATHA);
  const amr = ['anta', 'anti', 'antuma', 'antum', 'antunna'].map((id) => {
    if (id === 'anta') return row(id, amrBase);
    if (id === 'anti') return row(id, deSukun(amrBase) + 'ِي');
    if (id === 'antuma') return row(id, deSukun(amrBase) + 'َا');
    if (id === 'antum') return row(id, deSukun(amrBase) + 'ُوا', 'ألف فارقة بعد واو الجماعة');
    if (form === 4) return row(id, fill4('اِ1ْ2َئْ4ِ4َّ', r));
    return row(id, amrBase + 'نَ');
  });
  return {
    root: b, form, formName: QUAD_FORMS[form].name, type: 'quad', typeName: 'رباعي', typeNote: QUAD_FORMS[form].note,
    madi, mudari, amr,
    masdar: { word: fill4(t[3], r), note: 'قياسي على وزن ' + QUAD_FORMS[form].masdar },
    fa: { word: fill4(t[4], r), note: 'اسم الفاعل' },
    mf: { word: fill4(t[5], r), note: 'اسم المفعول' },
    warnings: [],
  };
};

export const conjugateQuadPassive = (root, opt = {}) => {
  const b = String(root || '').replace(/[ً-ْٰ]/g, '').trim();
  if (b.length !== 4) return { error: 'جذر الرباعي أربعة أحرف: ' + b };
  const form = opt.form || 1;
  const t = TPL[form];
  if (!t) return { error: 'الأوزان الرباعية المدعومة من ١ إلى ٤' };
  const r = [b[0], b[1], b[2], b[3]];
  const row = (id, word) => ({ pron: PRONOUNS.find((p) => p.id === id).ar, word: nz(word) });
  const gh = fill4(t[6], r), mu = fill4(t[7], r);
  const mkTpl = form === 4 ? fill4('اُ1ْ2ُئْ4ِ4ْ', r) : null;
  return {
    root: b, form, formName: QUAD_FORMS[form].name, type: 'quad', typeName: 'رباعي', voice: 'passive',
    madi: madiTable(gh, row, mkTpl), mudari: mudariStates(mu, row), amr: null,
    masdar: { word: null, note: 'لا أمر ولا مصدر للمبني للمجهول' }, warnings: [],
  };
};
