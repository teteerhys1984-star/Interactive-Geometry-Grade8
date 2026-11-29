import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';
import { getLesson } from '@/content/registry';
import { isNotebookStep } from '@/components/navigation';

/**
 * ============================================================================
 *  LESSON 17 — RENDERED-OUTPUT TESTS («تمارين الوحدة الثالثة»)
 * ============================================================================
 *  28 printed exercise steps (Q1–7 and 9–29; the source prints no Q8), no
 *  notebook, no assessment. Every step is walked through the real router.
 * ============================================================================
 */

const entry = getLesson('lesson-17-unit-three-exercises')!;
const lesson = entry.lesson;

function renderAt(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

const QUESTION_NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
  28, 29,
];

/**
 * URL step numbers are ORDINAL POSITIONS (1–28), not printed question numbers:
 * after the Q8 gap the eighth step opens «السؤال 9». This helper converts a
 * printed question number to its route position.
 */
const stepOf = (question: number): number => (question <= 7 ? question : question - 1);

describe('Lesson 17 — routed into Unit 3 after Lesson 16', () => {
  it('renders the unit page with the exercise set listed last', () => {
    renderAt('/unit/unit-03-remarkable-lines');
    const links = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
      .filter(Boolean);
    expect(links).toContain('/lesson/lesson-17-unit-three-exercises');
  });

  it('shows the printed set title and its scan citation on the outline', () => {
    const { container } = renderAt('/lesson/lesson-17-unit-three-exercises');
    expect(container.textContent).toContain('تمارين الوحدة الثالثة');
    expect(container.textContent).toContain('صور المصدر (الوحدة الثالثة)');
  });
});

describe('Lesson 17 — every step renders', () => {
  it('has 28 printed steps, all source, with no notebook and no assessment', () => {
    expect(lesson.steps).toHaveLength(28);
    expect(lesson.steps.every((step) => step.origin === 'source')).toBe(true);
    expect(lesson.steps.some(isNotebookStep)).toBe(false);
    expect(lesson.assessment).toBeUndefined();
  });

  it('renders each step without a missing-renderer notice, raw $, or bad KaTeX', () => {
    for (let step = 1; step <= lesson.steps.length; step += 1) {
      const { container, unmount } = renderAt(`/lesson/${lesson.id}/step/${step}`);
      expect(screen.queryByText('الرسم غير متاح بعد'), `step ${step}`).toBeNull();
      expect(container.textContent, `step ${step} leaks a $ delimiter`).not.toContain('$');
      expect(container.querySelector('.katex-error'), `step ${step}: bad KaTeX`).toBeNull();
      for (const attribute of [...container.querySelectorAll('svg *')].flatMap((element) => [
        ...element.attributes,
      ])) {
        expect(attribute.value, `step ${step}: non-finite SVG attribute`).not.toMatch(
          /NaN|Infinity/,
        );
      }
      unmount();
    }
  });

  it('prints the scan citation on every source step', () => {
    for (let step = 1; step <= lesson.steps.length; step += 1) {
      const { container, unmount } = renderAt(`/lesson/${lesson.id}/step/${step}`);
      expect(container.textContent, `step ${step}`).toContain('المصدر: صفحة');
      unmount();
    }
  });

  it('walks the printed sequence 1–7 then 9–29 and never shows a question 8', () => {
    const seen: string[] = [];
    for (const step of QUESTION_NUMBERS.map(stepOf)) {
      const { container, unmount } = renderAt(`/lesson/${lesson.id}/step/${step}`);
      const main = container.querySelector('main')!;
      const match = main.textContent?.match(/تمارين الوحدة الثالثة — (السؤال \d+)/);
      seen.push(match?.[1] ?? '');
      expect(container.textContent, `step ${step} fabricates question 8`).not.toContain('السؤال 8');
      unmount();
    }
    expect(seen).toEqual(QUESTION_NUMBERS.map((n) => `السؤال ${n}`));
  });
});

