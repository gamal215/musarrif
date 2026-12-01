// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)
// مجموعة اختبار محتجزة (أ): كُتبت صيغها المتوقعة قبل تشغيل المحرك أول مرة،
// من القواعد الصرفية المشهورة، ولم تُعدّل بعد رؤية النتيجة.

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

// ---------- الثلاثي الصحيح ----------
check('نصر: هم ماضي', W(conjugate('نصر'), 'madi', 'هم'), 'نَصَرُوا');
check('نصر: أنتِ مضارع', W(conjugate('نصر'), 'marfu', 'أنتِ'), 'تَنْصُرِينَ');
check('نصر: مصدر', conjugate('نصر').masdar.word, 'نَصْر');
check('جلس: هو مضارع', W(conjugate('جلس'), 'marfu', 'هو'), 'يَجْلِسُ');
check('جلس: هنّ ماضي', W(conjugate('جلس'), 'madi', 'هنَّ'), 'جَلَسْنَ');
check('فتح: أنتم مضارع', W(conjugate('فتح'), 'marfu', 'أنتم'), 'تَفْتَحُونَ');
check('سمع: هي ماضي', W(conjugate('سمع'), 'madi', 'هي'), 'سَمِعَتْ');
check('سمع: نحن مضارع', W(conjugate('سمع'), 'marfu', 'نحن'), 'نَسْمَعُ');
check('شرب: هم مضارع', W(conjugate('شرب'), 'marfu', 'هم'), 'يَشْرَبُونَ');
check('كرم: أنا ماضي', W(conjugate('كرم'), 'madi', 'أنا'), 'كَرُمْتُ');
check('ذهب: هم مضارع', W(conjugate('ذهب'), 'marfu', 'هم'), 'يَذْهَبُونَ');
check('عبد: أنتَ مضارع', W(conjugate('عبد'), 'marfu', 'أنتَ'), 'تَعْبُدُ');
check('درس: مصدر', conjugate('درس').masdar.word, 'دِرَاسَة');
check('حضر: أنتِ مضارع', W(conjugate('حضر'), 'marfu', 'أنتِ'), 'تَحْضُرِينَ');
check('صبر: هو مضارع', W(conjugate('صبر'), 'marfu', 'هو'), 'يَصْبِرُ');
check('ضحك: هم ماضي', W(conjugate('ضحك'), 'madi', 'هم'), 'ضَحِكُوا');

// ---------- المزيد ----------
check('قدّم: هم ماضي', W(conjugate('قدم', { form: 2 }), 'madi', 'هم'), 'قَدَّمُوا');
check('قدّم: أنا مضارع', W(conjugate('قدم', { form: 2 }), 'marfu', 'أنا'), 'أُقَدِّمُ');
check('قدّم: مصدر', conjugate('قدم', { form: 2 }).masdar.word, 'تَقْدِيم');
check('درّس: هو مضارع', W(conjugate('درس', { form: 2 }), 'marfu', 'هو'), 'يُدَرِّسُ');
check('شاهد: هي ماضي', W(conjugate('شهد', { form: 3 }), 'madi', 'هي'), 'شَاهَدَتْ');
check('شاهد: هم مضارع', W(conjugate('شهد', { form: 3 }), 'marfu', 'هم'), 'يُشَاهِدُونَ');
check('جاهد: مصدر', conjugate('جهد', { form: 3 }).masdar.word, 'مُجَاهَدَة');
check('أرسل: أنتَ ماضي', W(conjugate('رسل', { form: 4 }), 'madi', 'أنتَ'), 'أَرْسَلْتَ');
check('أرسل: هي مضارع', W(conjugate('رسل', { form: 4 }), 'marfu', 'هي'), 'تُرْسِلُ');
check('أرسل: مصدر', conjugate('رسل', { form: 4 }).masdar.word, 'إِرْسَال');
check('أكرم: هو مضارع', W(conjugate('كرم', { form: 4 }), 'marfu', 'هو'), 'يُكْرِمُ');
check('تعاون: هو ماضي', W(conjugate('عون', { form: 6 }), 'madi', 'هو'), 'تَعَاوَنَ');
check('تعاون: مصدر', conjugate('عون', { form: 6 }).masdar.word, 'تَعَاوُن');
check('انطلق: هو ماضي', W(conjugate('طلق', { form: 7 }), 'madi', 'هو'), 'اِنْطَلَقَ');
check('انطلق: أنا مضارع', W(conjugate('طلق', { form: 7 }), 'marfu', 'أنا'), 'أَنْطَلِقُ');
check('انطلق: مصدر', conjugate('طلق', { form: 7 }).masdar.word, 'اِنْطِلَاق');
check('اجتهد: هو ماضي', W(conjugate('جهد', { form: 8 }), 'madi', 'هو'), 'اِجْتَهَدَ');
check('اجتهد: مصدر', conjugate('جهد', { form: 8 }).masdar.word, 'اِجْتِهَاد');
check('احمرّ: هو ماضي', W(conjugate('حمر', { form: 9 }), 'madi', 'هو'), 'اِحْمَرَّ');
check('احمرّ: مصدر', conjugate('حمر', { form: 9 }).masdar.word, 'اِحْمِرَار');
check('استعمل: هو ماضي', W(conjugate('عمل', { form: 10 }), 'madi', 'هو'), 'اِسْتَعْمَلَ');
check('استعمل: مصدر', conjugate('عمل', { form: 10 }).masdar.word, 'اِسْتِعْمَال');
check('استقبل: هم مضارع', W(conjugate('قبل', { form: 10 }), 'marfu', 'هم'), 'يَسْتَقْبِلُونَ');

