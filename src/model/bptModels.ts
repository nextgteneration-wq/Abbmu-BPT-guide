export enum QuestionType {
  VERY_SHORT = 'VERY_SHORT',
  SHORT = 'SHORT',
  LONG = 'LONG',
}

export interface QuestionTypeMeta {
  label: string;
  shortLabel: string;
  marksLabel: string;
  examGuide: string;
  ordinal: number;
}

export const QUESTION_TYPE_META: Record<QuestionType, QuestionTypeMeta> = {
  [QuestionType.VERY_SHORT]: {
    label: 'Very Short Answer',
    shortLabel: 'Very Short',
    marksLabel: '2 Marks',
    examGuide: '~500 words • Detailed definition, key values, diagram & clinical note',
    ordinal: 0,
  },
  [QuestionType.SHORT]: {
    label: 'Short Answer',
    shortLabel: 'Short',
    marksLabel: '5 Marks',
    examGuide: '~1000 words • Structured university points, diagram & clinical reasoning',
    ordinal: 1,
  },
  [QuestionType.LONG]: {
    label: 'Long Essay Answer',
    shortLabel: 'Long',
    marksLabel: '10–15 Marks',
    examGuide: '~2000 words • Full ABVMU essay with headings, diagram & PT management',
    ordinal: 2,
  },
};

export const QUESTION_TYPES: QuestionType[] = [
  QuestionType.VERY_SHORT,
  QuestionType.SHORT,
  QuestionType.LONG,
];

export interface AnswerSection {
  heading: string;
  points: string[];
}

export interface QuestionItem {
  id: string;
  semesterNumber: number;
  subjectId: string;
  subjectName: string;
  unitTitle: string;
  type: QuestionType;
  question: string;
  summaryAnswer: string;
  sections: AnswerSection[];
  examTip?: string | null;
  isHighYield: boolean;
  topicName: string;
}

export interface SyllabusUnit {
  unitNumber: number;
  title: string;
  topics: string[];
}

export interface BptSubject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  semesterNumber: number;
  description: string;
  units: SyllabusUnit[];
  questions: QuestionItem[];
  veryShortCount: number;
  shortCount: number;
  longCount: number;
}

export interface BptSemester {
  number: number;
  roman: string;
  title: string;
  academicYear: string;
  focusArea: string;
  subjects: BptSubject[];
  totalQuestions: number;
  veryShortCount: number;
  shortCount: number;
  longCount: number;
}

export enum ThemePreference {
  SYSTEM = 'SYSTEM',
  LIGHT = 'LIGHT',
  DARK = 'DARK',
}

export const THEME_PREFERENCE_LABEL: Record<ThemePreference, string> = {
  [ThemePreference.SYSTEM]: 'System Default',
  [ThemePreference.LIGHT]: 'Light Paper',
  [ThemePreference.DARK]: 'Dark Ink',
};

export enum FontScalePreference {
  COMPACT = 'COMPACT',
  STANDARD = 'STANDARD',
  COMFORTABLE = 'COMFORTABLE',
}

export const FONT_SCALE_META: Record<FontScalePreference, { label: string; multiplier: number }> = {
  [FontScalePreference.COMPACT]: { label: 'Compact', multiplier: 0.92 },
  [FontScalePreference.STANDARD]: { label: 'Standard', multiplier: 1.0 },
  [FontScalePreference.COMFORTABLE]: { label: 'Large', multiplier: 1.15 },
};

export enum AppLanguageMode {
  ENGLISH = 'ENGLISH',
  DUAL = 'DUAL',
  HINDI = 'HINDI',
}

export const APP_LANGUAGE_META: Record<
  AppLanguageMode,
  { shortBadge: string; displayLabel: string; subtitle: string }
> = {
  [AppLanguageMode.ENGLISH]: {
    shortBadge: 'EN',
    displayLabel: 'English',
    subtitle: 'Standard ABVMU English exam mode',
  },
  [AppLanguageMode.DUAL]: {
    shortBadge: 'EN/हिं',
    displayLabel: 'English + हिंदी',
    subtitle: 'English exam answers with Hindi explanations',
  },
  [AppLanguageMode.HINDI]: {
    shortBadge: 'हिंदी',
    displayLabel: 'हिंदी (Hindi)',
    subtitle: 'Hindi UI & explanations with key English terms',
  },
};

export interface HindiQuestionContent {
  hindiQuestion: string;
  hindiAnswer: string;
}

export interface BptGlossaryTerm {
  id: string;
  english: string;
  hindi: string;
  hinglish: string;
  category: string;
  meaningHindi: string;
  meaningEnglish: string;
}

export interface ExamPhraseItem {
  english: string;
  hindi: string;
  usageTip: string;
}
