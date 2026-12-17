import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FileText,
  FolderOpen,
  Languages,
} from 'lucide-react';
import { useBptStudy } from '../context/BptStudyContext';
import { APP_LANGUAGE_META, AppLanguageMode } from '../model/bptModels';
import { SamplePaper } from './samplePaperModels';
import { SamplePaperRepository } from './samplePaperRepository';

interface SamplePaperFolderScreenProps {
  initialSemesterFilter: number | null;
  onBack: () => void;
  onOpenPaper: (paperId: string) => void;
}

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const SamplePaperFolderScreen: React.FC<SamplePaperFolderScreenProps> = ({
  initialSemesterFilter,
  onBack,
  onOpenPaper,
}) => {
  const { progress, cycleLanguageMode } = useBptStudy();
  const [selectedSem, setSelectedSem] = useState<number | null>(initialSemesterFilter);

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;

  const groupedPapers = useMemo(() => {
    const filtered = selectedSem
      ? SamplePaperRepository.getPapersForSemester(selectedSem)
      : SamplePaperRepository.allPapers;

    const map = new Map<number, SamplePaper[]>();
    for (const p of filtered) {
      const list = map.get(p.semesterNumber) ?? [];
      list.push(p);
      map.set(p.semesterNumber, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [selectedSem]);

  return (
    <div className="mx-auto w-full max-w-5xl pb-12">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--outline-variant)] bg-[var(--bg)]/95 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--primary)]"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate font-serif text-lg font-bold text-[var(--fg)]">
              {isHindi ? 'ABVMU सैंपल पेपर फ़ोल्डर' : 'ABVMU Sample Paper Folder'}
            </h1>
            <p className="truncate text-xs text-[var(--fg-muted)]">
              {SamplePaperRepository.allPapers.length}{' '}
              {isHindi ? 'मॉडल प्रश्न पत्र • 75 अंक • 3 घंटे' : 'Model Papers • 75 Marks • 3 Hours'}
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
        {/* Summary Card */}
        <section className="rounded-2xl border border-[var(--secondary)]/35 bg-[var(--secondary-container)]/50 p-4 sm:p-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--on-secondary)]">
              <FolderOpen className="h-5.5 w-5.5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[var(--on-secondary-container)]">
                {isHindi
                  ? 'विश्वविद्यालय परीक्षा प्रारूप (75 अंक / 3 घंटे)'
                  : 'Authentic ABVMU University Exam Format'}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--on-secondary-container)]/85">
                {isHindi
                  ? 'प्रत्येक पेपर में खंड अ (दीर्घ 2×15=30 अंक), खंड ब (लघु 5×5=25 अंक) और खंड स (अति लघु 10×2=20 अंक) शामिल हैं। 3-घंटे के टाइमर के साथ अभ्यास करें।'
                  : 'Every paper features Section A (Long 2×15=30M), Section B (Short 5×5=25M), and Section C (Very Short 10×2=20M), complete with a live 3-hour countdown timer and direct model answer links.'}
              </p>
            </div>
          </div>
        </section>

        {/* Semester Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSem(null)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedSem === null
                ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            {isHindi ? 'सभी 8 सेमेस्टर' : 'All 8 Semesters'}
          </button>
          {SEMESTERS.map((sem) => {
            const active = selectedSem === sem;
            return (
              <button
                key={sem}
                type="button"
                onClick={() => setSelectedSem(active ? null : sem)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                Sem {sem}
              </button>
            );
          })}
        </div>

        {/* Grouped Papers */}
        <div className="space-y-6">
          {groupedPapers.map(([semNum, papers]) => (
            <section key={semNum} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-[var(--fg)]">
                  {isHindi
                    ? `सेमेस्टर ${papers[0].semesterRoman} (${papers[0].academicYear})`
                    : `Semester ${papers[0].semesterRoman} — ${papers[0].academicYear}`}
                </h3>
                <span className="rounded-lg bg-[var(--surface-variant)] px-2.5 py-0.5 text-xs font-semibold text-[var(--fg-muted)]">
                  {papers.length} {isHindi ? 'पेपर' : 'Papers'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {papers.map((paper) => (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => onOpenPaper(paper.id)}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 text-left shadow-xs transition-all hover:border-[var(--primary)]/60 hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[var(--primary-container)] px-2 py-0.5 text-[11px] font-bold text-[var(--on-primary-container)]">
                          {paper.subjectCode}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--fg-muted)]">
                          <Clock className="h-3 w-3" />
                          {paper.durationHours}h • {paper.maxMarks}M
                        </span>
                      </div>

                      <h4 className="mt-2 truncate font-serif text-base font-bold text-[var(--fg)] group-hover:text-[var(--primary)]">
                        {paper.subjectName}
                      </h4>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
                        <FileText className="h-3.5 w-3.5 text-[var(--secondary)]" />
                        <span>
                          {paper.totalQuestionCount} Questions (Sec A • B • C)
                        </span>
                      </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-variant)] text-[var(--primary)] transition-transform group-hover:translate-x-0.5 group-hover:bg-[var(--primary)] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
