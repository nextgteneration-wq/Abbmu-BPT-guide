import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Filter,
  Languages,
  Layers,
  X,
} from 'lucide-react';
import { QuestionPreviewCard, StudyProgressBar } from '../components/BptCommonComponents';
import { useBptStudy } from '../context/BptStudyContext';
import { BptCurriculumRepository } from '../data/bptCurriculumRepository';
import {
  APP_LANGUAGE_META,
  AppLanguageMode,
  QuestionType,
} from '../model/bptModels';
import { SamplePaperRepository } from '../samplepaper/samplePaperRepository';

type SubjectTab = 'ALL' | QuestionType | 'SYLLABUS';

interface SubjectStudyScreenProps {
  subjectId: string;
  onBack: () => void;
  onQuestionClick: (questionId: string) => void;
  onOpenSamplePaper: (paperId: string) => void;
}

export const SubjectStudyScreen: React.FC<SubjectStudyScreenProps> = ({
  subjectId,
  onBack,
  onQuestionClick,
  onOpenSamplePaper,
}) => {
  const {
    progress,
    bookmarkedSet,
    studiedSet,
    ttsState,
    cycleLanguageMode,
    toggleBookmark,
    toggleStudied,
    speakQuestionQuick,
  } = useBptStudy();

  const [activeTab, setActiveTab] = useState<SubjectTab>('ALL');
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string | null>(null);

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;
  const subject = BptCurriculumRepository.getSubject(subjectId);
  const samplePaper = SamplePaperRepository.getPaperForSubject(subjectId);

  const displayedQuestions = useMemo(() => {
    if (!subject) return [];
    let list = subject.questions;
    if (activeTab !== 'ALL' && activeTab !== 'SYLLABUS') {
      list = list.filter((q) => q.type === activeTab);
    }
    if (selectedTopicFilter) {
      const target = selectedTopicFilter.toLowerCase();
      list = list.filter(
        (q) =>
          q.topicName.toLowerCase() === target ||
          q.question.toLowerCase().includes(target) ||
          q.unitTitle.toLowerCase().includes(target)
      );
    }
    return list;
  }, [subject, activeTab, selectedTopicFilter]);

  if (!subject) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center">
        <p className="text-sm text-[var(--fg-muted)]">Subject not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--on-primary)]"
        >
          Back
        </button>
      </div>
    );
  }

  const studiedCount = subject.questions.filter((q) => studiedSet.has(q.id)).length;

  const tabs: Array<{ key: SubjectTab; label: string; count: number }> = [
    {
      key: 'ALL',
      label: isHindi ? 'सभी प्रश्न' : 'All Q&A',
      count: subject.questions.length,
    },
    {
      key: QuestionType.VERY_SHORT,
      label: isHindi ? 'अति लघु (2M)' : 'Very Short (2M)',
      count: subject.veryShortCount,
    },
    {
      key: QuestionType.SHORT,
      label: isHindi ? 'लघु (5M)' : 'Short (5M)',
      count: subject.shortCount,
    },
    {
      key: QuestionType.LONG,
      label: isHindi ? 'दीर्घ (10–15M)' : 'Long (10–15M)',
      count: subject.longCount,
    },
    {
      key: 'SYLLABUS',
      label: isHindi ? 'सिलेबस' : 'Syllabus',
      count: subject.units.length,
    },
  ];

  const handleTopicSelect = (topic: string) => {
    setSelectedTopicFilter(topic);
    setActiveTab('ALL');
  };

  return (
    <div className="mx-auto w-full max-w-5xl pb-12">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--outline-variant)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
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
              <p className="truncate text-[11px] font-bold tracking-wide text-[var(--primary)]">
                {subject.code} • Sem {subject.semesterNumber}
              </p>
              <h1 className="truncate font-serif text-base font-bold text-[var(--fg)] sm:text-lg">
                {subject.name}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {samplePaper && (
              <button
                type="button"
                onClick={() => onOpenSamplePaper(samplePaper.id)}
                className="hidden items-center gap-1.5 rounded-xl border border-[var(--secondary)]/45 bg-[var(--secondary-container)]/50 px-3 py-1.5 text-xs font-semibold text-[var(--on-secondary-container)] hover:bg-[var(--secondary-container)] sm:inline-flex"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--secondary)]" />
                <span>{isHindi ? 'सैंपल पेपर' : 'Sample Paper'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={cycleLanguageMode}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--primary)] hover:border-[var(--primary)]"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{APP_LANGUAGE_META[languageMode].shortBadge}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Tabs */}
        <div className="flex gap-1.5 overflow-x-auto px-4 pb-3 sm:px-6">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--primary)] text-[var(--on-primary)] shadow-xs'
                    : 'border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--primary)]/50 hover:text-[var(--fg)]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--surface-variant)] text-[var(--fg-muted)]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="space-y-4 px-4 pt-4 sm:px-6">
        {/* Progress bar strip */}
        <div className="flex flex-col gap-2 rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--fg)]">
                {isHindi ? 'विषय पुनरीक्षण प्रगति' : 'Subject Revision Progress'}
              </span>
              <span className="font-bold tabular-nums text-[var(--primary)]">
                {studiedCount} / {subject.questions.length} {isHindi ? 'पूर्ण' : 'Studied'}
              </span>
            </div>
            <StudyProgressBar studiedCount={studiedCount} totalCount={subject.questions.length} />
          </div>
          {samplePaper && (
            <button
              type="button"
              onClick={() => onOpenSamplePaper(samplePaper.id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--secondary-container)] px-3 py-2 text-xs font-semibold text-[var(--on-secondary-container)] sm:hidden"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--secondary)]" />
              <span>{isHindi ? '75-अंक सैंपल पेपर खोलें' : 'Open 75-Mark Sample Paper'}</span>
            </button>
          )}
        </div>

        {/* Active Topic Filter Banner */}
        {selectedTopicFilter && activeTab !== 'SYLLABUS' && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--primary)]/40 bg-[var(--primary-container)]/60 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--on-primary-container)]">
              <Filter className="h-4 w-4 shrink-0 text-[var(--primary)]" />
              <span className="truncate font-semibold">
                {isHindi ? 'टॉपिक फ़िल्टर:' : 'Topic Filter:'} {selectedTopicFilter} (
                {displayedQuestions.length})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTopicFilter(null)}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--surface)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              <span>{isHindi ? 'हटाएँ' : 'Clear'}</span>
            </button>
          </div>
        )}

        {/* Syllabus Units Tab */}
        {activeTab === 'SYLLABUS' ? (
          <div className="space-y-3.5">
            <p className="text-xs text-[var(--fg-muted)]">
              {isHindi
                ? 'किसी भी सिलेबस टॉपिक पर क्लिक करें और उसके सभी परीक्षा प्रश्न-उत्तर तुरंत देखें।'
                : 'Tap any syllabus topic below to filter all related Very Short, Short & Long Q&As.'}
            </p>
            {subject.units.map((unit) => (
              <section
                key={unit.unitNumber}
                className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-4 sm:p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-container)] text-xs font-bold tabular-nums text-[var(--on-primary-container)]">
                    U{unit.unitNumber}
                  </span>
                  <h2 className="font-serif text-base font-bold text-[var(--fg)]">
                    {unit.title}
                  </h2>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {unit.topics.map((topic) => {
                    const topicCount = subject.questions.filter(
                      (q) =>
                        q.topicName.toLowerCase() === topic.toLowerCase() ||
                        q.question.toLowerCase().includes(topic.toLowerCase())
                    ).length;

                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleTopicSelect(topic)}
                        className="group inline-flex items-center gap-2 rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] px-3 py-2 text-left text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-container)]/40"
                      >
                        <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                        <span>{topic}</span>
                        <span className="rounded-md bg-[var(--surface-variant)] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[var(--fg-muted)] group-hover:bg-[var(--primary)] group-hover:text-white">
                          {topicCount} Qs
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : displayedQuestions.length === 0 ? (
          <div className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-8 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-[var(--fg-muted)]" />
            <p className="mt-2 text-sm font-semibold text-[var(--fg)]">
              {isHindi
                ? 'इस फ़िल्टर में कोई प्रश्न नहीं मिला।'
                : 'No questions match this filter.'}
            </p>
            {selectedTopicFilter && (
              <button
                type="button"
                onClick={() => setSelectedTopicFilter(null)}
                className="mt-3 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--on-primary)]"
              >
                {isHindi ? 'सभी प्रश्न दिखाएँ' : 'Show All Questions'}
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {displayedQuestions.map((item) => (
              <QuestionPreviewCard
                key={item.id}
                item={item}
                isBookmarked={bookmarkedSet.has(item.id)}
                isStudied={studiedSet.has(item.id)}
                showSubjectContext={false}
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
    </div>
  );
};
