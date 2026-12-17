import React from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  FileText,
  FolderOpen,
  Languages,
  Search,
} from 'lucide-react';
import { StudyProgressBar } from '../components/BptCommonComponents';
import { useBptStudy } from '../context/BptStudyContext';
import {
  APP_LANGUAGE_META,
  AppLanguageMode,
  BptSemester,
} from '../model/bptModels';
import { SamplePaperRepository } from '../samplepaper/samplePaperRepository';

interface SemestersHomeScreenProps {
  onSemesterClick: (semesterNumber: number) => void;
  onSearchClick: () => void;
  onLanguageToolClick: () => void;
  onSamplePaperFolderClick: () => void;
}

const YEAR_FILTERS: Array<{ year: number | null; labelEn: string; labelHi: string }> = [
  { year: null, labelEn: 'All 8 Sems', labelHi: 'सभी 8 सेमेस्टर' },
  { year: 1, labelEn: '1st Year', labelHi: 'प्रथम वर्ष' },
  { year: 2, labelEn: '2nd Year', labelHi: 'द्वितीय वर्ष' },
  { year: 3, labelEn: '3rd Year', labelHi: 'तृतीय वर्ष' },
  { year: 4, labelEn: '4th Year', labelHi: 'चतुर्थ वर्ष' },
];

