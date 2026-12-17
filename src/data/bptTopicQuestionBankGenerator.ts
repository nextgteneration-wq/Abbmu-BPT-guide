import {
  AnswerSection,
  BptSemester,
  BptSubject,
  QUESTION_TYPE_META,
  QuestionItem,
  QuestionType,
  SyllabusUnit,
} from '../model/bptModels';

export enum BptSubjectDomain {
  ANATOMY = 'ANATOMY',
  PHYSIOLOGY = 'PHYSIOLOGY',
  BIOCHEM_PATH_PHARM = 'BIOCHEM_PATH_PHARM',
  BIOMECHANICS = 'BIOMECHANICS',
  EXERCISE_THERAPY = 'EXERCISE_THERAPY',
  ELECTROTHERAPY = 'ELECTROTHERAPY',
  CLINICAL_REHAB = 'CLINICAL_REHAB',
  FOUNDATION_RESEARCH = 'FOUNDATION_RESEARCH',
}

export interface RawSubject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  semesterNumber: number;
  description: string;
  units: SyllabusUnit[];
  questions: Array<Omit<QuestionItem, 'type'> & { type: string }>;
}

export interface RawSemester {
  number: number;
  roman: string;
  title: string;
  academicYear: string;
  focusArea: string;
  subjects: RawSubject[];
}

export function classifyDomain(subjectId: string): BptSubjectDomain {
  if (subjectId.includes('anat')) return BptSubjectDomain.ANATOMY;
  if (subjectId.includes('phys')) return BptSubjectDomain.PHYSIOLOGY;
  if (subjectId.includes('biochem') || subjectId.includes('path') || subjectId.includes('pharm')) {
    return BptSubjectDomain.BIOCHEM_PATH_PHARM;
  }
  if (subjectId.includes('biomech')) return BptSubjectDomain.BIOMECHANICS;
  if (subjectId.includes('ex') || subjectId.includes('yoga')) {
    return BptSubjectDomain.EXERCISE_THERAPY;
  }
  if (subjectId.includes('el')) return BptSubjectDomain.ELECTROTHERAPY;
  if (
    subjectId.includes('psych') ||
    subjectId.includes('firstaid') ||
    subjectId.includes('eth') ||
    subjectId.includes('cbr') ||
    subjectId.includes('res') ||
    subjectId.includes('out')
  ) {
    return BptSubjectDomain.FOUNDATION_RESEARCH;
  }
  return BptSubjectDomain.CLINICAL_REHAB;
}

interface PromptBundle {
  question: string;
  summary: string;
  examTip: string;
  sections: AnswerSection[];
}

function buildVeryShortPrompt(
  topic: string,
  subjectName: string,
  domain: BptSubjectDomain,
  variant: number
): PromptBundle {
  let question: string;
  switch (domain) {
    case BptSubjectDomain.ANATOMY:
      question =
        variant === 0
          ? `Define ${topic} and mention its key anatomical landmarks and nerve/blood supply.`
          : `State the applied clinical anatomy and common physiotherapy implications of ${topic}.`;
      break;
    case BptSubjectDomain.PHYSIOLOGY:
      question =
        variant === 0
          ? `Define the physiological basis and normal reference parameters of ${topic}.`
          : `State the regulatory mechanism and clinical significance of ${topic} during physical activity.`;
      break;
    case BptSubjectDomain.BIOCHEM_PATH_PHARM:
      question =
        variant === 0
          ? `Define ${topic} and list its key diagnostic or mechanistic markers in clinical practice.`
          : `Mention the clinical precautions and physiotherapy relevance associated with ${topic}.`;
      break;
    case BptSubjectDomain.BIOMECHANICS:
      question =
        variant === 0
          ? `Define the osteokinematics and arthrokinematics associated with ${topic}.`
          : `State the primary force vectors, lever mechanics, and clinical pathomechanics of ${topic}.`;
      break;
    case BptSubjectDomain.EXERCISE_THERAPY:
      question =
        variant === 0
          ? `Define ${topic} and state its primary therapeutic goals and dosage principles.`
          : `Enumerate the main clinical indications and contraindications of ${topic}.`;
      break;
    case BptSubjectDomain.ELECTROTHERAPY:
      question =
        variant === 0
          ? `State the biophysical principle, frequency/parameters, and physiological effect of ${topic}.`
          : `List the major therapeutic indications, skin safety checks, and contraindications of ${topic}.`;
      break;
    case BptSubjectDomain.FOUNDATION_RESEARCH:
      question =
        variant === 0
          ? `Define ${topic} and state its core components in evidence-based physiotherapy practice.`
          : `Mention the practical clinical applications and standard evaluation criteria of ${topic}.`;
      break;
    case BptSubjectDomain.CLINICAL_REHAB:
      question =
        variant === 0
          ? `Define ${topic} and outline its primary etiology and hallmark clinical features.`
          : `State the key physiotherapy assessment tests and immediate rehabilitation goals for ${topic}.`;
      break;
  }

  const summary = `${topic} represents a core examinable syllabus concept in ${subjectName} under the ABVMU BPT curriculum, integrating foundational biomedical science with structured clinical physiotherapy reasoning.`;
  const examTip = `Begin with a crisp opening definition of ${topic}, underline key technical terms and values, and include a neat labeled mini-diagram.`;
  return { question, summary, examTip, sections: [] };
}

