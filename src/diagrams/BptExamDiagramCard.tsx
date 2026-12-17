import React, { useState } from 'react';
import { ArrowDown, PenTool, X, ZoomIn } from 'lucide-react';
import { AppLanguageMode } from '../model/bptModels';
import { DiagramVisualType, ExamDiagramSpec } from './examDiagramModels';
import {
  BrachialPlexusSchematic,
  CarpalTunnelSchematic,
  ElectrotherapyModalitySchematic,
  KneeJointSchematic,
  LeverBiomechanicsSchematic,
  NeuralPathwaySchematic,
  ShoulderRotatorCuffSchematic,
  WaveformCurveSchematic,
} from './BptAnatomicalSchematics';

const GaitCycleDiagram: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="flex w-full flex-col gap-2">
    <div className="flex w-full gap-1">
      <div
        style={{ width: '60%' }}
        className="rounded-l-lg rounded-r bg-[var(--primary)] py-2 text-center text-[11px] font-bold text-[var(--on-primary)]"
      >
        STANCE PHASE (60%)
      </div>
      <div
        style={{ width: '40%' }}
        className="rounded-l rounded-r-lg bg-[var(--secondary)] py-2 text-center text-[11px] font-bold text-[var(--on-secondary)]"
      >
        SWING (40%)
      </div>
    </div>

    <div className="grid grid-cols-8 gap-1">
      {spec.primaryLabels.map((phase) => (
        <div
          key={phase}
          className="rounded-md bg-[var(--primary-container)] px-1 py-1.5 text-center text-[10px] font-bold text-[var(--on-primary-container)]"
        >
          {phase}
        </div>
      ))}
      {(spec.secondaryLabels ?? []).map((phase) => (
        <div
          key={phase}
          className="rounded-md bg-[var(--secondary-container)] px-1 py-1.5 text-center text-[10px] font-bold text-[var(--on-secondary-container)]"
        >
          {phase}
        </div>
      ))}
    </div>

    <div className="flex w-full gap-1 text-center text-[9.5px]">
      <div style={{ width: '12%' }} className="rounded bg-[var(--tertiary-container)] py-1 font-bold text-[var(--tertiary)]">
        DS 10%
      </div>
      <div style={{ width: '36%' }} className="rounded bg-[var(--surface-variant)] py-1 text-[var(--fg-muted)]">
        Single Limb Support (40%)
      </div>
      <div style={{ width: '12%' }} className="rounded bg-[var(--tertiary-container)] py-1 font-bold text-[var(--tertiary)]">
        DS 10%
      </div>
      <div style={{ width: '40%' }} className="rounded bg-[var(--surface-variant)]/60 py-1 text-[var(--fg-muted)]">
        Swing Limb Advancement
      </div>
    </div>
  </div>
);

const TriadCycleDiagram: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  const topNode = spec.primaryLabels[0] ?? 'Factor 1';
  const leftNode = spec.primaryLabels[1] ?? 'Factor 2';
  const rightNode = spec.primaryLabels[2] ?? 'Factor 3';

  return (
    <div className="relative h-[185px] w-full">
      <svg viewBox="0 0 400 185" className="h-full w-full">
        <line x1="200" y1="42" x2="90" y2="146" stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="200" y1="42" x2="310" y2="146" stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="90" y1="146" x2="310" y2="146" stroke="var(--secondary)" strokeWidth="3.5" strokeLinecap="round" />
      </svg>

      <div className="absolute left-1/2 top-1.5 -translate-x-1/2 rounded-xl border border-[var(--primary)]/45 bg-[var(--primary-container)] px-3 py-1.5 text-center text-[11px] font-bold leading-tight text-[var(--on-primary-container)] whitespace-pre-line">
        {topNode}
      </div>

      {spec.centerLabel && (
        <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--secondary)]/45 bg-[var(--secondary-container)] px-2.5 py-1 text-center text-[10.5px] font-bold leading-tight text-[var(--on-secondary-container)] whitespace-pre-line">
          {spec.centerLabel}
        </div>
      )}

      <div className="absolute bottom-1.5 left-1 max-w-[44%] rounded-xl border border-[var(--primary)]/45 bg-[var(--primary-container)] px-2.5 py-1.5 text-center text-[10.5px] font-bold leading-tight text-[var(--on-primary-container)] whitespace-pre-line">
        {leftNode}
      </div>
      <div className="absolute bottom-1.5 right-1 max-w-[44%] rounded-xl border border-[var(--primary)]/45 bg-[var(--primary-container)] px-2.5 py-1.5 text-center text-[10.5px] font-bold leading-tight text-[var(--on-primary-container)] whitespace-pre-line">
        {rightNode}
      </div>
    </div>
  );
};