describe('Lesson 17 — hierarchy and source text', () => {
  it('renders Q1 as a main question with its nine printed sub-items ①–⑨', () => {
    const { container } = renderAt(`/lesson/${lesson.id}/step/1`);
    const text = container.textContent ?? '';
    for (const label of ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨']) {
      expect(text).toContain(label);
    }
    expect(text).toContain('إجابة صحيحة واحدة من بين ثلاث إجابات');
    expect(text).toContain('مركز ثقل المثلث هو نقطة تلاقي');
    expect(text).toContain('محاور أضلاعه');
    expect(container.querySelectorAll('svg').length).toBeGreaterThanOrEqual(2);
  });

  it('keeps Q2 as seven agree/disagree assertions in order', () => {
    const { container } = renderAt(`/lesson/${lesson.id}/step/2`);
    const text = container.textContent ?? '';
    expect(text).toContain('قل إن كنت موافقاً أم لا');
    expect(text.indexOf('مركز الدائرة المارة')).toBeLessThan(
      text.indexOf('نقطة تلاقي ارتفاعات المثلث'),
    );
    expect(text).toContain('في الشكل المرافق');
    // The figure itself renders through the real pipeline, with its printed values.
    expect(container.querySelector('svg')).not.toBeNull();
    expect(text).toContain('92°');
    expect(text).toContain('20°');
    expect(text).toContain('إعادة بناء تخطيطية');
    expect(text).not.toContain('يوجد رسم هنا');
  });

  it('keeps the printed Q15 sub-sub-items subordinate and the Q13 bullets', () => {
    const q15 = renderAt(`/lesson/${lesson.id}/step/${stepOf(15)}`);
    const q15Text = q15.container.textContent ?? '';
    expect(q15Text).toContain('باستعمال الكوس ارسم كلاً من');
    expect(q15Text).toContain('ارتفاع المثلث المار بالرأس $A$'.replace('$A$', 'A'));
    expect(q15Text).toContain('ارسم باستعمال المسطرة فقط');
    q15.unmount();
    const q13 = renderAt(`/lesson/${lesson.id}/step/${stepOf(13)}`);
    expect(q13.container.textContent).toContain('محور ضلعه');
    q13.unmount();
  });

  it('shows the Q19 printed solution and its corrector notes, never the corrected proof', () => {
    const { container } = renderAt(`/lesson/${lesson.id}/step/${stepOf(19)}`);
    const text = container.textContent ?? '';
    expect(text).toContain('تعلّم صياغة نصّ');
    expect(text).toContain('هذا ليس من معطيات النص');
    expect(text).toContain('نسيت تأكيد أنَّ');
    expect(text).toContain('إذن');
    expect(text).not.toContain('البرهان المحرَّر');
    expect(text).not.toContain('تصحيح حلّ الطالب');
  });

  it('renders the Q20 printed chart as a table without filling its blanks', () => {
    const { container } = renderAt(`/lesson/${lesson.id}/step/${stepOf(20)}`);
    expect(container.querySelectorAll('table').length).toBeGreaterThanOrEqual(1);
    expect(container.textContent).toContain('من المعطيات');
    expect(container.textContent).toContain('ما يُنتج');
    expect(container.textContent).toContain('⋯');
  });
});

describe('Lesson 17 — no teacher material reaches the student routes', () => {
  it('never prints a platform solution, solution figure or answer key', () => {
    const forbidden = [
      'البرهان المحرَّر',
      'المخطط مكتملاً',
      'خطوات الإنشاء',
      'القاعدة المستعملة',
      'تصحيح حلّ الطالب',
      'mufatih',
    ];
    for (let step = 1; step <= lesson.steps.length; step += 1) {
      const { container, unmount } = renderAt(`/lesson/${lesson.id}/step/${step}`);
      for (const phrase of forbidden) {
        expect(container.textContent, `step ${step} leaks “${phrase}”`).not.toContain(phrase);
      }
      unmount();
    }
  });

  it('keeps the teacher solutions out of the student lesson outline', () => {
    const { container } = renderAt(`/lesson/${lesson.id}`);
    for (const solution of lesson.teacherResources?.textbookSolutions ?? []) {
      if (solution.limitation) {
        expect(container.textContent).not.toContain(solution.limitation);
      }
    }
  });
});
