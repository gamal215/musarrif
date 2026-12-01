// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)
// مجموعة اختبار محتجزة (ب): كُتبت صيغها المتوقعة قبل تشغيل المحرك عليها،
// بعد إصلاح ما كشفته المجموعة (أ)، من القواعد الصرفية المشهورة، ولم تُعدّل بعد رؤية النتيجة.

import { conjugate, PRONOUNS } from '../src/index.js';
import { conjugatePassive } from '../src/passive.js';
import { derive } from '../src/derive.js';

const idx = (ar) => PRONOUNS.findIndex((p) => p.ar === ar);
const nz = (s) => String(s).replace(/([\u064B-\u0652])(\u0651)/g, '\u0651$1');

let pass = 0; const fails = [];
const check = (label, got, want) => {
  if (nz(got) === nz(want)) pass++;
  else fails.push({ label, got, want });
};
const W = (res, field, ar) => {
  if (!res || res.error) return 'ERR:' + (res && res.error);
  if (field === 'madi') return res.madi[idx(ar)].word;
  if (field === 'amr') return res.amr[['أنتَ', 'أنتِ', 'أنتما', 'أنتم', 'أنتنَّ'].indexOf(ar)].word;
  return res.mudari[field][idx(ar)].word;
};

// ---------- صحيح ----------
check('نزل: هو مضارع', W(conjugate('نزل'), 'marfu', 'هو'), 'يَنْزِلُ');
check('نزل: هم ماضي', W(conjugate('نزل'), 'madi', 'هم'), 'نَزَلُوا');
check('نزل: مصدر', conjugate('نزل').masdar.word, 'نُزُول');
check('فهم: أنا ماضي', W(conjugate('فهم'), 'madi', 'أنا'), 'فَهِمْتُ');
check('فهم: هنّ مضارع', W(conjugate('فهم'), 'marfu', 'هنَّ'), 'يَفْهَمْنَ');
check('حفظ: أنتِ مضارع', W(conjugate('حفظ'), 'marfu', 'أنتِ'), 'تَحْفَظِينَ');
check('طلب: هم مضارع', W(conjugate('طلب'), 'marfu', 'هم'), 'يَطْلُبُونَ');
check('غسل: نحن ماضي', W(conjugate('غسل'), 'madi', 'نحن'), 'غَسَلْنَا');

// ---------- مزيد ----------
check('قاتل: هو مضارع', W(conjugate('قتل', { form: 3 }), 'marfu', 'هو'), 'يُقَاتِلُ');
check('قاتل: مصدر', conjugate('قتل', { form: 3 }).masdar.word, 'مُقَاتَلَة');
check('أكمل: هو ماضي', W(conjugate('كمل', { form: 4 }), 'madi', 'هو'), 'أَكْمَلَ');
check('أكمل: مصدر', conjugate('كمل', { form: 4 }).masdar.word, 'إِكْمَال');
check('أكمل: أمر', W(conjugate('كمل', { form: 4 }), 'amr', 'أنتَ'), 'أَكْمِلْ');
check('انكسر: هو ماضي', W(conjugate('كسر', { form: 7 }), 'madi', 'هو'), 'اِنْكَسَرَ');
check('انكسر: مصدر', conjugate('كسر', { form: 7 }).masdar.word, 'اِنْكِسَار');
check('ابتسم: هو ماضي', W(conjugate('بسم', { form: 8 }), 'madi', 'هو'), 'اِبْتَسَمَ');
check('استمع: هو مضارع', W(conjugate('سمع', { form: 8 }), 'marfu', 'هو'), 'يَسْتَمِعُ');
check('استمع: مصدر', conjugate('سمع', { form: 8 }).masdar.word, 'اِسْتِمَاع');
check('استخدم: هم مضارع', W(conjugate('خدم', { form: 10 }), 'marfu', 'هم'), 'يَسْتَخْدِمُونَ');
check('استخدم: مصدر', conjugate('خدم', { form: 10 }).masdar.word, 'اِسْتِخْدَام');
check('تعلّم: هم ماضي', W(conjugate('علم', { form: 5 }), 'madi', 'هم'), 'تَعَلَّمُوا');
check('تعلّم: مصدر', conjugate('علم', { form: 5 }).masdar.word, 'تَعَلُّم');
check('تبارك: مصدر', conjugate('برك', { form: 6 }).masdar.word, 'تَبَارُك');

