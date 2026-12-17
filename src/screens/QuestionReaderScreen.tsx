import React, { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Gauge,
  Languages,
  Lightbulb,
  StopCircle,
  Type,
  Volume2,
} from 'lucide-react';
import { HighYieldBadge, QuestionTypeBadge } from '../components/BptCommonComponents';
import {
  AbvmuExamBlueprintCard,
  ExaminerSelfCheckCard,
  formatExamBulletText,
  NumberedExamHeadingBadge,
  splitIntoExamPoints,
} from '../components/ExamOrientedBlocks';
import { SPEECH_SPEED_META } from '../audio/bptTtsManager';
import { useBptStudy } from '../context/BptStudyContext';
import { buildFullExamAnswer } from '../data/bptComprehensiveAnswerBuilder';
import { BptCurriculumRepository } from '../data/bptCurriculumRepository';
import { getHindiForQuestion } from '../data/bptHindiTranslations';
import { findTermsInText } from '../data/bptLanguageToolData';
import { ExamDiagramCard } from '../diagrams/BptExamDiagramCard';
import { getExamBlueprint, getExamDiagram } from '../diagrams/bptExamOrientationProvider';
import {
  APP_LANGUAGE_META,
  AppLanguageMode,
  FONT_SCALE_META,
  QUESTION_TYPE_META,
} from '../model/bptModels';

interface QuestionReaderScreenProps {
  questionId: string;
  onBack: () => void;
  onNavigateToQuestion: (questionId: string) => void;
}

