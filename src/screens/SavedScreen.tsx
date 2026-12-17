import React, { useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2 } from 'lucide-react';
import { QuestionPreviewCard } from '../components/BptCommonComponents';
import { useBptStudy } from '../context/BptStudyContext';
import { AppLanguageMode } from '../model/bptModels';

interface SavedScreenProps {
  onQuestionClick: (questionId: string) => void;
  onBrowseSemesters: () => void;
}

export const SavedScreen: React.FC<SavedScreenProps> = ({
  onQuestionClick,
  onBrowseSemesters,
}) => {
  const {
    bookmarkedQuestions,
    studiedQuestions,
    bookmarkedSet,
    studiedSet,
    progress,
    ttsState,
    toggleBookmark,
    toggleStudied,
    speakQuestionQuick,
  } = useBptStudy();

  const [tab, setTab] = useState<'BOOKMARKED' | 'STUDIED'>('BOOKMARKED');
  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;

  const activeList = tab === 'BOOKMARKED' ? bookmarkedQuestions : studiedQuestions;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 px-4 pb-12 pt-5 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[var(--fg)]">
          {isHindi ? 'सेव किए गए व पढ़े गए प्रश्न' : 'Saved & Revision Tracker'}
        </h1>
        <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
          {isHindi
            ? 'त्वरित परीक्षा पुनरीक्षण के लिए अपने बुकमार्क और अध्ययन पूर्ण प्रश्नों को देखें।'
            : 'Quick access to your bookmarked high-yield questions and completed revision log.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('BOOKMARKED')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:flex-none ${
            tab === 'BOOKMARKED'
              ? 'bg-[var(--primary)] text-[var(--on-primary)] shadow-xs'
              : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>{isHindi ? 'बुकमार्क' : 'Bookmarked'}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums ${
              tab === 'BOOKMARKED'
                ? 'bg-white/20 text-white'
                : 'bg-[var(--surface-variant)] text-[var(--fg-muted)]'
            }`}
          >
            {bookmarkedQuestions.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTab('STUDIED')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:flex-none ${
            tab === 'STUDIED'
              ? 'bg-[var(--primary)] text-[var(--on-primary)] shadow-xs'
              : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isHindi ? 'अध्ययन पूर्ण' : 'Studied'}</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums ${
              tab === 'STUDIED'
                ? 'bg-white/20 text-white'
                : 'bg-[var(--surface-variant)] text-[var(--fg-muted)]'
            }`}
          >
            {studiedQuestions.length}
          </span>
        </button>
      </div>

      {/* Empty State or List */}
      {activeList.length === 0 ? (
        <section className="flex flex-col items-center rounded-3xl border border-[var(--outline-variant)] bg-[var(--surface)] px-6 py-10 text-center">
          <img
            src="/images/img_empty_study_1797342147509.jpg"
            alt="Empty study shelf"
            className="h-44 w-full max-w-xs rounded-2xl object-cover shadow-xs"
          />
          <h2 className="mt-5 font-serif text-xl font-bold text-[var(--fg)]">
            {tab === 'BOOKMARKED'
              ? isHindi
                ? 'अभी कोई बुकमार्क नहीं है'
                : 'No Bookmarked Questions Yet'
              : isHindi
                ? 'अभी कोई प्रश्न अध्ययन पूर्ण नहीं है'
                : 'No Studied Questions Logged Yet'}
          </h2>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--fg-muted)]">
            {tab === 'BOOKMARKED'
              ? isHindi
                ? 'किसी भी महत्वपूर्ण प्रश्न पर बुकमार्क आइकन दबाएँ ताकि परीक्षा से पहले तुरंत दोहरा सकें।'
                : 'Tap the bookmark icon on any high-yield question to save it here for rapid last-minute exam revision.'
              : isHindi
                ? 'उत्तर पढ़ने के बाद "Mark as Studied" दबाएँ और अपनी सेमेस्टर प्रगति ट्रैक करें।'
                : 'Mark questions as studied after reading to track your progress across all 8 ABVMU BPT semesters.'}
          </p>
          <button
            type="button"
            onClick={onBrowseSemesters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-xs font-bold text-[var(--on-primary)] shadow-xs transition-opacity hover:opacity-95"
          >
            <span>{isHindi ? 'सेमेस्टर ब्राउज़ करें' : 'Browse Semesters'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      ) : (
        <div className="space-y-3">
          {activeList.map((item) => (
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
