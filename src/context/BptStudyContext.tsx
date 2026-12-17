import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BptTtsManager, TtsUiState } from '../audio/bptTtsManager';
import { buildFullExamAnswer } from '../data/bptComprehensiveAnswerBuilder';
import { BptCurriculumRepository } from '../data/bptCurriculumRepository';
import { getHindiForQuestion } from '../data/bptHindiTranslations';
import { searchGlossary } from '../data/bptLanguageToolData';
import {
  loadStudyProgress,
  saveStudyProgress,
  StudyProgressState,
} from '../data/studyPreferencesStore';
import {
  AppLanguageMode,
  BptGlossaryTerm,
  BptSemester,
  FontScalePreference,
  QuestionItem,
  QuestionType,
  ThemePreference,
} from '../model/bptModels';
import { SamplePaper } from '../samplepaper/samplePaperModels';

export interface BptStudyContextValue {
  semesters: BptSemester[];
  totalQuestions: number;
  selectedYearFilter: number | null;
  filteredSemesters: BptSemester[];
  searchQuery: string;
  searchTypeFilter: QuestionType | null;
  searchSemesterFilter: number | null;
  searchResults: QuestionItem[];
  glossaryQuery: string;
  glossaryCategory: string;
  glossaryResults: BptGlossaryTerm[];
  progress: StudyProgressState;
  bookmarkedSet: Set<string>;
  studiedSet: Set<string>;
  bookmarkedQuestions: QuestionItem[];
  studiedQuestions: QuestionItem[];
  ttsState: TtsUiState;
  isDarkTheme: boolean;

  setYearFilter: (year: number | null) => void;
  setSearchQuery: (q: string) => void;
  setSearchTypeFilter: (type: QuestionType | null) => void;
  setSearchSemesterFilter: (sem: number | null) => void;
  setGlossaryQuery: (q: string) => void;
  setGlossaryCategory: (cat: string) => void;

  toggleBookmark: (questionId: string) => void;
  toggleStudied: (questionId: string) => void;
  setThemePreference: (pref: ThemePreference) => void;
  setFontScalePreference: (pref: FontScalePreference) => void;
  setLanguageMode: (mode: AppLanguageMode) => void;
  cycleLanguageMode: () => void;
  cycleFontScale: () => void;
  resetProgress: () => void;

  speakQuestionFull: (question: QuestionItem, inHindi: boolean) => void;
  speakQuestionQuick: (question: QuestionItem) => void;
  speakGlossaryTerm: (term: BptGlossaryTerm) => void;
  speakSamplePaper: (paper: SamplePaper, inHindi: boolean) => void;
  stopSpeaking: () => void;
  cycleSpeechSpeed: () => void;
}

const BptStudyContext = createContext<BptStudyContextValue | null>(null);

