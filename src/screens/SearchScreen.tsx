import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { QuestionPreviewCard } from '../components/BptCommonComponents';
import { useBptStudy } from '../context/BptStudyContext';
import { questionTypeLabel } from '../data/bptLanguageToolData';
import { AppLanguageMode, QUESTION_TYPES } from '../model/bptModels';

interface SearchScreenProps {
  onQuestionClick: (questionId: string) => void;
}

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const SearchScreen: React.FC<SearchScreenProps> = ({ onQuestionClick }) => {
  const {
    searchQuery,
    setSearchQuery,
    searchTypeFilter,
    setSearchTypeFilter,
    searchSemesterFilter,
    setSearchSemesterFilter,
    searchResults,
    progress,
    bookmarkedSet,
    studiedSet,
    ttsState,
    toggleBookmark,
    toggleStudied,
    speakQuestionQuick,
  } = useBptStudy();

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;
  const hasFilters =
    searchQuery.trim().length > 0 ||
    searchTypeFilter !== null ||
    searchSemesterFilter !== null;

  // Limit initial render for smooth scrolling while preserving full search matching
  const visibleResults = searchResults.slice(0, 80);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 px-4 pb-12 pt-5 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[var(--fg)]">
          {isHindi ? 'प्रश्न बैंक खोजें' : 'Search Syllabus Question Bank'}
        </h1>
        <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
          {isHindi
            ? 'अंग्रेज़ी या हिंदी में किसी भी विषय, हड्डी, तंत्रिका, रोग या चिकित्सा विधि को खोजें।'
            : 'Search across all 8 semesters in English or Hindi — topics, anatomy, clinical tests, or modalities.'}
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[var(--fg-muted)]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            isHindi
              ? 'खोजें: Brachial Plexus, Gait, TENS, स्ट्रोक, घुटना...'
              : 'Search: Brachial Plexus, Gait Cycle, TENS, Bell’s Palsy, COPD...'
          }
          className="w-full rounded-2xl border border-[var(--outline)] bg-[var(--surface)] py-3 pl-10 pr-10 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--fg-muted)] hover:bg-[var(--surface-variant)]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-2.5 rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--fg-muted)]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {isHindi ? 'प्रकार:' : 'Type:'}
          </span>
          <button
            type="button"
            onClick={() => setSearchTypeFilter(null)}
            className={`rounded-xl px-3 py-1 text-xs font-semibold transition-colors ${
              searchTypeFilter === null
                ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                : 'bg-[var(--surface-variant)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            {isHindi ? 'सभी' : 'All'}
          </button>
          {QUESTION_TYPES.map((type) => {
            const active = searchTypeFilter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSearchTypeFilter(active ? null : type)}
                className={`rounded-xl px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'bg-[var(--surface-variant)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {questionTypeLabel(type, languageMode, true)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-bold text-[var(--fg-muted)]">
            {isHindi ? 'सेमेस्टर:' : 'Semester:'}
          </span>
          <button
            type="button"
            onClick={() => setSearchSemesterFilter(null)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              searchSemesterFilter === null
                ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                : 'bg-[var(--surface-variant)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            {isHindi ? 'सभी' : 'All'}
          </button>
          {SEMESTERS.map((sem) => {
            const active = searchSemesterFilter === sem;
            return (
              <button
                key={sem}
                type="button"
                onClick={() => setSearchSemesterFilter(active ? null : sem)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-[var(--secondary)] text-[var(--on-secondary)]'
                    : 'bg-[var(--surface-variant)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                S{sem}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[var(--fg-muted)]">
          {searchResults.length.toLocaleString()}{' '}
          {isHindi ? 'प्रश्न मिले' : 'matching questions'}
          {searchResults.length > visibleResults.length &&
            ` (showing top ${visibleResults.length} — refine search to narrow)`}
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSearchTypeFilter(null);
              setSearchSemesterFilter(null);
            }}
            className="text-xs font-bold text-[var(--primary)] hover:underline"
          >
            {isHindi ? 'फ़िल्टर साफ़ करें' : 'Reset Filters'}
          </button>
        )}
      </div>

      {/* Results List */}
      {visibleResults.length === 0 ? (
        <div className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-10 text-center">
          <Search className="mx-auto h-9 w-9 text-[var(--fg-muted)]/60" />
          <h2 className="mt-3 font-serif text-lg font-bold text-[var(--fg)]">
            {isHindi ? 'कोई मिलान नहीं मिला' : 'No matching questions found'}
          </h2>
          <p className="mt-1 text-xs text-[var(--fg-muted)]">
            {isHindi
              ? 'दूसरा शब्द आज़माएँ या सेमेस्टर / प्रकार फ़िल्टर हटाएँ।'
              : 'Try a different medical term or clear the semester/type filters.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleResults.map((item) => (
            <QuestionPreviewCard
              key={item.id}
              item={item}
              isBookmarked={bookmarkedSet.has(item.id)}
              isStudied={studiedSet.has(item.id)}
              showSubjectContext={true}
              languageMode={languageMode}
              isSpeaking={ttsState.isSpeaking && ttsState.activeItemId === item.id}
              onSpeakClick={() => speakQuestionQuick(item)}
              onClick={() => onQuestionClick(item.id)}
              onToggleBookmark={() => toggleBookmark(item.id)}
              onToggleStudied={() => toggleStudied(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
