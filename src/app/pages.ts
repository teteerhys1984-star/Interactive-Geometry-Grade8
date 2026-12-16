import { lazy, type ComponentType } from 'react';

/**
 * ============================================================================
 *  ROUTE PAGES — ONE LAZY ENTRY PER SCREEN (production build)
 * ============================================================================
 *
 *  Course content alone is ~2.3 MB of authored data, and the teacher area, the
 *  independent test area and the school worksheets are not needed to paint the
 *  first screen. Each page is therefore its own chunk (P0-2), so opening the
 *  home page no longer downloads the tests, the worksheets and the notebooks.
 *
 *  This module is aliased as `@pages` in the production build only. Vitest
 *  aliases `@pages` to `pages.eager.ts` instead, because the suite renders
 *  `<App />` and queries the DOM synchronously; a suspended chunk would turn
 *  every one of those queries into a race. Keep the two files in sync — they
 *  must export exactly the same names.
 */
type PageModule = Record<string, unknown>;

function page(loader: () => Promise<PageModule>, name: string): ComponentType {
  return lazy(() => loader().then((module) => ({ default: module[name] as ComponentType })));
}

export const HomePageRoute = page(() => import('@/routes/HomePage'), 'HomePage');

export const SubjectPageRoute = page(() => import('@/routes/SubjectPage'), 'SubjectPage');

export const UnitPageRoute = page(() => import('@/routes/UnitPage'), 'UnitPage');

export const LessonOutlinePageRoute = page(
  () => import('@/routes/LessonOutlinePage'),
  'LessonOutlinePage',
);

export const LessonStepPageRoute = page(() => import('@/routes/LessonStepPage'), 'LessonStepPage');

export const CompletionPageRoute = page(() => import('@/routes/CompletionPage'), 'CompletionPage');

export const AssessmentPageRoute = page(() => import('@/routes/AssessmentPage'), 'AssessmentPage');

export const TeacherPageRoute = page(() => import('@/routes/TeacherPage'), 'TeacherPage');

export const TeacherLessonPageRoute = page(
  () => import('@/routes/TeacherLessonPage'),
  'TeacherLessonPage',
);

export const NotFoundPageRoute = page(() => import('@/routes/NotFoundPage'), 'NotFoundPage');

export const TestsPageRoute = page(() => import('@/routes/tests/TestsPage'), 'TestsPage');

export const TestRunnerPageRoute = page(
  () => import('@/routes/tests/TestRunnerPage'),
  'TestRunnerPage',
);

export const TestSolutionsIndexPageRoute = page(
  () => import('@/routes/tests/TestSolutionsIndexPage'),
  'TestSolutionsIndexPage',
);

export const TestSolutionDetailPageRoute = page(
  () => import('@/routes/tests/TestSolutionDetailPage'),
  'TestSolutionDetailPage',
);

export const WorksheetsPageRoute = page(() => import('@/routes/worksheets'), 'WorksheetsPage');

export const WorksheetDetailPageRoute = page(
  () => import('@/routes/worksheets'),
  'WorksheetDetailPage',
);

export const WorksheetSolutionsIndexPageRoute = page(
  () => import('@/routes/worksheets/WorksheetSolutionsIndexPage'),
  'WorksheetSolutionsIndexPage',
);

export const WorksheetSolutionDetailPageRoute = page(
  () => import('@/routes/worksheets/WorksheetSolutionDetailPage'),
  'WorksheetSolutionDetailPage',
);
