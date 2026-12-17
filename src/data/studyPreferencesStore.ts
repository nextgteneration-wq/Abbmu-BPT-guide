import { AppLanguageMode, FontScalePreference, ThemePreference } from '../model/bptModels';

export interface StudyProgressState {
  bookmarkedIds: string[];
  studiedIds: string[];
  themePreference: ThemePreference;
  fontScalePreference: FontScalePreference;
  languageMode: AppLanguageMode;
}

const STORAGE_KEY = 'abvmu_bpt_study_prefs_v1';

export const DEFAULT_STUDY_PROGRESS: StudyProgressState = {
  bookmarkedIds: [],
  studiedIds: [],
  themePreference: ThemePreference.SYSTEM,
  fontScalePreference: FontScalePreference.STANDARD,
  languageMode: AppLanguageMode.DUAL,
};

export function loadStudyProgress(): StudyProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      studiedIds: Array.isArray(parsed.studiedIds) ? parsed.studiedIds : [],
      themePreference: Object.values(ThemePreference).includes(
        parsed.themePreference as ThemePreference
      )
        ? (parsed.themePreference as ThemePreference)
        : ThemePreference.SYSTEM,
      fontScalePreference: Object.values(FontScalePreference).includes(
        parsed.fontScalePreference as FontScalePreference
      )
        ? (parsed.fontScalePreference as FontScalePreference)
        : FontScalePreference.STANDARD,
      languageMode: Object.values(AppLanguageMode).includes(
        parsed.languageMode as AppLanguageMode
      )
        ? (parsed.languageMode as AppLanguageMode)
        : AppLanguageMode.DUAL,
    };
  } catch {
    return DEFAULT_STUDY_PROGRESS;
  }
}

export function saveStudyProgress(state: StudyProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private contexts
  }
}
