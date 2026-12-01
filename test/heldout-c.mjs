// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)
// مجموعة اختبار محتجزة (ج): كُتبت صيغها المتوقعة من القواعد الصرفية قبل تشغيل المحرك عليها،
// بأفعال لم تُستخدم في المجموعتين (أ) و(ب) ولا في اختبارات المستودع. تُشغَّل مرة واحدة.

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
check('قطع: هم ماضي', W(conjugate('قطع'), 'madi', 'هم'), 'قَطَعُوا');
check('قطع: هو مضارع', W(conjugate('قطع'), 'marfu', 'هو'), 'يَقْطَعُ');
check('قطع: مصدر', conjugate('قطع').masdar.word, 'قَطْع');
check('رفع: أنتِ مضارع', W(conjugate('رفع'), 'marfu', 'أنتِ'), 'تَرْفَعِينَ');
check('دفع: هي ماضي', W(conjugate('دفع'), 'madi', 'هي'), 'دَفَعَتْ');
check('سحب: هم مضارع', W(conjugate('سحب'), 'marfu', 'هم'), 'يَسْحَبُونَ');
check('كسب: أنا ماضي', W(conjugate('كسب'), 'madi', 'أنا'), 'كَسَبْتُ');
check('كسب: هو مضارع', W(conjugate('كسب'), 'marfu', 'هو'), 'يَكْسِبُ');
check('صرف: هنّ مضارع', W(conjugate('صرف'), 'marfu', 'هنَّ'), 'يَصْرِفْنَ');
check('ضبط: نحن ماضي', W(conjugate('ضبط'), 'madi', 'نحن'), 'ضَبَطْنَا');
check('ضبط: هو مضارع', W(conjugate('ضبط'), 'marfu', 'هو'), 'يَضْبِطُ');
check('ثبت: هو مضارع', W(conjugate('ثبت'), 'marfu', 'هو'), 'يَثْبُتُ');
check('بسط: أنتَ مضارع', W(conjugate('بسط'), 'marfu', 'أنتَ'), 'تَبْسُطُ');
check('حصد: هم ماضي', W(conjugate('حصد'), 'madi', 'هم'), 'حَصَدُوا');
check('نسخ: أنا مضارع', W(conjugate('نسخ'), 'marfu', 'أنا'), 'أَنْسَخُ');
check('قطف: هو مضارع', W(conjugate('قطف'), 'marfu', 'هو'), 'يَقْطِفُ');
check('رصد: أنتِ ماضي', W(conjugate('رصد'), 'madi', 'أنتِ'), 'رَصَدْتِ');

