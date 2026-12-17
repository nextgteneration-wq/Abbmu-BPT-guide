import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  PenTool,
  Star,
  StopCircle,
  Volume2,
} from 'lucide-react';
import { getHindiForQuestion } from '../data/bptHindiTranslations';
import { questionTypeLabel } from '../data/bptLanguageToolData';
import { AppLanguageMode, QuestionItem, QuestionType } from '../model/bptModels';

export const QuestionTypeBadge: React.FC<{
  type: QuestionType;
  languageMode?: AppLanguageMode;
  showMarks?: boolean;
}> = ({ type, languageMode = AppLanguageMode.ENGLISH, showMarks = true }) => {
  const styles =
    type === QuestionType.VERY_SHORT
      ? 'bg-[var(--vs-bg)] text-[var(--vs-accent)]'
      : type === QuestionType.SHORT
        ? 'bg-[var(--short-bg)] text-[var(--short-accent)]'
        : 'bg-[var(--long-bg)] text-[var(--long-accent)]';

  return (
    <span className={`inline-flex items-center rounded-lg px-2 py-1 text-[11px] font-bold whitespace-nowrap ${styles}`}>
      {questionTypeLabel(type, languageMode, showMarks)}
    </span>
  );
};

export const HighYieldBadge: React.FC<{ languageMode?: AppLanguageMode }> = ({
  languageMode = AppLanguageMode.ENGLISH,
}) => (
  <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--tertiary-container)] px-2 py-1 text-[11px] font-semibold text-[var(--on-tertiary-container)] whitespace-nowrap">
    <Star className="h-3 w-3 fill-current text-[var(--tertiary)]" />
    {languageMode === AppLanguageMode.HINDI ? 'अति संभावित' : 'Most Expected'}
  </span>
);

export const StudyProgressBar: React.FC<{
  studiedCount: number;
  totalCount: number;
}> = ({ studiedCount, totalCount }) => {
  const pct = totalCount > 0 ? Math.min(100, Math.max(0, (studiedCount / totalCount) * 100)) : 0;
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-variant)]">
      <div
        className="h-full rounded-full bg-[var(--primary)] transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

interface QuestionPreviewCardProps {
  item: QuestionItem;
  isBookmarked: boolean;
  isStudied: boolean;
  showSubjectContext: boolean;
  languageMode: AppLanguageMode;
  isSpeaking?: boolean;
  onSpeakClick?: () => void;
  onClick: () => void;
  onToggleBookmark: () => void;
  onToggleStudied: () => void;
}

export const QuestionPreviewCard: React.FC<QuestionPreviewCardProps> = ({
  item,
  isBookmarked,
  isStudied,
  showSubjectContext,
  languageMode,
  isSpeaking = false,
  onSpeakClick,
  onClick,
  onToggleBookmark,
  onToggleStudied,
}) => {
  const hindi = getHindiForQuestion(item.id, item);
  const primaryQuestion =
    languageMode === AppLanguageMode.HINDI ? (hindi?.hindiQuestion ?? item.question) : item.question;
  const secondaryQuestion =
    languageMode === AppLanguageMode.DUAL
      ? hindi?.hindiQuestion
      : languageMode === AppLanguageMode.HINDI
        ? item.question
        : null;
  const previewAnswer =
    languageMode === AppLanguageMode.HINDI
      ? (hindi?.hindiAnswer ?? item.summaryAnswer)
      : item.summaryAnswer;

  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={`cursor-pointer rounded-2xl border bg-[var(--surface)] p-4 shadow-xs transition-all hover:border-[var(--primary)]/50 hover:shadow-sm ${
        isStudied ? 'border-[var(--primary)]/40' : 'border-[var(--outline-variant)]'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <QuestionTypeBadge type={item.type} languageMode={languageMode} />
          {item.isHighYield && <HighYieldBadge languageMode={languageMode} />}
        </div>
        <div className="ml-auto flex items-center gap-0.5">
          {onSpeakClick && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSpeakClick();
              }}
              aria-label={isSpeaking ? 'Stop audio' : 'Listen to question'}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-variant)] ${
                isSpeaking ? 'text-[var(--secondary)]' : 'text-[var(--primary)]'
              }`}
            >
              {isSpeaking ? <StopCircle className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleStudied();
            }}
            aria-label={isStudied ? 'Marked as studied' : 'Mark as studied'}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-variant)] ${
              isStudied ? 'text-[var(--primary)]' : 'text-[var(--fg-muted)]'
            }`}
          >
            {isStudied ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark();
            }}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-variant)] ${
              isBookmarked ? 'text-[var(--secondary)]' : 'text-[var(--fg-muted)]'
            }`}
          >
            <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {showSubjectContext && (
        <p className="mt-1.5 truncate text-xs font-semibold text-[var(--primary)]">
          Sem {item.semesterNumber} • {item.subjectName}
        </p>
      )}

      <h3 className="mt-1.5 text-[15.5px] font-semibold leading-snug text-[var(--fg)]">
        {primaryQuestion}
      </h3>

      {secondaryQuestion && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--secondary)]">
          {secondaryQuestion}
        </p>
      )}

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--fg-muted)]">
        {previewAnswer}
      </p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="truncate text-xs text-[var(--fg-muted)]">{item.unitTitle}</span>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--secondary-container)]/75 px-2.5 py-1 text-[11px] font-semibold text-[var(--on-secondary-container)]">
            <PenTool className="h-3 w-3" />
            {languageMode === AppLanguageMode.HINDI ? 'चित्र' : 'Diagram'}
          </span>
          <span className="rounded-full bg-[var(--primary-container)]/70 px-2.5 py-1 text-[11px] font-semibold text-[var(--on-primary-container)]">
            {languageMode === AppLanguageMode.HINDI ? 'उत्तर पढ़ें →' : 'Read Answer →'}
          </span>
        </div>
      </div>
    </article>
  );
};
