import type { ComponentType } from 'react';
import { HomePage } from '@/routes/HomePage';
import { SubjectPage } from '@/routes/SubjectPage';
import { UnitPage } from '@/routes/UnitPage';
import { LessonOutlinePage } from '@/routes/LessonOutlinePage';
import { LessonStepPage } from '@/routes/LessonStepPage';
import { CompletionPage } from '@/routes/CompletionPage';
import { AssessmentPage } from '@/routes/AssessmentPage';
import { TeacherPage } from '@/routes/TeacherPage';
import { TeacherLessonPage } from '@/routes/TeacherLessonPage';
import { NotFoundPage } from '@/routes/NotFoundPage';
import { TestsPage } from '@/routes/tests/TestsPage';
import { TestRunnerPage } from '@/routes/tests/TestRunnerPage';
import { TestSolutionsIndexPage } from '@/routes/tests/TestSolutionsIndexPage';
import { TestSolutionDetailPage } from '@/routes/tests/TestSolutionDetailPage';
import { WorksheetsPage, WorksheetDetailPage } from '@/routes/worksheets';
import { WorksheetSolutionsIndexPage } from '@/routes/worksheets/WorksheetSolutionsIndexPage';
import { WorksheetSolutionDetailPage } from '@/routes/worksheets/WorksheetSolutionDetailPage';

/**
 * ============================================================================
 *  ROUTE PAGES — EAGER TWIN, USED BY THE TEST ENVIRONMENT ONLY
 * ============================================================================
 *
 *  `pages.ts` splits every screen into its own chunk for the production build.
 *  Vitest aliases `@pages` here instead, so the suite keeps rendering `<App />`
 *  synchronously. The two modules must export exactly the same names; the
 *  `RoutePage` type below is what keeps that promise honest.
 */
type RoutePage = ComponentType;

export const HomePageRoute: RoutePage = HomePage;
export const SubjectPageRoute: RoutePage = SubjectPage;
export const UnitPageRoute: RoutePage = UnitPage;
export const LessonOutlinePageRoute: RoutePage = LessonOutlinePage;
export const LessonStepPageRoute: RoutePage = LessonStepPage;
export const CompletionPageRoute: RoutePage = CompletionPage;
export const AssessmentPageRoute: RoutePage = AssessmentPage;
export const TeacherPageRoute: RoutePage = TeacherPage;
export const TeacherLessonPageRoute: RoutePage = TeacherLessonPage;
export const NotFoundPageRoute: RoutePage = NotFoundPage;
export const TestsPageRoute: RoutePage = TestsPage;
export const TestRunnerPageRoute: RoutePage = TestRunnerPage;
export const TestSolutionsIndexPageRoute: RoutePage = TestSolutionsIndexPage;
export const TestSolutionDetailPageRoute: RoutePage = TestSolutionDetailPage;
export const WorksheetsPageRoute: RoutePage = WorksheetsPage;
export const WorksheetDetailPageRoute: RoutePage = WorksheetDetailPage;
export const WorksheetSolutionsIndexPageRoute: RoutePage = WorksheetSolutionsIndexPage;
export const WorksheetSolutionDetailPageRoute: RoutePage = WorksheetSolutionDetailPage;