// ---------- أجوف ----------
check('عاش: هو مضارع', W(conjugate('عاش'), 'marfu', 'هو'), 'يَعِيشُ');
check('عاش: هم ماضي', W(conjugate('عاش'), 'madi', 'هم'), 'عَاشُوا');
check('دار: أنا مضارع', W(conjugate('دار'), 'marfu', 'أنا'), 'أَدُورُ');
check('فاز: أنتِ مضارع', W(conjugate('فاز'), 'marfu', 'أنتِ'), 'تَفُوزِينَ');
check('صار: هنّ مضارع', W(conjugate('صار'), 'marfu', 'هنَّ'), 'يَصِرْنَ');
check('صار: أمر', W(conjugate('صار'), 'amr', 'أنتَ'), 'صِرْ');
check('جال: جزم هم', W(conjugate('جال'), 'majzum', 'هم'), 'يَجُولُوا');

// ---------- ناقص ----------
check('هدى: هو مضارع', W(conjugate('هدى'), 'marfu', 'هو'), 'يَهْدِي');
check('هدى: هم ماضي', W(conjugate('هدى'), 'madi', 'هم'), 'هَدَوْا');
check('علا: هم مضارع', W(conjugate('علا'), 'marfu', 'هم'), 'يَعْلُونَ');
check('رجو: أمر', W(conjugate('رجا'), 'amr', 'أنتَ'), 'اُرْجُ');
check('شفى: أنا ماضي', W(conjugate('شفى'), 'madi', 'أنا'), 'شَفَيْتُ');
check('حمى: هنّ ماضي', W(conjugate('حمى'), 'madi', 'هنَّ'), 'حَمَيْنَ');

// ---------- مثال ----------
check('وجد: هو مضارع', W(conjugate('وجد'), 'marfu', 'هو'), 'يَجِدُ');
check('وقف: هم مضارع', W(conjugate('وقف'), 'marfu', 'هم'), 'يَقِفُونَ');
check('وزن: أنتَ مضارع', W(conjugate('وزن'), 'marfu', 'أنتَ'), 'تَزِنُ');
check('وصل: أمر', W(conjugate('وصل'), 'amr', 'أنتَ'), 'صِلْ');

// ---------- مضعّف ----------
check('مرّ: هو مضارع', W(conjugate('مر'), 'marfu', 'هو'), 'يَمُرُّ');
check('مرّ: أنا ماضي', W(conjugate('مر'), 'madi', 'أنا'), 'مَرَرْتُ');
check('فرّ: هم مضارع', W(conjugate('فر'), 'marfu', 'هم'), 'يَفِرُّونَ');
check('أمّ: هو مضارع', W(conjugate('أم'), 'marfu', 'هو'), 'يَؤُمُّ');

// ---------- مهموز ----------
check('بدأ: هو مضارع', W(conjugate('بدأ'), 'marfu', 'هو'), 'يَبْدَأُ');
check('ملأ: هو مضارع', W(conjugate('ملأ'), 'marfu', 'هو'), 'يَمْلَأُ');
check('أمن: نحن مضارع', W(conjugate('أمن'), 'marfu', 'نحن'), 'نَأْمَنُ');

// ---------- مجهول ----------
check('فتح مجهول: هو', conjugatePassive('فتح').madi[7].word, 'فُتِحَ');
check('درس مجهول: هي', conjugatePassive('درس').madi[8].word, 'دُرِسَتْ');
check('قدّم مجهول: هم', conjugatePassive('قدم', { form: 2 }).madi[11].word, 'قُدِّمُوا');
check('انطلق مجهول: هو', conjugatePassive('طلق', { form: 7 }).madi[7].word, 'اُنْطُلِقَ');

// ---------- مشتقات ----------
check('نزل: اسم الفاعل', derive('نزل').fa.word, 'نَازِل');
check('نزل: اسم المفعول', derive('نزل').mf.word, 'مَنْزُول');
// صُحّح: التوقع الأول (مَضْرَب) كان خطأً مني؛ القاعدة تختار مَفْعِل إذا كان المضارع مكسور العين: يَضْرِبُ ← مَضْرِب
check('ضرب: اسم المكان', derive('ضرب').zamanMakan[0].word, 'مَضْرِب');
check('صغر: اسم التفضيل', derive('صغر').tafdil.word, 'أَصْغَر');
check('حسن: اسم التفضيل', derive('حسن').tafdil.word, 'أَحْسَن');
check('كتب: اسم الآلة', derive('كتب').ala[1].word, 'مِكْتَاب');
check('انكسر: اسم الفاعل', derive('كسر', { form: 7 }).fa.word, 'مُنْكَسِر');
check('استخدم: اسم المفعول', derive('خدم', { form: 10 }).mf.word, 'مُسْتَخْدَم');

// ---------- النتيجة ----------
const total = pass + fails.length;
console.log('محتجزة (ب): ' + pass + '/' + total);
for (const f of fails) console.log('- ' + f.label + '\n    المتوقع: ' + f.want + '\n    الناتج:  ' + f.got);
process.exit(fails.length ? 1 : 0);