function buildShortPrompt(
  topic: string,
  subjectName: string,
  domain: BptSubjectDomain,
  variant: number
): PromptBundle {
  let question: string;
  switch (domain) {
    case BptSubjectDomain.ANATOMY:
      question =
        variant === 0
          ? `Describe the anatomical organization, structural relations, and functional significance of ${topic}.`
          : `Explain the applied clinical anatomy, injury patterns, and palpatory landmarks of ${topic}.`;
      break;
    case BptSubjectDomain.PHYSIOLOGY:
      question =
        variant === 0
          ? `Explain the physiological mechanism, homeostatic regulation, and functional phases of ${topic}.`
          : `Discuss the acute and chronic physiological adaptations and clinical disturbances related to ${topic}.`;
      break;
    case BptSubjectDomain.BIOCHEM_PATH_PHARM:
      question =
        variant === 0
          ? `Explain the pathophysiological or biochemical mechanism and classification of ${topic}.`
          : `Discuss the clinical manifestations, diagnostic findings, and physiotherapy precautions for ${topic}.`;
      break;
    case BptSubjectDomain.BIOMECHANICS:
      question =
        variant === 0
          ? `Explain the biomechanical principles, joint loading forces, and muscle synergies of ${topic}.`
          : `Analyze the pathomechanical compensations and biomechanical physiotherapy corrections for ${topic}.`;
      break;
    case BptSubjectDomain.EXERCISE_THERAPY:
      question =
        variant === 0
          ? `Describe the therapeutic principles, starting positions, and progression guidelines for ${topic}.`
          : `Explain the physiological effects, clinical indications, precautions, and home prescription of ${topic}.`;
      break;
    case BptSubjectDomain.ELECTROTHERAPY:
      question =
        variant === 0
          ? `Explain the biophysical production, tissue interaction, and electrode/applicator placement for ${topic}.`
          : `Describe the dosage parameters, therapeutic benefits, dangers, and contraindications of ${topic}.`;
      break;
    case BptSubjectDomain.FOUNDATION_RESEARCH:
      question =
        variant === 0
          ? `Explain the conceptual framework, key stages, and professional significance of ${topic}.`
          : `Discuss the practical implementation, ethical safeguards, and clinical utility of ${topic} in Indian physiotherapy.`;
      break;
    case BptSubjectDomain.CLINICAL_REHAB:
      question =
        variant === 0
          ? `Describe the pathophysiology, clinical presentation, and diagnostic evaluation of ${topic}.`
          : `Outline the ICF-based physiotherapy assessment, short-term goals, and therapeutic management of ${topic}.`;
      break;
  }

  const summary = `A structured university short answer on ${topic} in ${subjectName} requires clear conceptual definition, mechanistic explanation, a labeled exam diagram, and evidence-based physiotherapy application.`;
  const sections: AnswerSection[] = [
    {
      heading: `Core Principles & Classification of ${topic}`,
      points: [
        `Foundational Mechanism: Explains how structural, physiological, or clinical components of ${topic} operate harmoniously during normal human movement and homeostasis.`,
        `Systematic Classification: Organizes ${topic} into standard university textbook categories used in ABVMU theory and practical viva examinations.`,
        `Key Reference Parameters: Highlights critical anatomical relationships, physiological ranges, or diagnostic cut-offs required for clinical decision-making.`,
      ],
    },
    {
      heading: 'Clinical Evaluation & Physiotherapy Relevance',
      points: [
        `Assessment Findings: Identifies subjective symptoms, objective clinical signs, and reproducible physical examination tests linked to ${topic}.`,
        `Physiotherapy Intervention: Links theoretical understanding of ${topic} directly to safe exercise dosing, modality selection, and patient education.`,
        `Precautions & Red Flags: Summarizes safety boundaries and contraindications that every BPT clinician must screen prior to treatment.`,
      ],
    },
  ];
  const examTip = `Structure your answer under underlined subheadings, draw the labeled diagram clearly in the middle, and end with 3 crisp physiotherapy implications of ${topic}.`;
  return { question, summary, examTip, sections };
}

