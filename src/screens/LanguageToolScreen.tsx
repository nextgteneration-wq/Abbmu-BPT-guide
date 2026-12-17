import React, { useState } from 'react';
import {
  BookA,
  Check,
  Languages,
  MessageSquareQuote,
  Search,
  StopCircle,
  Volume2,
  X,
} from 'lucide-react';
import { useBptStudy } from '../context/BptStudyContext';
import {
  EXAM_PHRASES,
  GLOSSARY_CATEGORIES,
} from '../data/bptLanguageToolData';
import {
  APP_LANGUAGE_META,
  AppLanguageMode,
} from '../model/bptModels';

const LANGUAGE_MODES: AppLanguageMode[] = [
  AppLanguageMode.ENGLISH,
  AppLanguageMode.DUAL,
  AppLanguageMode.HINDI,
];

export const LanguageToolScreen: React.FC = () => {
  const {
    progress,
    setLanguageMode,
    glossaryQuery,
    setGlossaryQuery,
    glossaryCategory,
    setGlossaryCategory,
    glossaryResults,
    ttsState,
    speakGlossaryTerm,
  } = useBptStudy();

  const [subTab, setSubTab] = useState<'DICTIONARY' | 'PHRASES'>('DICTIONARY');
  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-12 pt-5 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[var(--fg)]">
          {isHindi
            ? 'अंग्रेज़ी ↔ हिंदी फिजियोथेरेपी भाषा टूल'
            : 'English ↔ Hindi Physiotherapy Language Tool'}
        </h1>
        <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
          {isHindi
            ? 'ऐप की अध्ययन भाषा बदलें, चिकित्सकीय शब्दकोश सुनें और ABVMU परीक्षा के मुख्य वाक्यांश सीखें।'
            : 'Switch study language mode, listen to bilingual medical definitions, and master ABVMU exam directive words.'}
        </p>
      </div>

      {/* 3-Way Language Switcher */}
      <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--primary)]">
          <Languages className="h-4 w-4" />
          <span>
            {isHindi ? 'ऐप अध्ययन भाषा चुनें' : 'STUDY LANGUAGE MODE'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {LANGUAGE_MODES.map((mode) => {
            const meta = APP_LANGUAGE_META[mode];
            const active = languageMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setLanguageMode(mode)}
                className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary-container)]/60 shadow-xs'
                    : 'border-[var(--outline-variant)] bg-[var(--bg)] hover:border-[var(--primary)]/50'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                        : 'bg-[var(--surface-variant)] text-[var(--fg-muted)]'
                    }`}
                  >
                    {meta.shortBadge}
                  </span>
                  {active && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--on-primary)]">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm font-bold text-[var(--fg)]">
                  {meta.displayLabel}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {meta.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sub Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSubTab('DICTIONARY')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:flex-none ${
            subTab === 'DICTIONARY'
              ? 'bg-[var(--primary)] text-[var(--on-primary)] shadow-xs'
              : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
          }`}
        >
          <BookA className="h-4 w-4" />
          <span>{isHindi ? 'चिकित्सकीय शब्दकोश' : 'Medical Dictionary'}</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('PHRASES')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:flex-none ${
            subTab === 'PHRASES'
              ? 'bg-[var(--primary)] text-[var(--on-primary)] shadow-xs'
              : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
          }`}
        >
          <MessageSquareQuote className="h-4 w-4" />
          <span>
            {isHindi
              ? `परीक्षा वाक्यांश (${EXAM_PHRASES.length})`
              : `Exam Phrases (${EXAM_PHRASES.length})`}
          </span>
        </button>
      </div>

      {/* Medical Dictionary View */}
      {subTab === 'DICTIONARY' ? (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[var(--fg-muted)]" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={
                isHindi
                  ? 'English, हिंदी या Hinglish में शब्द खोजें (जैसे: gait, ghutna, lakwa, TENS)...'
                  : 'Search English, Hindi, or Hinglish (e.g., Abduction, gait, lakwa, ghutna)...'
              }
              className="w-full rounded-2xl border border-[var(--outline)] bg-[var(--surface)] py-3 pl-10 pr-10 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
            />
            {glossaryQuery && (
              <button
                type="button"
                onClick={() => setGlossaryQuery('')}
                aria-label="Clear glossary search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--fg-muted)] hover:bg-[var(--surface-variant)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {GLOSSARY_CATEGORIES.map((cat) => {
              const active = glossaryCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGlossaryCategory(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                      : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-[var(--fg-muted)]">
            {glossaryResults.length} {isHindi ? 'शब्द उपलब्ध' : 'medical terms'}
          </p>

          {glossaryResults.length === 0 ? (
            <div className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-8 text-center">
              <p className="text-sm font-semibold text-[var(--fg)]">
                {isHindi ? 'कोई शब्द नहीं मिला।' : 'No matching glossary terms found.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {glossaryResults.map((term) => {
                const isSpeaking =
                  ttsState.isSpeaking && ttsState.activeItemId === term.id;
                return (
                  <article
                    key={term.id}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 shadow-xs"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="rounded-md bg-[var(--surface-variant)] px-2 py-0.5 text-[10.5px] font-bold text-[var(--fg-muted)]">
                            {term.category}
                          </span>
                          <h3 className="mt-1.5 font-serif text-base font-bold text-[var(--fg)]">
                            {term.english}
                          </h3>
                          <p className="text-sm font-semibold text-[var(--secondary)]">
                            {term.hindi}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => speakGlossaryTerm(term)}
                          aria-label={`Listen to ${term.english}`}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isSpeaking
                              ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                              : 'bg-[var(--primary-container)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white'
                          }`}
                        >
                          {isSpeaking ? (
                            <StopCircle className="h-4.5 w-4.5" />
                          ) : (
                            <Volume2 className="h-4.5 w-4.5" />
                          )}
                        </button>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg)]">
                        {term.meaningHindi}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                        {term.meaningEnglish}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Exam Phrases View */
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {EXAM_PHRASES.map((phrase) => (
            <article
              key={phrase.english}
              className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 shadow-xs"
            >
              <h3 className="font-serif text-base font-bold text-[var(--primary)]">
                {phrase.english}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--secondary)]">
                {phrase.hindi}
              </p>
              <div className="mt-2.5 rounded-xl bg-[var(--surface-variant)]/60 p-2.5 text-xs leading-relaxed text-[var(--fg)]">
                <strong className="font-bold text-[var(--primary)]">ABVMU Tip: </strong>
                {phrase.usageTip}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