export const QuestionReaderScreen: React.FC<QuestionReaderScreenProps> = ({
  questionId,
  onBack,
  onNavigateToQuestion,
}) => {
  const {
    progress,
    bookmarkedSet,
    studiedSet,
    ttsState,
    toggleBookmark,
    toggleStudied,
    cycleLanguageMode,
    cycleFontScale,
    speakQuestionFull,
    speakGlossaryTerm,
    stopSpeaking,
    cycleSpeechSpeed,
  } = useBptStudy();

  const question = BptCurriculumRepository.getQuestion(questionId);
  const subject = question ? BptCurriculumRepository.getSubject(question.subjectId) : undefined;
  const siblingQuestions = subject?.questions ?? [];
  const currentIndex = siblingQuestions.findIndex((q) => q.id === questionId);
  const prevQuestion = currentIndex > 0 ? siblingQuestions[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex >= 0 && currentIndex < siblingQuestions.length - 1
      ? siblingQuestions[currentIndex + 1]
      : null;

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [questionId, stopSpeaking]);

  const expandedAnswer = useMemo(
    () => (question ? buildFullExamAnswer(question) : null),
    [question]
  );

  const blueprint = useMemo(
    () => (question ? getExamBlueprint(question) : null),
    [question]
  );

  const diagramSpec = useMemo(
    () => (question ? getExamDiagram(question) : null),
    [question]
  );

  const hindiContent = useMemo(
    () => (question ? getHindiForQuestion(question.id, question) : null),
    [question]
  );

  const contextualGlossary = useMemo(() => {
    if (!question || !expandedAnswer) return [];
    const combined = [
      question.question,
      expandedAnswer.intro,
      ...expandedAnswer.sections.flatMap((s) => [s.heading, ...s.points]),
    ].join(' ');
    return findTermsInText(combined);
  }, [question, expandedAnswer]);

  if (!question || !expandedAnswer || !blueprint || !diagramSpec) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center">
        <p className="text-sm text-[var(--fg-muted)]">Question not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--on-primary)]"
        >
          Go Back
        </button>
      </div>
    );
  }

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;
  const fontMultiplier = FONT_SCALE_META[progress.fontScalePreference].multiplier;
  const isBookmarked = bookmarkedSet.has(question.id);
  const isStudied = studiedSet.has(question.id);
  const isSpeakingThis = ttsState.isSpeaking && ttsState.activeItemId === question.id;

  const primaryQuestionText = isHindi
    ? (hindiContent?.hindiQuestion ?? question.question)
    : question.question;
  const secondaryQuestionText =
    languageMode === AppLanguageMode.DUAL
      ? hindiContent?.hindiQuestion
      : isHindi
        ? question.question
        : null;

  const introPoints = splitIntoExamPoints(expandedAnswer.intro);

  const bodyTextStyle: React.CSSProperties = {
    fontSize: `${(15 * fontMultiplier).toFixed(1)}px`,
    lineHeight: 1.65,
  };
  const questionTitleStyle: React.CSSProperties = {
    fontSize: `${(22 * fontMultiplier).toFixed(1)}px`,
    lineHeight: 1.32,
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col pb-24">
      {/* Sticky Top Reader Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-[var(--outline-variant)] bg-[var(--bg)]/95 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--primary)]"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[var(--primary)]">
              {question.subjectName}
            </p>
            <p className="truncate text-[11px] tabular-nums text-[var(--fg-muted)]">
              Sem {question.semesterNumber}
              {currentIndex >= 0 ? ` • Q ${currentIndex + 1} of ${siblingQuestions.length}` : ''}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={cycleLanguageMode}
            title="Switch Language"
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] px-2.5 text-xs font-bold text-[var(--primary)] hover:border-[var(--primary)]"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{APP_LANGUAGE_META[languageMode].shortBadge}</span>
          </button>

          <button
            type="button"
            onClick={cycleFontScale}
            title={`Text size: ${FONT_SCALE_META[progress.fontScalePreference].label}`}
            className="flex h-9 items-center gap-1 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--primary)]"
          >
            <Type className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {FONT_SCALE_META[progress.fontScalePreference].label}
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(question.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              isBookmarked
                ? 'border-[var(--secondary)] bg-[var(--secondary-container)] text-[var(--secondary)]'
                : 'border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--primary)]'
            }`}
          >
            <Bookmark className={`h-4.5 w-4.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </header>

      <main className="space-y-5 px-4 pt-5 sm:px-6">
        {/* Question Header */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <QuestionTypeBadge type={question.type} languageMode={languageMode} />
            <span className="rounded-lg bg-[var(--surface-variant)] px-2.5 py-1 text-[11px] font-bold tabular-nums text-[var(--fg-muted)]">
              ~{expandedAnswer.totalWordCount} {isHindi ? 'शब्द' : 'words'}
            </span>
            {question.isHighYield && <HighYieldBadge languageMode={languageMode} />}
          </div>

          <p className="text-xs font-medium text-[var(--fg-muted)]">
            {question.unitTitle} • {QUESTION_TYPE_META[question.type].examGuide}
          </p>

          <h1
            className="font-serif font-bold text-[var(--fg)]"
            style={questionTitleStyle}
          >
            {primaryQuestionText}
          </h1>

          {secondaryQuestionText && (
            <p className="text-sm leading-relaxed font-medium text-[var(--secondary)]">
              {secondaryQuestionText}
            </p>
          )}
        </section>

        {/* Audio Listen & Study Player */}
        <section className="rounded-2xl border border-[var(--primary)]/30 bg-[var(--primary-container)]/35 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--primary)]">
              <Volume2 className="h-4 w-4" />
              <span>
                {isHindi
                  ? 'ऑडियो अध्ययन प्लेयर (सुनकर याद करें)'
                  : 'AUDIO LISTEN & STUDY PLAYER'}
              </span>
            </div>

            <button
              type="button"
              onClick={cycleSpeechSpeed}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--primary)]/30 bg-[var(--surface)] px-2.5 py-1 text-[11px] font-bold tabular-nums text-[var(--primary)] hover:bg-[var(--primary-container)]"
            >
              <Gauge className="h-3.5 w-3.5" />
              <span>{SPEECH_SPEED_META[ttsState.speed].label}</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => speakQuestionFull(question, true)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:flex-none ${
                isSpeakingThis && ttsState.speakingInHindi
                  ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                  : 'bg-[var(--primary)] text-[var(--on-primary)] hover:opacity-95'
              }`}
            >
              {isSpeakingThis && ttsState.speakingInHindi ? (
                <StopCircle className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
              <span>
                {isSpeakingThis && ttsState.speakingInHindi
                  ? 'ऑडियो रोकें'
                  : 'हिंदी में सुनें'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => speakQuestionFull(question, false)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors sm:flex-none ${
                isSpeakingThis && !ttsState.speakingInHindi
                  ? 'border-[var(--secondary)] bg-[var(--secondary)] text-[var(--on-secondary)]'
                  : 'border-[var(--primary)]/40 bg-[var(--surface)] text-[var(--primary)] hover:bg-[var(--primary-container)]/50'
              }`}
            >
              {isSpeakingThis && !ttsState.speakingInHindi ? (
                <StopCircle className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
              <span>
                {isSpeakingThis && !ttsState.speakingInHindi
                  ? 'Stop English'
                  : 'Listen English'}
              </span>
            </button>
          </div>

          {ttsState.statusMessage && (
            <p className="mt-2 text-xs font-medium text-[var(--on-primary-container)]">
              {ttsState.statusMessage}
            </p>
          )}
        </section>

        {/* ABVMU Exam Writing Blueprint */}
        <AbvmuExamBlueprintCard
          questionType={question.type}
          blueprint={blueprint}
          languageMode={languageMode}
        />

        {/* Hindi Explanation Card (DUAL & HINDI modes) */}
        {languageMode !== AppLanguageMode.ENGLISH && hindiContent && (
          <section className="rounded-2xl border border-[var(--secondary)]/35 bg-[var(--secondary-container)]/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--secondary)]">
              <Languages className="h-4 w-4" />
              <span>
                {isHindi
                  ? 'सरल हिंदी व्याख्या (संपूर्ण अवधारणा)'
                  : 'HINDI EXPLANATION (सरल हिंदी व्याख्या)'}
              </span>
            </div>
            <p
              className="mt-2.5 whitespace-pre-line text-[var(--on-secondary-container)]"
              style={bodyTextStyle}
            >
              {hindiContent.hindiAnswer}
            </p>
          </section>
        )}

        {/* 1. Definition / Exam Introduction Card */}
        <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 shadow-xs sm:p-5">
          <div className="flex items-center gap-2.5">
            <NumberedExamHeadingBadge number={1} />
            <h2 className="text-xs font-bold tracking-wide text-[var(--primary)] uppercase sm:text-[13px]">
              {isHindi
                ? 'परिभाषा / परीक्षा परिचय (Definition & Exam Introduction)'
                : 'DEFINITION / EXAM INTRODUCTION'}
            </h2>
          </div>

          <ul className="mt-3.5 space-y-2.5" style={bodyTextStyle}>
            {introPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[var(--fg)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                <span>{formatExamBulletText(pt)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Exam Diagram Card */}
        <ExamDiagramCard spec={diagramSpec} languageMode={languageMode} />

        {/* Numbered Exam Answer Sections */}
        {expandedAnswer.sections.map((section, idx) => (
          <section
            key={`${section.heading}-${idx}`}
            className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 shadow-xs sm:p-5"
          >
            <div className="flex items-center gap-2.5">
              <NumberedExamHeadingBadge number={idx + 2} />
              <h2 className="text-sm font-bold text-[var(--fg)] sm:text-[15px]">
                {section.heading.replace(/^\d+\.\s*/, '')}
              </h2>
            </div>

            <ul className="mt-3.5 space-y-2.5" style={bodyTextStyle}>
              {section.points.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2.5 text-[var(--fg)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                  <span>{formatExamBulletText(point)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* Contextual EN <-> Hindi Medical Glossary */}
        {languageMode !== AppLanguageMode.ENGLISH && contextualGlossary.length > 0 && (
          <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface-variant)]/45 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--primary)]">
              <BookOpen className="h-4 w-4" />
              <span>
                {isHindi
                  ? 'इस उत्तर के प्रमुख शब्द (EN ↔ हिंदी शब्दकोश)'
                  : 'KEY MEDICAL TERMS IN THIS ANSWER (EN ↔ हिंदी)'}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {contextualGlossary.map((term) => (
                <div
                  key={term.id}
                  className="flex items-start justify-between gap-2 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] p-3"
                >
                  <div>
                    <p className="text-xs font-bold text-[var(--fg)]">
                      {term.english}{' '}
                      <span className="font-semibold text-[var(--secondary)]">
                        — {term.hindi}
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                      {term.meaningHindi}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakGlossaryTerm(term)}
                    aria-label={`Pronounce ${term.english}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--primary)] hover:bg-[var(--primary-container)]/60"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ABVMU Exam Scoring Tip */}
        {question.examTip && (
          <section className="rounded-2xl border border-[var(--tertiary)]/35 bg-[var(--tertiary-container)]/55 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--tertiary)]">
              <Lightbulb className="h-4 w-4" />
              <span>
                {isHindi ? 'ABVMU परीक्षा अंक-वर्धक टिप' : 'ABVMU EXAM SCORING TIP'}
              </span>
            </div>
            <p
              className="mt-2 font-medium text-[var(--on-tertiary-container)]"
              style={bodyTextStyle}
            >
              {question.examTip}
            </p>
          </section>
        )}

        {/* Examiner Self-Check Card */}
        <ExaminerSelfCheckCard
          questionId={question.id}
          checklistItems={blueprint.checklistItems}
          languageMode={languageMode}
        />
      </main>

      {/* Sticky Bottom Prev / Studied / Next Bar */}
      <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--outline-variant)] bg-[var(--surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <button
            type="button"
            disabled={!prevQuestion}
            onClick={() => prevQuestion && onNavigateToQuestion(prevQuestion.id)}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] px-3 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{isHindi ? 'पिछला' : 'Prev'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleStudied(question.id)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:max-w-xs ${
              isStudied
                ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                : 'border border-[var(--primary)]/50 bg-[var(--primary-container)]/60 text-[var(--on-primary-container)] hover:bg-[var(--primary-container)]'
            }`}
          >
            {isStudied ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Circle className="h-4 w-4" />
            )}
            <span>
              {isStudied
                ? isHindi
                  ? 'अध्ययन पूर्ण ✓'
                  : 'Marked as Studied'
                : isHindi
                  ? 'पढ़ा हुआ चिह्नित करें'
                  : 'Mark as Studied'}
            </span>
          </button>

          <button
            type="button"
            disabled={!nextQuestion}
            onClick={() => nextQuestion && onNavigateToQuestion(nextQuestion.id)}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] px-3 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>{isHindi ? 'अगला' : 'Next'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
