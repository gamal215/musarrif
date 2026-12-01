// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 جمال أيمن (Gamal Ayman)

// الواجهة الكاملة: كل الوحدات في ملف واحد.

export * from './index.js';
export { conjugatePassive } from './passive.js';
export { conjugateQuad, conjugateQuadPassive } from './quad.js';
export { derive, listDerivatives } from './derive.js';
export { conjugateIrregular, listIrregular, isIrregular, SISTERS, PHASE, JAMID, IRREGULAR } from './irregular.js';
export { LEX } from './lexicon.js';

import { conjugate } from './index.js';
import { conjugateIrregular } from './irregular.js';

/** تصريف موحّد: يجرّب الشاذ والجامد أولًا ثم القياس. */
export const conjugateAny = (root, opt = {}) => {
  const irr = conjugateIrregular(root);
  if (irr) return irr;
  return conjugate(root, opt);
};