function buildLongPrompt(
  topic: string,
  subjectName: string,
  domain: BptSubjectDomain
): PromptBundle {
  let question: string;
  switch (domain) {
    case BptSubjectDomain.ANATOMY:
      question = `Describe ${topic} in detail under: anatomical organization, relations, neurovascular supply, functional biomechanics, and applied clinical anatomy relevant to physiotherapy.`;
      break;
    case BptSubjectDomain.PHYSIOLOGY:
      question = `Discuss ${topic} comprehensively covering: physiological mechanism, regulation and normal values, adaptations to exercise, and pathophysiological disturbances relevant to rehabilitation.`;
      break;
    case BptSubjectDomain.BIOCHEM_PATH_PHARM:
      question = `Explain ${topic} in detail under: classification, molecular/pathological mechanism, clinical features and diagnostic evaluation, medical management, and physiotherapy considerations.`;
      break;
    case BptSubjectDomain.BIOMECHANICS:
      question = `Analyze ${topic} in detail under: osteokinematics and arthrokinematics, kinetic force vectors and joint loading, pathomechanics, and evidence-based biomechanical rehabilitation.`;
      break;
    case BptSubjectDomain.EXERCISE_THERAPY:
      question = `Discuss ${topic} comprehensively under: definition and classification, neurophysiological principles, detailed clinical procedure and progression, therapeutic uses, and contraindications.`;
      break;
    case BptSubjectDomain.ELECTROTHERAPY:
      question = `Describe ${topic} in detail under: biophysical generation and parameters, physiological and therapeutic effects, patient preparation and placement techniques, dosage, dangers, and contraindications.`;
      break;
    case BptSubjectDomain.FOUNDATION_RESEARCH:
      question = `Discuss ${topic} comprehensively covering: theoretical framework, core components and methodology, clinical implementation in physiotherapy, ethical standards, and outcome evaluation.`;
      break;
    case BptSubjectDomain.CLINICAL_REHAB:
      question = `Discuss ${topic} comprehensively under: definition and etiology, pathophysiology and clinical features, diagnostic tests, ICF physiotherapy assessment, and phase-wise rehabilitation protocol.`;
      break;
  }

  const summary = `${topic} is a high-weightage long essay topic in ABVMU ${subjectName} that integrates biomedical foundations, systematic clinical assessment, labeled schematic illustration, and structured phase-wise physiotherapy management.`;
  const sections: AnswerSection[] = [
    {
      heading: '1. Foundational Theory & Structural/Physiological Basis',
      points: [
        `Conceptual Framework: Establishes the textbook definition, anatomical/physiological context, and clinical importance of ${topic} in Bachelor of Physiotherapy practice.`,
        `Mechanistic Architecture: Details the step-by-step structural interactions, cellular or biomechanical cascades, and regulatory pathways governing ${topic}.`,
        `Classification & Variants: Differentiates primary subtypes, grades, or clinical stages so the examiner sees complete syllabus mastery.`,
      ],
    },
    {
      heading: '2. Clinical Presentation, Assessment & Diagnostic Evaluation',
      points: [
        `Subjective & Objective Profile: Documents hallmark symptoms, functional limitations, postural or movement deviations, and differential diagnostic clues.`,
        `Physiotherapy Examination: Outlines observation, palpation, ROM/MMT, neurological or cardiorespiratory screening, and validated special tests.`,
        `Outcome Measurement: Integrates standardized clinical outcome scales and red-flag screening before initiating therapy.`,
      ],
    },
    {
      heading: '3. Comprehensive Physiotherapy Management & Progression',
      points: [
        `Acute & Protective Phase: Prioritizes symptom modulation, tissue protection, patient education, and safe early activation.`,
        `Subacute & Restorative Phase: Progresses mobility, neuromuscular control, targeted strengthening, and functional movement retraining.`,
        `Functional & Preventive Phase: Emphasizes task-specific conditioning, ergonomic modification, home exercise adherence, and recurrence prevention.`,
      ],
    },
  ];
  const examTip = `Allocate 25–30 minutes in the ABVMU exam, include a large neat labeled diagram worth 3–4 marks, and organize physiotherapy management phase-wise with clear FITT/progression criteria.`;
  return { question, summary, examTip, sections };
}