// ---------- المزيد ----------
check('نظّف: هم ماضي', W(conjugate('نظف', { form: 2 }), 'madi', 'هم'), 'نَظَّفُوا');
check('نظّف: هي مضارع', W(conjugate('نظف', { form: 2 }), 'marfu', 'هي'), 'تُنَظِّفُ');
check('نظّف: مصدر', conjugate('نظف', { form: 2 }).masdar.word, 'تَنْظِيف');
check('جهّز: أنا مضارع', W(conjugate('جهز', { form: 2 }), 'marfu', 'أنا'), 'أُجَهِّزُ');
check('كذّب: هو ماضي', W(conjugate('كذب', { form: 2 }), 'madi', 'هو'), 'كَذَّبَ');
check('كذّب: مصدر', conjugate('كذب', { form: 2 }).masdar.word, 'تَكْذِيب');
check('ساعد: هو مضارع', W(conjugate('سعد', { form: 3 }), 'marfu', 'هو'), 'يُسَاعِدُ');
check('ساعد: مصدر', conjugate('سعد', { form: 3 }).masdar.word, 'مُسَاعَدَة');
check('ناقش: هم ماضي', W(conjugate('نقش', { form: 3 }), 'madi', 'هم'), 'نَاقَشُوا');
check('أخبر: أنا ماضي', W(conjugate('خبر', { form: 4 }), 'madi', 'أنا'), 'أَخْبَرْتُ');
check('أخبر: هي مضارع', W(conjugate('خبر', { form: 4 }), 'marfu', 'هي'), 'تُخْبِرُ');
check('أخبر: مصدر', conjugate('خبر', { form: 4 }).masdar.word, 'إِخْبَار');
check('أعلن: هم مضارع', W(conjugate('علن', { form: 4 }), 'marfu', 'هم'), 'يُعْلِنُونَ');
check('أضاف: هو ماضي', W(conjugate('ضيف', { form: 4 }), 'madi', 'هو'), 'أَضَافَ');
check('أضاف: هو مضارع', W(conjugate('ضيف', { form: 4 }), 'marfu', 'هو'), 'يُضِيفُ');
check('تذكّر: هم ماضي', W(conjugate('ذكر', { form: 5 }), 'madi', 'هم'), 'تَذَكَّرُوا');
check('تذكّر: مصدر', conjugate('ذكر', { form: 5 }).masdar.word, 'تَذَكُّر');
check('تكلّم: هي مضارع', W(conjugate('كلم', { form: 5 }), 'marfu', 'هي'), 'تَتَكَلَّمُ');
check('تكلّم: مصدر', conjugate('كلم', { form: 5 }).masdar.word, 'تَكَلُّم');
check('تجادل: هو ماضي', W(conjugate('جدل', { form: 6 }), 'madi', 'هو'), 'تَجَادَلَ');
check('تجادل: مصدر', conjugate('جدل', { form: 6 }).masdar.word, 'تَجَادُل');
check('انسحب: هو ماضي', W(conjugate('سحب', { form: 7 }), 'madi', 'هو'), 'اِنْسَحَبَ');
check('انسحب: مصدر', conjugate('سحب', { form: 7 }).masdar.word, 'اِنْسِحَاب');
check('انفجر: هو مضارع', W(conjugate('فجر', { form: 7 }), 'marfu', 'هو'), 'يَنْفَجِرُ');
check('ارتفع: هو ماضي', W(conjugate('رفع', { form: 8 }), 'madi', 'هو'), 'اِرْتَفَعَ');
check('ارتفع: مصدر', conjugate('رفع', { form: 8 }).masdar.word, 'اِرْتِفَاع');
check('اقترب: هم مضارع', W(conjugate('قرب', { form: 8 }), 'marfu', 'هم'), 'يَقْتَرِبُونَ');
check('احترم: أنا ماضي', W(conjugate('حرم', { form: 8 }), 'madi', 'أنا'), 'اِحْتَرَمْتُ');
check('احترم: مصدر', conjugate('حرم', { form: 8 }).masdar.word, 'اِحْتِرَام');
check('اخضرّ: هو ماضي', W(conjugate('خضر', { form: 9 }), 'madi', 'هو'), 'اِخْضَرَّ');
check('اخضرّ: مصدر', conjugate('خضر', { form: 9 }).masdar.word, 'اِخْضِرَار');
check('استنتج: هو ماضي', W(conjugate('نتج', { form: 10 }), 'madi', 'هو'), 'اِسْتَنْتَجَ');
check('استنتج: مصدر', conjugate('نتج', { form: 10 }).masdar.word, 'اِسْتِنْتَاج');
check('استبعد: هي مضارع', W(conjugate('بعد', { form: 10 }), 'marfu', 'هي'), 'تَسْتَبْعِدُ');

// ---------- الأجوف ----------
check('مات: أنا ماضي', W(conjugate('مات'), 'madi', 'أنا'), 'مُتُّ');
check('مات: هم مضارع', W(conjugate('مات'), 'marfu', 'هم'), 'يَمُوتُونَ');
check('مات: مصدر', conjugate('مات').masdar.word, 'مَوْت');
check('ذاق: هم ماضي', W(conjugate('ذاق'), 'madi', 'هم'), 'ذَاقُوا');
check('ذاق: أنتِ مضارع', W(conjugate('ذاق'), 'marfu', 'أنتِ'), 'تَذُوقِينَ');
check('ساق: أمر', W(conjugate('ساق'), 'amr', 'أنتَ'), 'سُقْ');
check('ساق: مصدر', conjugate('ساق').masdar.word, 'سَوْق');
check('لام: هو مضارع', W(conjugate('لام'), 'marfu', 'هو'), 'يَلُومُ');
check('راح: نحن مضارع', W(conjugate('راح'), 'marfu', 'نحن'), 'نَرُوحُ');
check('طال: هنّ مضارع', W(conjugate('طال'), 'marfu', 'هنَّ'), 'يَطُلْنَ');
check('ضاق: أنا ماضي', W(conjugate('ضاق'), 'madi', 'أنا'), 'ضِقْتُ');
check('ضاق: هو مضارع', W(conjugate('ضاق'), 'marfu', 'هو'), 'يَضِيقُ');
check('مال: هم مضارع', W(conjugate('مال'), 'marfu', 'هم'), 'يَمِيلُونَ');

// ---------- الناقص ----------
check('سقى: هو مضارع', W(conjugate('سقى'), 'marfu', 'هو'), 'يَسْقِي');
check('سقى: هم ماضي', W(conjugate('سقى'), 'madi', 'هم'), 'سَقَوْا');
check('سقى: أمر', W(conjugate('سقى'), 'amr', 'أنتَ'), 'اِسْقِ');
check('كفى: هي ماضي', W(conjugate('كفى'), 'madi', 'هي'), 'كَفَتْ');
check('كفى: هو مضارع', W(conjugate('كفى'), 'marfu', 'هو'), 'يَكْفِي');
check('قضى: أنا ماضي', W(conjugate('قضى'), 'madi', 'أنا'), 'قَضَيْتُ');
check('قضى: هم مضارع', W(conjugate('قضى'), 'marfu', 'هم'), 'يَقْضُونَ');
check('صفا: هو مضارع', W(conjugate('صفا'), 'marfu', 'هو'), 'يَصْفُو');
check('سما: أنتِ مضارع', W(conjugate('سما'), 'marfu', 'أنتِ'), 'تَسْمِينَ');
check('غزا: هم ماضي', W(conjugate('غزا'), 'madi', 'هم'), 'غَزَوْا');
check('رعى: هو مضارع', W(conjugate('رعى'), 'marfu', 'هو'), 'يَرْعَى');