export const SemestersHomeScreen: React.FC<SemestersHomeScreenProps> = ({
  onSemesterClick,
  onSearchClick,
  onLanguageToolClick,
  onSamplePaperFolderClick,
}) => {
  const {
    filteredSemesters,
    totalQuestions,
    selectedYearFilter,
    setYearFilter,
    progress,
    studiedSet,
    cycleLanguageMode,
  } = useBptStudy();

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;
  const studiedCount = progress.studiedIds.length;
  const bookmarkedCount = progress.bookmarkedIds.length;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-5 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--outline-variant)] shadow-sm">
        <img
          src="/images/img_hero_bpt_1797342146853.jpg"
          alt="ABVMU BPT Physiotherapy Study Guide"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(14, 102, 106, 0.94) 0%, rgba(13, 62, 66, 0.90) 52%, rgba(19, 32, 34, 0.92) 100%)',
          }}
        />

        <div className="relative z-10 p-5 text-white sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 backdrop-blur-xs">
              <img
                src="/images/icon_bpt_clean.png"
                alt="ABVMU BPT"
                className="h-5 w-5 rounded-full object-cover"
              />
              <span className="text-[11px] font-bold tracking-wider text-white/95 uppercase">
                ABVMU • Bachelor of Physiotherapy
              </span>
            </div>

            <button
              type="button"
              onClick={cycleLanguageMode}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/25"
              title="Switch study language (EN / EN+Hindi / Hindi)"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{APP_LANGUAGE_META[languageMode].shortBadge}</span>
            </button>
          </div>

          <div className="mt-4 max-w-2xl">
            <h1 className="font-serif text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {isHindi
                ? 'ABVMU BPT संपूर्ण 8-सेमेस्टर परीक्षा गाइड'
                : 'ABVMU BPT 8-Semester Syllabus & Q&A Guide'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {isHindi
                ? 'अटल बिहारी वाजपेयी चिकित्सा विश्वविद्यालय के सभी 35 विषयों के 2, 5 और 10–15 अंकों के विस्तृत परीक्षा उत्तर, नामांकित चित्र, हिंदी ऑडियो और मॉडल पेपर।'
                : 'Complete Atal Bihari Vajpayee Medical University syllabus bank — structured Very Short (2M), Short (5M) & Long Essay (10–15M) answers with exam diagrams & Hindi support.'}
            </p>
          </div>

          {/* Stats & Quick Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2 backdrop-blur-xs">
                <BookOpen className="h-4 w-4 text-amber-200" />
                <div>
                  <p className="text-xs font-bold tabular-nums leading-none">
                    {totalQuestions.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-white/75">
                    {isHindi ? 'कुल प्रश्न' : 'Exam Q&As'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <div>
                  <p className="text-xs font-bold tabular-nums leading-none">{studiedCount}</p>
                  <p className="mt-0.5 text-[10.5px] text-white/75">
                    {isHindi ? 'पढ़े गए' : 'Studied'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2 backdrop-blur-xs">
                <Bookmark className="h-4 w-4 text-orange-200" />
                <div>
                  <p className="text-xs font-bold tabular-nums leading-none">{bookmarkedCount}</p>
                  <p className="mt-0.5 text-[10.5px] text-white/75">
                    {isHindi ? 'सेव किए' : 'Bookmarked'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onLanguageToolClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/25"
              >
                <Languages className="h-4 w-4" />
                <span>{isHindi ? 'EN ↔ हिंदी शब्दकोश' : 'EN/हिंदी Tool'}</span>
              </button>
              <button
                type="button"
                onClick={onSearchClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#0E666A] shadow-xs transition-transform hover:scale-[1.01] hover:bg-[#FAF8F3]"
              >
                <Search className="h-4 w-4" />
                <span>{isHindi ? 'प्रश्न खोजें' : 'Search Bank'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Paper Folder Banner */}
      <button
        type="button"
        onClick={onSamplePaperFolderClick}
        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[var(--secondary)]/35 bg-[var(--secondary-container)]/55 p-4 text-left transition-all hover:border-[var(--secondary)] hover:bg-[var(--secondary-container)]/75"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--secondary)] text-[var(--on-secondary)] shadow-xs">
            <FolderOpen className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-[var(--on-secondary-container)] sm:text-base">
                {isHindi
                  ? 'ABVMU मॉडल सैंपल पेपर फ़ोल्डर'
                  : 'ABVMU Sample Paper Folder'}
              </h2>
              <span className="rounded-md bg-[var(--secondary)]/15 px-2 py-0.5 text-[11px] font-bold text-[var(--secondary)]">
                {SamplePaperRepository.allPapers.length} Papers • 75 Marks
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[var(--on-secondary-container)]/85 sm:text-[13px]">
              {isHindi
                ? 'सभी 8 सेमेस्टर के 3-घंटे के टाइमर, खंड अ/ब/स और मॉडल उत्तर लिंक के साथ परीक्षा अभ्यास पेपर।'
                : '3-hour timed university papers (Sec A: 30M, Sec B: 25M, Sec C: 20M) with direct model answer links.'}
            </p>
          </div>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--secondary)] transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="h-4.5 w-4.5" />
        </div>
      </button>

      {/* Year Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-[var(--fg)]">
            {isHindi ? 'सेमेस्टर चुनें (I – VIII)' : 'Browse by Semester'}
          </h2>
          <p className="text-xs text-[var(--fg-muted)]">
            {isHindi
              ? '4 वर्षीय BPT पाठ्यक्रम • 35 विषय • 92 सिलेबस यूनिट'
              : '4-Year ABVMU BPT Curriculum • 35 Subjects • 92 Syllabus Units'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {YEAR_FILTERS.map((f) => {
            const active = selectedYearFilter === f.year;
            return (
              <button
                key={String(f.year)}
                type="button"
                onClick={() => setYearFilter(f.year)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--primary)] text-[var(--on-primary)] shadow-xs'
                    : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--primary)]/50 hover:text-[var(--fg)]'
                }`}
              >
                {isHindi ? f.labelHi : f.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Semester Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredSemesters.map((semester) => (
          <SemesterCard
            key={semester.number}
            semester={semester}
            studiedSet={studiedSet}
            isHindi={isHindi}
            onClick={() => onSemesterClick(semester.number)}
          />
        ))}
      </div>
    </div>
  );
};

const SemesterCard: React.FC<{
  semester: BptSemester;
  studiedSet: Set<string>;
  isHindi: boolean;
  onClick: () => void;
}> = ({ semester, studiedSet, isHindi, onClick }) => {
  const studiedInSem = semester.subjects.reduce(
    (sum, sub) => sum + sub.questions.filter((q) => studiedSet.has(q.id)).length,
    0
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col justify-between rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--primary)]/60 hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-container)] font-serif text-base font-bold text-[var(--on-primary-container)]">
            {semester.roman}
          </span>
          <span className="rounded-lg bg-[var(--surface-variant)] px-2 py-1 text-[11px] font-semibold text-[var(--fg-muted)]">
            {semester.academicYear}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-lg font-bold text-[var(--fg)] group-hover:text-[var(--primary)]">
          {isHindi ? `सेमेस्टर ${semester.roman}` : semester.title}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--fg-muted)]">
          {semester.focusArea}
        </p>

        <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[var(--fg-muted)]">
          <FileText className="h-3.5 w-3.5 text-[var(--primary)]" />
          <span>
            {semester.subjects.length} {isHindi ? 'विषय' : 'Subjects'} • {semester.totalQuestions}{' '}
            Q&As
          </span>
        </div>

        {/* VS / S / L Mini Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-[var(--vs-bg)] px-2 py-0.5 text-[10.5px] font-bold tabular-nums text-[var(--vs-accent)]">
            2M: {semester.veryShortCount}
          </span>
          <span className="rounded-md bg-[var(--short-bg)] px-2 py-0.5 text-[10.5px] font-bold tabular-nums text-[var(--short-accent)]">
            5M: {semester.shortCount}
          </span>
          <span className="rounded-md bg-[var(--long-bg)] px-2 py-0.5 text-[10.5px] font-bold tabular-nums text-[var(--long-accent)]">
            10–15M: {semester.longCount}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--outline-variant)]/70">
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-medium text-[var(--fg-muted)]">
            {isHindi ? 'प्रगति' : 'Progress'}
          </span>
          <span className="font-bold tabular-nums text-[var(--primary)]">
            {studiedInSem}/{semester.totalQuestions}
          </span>
        </div>
        <StudyProgressBar studiedCount={studiedInSem} totalCount={semester.totalQuestions} />
      </div>
    </button>
  );
};