function findBestTopicMatch(
  q: QuestionItem,
  unitTopics: Array<[SyllabusUnit, string]>
): string {
  const unitMatch = /Unit\s*(\d+)/.exec(q.unitTitle);
  const qUnitNum = unitMatch ? Number(unitMatch[1]) : null;
  let candidates = unitTopics;
  if (qUnitNum !== null) {
    const filtered = unitTopics.filter(([u]) => u.unitNumber === qUnitNum);
    if (filtered.length > 0) candidates = filtered;
  }
  const text = `${q.question} ${q.summaryAnswer}`.toLowerCase();
  let bestTopic = candidates[0][1];
  let bestScore = -1;
  for (const [, topic] of candidates) {
    const words = topic
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    const score = words.filter((w) => text.includes(w)).length;
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }
  return bestTopic;
}

function createTopicQuestion(
  id: string,
  subject: RawSubject,
  unit: SyllabusUnit,
  topic: string,
  domain: BptSubjectDomain,
  type: QuestionType,
  variant: number
): QuestionItem {
  const unitLabel = `Unit ${unit.unitNumber}: ${unit.title}`;
  const bundle =
    type === QuestionType.VERY_SHORT
      ? buildVeryShortPrompt(topic, subject.name, domain, variant)
      : type === QuestionType.SHORT
        ? buildShortPrompt(topic, subject.name, domain, variant)
        : buildLongPrompt(topic, subject.name, domain);

  return {
    id,
    semesterNumber: subject.semesterNumber,
    subjectId: subject.id,
    subjectName: subject.name,
    unitTitle: unitLabel,
    type,
    question: bundle.question,
    summaryAnswer: bundle.summary,
    sections: bundle.sections,
    examTip: bundle.examTip,
    isHighYield: type === QuestionType.LONG || variant === 0,
    topicName: topic,
  };
}