// ---------- المثال ----------
check('وصف: هو مضارع', W(conjugate('وصف'), 'marfu', 'هو'), 'يَصِفُ');
check('وصف: أمر', W(conjugate('وصف'), 'amr', 'أنتَ'), 'صِفْ');
check('وهب: أنا ماضي', W(conjugate('وهب'), 'madi', 'أنا'), 'وَهَبْتُ');
check('وهب: هي مضارع', W(conjugate('وهب'), 'marfu', 'هي'), 'تَهَبُ');
check('وقع: هم مضارع', W(conjugate('وقع'), 'marfu', 'هم'), 'يَقَعُونَ');
check('ولد: هي مضارع', W(conjugate('ولد'), 'marfu', 'هي'), 'تَلِدُ');
check('يئس: هو مضارع', W(conjugate('يئس'), 'marfu', 'هو'), 'يَيْأَسُ');

// ---------- المضعّف ----------
check('ردّ: أنا ماضي', W(conjugate('رد'), 'madi', 'أنا'), 'رَدَدْتُ');
check('ردّ: هم مضارع', W(conjugate('رد'), 'marfu', 'هم'), 'يَرُدُّونَ');
check('ردّ: أمر', W(conjugate('رد'), 'amr', 'أنتَ'), 'رُدَّ');
check('ضمّ: هو مضارع', W(conjugate('ضم'), 'marfu', 'هو'), 'يَضُمُّ');
check('عضّ: هنّ ماضي', W(conjugate('عض'), 'madi', 'هنَّ'), 'عَضَضْنَ');
check('عضّ: هي مضارع', W(conjugate('عض'), 'marfu', 'هي'), 'تَعَضُّ');

// ---------- المهموز ----------
check('نشأ: هو مضارع', W(conjugate('نشأ'), 'marfu', 'هو'), 'يَنْشَأُ');
check('لجأ: هو مضارع', W(conjugate('لجأ'), 'marfu', 'هو'), 'يَلْجَأُ');
check('أمل: نحن مضارع', W(conjugate('أمل'), 'marfu', 'نحن'), 'نَأْمَلُ');

// ---------- المجهول ----------
check('سمع مجهول: هو', conjugatePassive('سمع').madi[7].word, 'سُمِعَ');
check('رفع مجهول: هم', conjugatePassive('رفع').madi[11].word, 'رُفِعُوا');
check('ناقش مجهول: هو', conjugatePassive('نقش', { form: 3 }).madi[7].word, 'نُوقِشَ');
check('استنتج مجهول: هو', conjugatePassive('نتج', { form: 10 }).madi[7].word, 'اُسْتُنْتِجَ');
check('انسحب مجهول: هو', conjugatePassive('سحب', { form: 7 }).madi[7].word, 'اُنْسُحِبَ');

// ---------- المشتقات ----------
check('قطع: اسم الفاعل', derive('قطع').fa.word, 'قَاطِع');
check('قطع: اسم المفعول', derive('قطع').mf.word, 'مَقْطُوع');
check('مات: اسم الفاعل', derive('مات').fa.word, 'مَائِت');
check('سقى: اسم الفاعل', derive('سقى').fa.word, 'سَاقٍ');
check('برد: اسم الآلة', derive('برد').ala[0].word, 'مِبْرَد');
check('نشر: اسم الآلة', derive('نشر').ala[1].word, 'مِنْشَار');
check('شرف: اسم التفضيل', derive('شرف').tafdil.word, 'أَشْرَف');
check('لعب: اسم المكان', derive('لعب').zamanMakan[0].word, 'مَلْعَب');
check('سافر: اسم الفاعل', derive('سفر', { form: 3 }).fa.word, 'مُسَافِر');
check('نظّف: اسم المفعول', derive('نظف', { form: 2 }).mf.word, 'مُنَظَّف');

// ---------- النتيجة ----------
const total = pass + fails.length;
console.log('محتجزة (ج): ' + pass + '/' + total);
for (const f of fails) console.log('- ' + f.label + '\n    المتوقع: ' + f.want + '\n    الناتج:  ' + f.got);
process.exit(fails.length ? 1 : 0);
