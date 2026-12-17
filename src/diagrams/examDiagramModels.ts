export enum DiagramVisualType {
  BRACHIAL_PLEXUS = 'BRACHIAL_PLEXUS',
  CARPAL_TUNNEL = 'CARPAL_TUNNEL',
  KNEE_JOINT = 'KNEE_JOINT',
  SHOULDER_ROTATOR_CUFF = 'SHOULDER_ROTATOR_CUFF',
  NEURAL_PATHWAY = 'NEURAL_PATHWAY',
  LEVER_BIOMECHANICS = 'LEVER_BIOMECHANICS',
  WAVEFORM_CURVE = 'WAVEFORM_CURVE',
  GAIT_CYCLE = 'GAIT_CYCLE',
  ELECTROTHERAPY_MODALITY = 'ELECTROTHERAPY_MODALITY',
  TRIAD_CYCLE = 'TRIAD_CYCLE',
  COMPARISON_SPLIT = 'COMPARISON_SPLIT',
  FLOWCHART_STEPS = 'FLOWCHART_STEPS',
  PYRAMID_HIERARCHY = 'PYRAMID_HIERARCHY',
}

export interface ExamDiagramSpec {
  titleEn: string;
  titleHi: string;
  figureTag: string;
  visualType: DiagramVisualType;
  subVariant?: string;
  centerLabel?: string;
  primaryLabels: string[];
  secondaryLabels?: string[];
  howToDrawTipEn: string;
  howToDrawTipHi: string;
  diagramMarksNote: string;
}

export interface MarksSplitItem {
  part: string;
  marks: string;
}

export interface ExamOrientationBlueprint {
  wordTarget: string;
  timeBudget: string;
  examPresentationRuleEn: string;
  examPresentationRuleHi: string;
  marksSplit: MarksSplitItem[];
  mustUnderlineKeywords: string[];
  checklistItems: string[];
}