export const BptStudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<StudyProgressState>(() => loadStudyProgress());
  const [selectedYearFilter, setYearFilter] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTypeFilter, setSearchTypeFilter] = useState<QuestionType | null>(null);
  const [searchSemesterFilter, setSearchSemesterFilter] = useState<number | null>(null);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState('All');

  const ttsRef = useRef<BptTtsManager | null>(null);
  if (!ttsRef.current) {
    ttsRef.current = new BptTtsManager();
  }
  const [ttsState, setTtsState] = useState<TtsUiState>(() => ttsRef.current!.getState());

  useEffect(() => {
    const manager = ttsRef.current!;
    const unsubscribe = manager.subscribe(setTtsState);
    return () => {
      unsubscribe();
      manager.stop();
    };
  }, []);

  useEffect(() => {
    saveStudyProgress(progress);
  }, [progress]);

  // Resolve system dark mode
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isDarkTheme =
    progress.themePreference === ThemePreference.DARK ||
    (progress.themePreference === ThemePreference.SYSTEM && systemDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkTheme) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkTheme]);

  const bookmarkedSet = useMemo(() => new Set(progress.bookmarkedIds), [progress.bookmarkedIds]);
  const studiedSet = useMemo(() => new Set(progress.studiedIds), [progress.studiedIds]);

  const filteredSemesters = useMemo(() => {
    const all = BptCurriculumRepository.semesters;
    switch (selectedYearFilter) {
      case 1:
        return all.filter((s) => s.number === 1 || s.number === 2);
      case 2:
        return all.filter((s) => s.number === 3 || s.number === 4);
      case 3:
        return all.filter((s) => s.number === 5 || s.number === 6);
      case 4:
        return all.filter((s) => s.number === 7 || s.number === 8);
      default:
        return all;
    }
  }, [selectedYearFilter]);

  const searchResults = useMemo(
    () =>
      BptCurriculumRepository.searchQuestions(
        searchQuery,
        searchTypeFilter,
        searchSemesterFilter
      ),
    [searchQuery, searchTypeFilter, searchSemesterFilter]
  );

  const glossaryResults = useMemo(
    () => searchGlossary(glossaryQuery, glossaryCategory),
    [glossaryQuery, glossaryCategory]
  );

  const bookmarkedQuestions = useMemo(
    () => BptCurriculumRepository.allQuestions.filter((q) => bookmarkedSet.has(q.id)),
    [bookmarkedSet]
  );

  const studiedQuestions = useMemo(
    () => BptCurriculumRepository.allQuestions.filter((q) => studiedSet.has(q.id)),
    [studiedSet]
  );

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId],
      };
    });
  }, []);

  const toggleStudied = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.studiedIds.includes(questionId);
      return {
        ...prev,
        studiedIds: exists
          ? prev.studiedIds.filter((id) => id !== questionId)
          : [...prev.studiedIds, questionId],
      };
    });
  }, []);

  const setThemePreference = useCallback((themePreference: ThemePreference) => {
    setProgress((prev) => ({ ...prev, themePreference }));
  }, []);

  const setFontScalePreference = useCallback((fontScalePreference: FontScalePreference) => {
    setProgress((prev) => ({ ...prev, fontScalePreference }));
  }, []);

  const setLanguageMode = useCallback((languageMode: AppLanguageMode) => {
    setProgress((prev) => ({ ...prev, languageMode }));
  }, []);

  const cycleLanguageMode = useCallback(() => {
    setProgress((prev) => {
      const next =
        prev.languageMode === AppLanguageMode.DUAL
          ? AppLanguageMode.HINDI
          : prev.languageMode === AppLanguageMode.HINDI
            ? AppLanguageMode.ENGLISH
            : AppLanguageMode.DUAL;
      return { ...prev, languageMode: next };
    });
  }, []);

  const cycleFontScale = useCallback(() => {
    setProgress((prev) => {
      const next =
        prev.fontScalePreference === FontScalePreference.COMPACT
          ? FontScalePreference.STANDARD
          : prev.fontScalePreference === FontScalePreference.STANDARD
            ? FontScalePreference.COMFORTABLE
            : FontScalePreference.COMPACT;
      return { ...prev, fontScalePreference: next };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({ ...prev, studiedIds: [], bookmarkedIds: [] }));
  }, []);

  const speakQuestionFull = useCallback((question: QuestionItem, inHindi: boolean) => {
    let speechText: string;
    if (inHindi) {
      const hi = getHindiForQuestion(question.id, question);
      speechText = hi
        ? `प्रश्न: ${hi.hindiQuestion}. उत्तर: ${hi.hindiAnswer}`
        : `${question.question}. ${question.summaryAnswer}`;
    } else {
      const expanded = buildFullExamAnswer(question);
      const parts: string[] = [
        `Question: ${question.question}.`,
        `Introduction: ${expanded.intro}.`,
      ];
      expanded.sections.forEach((sec) => {
        parts.push(`${sec.heading}.`);
        sec.points.forEach((pt) => parts.push(`${pt}.`));
      });
      if (question.examTip) {
        parts.push(`Exam Tip: ${question.examTip}`);
      }
      speechText = parts.join(' ');
    }
    ttsRef.current?.speak(question.id, speechText, inHindi);
  }, []);

  const speakQuestionQuick = useCallback(
    (question: QuestionItem) => {
      const useHindi = progress.languageMode !== AppLanguageMode.ENGLISH;
      let text: string;
      if (useHindi) {
        const hi = getHindiForQuestion(question.id, question);
        text = hi
          ? `${hi.hindiQuestion}. ${hi.hindiAnswer}`
          : `${question.question}. ${question.summaryAnswer}`;
      } else {
        text = `${question.question}. ${question.summaryAnswer}`;
      }
      ttsRef.current?.speak(question.id, text, useHindi);
    },
    [progress.languageMode]
  );

  const speakGlossaryTerm = useCallback(
    (term: BptGlossaryTerm) => {
      const useHindi = progress.languageMode !== AppLanguageMode.ENGLISH;
      const text = useHindi
        ? `${term.english}. हिंदी में: ${term.hindi}. ${term.meaningHindi}`
        : `${term.english}. ${term.meaningEnglish}`;
      ttsRef.current?.speak(term.id, text, useHindi);
    },
    [progress.languageMode]
  );

  const speakSamplePaper = useCallback((paper: SamplePaper, inHindi: boolean) => {
    const parts: string[] = [];
    if (inHindi) {
      parts.push(
        `अटल बिहारी वाजपेयी चिकित्सा विश्वविद्यालय सैंपल पेपर। विषय: ${paper.subjectName}। कुल अंक ${paper.maxMarks}।`
      );
      paper.sections.forEach((sec) => {
        parts.push(`${sec.sectionTitleHi}. ${sec.instructionHi}.`);
        sec.questions.forEach((q) => {
          parts.push(`प्रश्न ${q.numberLabel}: ${q.questionHi}.`);
        });
      });
    } else {
      parts.push(
        `Atal Bihari Vajpayee Medical University Sample Paper. Subject: ${paper.subjectName}. Maximum marks ${paper.maxMarks}.`
      );
      paper.sections.forEach((sec) => {
        parts.push(`${sec.sectionTitleEn}. ${sec.instructionEn}.`);
        sec.questions.forEach((q) => {
          parts.push(`${q.numberLabel}: ${q.questionEn}.`);
        });
      });
    }
    ttsRef.current?.speak(paper.id, parts.join(' '), inHindi);
  }, []);

  const stopSpeaking = useCallback(() => {
    ttsRef.current?.stop();
  }, []);

  const cycleSpeechSpeed = useCallback(() => {
    ttsRef.current?.cycleSpeed();
  }, []);

  const value: BptStudyContextValue = {
    semesters: BptCurriculumRepository.semesters,
    totalQuestions: BptCurriculumRepository.allQuestions.length,
    selectedYearFilter,
    filteredSemesters,
    searchQuery,
    searchTypeFilter,
    searchSemesterFilter,
    searchResults,
    glossaryQuery,
    glossaryCategory,
    glossaryResults,
    progress,
    bookmarkedSet,
    studiedSet,
    bookmarkedQuestions,
    studiedQuestions,
    ttsState,
    isDarkTheme,
    setYearFilter,
    setSearchQuery,
    setSearchTypeFilter,
    setSearchSemesterFilter,
    setGlossaryQuery,
    setGlossaryCategory,
    toggleBookmark,
    toggleStudied,
    setThemePreference,
    setFontScalePreference,
    setLanguageMode,
    cycleLanguageMode,
    cycleFontScale,
    resetProgress,
    speakQuestionFull,
    speakQuestionQuick,
    speakGlossaryTerm,
    speakSamplePaper,
    stopSpeaking,
    cycleSpeechSpeed,
  };

  return <BptStudyContext.Provider value={value}>{children}</BptStudyContext.Provider>;
};

export function useBptStudy(): BptStudyContextValue {
  const ctx = useContext(BptStudyContext);
  if (!ctx) throw new Error('useBptStudy must be used within BptStudyProvider');
  return ctx;
}