function enrichSubject(rawSubject: RawSubject): BptSubject {
  const domain = classifyDomain(rawSubject.id);
  const normalizedCurated: QuestionItem[] = rawSubject.questions.map((q) => ({
    ...q,
    type: q.type as QuestionType,
    sections: q.sections ?? [],
    examTip: q.examTip ?? null,
    isHighYield: Boolean(q.isHighYield),
    topicName: q.topicName ?? '',
  }));

  const unitTopics: Array<[SyllabusUnit, string]> = rawSubject.units.flatMap((unit) =>
    unit.topics.map((topic): [SyllabusUnit, string] => [unit, topic])
  );

  let finalList: QuestionItem[] = normalizedCurated;

  if (unitTopics.length > 0) {
    const questionsByTopic = new Map<string, QuestionItem[]>();
    for (const [, topic] of unitTopics) {
      questionsByTopic.set(topic, []);
    }

    for (const q of normalizedCurated) {
      const bestTopic = findBestTopicMatch(q, unitTopics);
      const bucket = questionsByTopic.get(bestTopic) ?? [];
      bucket.push({ ...q, topicName: bestTopic });
      questionsByTopic.set(bestTopic, bucket);
    }

    const enriched: QuestionItem[] = [];
    unitTopics.forEach(([unit, topic], topicIdx) => {
      const existing = [...(questionsByTopic.get(topic) ?? [])];
      const targetCount =
        existing.length >= 5 ? Math.min(existing.length, 5) : topicIdx % 2 === 0 ? 5 : 4;

      let seq = 1;
      const nextId = (prefix: string) =>
        `${rawSubject.id}_u${unit.unitNumber}_t${topicIdx + 1}_${prefix}${seq++}`;

      const existingTypes = existing.map((item) => item.type);

      if (!existingTypes.includes(QuestionType.VERY_SHORT) && existing.length < targetCount) {
        existing.push(
          createTopicQuestion(nextId('vs'), rawSubject, unit, topic, domain, QuestionType.VERY_SHORT, 0)
        );
        existingTypes.push(QuestionType.VERY_SHORT);
      }
      if (
        existingTypes.filter((t) => t === QuestionType.VERY_SHORT).length < 2 &&
        existing.length < targetCount
      ) {
        existing.push(
          createTopicQuestion(nextId('vs'), rawSubject, unit, topic, domain, QuestionType.VERY_SHORT, 1)
        );
        existingTypes.push(QuestionType.VERY_SHORT);
      }
      if (!existingTypes.includes(QuestionType.SHORT) && existing.length < targetCount) {
        existing.push(
          createTopicQuestion(nextId('s'), rawSubject, unit, topic, domain, QuestionType.SHORT, 0)
        );
        existingTypes.push(QuestionType.SHORT);
      }
      if (!existingTypes.includes(QuestionType.LONG) && existing.length < targetCount) {
        existing.push(
          createTopicQuestion(nextId('l'), rawSubject, unit, topic, domain, QuestionType.LONG, 0)
        );
        existingTypes.push(QuestionType.LONG);
      }
      while (existing.length < targetCount) {
        const variant = existingTypes.filter((t) => t === QuestionType.SHORT).length;
        existing.push(
          createTopicQuestion(nextId('s'), rawSubject, unit, topic, domain, QuestionType.SHORT, variant)
        );
        existingTypes.push(QuestionType.SHORT);
      }

      enriched.push(...existing);
    });

    finalList = enriched.sort((a, b) => {
      const uCmp = a.unitTitle.localeCompare(b.unitTitle);
      if (uCmp !== 0) return uCmp;
      const tCmp = a.topicName.localeCompare(b.topicName);
      if (tCmp !== 0) return tCmp;
      return QUESTION_TYPE_META[a.type].ordinal - QUESTION_TYPE_META[b.type].ordinal;
    });
  }

  return {
    id: rawSubject.id,
    code: rawSubject.code,
    name: rawSubject.name,
    shortName: rawSubject.shortName,
    semesterNumber: rawSubject.semesterNumber,
    description: rawSubject.description,
    units: rawSubject.units,
    questions: finalList,
    veryShortCount: finalList.filter((q) => q.type === QuestionType.VERY_SHORT).length,
    shortCount: finalList.filter((q) => q.type === QuestionType.SHORT).length,
    longCount: finalList.filter((q) => q.type === QuestionType.LONG).length,
  };
}

export function enrichSemesters(rawSemesters: RawSemester[]): BptSemester[] {
  return rawSemesters.map((sem) => {
    const subjects = sem.subjects.map(enrichSubject);
    return {
      number: sem.number,
      roman: sem.roman,
      title: sem.title,
      academicYear: sem.academicYear,
      focusArea: sem.focusArea,
      subjects,
      totalQuestions: subjects.reduce((sum, s) => sum + s.questions.length, 0),
      veryShortCount: subjects.reduce((sum, s) => sum + s.veryShortCount, 0),
      shortCount: subjects.reduce((sum, s) => sum + s.shortCount, 0),
      longCount: subjects.reduce((sum, s) => sum + s.longCount, 0),
    };
  });
}
