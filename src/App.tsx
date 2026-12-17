import React, { useCallback, useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  GraduationCap,
  Languages,
  Search,
} from 'lucide-react';
import { BptStudyProvider, useBptStudy } from './context/BptStudyContext';
import { navLabel } from './data/bptLanguageToolData';
import { APP_LANGUAGE_META } from './model/bptModels';
import { SamplePaperFolderScreen } from './samplepaper/SamplePaperFolderScreen';
import { SamplePaperViewerScreen } from './samplepaper/SamplePaperViewerScreen';
import { ExamGuideScreen } from './screens/ExamGuideScreen';
import { LanguageToolScreen } from './screens/LanguageToolScreen';
import { QuestionReaderScreen } from './screens/QuestionReaderScreen';
import { SavedScreen } from './screens/SavedScreen';
import { SearchScreen } from './screens/SearchScreen';
import { SemesterSubjectsScreen } from './screens/SemesterSubjectsScreen';
import { SemestersHomeScreen } from './screens/SemestersHomeScreen';
import { SubjectStudyScreen } from './screens/SubjectStudyScreen';

type AppRoute =
  | { name: 'semesters' }
  | { name: 'search' }
  | { name: 'language_tool' }
  | { name: 'saved' }
  | { name: 'exam_guide' }
  | { name: 'semester'; semesterNumber: number }
  | { name: 'subject'; subjectId: string }
  | { name: 'question'; questionId: string }
  | { name: 'sample_papers'; semesterFilter: number | null }
  | { name: 'sample_paper'; paperId: string };

type TopLevelTab = 'semesters' | 'search' | 'language_tool' | 'saved' | 'exam_guide';

const TOP_LEVEL_TABS: Array<{
  route: TopLevelTab;
  navKey: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { route: 'semesters', navKey: 'semesters', icon: BookOpen },
  { route: 'search', navKey: 'search', icon: Search },
  { route: 'language_tool', navKey: 'language', icon: Languages },
  { route: 'saved', navKey: 'saved', icon: Bookmark },
  { route: 'exam_guide', navKey: 'guide', icon: GraduationCap },
];

function serializeRoute(route: AppRoute): string {
  switch (route.name) {
    case 'semesters':
      return '#/semesters';
    case 'search':
      return '#/search';
    case 'language_tool':
      return '#/language-tool';
    case 'saved':
      return '#/saved';
    case 'exam_guide':
      return '#/exam-guide';
    case 'semester':
      return `#/semester/${route.semesterNumber}`;
    case 'subject':
      return `#/subject/${encodeURIComponent(route.subjectId)}`;
    case 'question':
      return `#/question/${encodeURIComponent(route.questionId)}`;
    case 'sample_papers':
      return route.semesterFilter
        ? `#/sample-papers/${route.semesterFilter}`
        : '#/sample-papers';
    case 'sample_paper':
      return `#/sample-paper/${encodeURIComponent(route.paperId)}`;
  }
}

function parseHash(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'semesters') return { name: 'semesters' };
  const parts = clean.split('/');
  const head = parts[0];

  switch (head) {
    case 'search':
      return { name: 'search' };
    case 'language-tool':
      return { name: 'language_tool' };
    case 'saved':
      return { name: 'saved' };
    case 'exam-guide':
      return { name: 'exam_guide' };
    case 'semester': {
      const n = Number(parts[1]);
      return Number.isFinite(n) && n >= 1 && n <= 8
        ? { name: 'semester', semesterNumber: n }
        : { name: 'semesters' };
    }
    case 'subject':
      return parts[1]
        ? { name: 'subject', subjectId: decodeURIComponent(parts[1]) }
        : { name: 'semesters' };
    case 'question':
      return parts[1]
        ? { name: 'question', questionId: decodeURIComponent(parts[1]) }
        : { name: 'semesters' };
    case 'sample-papers': {
      const n = parts[1] ? Number(parts[1]) : NaN;
      return {
        name: 'sample_papers',
        semesterFilter: Number.isFinite(n) && n >= 1 && n <= 8 ? n : null,
      };
    }
    case 'sample-paper':
      return parts[1]
        ? { name: 'sample_paper', paperId: decodeURIComponent(parts[1]) }
        : { name: 'sample_papers', semesterFilter: null };
    default:
      return { name: 'semesters' };
  }
}

