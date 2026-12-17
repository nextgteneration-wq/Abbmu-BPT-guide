import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Languages,
  Pause,
  Play,
  RotateCcw,
  StopCircle,
  Volume2,
} from 'lucide-react';
import { QuestionTypeBadge } from '../components/BptCommonComponents';
import { useBptStudy } from '../context/BptStudyContext';
import { APP_LANGUAGE_META, AppLanguageMode } from '../model/bptModels';
import { SamplePaperRepository } from './samplePaperRepository';

interface SamplePaperViewerScreenProps {
  paperId: string;
  onBack: () => void;
  onOpenLinkedAnswer: (questionId: string) => void;
}

function formatCountdown(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

export const SamplePaperViewerScreen: React.FC<SamplePaperViewerScreenProps> = ({
  paperId,
  onBack,
  onOpenLinkedAnswer,
}) => {
  const { progress, ttsState, cycleLanguageMode, speakSamplePaper, stopSpeaking } =
    useBptStudy();

  const paper = SamplePaperRepository.getPaperById(paperId);
  const initialSeconds = (paper?.durationHours ?? 3) * 3600;

  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setTimerRunning(false);
    return () => {
      stopSpeaking();
    };
  }, [paperId, initialSeconds, stopSpeaking]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  if (!paper) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center">
        <p className="text-sm text-[var(--fg-muted)]">Sample paper not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--on-primary)]"
        >
          Back to Folder
        </button>
      </div>
    );
  }

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;
  const isSpeakingPaper = ttsState.isSpeaking && ttsState.activeItemId === paper.id;

  return (
    <div className="mx-auto w-full max-w-4xl pb-14">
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
            <p className="truncate text-[11px] font-bold text-[var(--primary)]">
              {paper.subjectCode} • Semester {paper.semesterRoman}
            </p>
            <h1 className="truncate font-serif text-base font-bold text-[var(--fg)] sm:text-lg">
              {paper.subjectName}
            </h1>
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
        {/* Authentic ABVMU Exam Paper Masthead */}
        <section className="rounded-2xl border-2 border-[var(--primary)]/40 bg-[var(--surface)] p-5 text-center shadow-xs sm:p-6">
          <p className="text-[11px] font-bold tracking-widest text-[var(--primary)] uppercase">
            ATAL BIHARI VAJPAYEE MEDICAL UNIVERSITY, UTTAR PRADESH
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold text-[var(--fg)] sm:text-2xl">
            BACHELOR OF PHYSIOTHERAPY (BPT) — SEMESTER {paper.semesterRoman}
          </h2>
          <p className="mt-1 text-sm font-bold text-[var(--secondary)]">
            {paper.subjectCode}: {paper.subjectName}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-[var(--outline-variant)] py-2.5 text-xs font-bold text-[var(--fg)]">
            <span>Time: {paper.durationHours} Hours</span>
            <span>{paper.academicYear} • Model Paper</span>
            <span>Max. Marks: {paper.maxMarks}</span>
          </div>
          <p className="mt-2.5 text-xs text-[var(--fg-muted)]">
            {isHindi
              ? 'सामान्य निर्देश: सभी खंड अनिवार्य हैं। जहाँ आवश्यक हो स्वच्छ नामांकित चित्र बनाएँ।'
              : 'General Instructions: Attempt all sections as directed. Draw neat, labeled diagrams wherever necessary.'}
          </p>
        </section>

        {/* Interactive 3-Hour Exam Timer & Audio Reader Controls */}
        <section className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-container)] text-[var(--primary)]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wide text-[var(--fg-muted)] uppercase">
                  {isHindi ? 'परीक्षा टाइमर' : 'Exam Countdown'}
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-[var(--fg)]">
                  {formatCountdown(secondsLeft)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 rounded-xl bg-[var(--primary)] px-3 py-2 text-xs font-bold text-[var(--on-primary)]"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{timerRunning ? 'Pause' : 'Start'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(initialSeconds);
                }}
                aria-label="Reset timer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-2 rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4">
            <p className="text-[11px] font-bold tracking-wide text-[var(--fg-muted)] uppercase">
              {isHindi ? 'प्रश्न पत्र ऑडियो में सुनें' : 'Listen to Question Paper'}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => speakSamplePaper(paper, true)}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                  isSpeakingPaper && ttsState.speakingInHindi
                    ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                    : 'bg-[var(--primary-container)] text-[var(--on-primary-container)] hover:bg-[var(--primary)] hover:text-white'
                }`}
              >
                {isSpeakingPaper && ttsState.speakingInHindi ? (
                  <StopCircle className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
                <span>हिंदी में सुनें</span>
              </button>

              <button
                type="button"
                onClick={() => speakSamplePaper(paper, false)}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                  isSpeakingPaper && !ttsState.speakingInHindi
                    ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                    : 'border border-[var(--outline-variant)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--primary)]'
                }`}
              >
                {isSpeakingPaper && !ttsState.speakingInHindi ? (
                  <StopCircle className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
                <span>Listen EN</span>
              </button>
            </div>
          </div>
        </section>

        {/* Sections A, B, C */}
        {paper.sections.map((section) => (
          <section
            key={section.sectionTitleEn}
            className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 shadow-xs sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--outline-variant)] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[var(--fg)]">
                  {isHindi ? section.sectionTitleHi : section.sectionTitleEn}
                </h3>
                {languageMode === AppLanguageMode.DUAL && (
                  <p className="text-xs font-medium text-[var(--secondary)]">
                    {section.sectionTitleHi}
                  </p>
                )}
              </div>
              <QuestionTypeBadge type={section.type} languageMode={languageMode} />
            </div>

            <p className="mt-2.5 text-xs font-medium text-[var(--fg-muted)]">
              {isHindi ? section.instructionHi : section.instructionEn}
            </p>

            <div className="mt-4 space-y-3">
              {section.questions.map((q) => (
                <div
                  key={`${section.sectionTitleEn}-${q.numberLabel}`}
                  className="rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] p-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[var(--primary-container)] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[var(--on-primary-container)]">
                          {q.numberLabel}
                        </span>
                        <span className="text-[11px] font-bold tabular-nums text-[var(--fg-muted)]">
                          [{q.marks} {isHindi ? 'अंक' : 'Marks'}]
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold leading-snug text-[var(--fg)]">
                        {isHindi ? q.questionHi : q.questionEn}
                      </p>

                      {languageMode === AppLanguageMode.DUAL && q.questionHi !== q.questionEn && (
                        <p className="mt-1 text-xs leading-relaxed text-[var(--secondary)]">
                          {q.questionHi}
                        </p>
                      )}
                      {isHindi && q.questionHi !== q.questionEn && (
                        <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                          {q.questionEn}
                        </p>
                      )}
                    </div>
                  </div>

                  {q.linkedQuestionId && (
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onOpenLinkedAnswer(q.linkedQuestionId!)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary-container)]/75 px-3 py-1.5 text-xs font-bold text-[var(--on-primary-container)] transition-colors hover:bg-[var(--primary)] hover:text-white"
                      >
                        <span>
                          {isHindi
                            ? 'मॉडल उत्तर पढ़ें / सुनें'
                            : 'Read / Listen Model Answer'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
