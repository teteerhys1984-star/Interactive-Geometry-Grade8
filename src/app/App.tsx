import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer, Header } from '@/components/layout';
import { routePatterns } from '@/lib/routes';
import {
  AssessmentPageRoute,
  CompletionPageRoute,
  HomePageRoute,
  LessonOutlinePageRoute,
  LessonStepPageRoute,
  NotFoundPageRoute,
  SubjectPageRoute,
  TeacherLessonPageRoute,
  TeacherPageRoute,
  TestRunnerPageRoute,
  TestSolutionDetailPageRoute,
  TestSolutionsIndexPageRoute,
  TestsPageRoute,
  UnitPageRoute,
  WorksheetDetailPageRoute,
  WorksheetSolutionDetailPageRoute,
  WorksheetSolutionsIndexPageRoute,
  WorksheetsPageRoute,
} from '@pages';
import { ScrollToTop } from './ScrollToTop';
import { ErrorBoundary } from './ErrorBoundary';
import styles from './App.module.css';

// Registers the authored diagram renderers. Imported here rather than from
// main.tsx so the test environment registers them too.
import '@/components/diagram/renderers';

/**
 * Application shell and route table.
 *
 * The full learning path is wired end to end:
 *   Home → Subject → Unit → Lesson Outline → Step-by-Step (Prev/Next)
 *        → Completion → Assessment, plus the Teacher Area.
 */
export function App() {
  return (
    <div className={styles.app}>
      <a className="skip-link" href="#main">
        تخطّي إلى المحتوى
      </a>
      <Header />
      <ScrollToTop />
      <main id="main" className={styles.main}>
        <ErrorBoundary>
          <Suspense
            fallback={
              <p className="route-loading" role="status">
                جارٍ فتح الصفحة…
              </p>
            }
          >
            <Routes>
              <Route path={routePatterns.home} element={<HomePageRoute />} />
              <Route path={routePatterns.subject} element={<SubjectPageRoute />} />
              <Route path={routePatterns.unit} element={<UnitPageRoute />} />
              <Route path={routePatterns.lesson} element={<LessonOutlinePageRoute />} />
              <Route path={routePatterns.lessonStep} element={<LessonStepPageRoute />} />
              <Route path={routePatterns.lessonCompletion} element={<CompletionPageRoute />} />
              <Route path={routePatterns.assessment} element={<AssessmentPageRoute />} />
              <Route path={routePatterns.teacher} element={<TeacherPageRoute />} />
              <Route path={routePatterns.teacherLesson} element={<TeacherLessonPageRoute />} />
              <Route path={routePatterns.tests} element={<TestsPageRoute />} />
              <Route path={routePatterns.test} element={<TestRunnerPageRoute />} />
              <Route path={routePatterns.testSolutions} element={<TestSolutionsIndexPageRoute />} />
              <Route
                path={routePatterns.testSolutionSet}
                element={<TestSolutionDetailPageRoute />}
              />
              <Route path={routePatterns.worksheets} element={<WorksheetsPageRoute />} />
              <Route path={routePatterns.worksheet} element={<WorksheetDetailPageRoute />} />
              <Route
                path={routePatterns.worksheetSolutions}
                element={<WorksheetSolutionsIndexPageRoute />}
              />
              <Route
                path={routePatterns.worksheetSolutionSet}
                element={<WorksheetSolutionDetailPageRoute />}
              />
              <Route path={routePatterns.notFound} element={<NotFoundPageRoute />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