const ComparisonSplitDiagram: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  const leftTitle = spec.primaryLabels[0] ?? 'Column A';
  const leftPoints = spec.primaryLabels.slice(1);
  const rightTitle = spec.secondaryLabels?.[0] ?? 'Column B';
  const rightPoints = (spec.secondaryLabels ?? []).slice(1);

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)]">
        <div className="bg-[var(--primary-container)] px-3 py-2 text-xs font-bold text-[var(--on-primary-container)]">
          {leftTitle}
        </div>
        <div className="divide-y divide-[var(--outline-variant)]/60 p-2.5">
          {leftPoints.map((pt, i) => (
            <p key={i} className="py-1.5 text-xs leading-relaxed text-[var(--fg)] first:pt-0 last:pb-0">
              • {pt}
            </p>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--outline-variant)] bg-[var(--surface)]">
        <div className="bg-[var(--secondary-container)] px-3 py-2 text-xs font-bold text-[var(--on-secondary-container)]">
          {rightTitle}
        </div>
        <div className="divide-y divide-[var(--outline-variant)]/60 p-2.5">
          {rightPoints.map((pt, i) => (
            <p key={i} className="py-1.5 text-xs leading-relaxed text-[var(--fg)] first:pt-0 last:pb-0">
              • {pt}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

const FlowchartStepsDiagram: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="flex w-full flex-col items-center">
    {spec.primaryLabels.map((step, idx) => (
      <React.Fragment key={idx}>
        {idx > 0 && <ArrowDown className="my-1 h-4 w-4 text-[var(--secondary)]" />}
        <div
          className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 ${
            idx === 0
              ? 'border-[var(--primary)] bg-[var(--primary-container)]/70'
              : 'border-[var(--outline-variant)] bg-[var(--surface)]'
          }`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[11px] font-bold text-[var(--on-primary)]">
            {idx + 1}
          </span>
          <span
            className={`text-xs leading-relaxed text-[var(--fg)] ${
              idx === 0 ? 'font-semibold' : 'font-normal'
            }`}
          >
            {step.replace(/^\d+\.\s*/, '')}
          </span>
        </div>
      </React.Fragment>
    ))}
  </div>
);

const PyramidHierarchyDiagram: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  const widths = ['62%', '74%', '87%', '100%'];
  const tierStyles = [
    'bg-[var(--primary)] text-[var(--on-primary)] font-bold',
    'bg-[var(--primary-container)] text-[var(--on-primary-container)] font-semibold',
    'bg-[var(--secondary-container)] text-[var(--on-secondary-container)] font-semibold',
    'bg-[var(--surface-variant)] text-[var(--fg-muted)] font-semibold',
  ];

  return (
    <div className="flex w-full flex-col items-center gap-1.5">
      {spec.primaryLabels.map((label, idx) => (
        <div
          key={idx}
          style={{ width: widths[idx] ?? '100%' }}
          className={`rounded-lg px-3 py-2 text-center text-xs ${tierStyles[idx] ?? tierStyles[3]}`}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

const ExamDiagramBody: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  switch (spec.visualType) {
    case DiagramVisualType.BRACHIAL_PLEXUS:
      return <BrachialPlexusSchematic spec={spec} />;
    case DiagramVisualType.CARPAL_TUNNEL:
      return <CarpalTunnelSchematic spec={spec} />;
    case DiagramVisualType.KNEE_JOINT:
      return <KneeJointSchematic spec={spec} />;
    case DiagramVisualType.SHOULDER_ROTATOR_CUFF:
      return <ShoulderRotatorCuffSchematic spec={spec} />;
    case DiagramVisualType.NEURAL_PATHWAY:
      return <NeuralPathwaySchematic spec={spec} />;
    case DiagramVisualType.LEVER_BIOMECHANICS:
      return <LeverBiomechanicsSchematic spec={spec} />;
    case DiagramVisualType.WAVEFORM_CURVE:
      return <WaveformCurveSchematic spec={spec} />;
    case DiagramVisualType.ELECTROTHERAPY_MODALITY:
      return <ElectrotherapyModalitySchematic spec={spec} />;
    case DiagramVisualType.GAIT_CYCLE:
      return <GaitCycleDiagram spec={spec} />;
    case DiagramVisualType.TRIAD_CYCLE:
      return <TriadCycleDiagram spec={spec} />;
    case DiagramVisualType.COMPARISON_SPLIT:
      return <ComparisonSplitDiagram spec={spec} />;
    case DiagramVisualType.FLOWCHART_STEPS:
      return <FlowchartStepsDiagram spec={spec} />;
    case DiagramVisualType.PYRAMID_HIERARCHY:
      return <PyramidHierarchyDiagram spec={spec} />;
  }
};

interface ExamDiagramCardProps {
  spec: ExamDiagramSpec;
  languageMode: AppLanguageMode;
}

export const ExamDiagramCard: React.FC<ExamDiagramCardProps> = ({ spec, languageMode }) => {
  const [showFullScreen, setShowFullScreen] = useState(false);

  return (
    <>
      <section className="rounded-2xl border border-[var(--primary)]/35 bg-[var(--surface)] p-4 shadow-xs">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 rounded-lg bg-[var(--primary-container)] p-2 text-[var(--primary)]">
              <PenTool className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[var(--primary)]">{spec.figureTag}</p>
              <h3 className="text-sm font-bold text-[var(--fg)]">
                {languageMode === AppLanguageMode.HINDI ? spec.titleHi : spec.titleEn}
              </h3>
              {languageMode === AppLanguageMode.DUAL && (
                <p className="mt-0.5 text-xs text-[var(--secondary)]">{spec.titleHi}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFullScreen(true)}
            title="Zoom diagram for exam drawing practice"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--primary)] transition-colors hover:bg-[var(--primary-container)]/60"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => setShowFullScreen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setShowFullScreen(true);
            }
          }}
          className="mt-3 cursor-pointer rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] p-3 transition-colors hover:border-[var(--primary)]/50"
        >
          <ExamDiagramBody spec={spec} />
        </div>

        <div className="mt-3 rounded-xl bg-[var(--primary-container)]/45 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-wide text-[var(--primary)]">
              {languageMode === AppLanguageMode.HINDI
                ? 'परीक्षा में कैसे बनाएं (Drawing Tip)'
                : 'HOW TO DRAW IN EXAM'}
            </span>
            <span className="rounded-md bg-[var(--secondary-container)] px-2 py-0.5 text-[11px] font-bold text-[var(--on-secondary-container)]">
              {spec.diagramMarksNote}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--on-primary-container)]">
            {languageMode === AppLanguageMode.HINDI ? spec.howToDrawTipHi : spec.howToDrawTipEn}
          </p>
        </div>
      </section>

      {showFullScreen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowFullScreen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-wide text-[var(--primary)]">
                  ABVMU EXAM PRACTICE VIEW
                </p>
                <h3 className="mt-0.5 text-base font-bold text-[var(--fg)]">{spec.titleEn}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFullScreen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--fg-muted)] hover:bg-[var(--surface-variant)]"
                aria-label="Close diagram view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--outline-variant)] bg-[var(--bg)] p-4">
              <ExamDiagramBody spec={spec} />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              {languageMode === AppLanguageMode.HINDI ? spec.howToDrawTipHi : spec.howToDrawTipEn}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