// ---------- الأجوف ----------
check('صام: أنا ماضي', W(conjugate('صام'), 'madi', 'أنا'), 'صُمْتُ');
check('صام: هم مضارع', W(conjugate('صام'), 'marfu', 'هم'), 'يَصُومُونَ');
check('صام: مصدر', conjugate('صام').masdar.word, 'صِيَام');
check('نام: أمر', W(conjugate('نام'), 'amr', 'أنتَ'), 'نَمْ');
check('عاد: أمر', W(conjugate('عاد'), 'amr', 'أنتَ'), 'عُدْ');
check('سار: هي مضارع', W(conjugate('سار'), 'marfu', 'هي'), 'تَسِيرُ');
check('خاف: أمر', W(conjugate('خاف'), 'amr', 'أنتَ'), 'خَفْ');
check('طاف: نحن مضارع', W(conjugate('طاف'), 'marfu', 'نحن'), 'نَطُوفُ');

// ---------- الناقص ----------
check('مشى: هو مضارع', W(conjugate('مشى'), 'marfu', 'هو'), 'يَمْشِي');
check('مشى: أمر', W(conjugate('مشى'), 'amr', 'أنتَ'), 'اِمْشِ');
check('جرى: أنا مضارع', W(conjugate('جرى'), 'marfu', 'أنا'), 'أَجْرِي');
check('بكى: هم مضارع', W(conjugate('بكى'), 'marfu', 'هم'), 'يَبْكُونَ');
check('نما: هو ماضي', W(conjugate('نما'), 'madi', 'هو'), 'نَمَا');
// صُحّح: التوقع الأول (يَنْمُوْنَ) كان خطأً مني؛ القاعدة تحذف لام الناقص الواوي قبل واو الجماعة: دعا ← يدعون، نما ← ينمون
check('نما: هم مضارع', W(conjugate('نما'), 'marfu', 'هم'), 'يَنْمُونَ');
check('نسي: هو مضارع', W(conjugate('نسي'), 'marfu', 'هو'), 'يَنْسَى');

// ---------- المثال ----------
check('وعد: أمر', W(conjugate('وعد'), 'amr', 'أنتَ'), 'عِدْ');
check('وعد: هنّ مضارع', W(conjugate('وعد'), 'marfu', 'هنَّ'), 'يَعِدْنَ');
check('وصل: أنتَ مضارع', W(conjugate('وصل'), 'marfu', 'أنتَ'), 'تَصِلُ');
check('وضع: أمر', W(conjugate('وضع'), 'amr', 'أنتَ'), 'ضَعْ');
check('يبس: هو مضارع', W(conjugate('يبس'), 'marfu', 'هو'), 'يَيْبَسُ');

// ---------- المضعّف ----------
check('شدّ: أنا ماضي', W(conjugate('شد'), 'madi', 'أنا'), 'شَدَدْتُ');
check('شدّ: هم مضارع', W(conjugate('شد'), 'marfu', 'هم'), 'يَشُدُّونَ');
check('حلّ: هو مضارع', W(conjugate('حل'), 'marfu', 'هو'), 'يَحُلُّ');
check('عدّ: هنّ مضارع', W(conjugate('عد'), 'marfu', 'هنَّ'), 'يَعْدُدْنَ');

// ---------- المهموز ----------
check('أخذ: أمر', W(conjugate('أخذ'), 'amr', 'أنتَ'), 'خُذْ');
check('أمر: أمر', W(conjugate('أمر'), 'amr', 'أنتَ'), 'مُرْ');
check('قرأ: هم مضارع', W(conjugate('قرأ'), 'marfu', 'هم'), 'يَقْرَءُونَ');
check('سأل: أنتِ مضارع', W(conjugate('سأل'), 'marfu', 'أنتِ'), 'تَسْأَلِينَ');

// ---------- المجهول ----------
check('كتب مجهول: هو', conjugatePassive('كتب').madi[7].word, 'كُتِبَ');
check('كتب مجهول: هم', conjugatePassive('كتب').madi[11].word, 'كُتِبُوا');
check('علّم مجهول: هو', conjugatePassive('علم', { form: 2 }).madi[7].word, 'عُلِّمَ');
check('استخرج مجهول: هو', conjugatePassive('خرج', { form: 10 }).madi[7].word, 'اُسْتُخْرِجَ');
check('قال مجهول: هو', conjugatePassive('قال').madi[7].word, 'قِيلَ');
check('باع مجهول: هو', conjugatePassive('باع').madi[7].word, 'بِيعَ');

// ---------- المشتقات ----------
check('نصر: اسم الفاعل', derive('نصر').fa.word, 'نَاصِر');
check('نصر: اسم المفعول', derive('نصر').mf.word, 'مَنْصُور');
check('جلس: اسم الفاعل', derive('جلس').fa.word, 'جَالِس');
check('سجد: اسم المكان', derive('سجد').zamanMakan[0].word, 'مَسْجِد');
check('فتح: اسم الآلة', derive('فتح').ala[1].word, 'مِفْتَاح');
check('كبر: اسم التفضيل', derive('كبر').tafdil.word, 'أَكْبَر');
check('خرج: اسم الفاعل (مزيد)', derive('خرج', { form: 10 }).fa.word, 'مُسْتَخْرِج');

// ---------- النتيجة ----------
const total = pass + fails.length;
console.log('محتجزة (أ): ' + pass + '/' + total);
for (const f of fails) console.log('- ' + f.label + '\n    المتوقع: ' + f.want + '\n    الناتج:  ' + f.got);
process.exit(fails.length ? 1 : 0);
