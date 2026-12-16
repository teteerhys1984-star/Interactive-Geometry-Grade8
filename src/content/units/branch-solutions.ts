import type { ContentBlock } from '../schema';

/**
 * ============================================================================
 *  حلّ التمرين الواحد — نموذج مشترك بين الوحدات
 * ============================================================================
 *
 *  بدأ هذا النموذج في دروس الوحدة الأولى (5 و6 و7)، وكان سبباً في أن يرى
 *  التلميذ هناك حلاًّ كاملاً خطوة بخطوة لكل فقره مطبوعة، بدل رقم مجرّد أو
 *  عبارة «لا يمكن الحل». هذا الملف ينقل النموذج نفسه إلى الوحدة الثانية
 *  والوحدة الثالثة، بنفس البنية ونفس الصياغة، حتى لا تختلف التجربة بين
 *  مجموعتَي تمارين من الكتاب نفسه.
 *
 *  الشكل الثابت لكل فرع (لكل فقرة مطبوعة):
 *
 *      المطلوب في هذا الفرع  →  القاعدة المستعملة  →  لماذا تنطبق هنا؟
 *      →  خطوات مرقّمة، كل خطوة تعلن مبرّرها  →  النتيجة
 *      →  التحقق  →  خطأ شائع
 *
 *  والفرق بين سطحَي العرض هو الموضع فقط، لا المضمون:
 *
 *    • بطاقة التلميذ: `teaching` مطويّة داخل الخطوة، تُكشف بعد المحاولة؛
 *    • مساحة المعلّم: نفس الفروع داخل `textbookSolutions`، مع رقم السؤال
 *      و«التحقّق» ووسم الحدود إن وُجد.
 *
 *  لذلك تُكتب الفروع مرّة واحدة، ويستحيل أن تنحرف صياغة التلميذ عن صياغة
 *  المعلّم بعد اليوم.
 */

/** حلّ فقرة مطبوعة واحدة (بند مرقّم، أو حالة دائرية). */
export interface BranchSolution {
  /** التسمية المطبوعة لهذا الفرع، مثل `1.` أو `②` أو `③-①`. */
  label: string;
  /** ما تطلبه هذه الفقرة، في سطر واحد — لا نسخ لنصّ السؤال. */
  aim: string;
  /** التعريف أو المبرهنة أو الخاصية التي يقوم عليها هذا الفرع. */
  rule?: string;
  /** لماذا تنطبق تلك المبرهنة على معطيات هذه الفقرة بالذات. */
  why?: string;
  /** استنتاجات مرتّبة، وكل استنتاج يذكر مبرّره في العبارة نفسها. */
  steps: string[];
  /** جواب الفرع أو خلاصته. */
  result: string;
  /** تحقّق ملموس يستطيع المعلّم أن يطلبه (تعويض، مطابقة، حالة خاصة). */
  verify?: string;
  /** خطأ شائع في هذا الفرع بالذات. */
  warning?: string;
}

/** كل ما يلزم لعرض حلّ سؤال رئيسي كامل، على السطحين. */
export interface WorkedSolution {
  /** القاعدة العامة التي يستعملها السؤال في مجمله. */
  rule: string;
  /** لماذا هذه القاعدة هي المطلوبة هنا، لا غيرها. */
  why: string;
  /** الفروع بترتيب المصدر المطبوع. */
  branches: BranchSolution[];
  /** خلاصة السؤال بكامله: الأرقام والاستنتاجات النهائية. */
  result: string;
  /** تحقّق شامل (تعويض في المعطيات، أو حالة حدّية). */
  verify: string;
  /** الخطأ الأكثر شيوعاً في هذا السؤال. */
  warning: string;
  /** أشكال authored خاصة بالحل، تُعرض بعد الفروع. */
  figure?: ContentBlock[];
}

/** يعرض فرعاً واحداً ككتلة موسومة. */
export function branchSolutionBlocks(branches: BranchSolution[]): ContentBlock[] {
  return branches.map((branch) => ({
    type: 'callout',
    variant: 'example',
    // العنوان يبقى نصاً بسيطاً على السطحين؛ والمطلوب فقرة غنية لعزل الرموز.
    title: `الفرع ${branch.label}`,
    blocks: [
      { type: 'paragraph' as const, text: `المطلوب في هذا الفرع: ${branch.aim}` },
      ...(branch.rule
        ? [{ type: 'paragraph' as const, text: `القاعدة المستعملة: ${branch.rule}` }]
        : []),
      ...(branch.why
        ? [{ type: 'paragraph' as const, text: `لماذا تنطبق هنا؟ ${branch.why}` }]
        : []),
      { type: 'list' as const, ordered: true, items: branch.steps },
      { type: 'paragraph' as const, text: `النتيجة: ${branch.result}` },
      ...(branch.verify ? [{ type: 'paragraph' as const, text: `التحقق: ${branch.verify}` }] : []),
      ...(branch.warning
        ? [{ type: 'paragraph' as const, text: `خطأ شائع: ${branch.warning}` }]
        : []),
    ],
  }));
}

/** القاعدة العامة، في صدر الحلّ على السطحين. */
export function ruleCallout(worked: WorkedSolution): ContentBlock {
  return {
    type: 'callout',
    variant: 'theorem',
    title: 'القاعدة / الخاصية الهندسية',
    blocks: [
      { type: 'paragraph', text: worked.rule },
      { type: 'paragraph', text: `لماذا نستخدمها؟ ${worked.why}` },
    ],
  };
}

/**
 * بطاقة التلميذ المطويّة — الشكل الذي أقرّته الوحدة الأولى:
 * «حاول أولاً، ثم اكشف الحل والتحقق».
 */
export function studentSolutionCard(worked: WorkedSolution): ContentBlock {
  return {
    type: 'teaching',
    variant: 'why',
    title: 'الحل خطوة بخطوة',
    collapsible: true,
    revealLabel: 'حاول أولاً، ثم اكشف الحل والتحقق',
    blocks: [
      ruleCallout(worked),
      ...branchSolutionBlocks(worked.branches),
      ...(worked.figure ?? []),
      {
        type: 'callout',
        variant: 'note',
        title: 'النتيجة النهائية',
        blocks: [{ type: 'paragraph', text: worked.result }],
      },
      {
        type: 'callout',
        variant: 'hint',
        title: 'التحقق',
        blocks: [{ type: 'paragraph', text: worked.verify }],
      },
      {
        type: 'teaching',
        variant: 'pitfall',
        title: 'خطأ شائع',
        blocks: [{ type: 'paragraph', text: worked.warning }],
      },
    ],
  };
}

/**
 * كتل مساحة المعلّم: الفروع نفسها، بلا تكرار للصياغة، ومعها ما لا يُعرض
 * للتلميذ (وسم الحدود، وملاحظة المصدر عند الحاجة).
 */
export function teacherSolutionBlocks(
  worked: WorkedSolution,
  options: { notes?: ContentBlock[]; includeFigure?: boolean } = {},
): ContentBlock[] {
  return [
    ruleCallout(worked),
    ...branchSolutionBlocks(worked.branches),
    ...(options.includeFigure === false ? [] : (worked.figure ?? [])),
    {
      type: 'callout',
      variant: 'note',
      title: 'النتيجة النهائية',
      blocks: [{ type: 'paragraph', text: worked.result }],
    },
    {
      type: 'callout',
      variant: 'hint',
      title: 'التحقق',
      blocks: [{ type: 'paragraph', text: worked.verify }],
    },
    ...(options.notes ?? []),
  ];
}
