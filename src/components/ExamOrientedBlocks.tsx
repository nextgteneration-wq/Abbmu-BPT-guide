import React, { useEffect, useState } from 'react';
import {
  AlignLeft,
  CheckSquare,
  ClipboardCheck,
  Clock,
  Square,
} from 'lucide-react';
import { ExamOrientationBlueprint } from '../diagrams/examDiagramModels';
import { AppLanguageMode, QUESTION_TYPE_META, QuestionType } from '../model/bptModels';

export function formatExamBulletText(raw: string): React.ReactNode {
  const colonIndex = raw.indexOf(':');
  if (colonIndex >= 2 && colonIndex <= 38) {
    return (
      <>
        <strong className="font-bold text-[var(--primary)]">
          {raw.slice(0, colonIndex + 1)}
        </strong>
        {raw.slice(colonIndex + 1)}
      </>
    );
  }
  return raw;
}

export function splitIntoExamPoints(summary: string): string[] {
  if (summary.includes('\n')) {
    return summary
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  const sentences = summary
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return sentences.length > 1 ? sentences : [summary.trim()];
}

export const AbvmuExamBlueprintCard: React.FC<{
  questionType: QuestionType;
  blueprint: ExamOrientationBlueprint;
  languageMode: AppLanguageMode;
}> = ({ questionType, blueprint, languageMode }) => {
  const marksLabel = QUESTION_TYPE_META[questionType].marksLabel;

  return (
    <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface-variant)]/55 p-4">
      <div className="flex items-center gap-2 text-[var(--primary)]">
        <ClipboardCheck className="h-4.5 w-4.5 shrink-0" />
        <h3 className="text-[11px] font-bold tracking-wide">
          {languageMode === AppLanguageMode.HINDI
            ? `ABVMU परीक्षा लेखन प्रारूप (${marksLabel})`
            : `ABVMU EXAM WRITING BLUEPRINT (${marksLabel})`}
        </h3>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[var(--surface)] px-2.5 py-2 text-xs font-semibold text-[var(--fg)]">
          <AlignLeft className="h-3.5 w-3.5 text-[var(--secondary)]" />
          <span className="tabular-nums">{blueprint.wordTarget}</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[var(--surface)] px-2.5 py-2 text-xs font-semibold text-[var(--fg)]">
          <Clock className="h-3.5 w-3.5 text-[var(--secondary)]" />
          <span className="tabular-nums">Time: {blueprint.timeBudget}</span>
        </div>
      </div>

      <div
        className="mt-2.5 grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${blueprint.marksSplit.length}, minmax(0, 1fr))` }}
      >
        {blueprint.marksSplit.map((split) => (
          <div
            key={split.part}
            className="flex flex-col items-center rounded-lg border border-[var(--primary)]/25 bg-[var(--surface)] px-1.5 py-2 text-center"
          >
            <span className="text-xs font-bold tabular-nums text-[var(--primary)]">
              {split.marks}
            </span>
            <span className="mt-0.5 line-clamp-1 text-[10.5px] text-[var(--fg-muted)]">
              {split.part}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-muted)]">
        {languageMode === AppLanguageMode.HINDI
          ? blueprint.examPresentationRuleHi
          : blueprint.examPresentationRuleEn}
      </p>

      {blueprint.mustUnderlineKeywords.length > 0 && (
        <div className="mt-3">
          <p className="text-[11px] font-bold tracking-wide text-[var(--secondary)]">
            {languageMode === AppLanguageMode.HINDI
              ? 'उत्तर में रेखांकित (Underline) करने योग्य शब्द:'
              : 'MUST-UNDERLINE EXAM KEYWORDS:'}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {blueprint.mustUnderlineKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-lg bg-[var(--primary-container)]/75 px-2.5 py-1 text-[11px] font-semibold text-[var(--on-primary-container)]"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export const ExaminerSelfCheckCard: React.FC<{
  questionId: string;
  checklistItems: string[];
  languageMode: AppLanguageMode;
}> = ({ questionId, checklistItems, languageMode }) => {
  const [checked, setChecked] = useState<boolean[]>(() =>
    checklistItems.map(() => false)
  );

  useEffect(() => {
    setChecked(checklistItems.map(() => false));
  }, [questionId, checklistItems.length]);

  const completedCount = checked.filter(Boolean).length;
  const allDone = completedCount === checklistItems.length && checklistItems.length > 0;

  return (
    <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-bold tracking-wide text-[var(--primary)]">
          {languageMode === AppLanguageMode.HINDI
            ? 'परीक्षा तैयारी स्व-जांच (Self-Check)'
            : 'EXAM ANSWER SELF-CHECKLIST'}
        </h3>
        <span
          className={`rounded-lg px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${
            allDone
              ? 'bg-[var(--primary-container)] text-[var(--on-primary-container)]'
              : 'bg-[var(--surface-variant)] text-[var(--fg-muted)]'
          }`}
        >
          {completedCount}/{checklistItems.length} Ready
        </span>
      </div>

      <div className="my-2.5 h-px bg-[var(--outline-variant)]" />

      <div className="space-y-1">
        {checklistItems.map((item, idx) => {
          const isChecked = checked[idx] ?? false;
          return (
            <button
              key={idx}
              type="button"
              onClick={() =>
                setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)))
              }
              className="flex w-full items-start gap-2.5 rounded-lg px-1.5 py-2 text-left transition-colors hover:bg-[var(--surface-variant)]/55"
            >
              {isChecked ? (
                <CheckSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--primary)]" />
              ) : (
                <Square className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--fg-muted)]" />
              )}
              <span className="text-xs leading-relaxed text-[var(--fg)]">{item}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export const NumberedExamHeadingBadge: React.FC<{ number: number }> = ({ number }) => (
  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary-container)] text-xs font-bold tabular-nums text-[var(--on-primary-container)]">
    {number}
  </span>
);