function isTopLevelRoute(route: AppRoute): route is { name: TopLevelTab } {
  return (
    route.name === 'semesters' ||
    route.name === 'search' ||
    route.name === 'language_tool' ||
    route.name === 'saved' ||
    route.name === 'exam_guide'
  );
}

const AbvmuBptShell: React.FC = () => {
  const { progress, cycleLanguageMode, stopSpeaking } = useBptStudy();
  const [historyStack, setHistoryStack] = useState<AppRoute[]>(() => [
    parseHash(typeof window !== 'undefined' ? window.location.hash : ''),
  ]);

  const currentRoute = historyStack[historyStack.length - 1];

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      setHistoryStack((prev) => {
        const top = prev[prev.length - 1];
        if (serializeRoute(top) === serializeRoute(next)) return prev;
        return [...prev, next];
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentRoute]);

  const navigateTo = useCallback((next: AppRoute, replace = false) => {
    stopSpeaking();
    const nextHash = serializeRoute(next);
    if (replace) {
      window.history.replaceState(null, '', nextHash);
      setHistoryStack((prev) => [...prev.slice(0, -1), next]);
    } else {
      window.history.pushState(null, '', nextHash);
      setHistoryStack((prev) => [...prev, next]);
    }
  }, [stopSpeaking]);

  const selectTopTab = useCallback(
    (tab: TopLevelTab) => {
      stopSpeaking();
      const next: AppRoute = { name: tab };
      window.history.pushState(null, '', serializeRoute(next));
      setHistoryStack([next]);
    },
    [stopSpeaking]
  );

  const goBack = useCallback(() => {
    stopSpeaking();
    setHistoryStack((prev) => {
      if (prev.length > 1) {
        const nextStack = prev.slice(0, -1);
        const target = nextStack[nextStack.length - 1];
        window.history.replaceState(null, '', serializeRoute(target));
        return nextStack;
      }
      const home: AppRoute = { name: 'semesters' };
      window.history.replaceState(null, '', serializeRoute(home));
      return [home];
    });
  }, [stopSpeaking]);

  const showNav = isTopLevelRoute(currentRoute);
  const languageMode = progress.languageMode;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className={`flex min-h-screen ${showNav ? 'md:pl-24 lg:pl-60' : ''}`}>
        {/* Desktop Navigation Rail / Sidebar (Top-Level Routes) */}
        {showNav && (
          <aside className="fixed inset-y-0 left-0 z-30 hidden w-24 flex-col justify-between border-r border-[var(--outline-variant)] bg-[var(--surface)] px-2.5 py-5 md:flex lg:w-60 lg:px-4">
            <div>
              {/* Brand */}
              <button
                type="button"
                onClick={() => selectTopTab('semesters')}
                className="flex w-full items-center justify-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-[var(--surface-variant)]/60 lg:justify-start"
              >
                <img
                  src="/images/icon_bpt_clean.png"
                  alt="ABVMU BPT Guide"
                  className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-xs"
                />
                <div className="hidden min-w-0 lg:block">
                  <p className="truncate font-serif text-base font-bold leading-tight text-[var(--fg)]">
                    ABVMU BPT
                  </p>
                  <p className="truncate text-[11px] font-medium text-[var(--fg-muted)]">
                    8-Sem Study Guide
                  </p>
                </div>
              </button>

              {/* Nav Items */}
              <nav className="mt-6 space-y-1.5" aria-label="Primary Navigation">
                {TOP_LEVEL_TABS.map(({ route, navKey, icon: Icon }) => {
                  const active = currentRoute.name === route;
                  const label = navLabel(navKey, languageMode);
                  return (
                    <button
                      key={route}
                      type="button"
                      onClick={() => selectTopTab(route)}
                      className={`flex w-full flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 text-xs font-semibold transition-colors lg:flex-row lg:justify-start lg:gap-3 lg:px-3.5 lg:py-3 lg:text-[13.5px] ${
                        active
                          ? 'bg-[var(--primary-container)] text-[var(--on-primary-container)] font-bold'
                          : 'text-[var(--fg-muted)] hover:bg-[var(--surface-variant)]/70 hover:text-[var(--fg)]'
                      }`}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Language Quick Pill */}
            <button
              type="button"
              onClick={cycleLanguageMode}
              className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--outline-variant)] bg-[var(--bg)] px-2.5 py-2.5 text-xs font-bold text-[var(--primary)] transition-colors hover:border-[var(--primary)] lg:justify-between lg:px-3.5"
              title="Toggle EN / EN+Hindi / Hindi"
            >
              <span className="hidden text-[11px] font-semibold text-[var(--fg-muted)] lg:inline">
                Language
              </span>
              <span className="inline-flex items-center gap-1">
                <Languages className="h-3.5 w-3.5" />
                {APP_LANGUAGE_META[languageMode].shortBadge}
              </span>
            </button>
          </aside>
        )}

        {/* Active Screen */}
        <main className={`min-w-0 flex-1 ${showNav ? 'pb-20 md:pb-0' : ''}`}>
          {currentRoute.name === 'semesters' && (
            <SemestersHomeScreen
              onSemesterClick={(semesterNumber) =>
                navigateTo({ name: 'semester', semesterNumber })
              }
              onSearchClick={() => selectTopTab('search')}
              onLanguageToolClick={() => selectTopTab('language_tool')}
              onSamplePaperFolderClick={() =>
                navigateTo({ name: 'sample_papers', semesterFilter: null })
              }
            />
          )}

          {currentRoute.name === 'search' && (
            <SearchScreen
              onQuestionClick={(questionId) =>
                navigateTo({ name: 'question', questionId })
              }
            />
          )}

          {currentRoute.name === 'language_tool' && <LanguageToolScreen />}

          {currentRoute.name === 'saved' && (
            <SavedScreen
              onQuestionClick={(questionId) =>
                navigateTo({ name: 'question', questionId })
              }
              onBrowseSemesters={() => selectTopTab('semesters')}
            />
          )}

          {currentRoute.name === 'exam_guide' && <ExamGuideScreen />}

          {currentRoute.name === 'semester' && (
            <SemesterSubjectsScreen
              semesterNumber={currentRoute.semesterNumber}
              onBack={goBack}
              onSubjectClick={(subjectId) =>
                navigateTo({ name: 'subject', subjectId })
              }
              onOpenSemesterSamplePapers={(semesterFilter) =>
                navigateTo({ name: 'sample_papers', semesterFilter })
              }
              onOpenSubjectSamplePaper={(paperId) =>
                navigateTo({ name: 'sample_paper', paperId })
              }
            />
          )}

          {currentRoute.name === 'subject' && (
            <SubjectStudyScreen
              subjectId={currentRoute.subjectId}
              onBack={goBack}
              onQuestionClick={(questionId) =>
                navigateTo({ name: 'question', questionId })
              }
              onOpenSamplePaper={(paperId) =>
                navigateTo({ name: 'sample_paper', paperId })
              }
            />
          )}

          {currentRoute.name === 'question' && (
            <QuestionReaderScreen
              questionId={currentRoute.questionId}
              onBack={goBack}
              onNavigateToQuestion={(questionId) =>
                navigateTo({ name: 'question', questionId }, true)
              }
            />
          )}

          {currentRoute.name === 'sample_papers' && (
            <SamplePaperFolderScreen
              initialSemesterFilter={currentRoute.semesterFilter}
              onBack={goBack}
              onOpenPaper={(paperId) =>
                navigateTo({ name: 'sample_paper', paperId })
              }
            />
          )}

          {currentRoute.name === 'sample_paper' && (
            <SamplePaperViewerScreen
              paperId={currentRoute.paperId}
              onBack={goBack}
              onOpenLinkedAnswer={(questionId) =>
                navigateTo({ name: 'question', questionId })
              }
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      {showNav && (
        <nav
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--outline-variant)] bg-[var(--surface)]/95 backdrop-blur-sm md:hidden"
        >
          <div className="grid grid-cols-5 px-1 py-1.5">
            {TOP_LEVEL_TABS.map(({ route, navKey, icon: Icon }) => {
              const active = currentRoute.name === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => selectTopTab(route)}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10.5px] font-semibold transition-colors ${
                    active
                      ? 'text-[var(--primary)]'
                      : 'text-[var(--fg-muted)]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                      active ? 'bg-[var(--primary-container)]' : ''
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="truncate">{navLabel(navKey, languageMode)}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export const App: React.FC = () => (
  <BptStudyProvider>
    <AbvmuBptShell />
  </BptStudyProvider>
);

export default App;
