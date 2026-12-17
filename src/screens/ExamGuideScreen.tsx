import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Languages,
  Palette,
  RotateCcw,
  Type,
} from 'lucide-react';
import { useBptStudy } from '../context/BptStudyContext';
import {
  APP_LANGUAGE_META,
  AppLanguageMode,
  FONT_SCALE_META,
  FontScalePreference,
  THEME_PREFERENCE_LABEL,
  ThemePreference,
} from '../model/bptModels';

const LANGUAGE_MODES: AppLanguageMode[] = [
  AppLanguageMode.ENGLISH,
  AppLanguageMode.DUAL,
  AppLanguageMode.HINDI,
];

const THEME_OPTIONS: ThemePreference[] = [
  ThemePreference.SYSTEM,
  ThemePreference.LIGHT,
  ThemePreference.DARK,
];

const FONT_OPTIONS: FontScalePreference[] = [
  FontScalePreference.COMPACT,
  FontScalePreference.STANDARD,
  FontScalePreference.COMFORTABLE,
];

export const ExamGuideScreen: React.FC = () => {
  const {
    progress,
    totalQuestions,
    setLanguageMode,
    setThemePreference,
    setFontScalePreference,
    resetProgress,
  } = useBptStudy();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const languageMode = progress.languageMode;
  const isHindi = languageMode === AppLanguageMode.HINDI;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 pb-12 pt-5 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[var(--fg)]">
          {isHindi
            ? 'ABVMU परीक्षा गाइड एवं सेटिंग्स'
            : 'ABVMU Exam Guide & Study Preferences'}
        </h1>
        <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
          {isHindi
            ? 'विश्वविद्यालय उत्तर लेखन रणनीति, BPT पाठ्यक्रम संरचना और आपकी पठन सेटिंग्स।'
            : 'University answer-writing strategy, 4.5-year BPT structure, and personalized reading controls.'}
        </p>
      </div>

      {/* Answer Writing Strategy */}
      <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--primary)]">
          <Award className="h-4 w-4" />
          <span>
            {isHindi
              ? 'ABVMU उत्तर लेखन रणनीति (2M / 5M / 10–15M)'
              : 'ABVMU ANSWER WRITING STRATEGY'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[var(--vs-accent)]/25 bg-[var(--vs-bg)]/55 p-3.5">
            <span className="text-xs font-bold text-[var(--vs-accent)]">
              Very Short • 2 Marks
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg)]">
              Write a crisp definition, 2–3 exact key values or classifications, a quick mini-schematic, and 1 clinical physiotherapy note. Budget 5–7 minutes per question.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--short-accent)]/25 bg-[var(--short-bg)]/55 p-3.5">
            <span className="text-xs font-bold text-[var(--short-accent)]">
              Short Answer • 5 Marks
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg)]">
              Use 4–5 numbered sub-headings, draw 1 neat pencil-labeled diagram, underline eponyms/values, and finish with physiotherapy relevance. Budget 12–15 minutes.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--long-accent)]/25 bg-[var(--long-bg)]/55 p-3.5">
            <span className="text-xs font-bold text-[var(--long-accent)]">
              Long Essay • 10–15 Marks
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg)]">
              Structure with Definition, Etiology/Anatomy, Pathophysiology, Clinical Features, Assessment/Special Tests, Phase-wise PT Management & Home Exercise Program + labeled diagrams. Budget 25–30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* ABVMU BPT Course Structure */}
      <section className="rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--primary)]">
          <BookOpen className="h-4 w-4" />
          <span>
            {isHindi ? 'ABVMU BPT पाठ्यक्रम संरचना' : 'ABVMU BPT COURSE STRUCTURE'}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            {
              year: '1st Year (Semesters I & II)',
              focus:
                'Human Anatomy, Human Physiology, Biochemistry, Sociology, Psychology & Basic Nursing / First Aid.',
            },
            {
              year: '2nd Year (Semesters III & IV)',
              focus:
                'Pathology, Microbiology, Pharmacology, Biomechanics & Kinesiology, Exercise Therapy I & Electrotherapy I.',
            },
            {
              year: '3rd Year (Semesters V & VI)',
              focus:
                'General Medicine, General Surgery, Orthopaedics, Neurology, Exercise Therapy II, Electrotherapy II & Diagnostics.',
            },
            {
              year: '4th Year (Semesters VII & VIII) + Internship',
              focus:
                'PT in Orthopaedics, Neurology, Cardiopulmonary, Community & CBR, Sports PT, Research Methodology & 6-Month Clinical Internship.',
            },
          ].map((row) => (
            <div
              key={row.year}
              className="rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] p-3.5"
            >
              <p className="text-xs font-bold text-[var(--primary)]">{row.year}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                {row.focus}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Study Preferences */}
      <section className="space-y-5 rounded-2xl border border-[var(--outline-variant)] bg-[var(--surface)] p-5 shadow-xs">
        {/* Language */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--fg)]">
            <Languages className="h-4 w-4 text-[var(--primary)]" />
            <span>{isHindi ? 'अध्ययन भाषा' : 'Study Language'}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {LANGUAGE_MODES.map((mode) => {
              const active = progress.languageMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLanguageMode(mode)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                      : 'border border-[var(--outline-variant)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {APP_LANGUAGE_META[mode].displayLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme */}
        <div className="border-t border-[var(--outline-variant)]/70 pt-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--fg)]">
            <Palette className="h-4 w-4 text-[var(--primary)]" />
            <span>{isHindi ? 'पठन थीम (Reading Theme)' : 'Reading Theme'}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {THEME_OPTIONS.map((pref) => {
              const active = progress.themePreference === pref;
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => setThemePreference(pref)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                      : 'border border-[var(--outline-variant)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {THEME_PREFERENCE_LABEL[pref]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Scale */}
        <div className="border-t border-[var(--outline-variant)]/70 pt-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--fg)]">
            <Type className="h-4 w-4 text-[var(--primary)]" />
            <span>{isHindi ? 'उत्तर टेक्स्ट आकार' : 'Answer Text Size'}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {FONT_OPTIONS.map((pref) => {
              const active = progress.fontScalePreference === pref;
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => setFontScalePreference(pref)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                      : 'border border-[var(--outline-variant)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {FONT_SCALE_META[pref].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset Progress */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--outline-variant)]/70 pt-4">
          <div>
            <p className="text-xs font-bold text-[var(--fg)]">
              {isHindi ? 'पुनरीक्षण प्रगति रीसेट करें' : 'Reset Revision Progress'}
            </p>
            <p className="text-xs text-[var(--fg-muted)]">
              {progress.studiedIds.length} / {totalQuestions} studied •{' '}
              {progress.bookmarkedIds.length} bookmarked
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--error)]/40 bg-[var(--error)]/10 px-3.5 py-2 text-xs font-bold text-[var(--error)] transition-colors hover:bg-[var(--error)] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isHindi ? 'प्रगति रीसेट करें' : 'Reset Progress'}</span>
          </button>
        </div>
      </section>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-[var(--error)]">
              <AlertTriangle className="h-5 w-5" />
              <h3 className="font-serif text-lg font-bold text-[var(--fg)]">
                {isHindi ? 'प्रगति रीसेट करें?' : 'Reset All Study Progress?'}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">
              {isHindi
                ? 'इससे आपके सभी पढ़े हुए प्रश्न और बुकमार्क हट जाएंगे। यह क्रिया वापस नहीं ली जा सकती।'
                : 'This will clear all your studied checkmarks and saved bookmarks on this browser. This action cannot be undone.'}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--fg)]"
              >
                {isHindi ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setShowResetConfirm(false);
                }}
                className="rounded-xl bg-[var(--error)] px-4 py-2 text-xs font-bold text-white"
              >
                {isHindi ? 'हाँ, रीसेट करें' : 'Yes, Reset'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
