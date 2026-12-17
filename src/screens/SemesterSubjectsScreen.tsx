import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  FolderOpen,
  Languages,
  Layers,
} from 'lucide-react';
import { StudyProgressBar } from '../components/BptCommonComponents';
import { useBptStudy } from '../context/BptStudyContext';
import { BptCurriculumRepository } from '../data/bptCurriculumRepository';
import { APP_LANGUAGE_META, AppLanguageMode } from '../model/bptModels';
import { SamplePaperRepository } from '../samplepaper/samplePaperRepository';

interface SemesterSubjectsScreenProps {
  semesterNumber: number;
  onBack: () => void;
  onSubjectClick: (subjectId: string) => void;
  onOpenSemesterSamplePapers: (semesterNumber: number) => void;
  onOpenSubjectSamplePaper: (paperId: string) => void;
}

export const SemesterSubjectsScreen: React.FC<SemesterSubjectsScreenProps> = ({
  semesterNumber,
  onBack,
  onSubjectClick,
  onOpenSemesterSamplePapers,
  onOpenSubjectSamplePaper,
}) => {
  const { progress, studiedSet, cycleLanguageMode } = useBptStudy();
  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;

  const semester = BptCurriculumRepository.getSemester(semesterNumber);

  if (!semester) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center">
        <p className="text-sm text-[var(--fg-muted)]">Semester not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--on-primary)]"
        >
          Back to Semesters
        </button>
      </div>
    );
  }

  const studiedInSemester = semester.subjects.reduce(
    (sum, sub) => sum + sub.questions.filter((q) => studiedSet.has(q.id)).length,
    0
  );

  return (
    <div className="mx-auto w-full max-w-5xl pb-12">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--outline-variant)] bg-[var(--bg)]/95 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[var(--primary)]"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate font-serif text-lg font-bold text-[var(--fg)]">
              {isHindi ? `सेमेस्टर ${semester.roman}` : semester.title}
            </h1>
            <p className="truncate text-xs text-[var(--fg-muted)]">
              {semester.academicYear} • {semester.subjects.length}{' '}
              {isHindi ? 'विषय' : 'Subjects'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={cycleLanguageMode}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--primary)] hover:border-[var(--primary)]"
        >
          <Languages className="h-3.5 w-3.5" />
          <span>{APP_LANGUAGE_META[languageMode].shortBadge}</span>
        </button>
      </header>

      <div className="space-y-5 px-4 pt-5 sm:px-6">
        {/* Semester Overview Card */}
        <section className="rounded-2xl border border-[var(--primary)]/30 bg-[var(--primary-container)]/40 p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-lg bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--on-primary)]">
                ABVMU BPT • {semester.academicYear}
              </span>
              <h2 className="mt-2 font-serif text-xl font-bold text-[var(--fg)]">
                {semester.focusArea}
              </h2>
              <p className="mt-1 text-xs text-[var(--fg-muted)]">
                {semester.totalQuestions} {isHindi ? 'कुल प्रश्न' : 'Total Questions'} (2M:{' '}
                {semester.veryShortCount} • 5M: {semester.shortCount} • 10–15M:{' '}
                {semester.longCount})
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenSemesterSamplePapers(semester.number)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--secondary)] px-4 py-2.5 text-xs font-bold text-[var(--on-secondary)] shadow-xs transition-opacity hover:opacity-95"
            >
              <FolderOpen className="h-4 w-4" />
              <span>
                {isHindi
                  ? `सैंपल पेपर फ़ोल्डर • सेम ${semester.roman}`
                  : `Sample Paper Folder • Sem ${semester.roman}`}
              </span>
            </button>
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--on-primary-container)]">
                {isHindi ? 'सेमेस्टर अध्ययन प्रगति' : 'Semester Revision Progress'}
              </span>
              <span className="font-bold tabular-nums text-[var(--primary)]">
                {studiedInSemester} / {semester.totalQuestions}{' '}
                {isHindi ? 'पूर्ण' : 'Studied'}
              </span>
            </div>
            <StudyProgressBar
              studiedCount={studiedInSemester}
              totalCount={semester.totalQuestions}
            />
          </div>
        </section>

        {/* Subject List */}
        <div className="space-y-3.5">
          {semester.subjects.map((subject) => {
            const studiedCount = subject.questions.filter((q) => studiedSet.has(q.id)).length;
            const paper = SamplePaperRepository.getPaperForSubject(subject.id);

            return (
              <article
                key={subject.id}
                className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 shadow-xs transition-all hover:border-[var(--primary)]/50 hover:shadow-sm sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <button
                    type="button"
                    onClick={() => onSubjectClick(subject.id)}
                    className="flex-1 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[var(--primary-container)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--on-primary-container)]">
                        {subject.code}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)]">
                        <Layers className="h-3.5 w-3.5" />
                        {subject.units.length} {isHindi ? 'यूनिट' : 'Units'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)]">
                        <BookOpen className="h-3.5 w-3.5" />
                        {subject.questions.length} Q&As
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-lg font-bold text-[var(--fg)] hover:text-[var(--primary)]">
                      {subject.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-[13px]">
                      {subject.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[var(--vs-bg)] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[var(--vs-accent)]">
                        {isHindi ? 'अति लघु' : 'Very Short'} (2M): {subject.veryShortCount}
                      </span>
                      <span className="rounded-md bg-[var(--short-bg)] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[var(--short-accent)]">
                        {isHindi ? 'लघु' : 'Short'} (5M): {subject.shortCount}
                      </span>
                      <span className="rounded-md bg-[var(--long-bg)] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[var(--long-accent)]">
                        {isHindi ? 'दीर्घ' : 'Long'} (10–15M): {subject.longCount}
                      </span>
                    </div>
                  </button>

                  <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
                    <button
                      type="button"
                      onClick={() => onSubjectClick(subject.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-xs font-bold text-[var(--on-primary)] transition-opacity hover:opacity-95 sm:flex-none"
                    >
                      <span>{isHindi ? 'अध्ययन करें' : 'Open Study Bank'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {paper && (
                      <button
                        type="button"
                        onClick={() => onOpenSubjectSamplePaper(paper.id)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--secondary)]/45 bg-[var(--secondary-container)]/50 px-3.5 py-2 text-xs font-semibold text-[var(--on-secondary-container)] transition-colors hover:bg-[var(--secondary-container)] sm:flex-none"
                      >
                        <FileText className="h-3.5 w-3.5 text-[var(--secondary)]" />
                        <span>{isHindi ? 'सैंपल पेपर' : 'Sample Paper'}</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 border-t border-[var(--outline-variant)]/70 pt-3">
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="text-[var(--fg-muted)]">
                      {isHindi ? 'विषय प्रगति' : 'Subject Progress'}
                    </span>
                    <span className="font-bold tabular-nums text-[var(--primary)]">
                      {studiedCount}/{subject.questions.length}
                    </span>
                  </div>
                  <StudyProgressBar
                    studiedCount={studiedCount}
                    totalCount={subject.questions.length}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
