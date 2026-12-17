import {
  AnswerSection,
  HindiQuestionContent,
  QuestionItem,
  QuestionType,
} from '../model/bptModels';
import { BptSubjectDomain, classifyDomain } from './bptTopicQuestionBankGenerator';

export interface ExpandedExamAnswer {
  intro: string;
  sections: AnswerSection[];
  totalWordCount: number;
}

const cache = new Map<string, ExpandedExamAnswer>();

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

function secWords(sec: AnswerSection): number {
  return countWords(sec.heading) + sec.points.reduce((sum, pt) => sum + countWords(pt), 0);
}

function buildIntro(
  q: QuestionItem,
  topic: string,
  subject: string,
  unit: string,
  domain: BptSubjectDomain
): string {
  let domainFocus: string;
  switch (domain) {
    case BptSubjectDomain.ANATOMY:
      domainFocus =
        'structural organization, neurovascular relations, functional anatomy, and clinical lesion correlation';
      break;
    case BptSubjectDomain.PHYSIOLOGY:
      domainFocus =
        'homeostatic control, cellular and systemic mechanisms, reference physiological values, and exercise adaptations';
      break;
    case BptSubjectDomain.BIOCHEM_PATH_PHARM:
      domainFocus =
        'molecular pathways, pathological tissue responses, diagnostic biomarkers, and clinical safety implications';
      break;
    case BptSubjectDomain.BIOMECHANICS:
      domainFocus =
        'joint osteokinematics, arthrokinematics, internal and external torque vectors, and load-sharing mechanics';
      break;
    case BptSubjectDomain.EXERCISE_THERAPY:
      domainFocus =
        'neurophysiological principles, therapeutic starting positions, graded dosage progression, and functional restoration';
      break;
    case BptSubjectDomain.ELECTROTHERAPY:
      domainFocus =
        'biophysical energy transfer, frequency and pulse parameters, tissue penetration depth, and strict patient safety checks';
      break;
    case BptSubjectDomain.FOUNDATION_RESEARCH:
      domainFocus =
        'conceptual models, standardized clinical communication, ethical governance, and evidence-based decision-making';
      break;
    case BptSubjectDomain.CLINICAL_REHAB:
      domainFocus =
        'etiology, pathomechanics, diagnostic screening, ICF-based evaluation, and phase-wise physiotherapy rehabilitation';
      break;
  }

  return `${q.summaryAnswer} Within the Atal Bihari Vajpayee Medical University (ABVMU) Bachelor of Physiotherapy (${subject} — ${unit}) examination curriculum, ${topic} is evaluated for precision in ${domainFocus}. Writing a structured, point-wise response supported by a neat labeled schematic diagram ensures full examiner credit across conceptual, analytical, and clinical physiotherapy competencies.`;
}

function buildDomainEnrichmentModules(
  q: QuestionItem,
  topic: string,
  subject: string,
  unit: string,
  domain: BptSubjectDomain
): AnswerSection[] {
  const list: AnswerSection[] = [];

  let corePoints: string[];
  switch (domain) {
    case BptSubjectDomain.ANATOMY:
      corePoints = [
        `Anatomical Architecture & Planes: ${topic} must be localized accurately with reference to standard anatomical position, surface bony landmarks, fascial compartments, and adjacent neurovascular bundles that guide safe clinical palpation during physiotherapy examination.`,
        `Innervation & Vascular Supply: Understanding segmental root values, peripheral nerve branches, and arterial anastomoses around ${topic} explains characteristic patterns of muscle weakness, sensory dermatome loss, trophic changes, and ischemic vulnerability.`,
        `Functional Tissue Integration: Bones, articular cartilage, capsuloligamentous restraints, and dynamic musculotendinous units around ${topic} work synchronously to balance joint mobility with mechanical stability across functional daily activities.`,
      ];
      break;
    case BptSubjectDomain.PHYSIOLOGY:
      corePoints = [
        `Cellular & Systemic Regulation: ${topic} operates through finely tuned receptor signaling, membrane excitability, and feedback loops that preserve internal homeostasis during both basal rest and high metabolic demand.`,
        `Quantitative Reference Norms: ABVMU examiners expect clear citation of physiological baseline ranges, threshold limits, and rate-limiting steps governing ${topic} so abnormal clinical shifts can be identified accurately.`,
        `Physiological Reserve & Exercise Response: During progressive aerobic or resistance training, ${topic} undergoes predictable acute adjustments in perfusion, oxygen extraction, and neural recruitment followed by long-term adaptive remodeling.`,
      ];
      break;
    case BptSubjectDomain.BIOMECHANICS:
      corePoints = [
        `Osteokinematics & Arthrokinematics: Movement at ${topic} follows defined axes and planes of motion paired with accessory roll, slide, and spin mechanics governed by joint surface geometry and the convex-concave rule.`,
        `Force Vectors & Moment Arms: External gravitational loads, ground reaction forces, and internal muscular torque interact across anatomical lever arms to determine net joint reaction force and mechanical advantage.`,
        `Kinetic Chain Coupling: Optimal alignment at ${topic} minimizes eccentric overload and shear stress on passive ligaments while transmitting force efficiently through adjacent proximal and distal body segments.`,
      ];
      break;
    case BptSubjectDomain.ELECTROTHERAPY:
      corePoints = [
        `Biophysical Generation & Waveform Characteristics: Therapeutic delivery of ${topic} depends on precise control of carrier frequency, pulse duration, duty cycle, intensity, and applicator spacing to selectively target neural, vascular, or collagenous tissues.`,
        `Tissue Impedance & Absorption Profile: Skin moisture, subcutaneous adipose thickness, tissue water content, and bone interface depth directly influence energy attenuation and thermal or non-thermal physiological responses.`,
        `Physiological Therapeutic Cascade: Proper application of ${topic} modulates pain transmission via gate control or descending inhibition, enhances microcirculation, improves collagen extensibility, or facilitates motor unit recruitment.`,
      ];
      break;
    case BptSubjectDomain.EXERCISE_THERAPY:
      corePoints = [
        `Neurophysiological & Mechanical Basis: ${topic} harnesses motor learning principles, proprioceptive feedback, muscle length-tension curves, and progressive mechanical overload to restore pain-free movement efficiency.`,
        `Starting Position & Stabilization: Selecting an appropriate base of support, gravity alignment, and proximal manual or strap fixation eliminates compensatory trick movements during therapeutic execution.`,
        `Dosage & FITT Prescription: Frequency, intensity, time, repetition volume, rest interval, and movement velocity are systematically calibrated to match tissue healing stage and patient irritability.`,
      ];
      break;
    default:
      corePoints = [
        `Etiological & Pathophysiological Cascade: ${topic} involves identifiable predisposing factors, structural or biochemical disruption, and secondary compensatory adaptations that drive progressive functional limitation.`,
        `Clinical Staging & Severity Grading: Classifying ${topic} into acute, subacute, and chronic stages—or mild, moderate, and severe clinical grades—guides safe medical collaboration and rehabilitation intensity.`,
        `Systemic & Functional Impact: Beyond local tissue impairment, ${topic} alters postural control, energy expenditure, activity tolerance, and participation across vocational and community roles.`,
      ];
      break;
  }

  list.push({
    heading: `Core Biomedical Basis & Mechanism of ${topic}`,
    points: corePoints,
  });

  list.push({
    heading: 'Key Exam Parameters, Clinical Differentiation & Diagram Notes',
    points: [
      `High-Yield Examiner Anchors: Always underline primary anatomical names, physiological formulas, classification grades, and diagnostic thresholds linked to ${topic} within the first two pages of the university answer booklet.`,
      `Differential Clinical Reasoning: Distinguish ${topic} clearly from closely mimicking conditions in ${subject} by contrasting onset pattern, aggravating and easing factors, tissue irritability, and objective examination findings.`,
      `Diagram Labeling Strategy: Pair written headings with the neat schematic diagram for ${topic} using clean pencil lines, directional arrows, and right-aligned anatomical or clinical labels to secure dedicated visual marks.`,
      `Viva & Practical Exam Recall: ${q.examTip || `Connect textbook definitions of ${topic} directly to bedside clinical palpation, functional testing, and physiotherapy decision-making.`}`,
    ],
  });

  list.push({
    heading: 'ICF-Based Physiotherapy Assessment & Diagnostic Screening',
    points: [
      'Subjective History & Red-Flag Triage: Document onset, mechanism, 24-hour symptom behavior, pain intensity on Visual Analog Scale (VAS) or Numeric Pain Rating Scale (NPRS), sleep disturbance, systemic comorbidities, and mandatory red flags requiring immediate physician referral.',
      `Observation & Palpation: Evaluate resting posture, limb alignment, swelling, trophic skin changes, muscle wasting, assistive device reliance, and localized tenderness or temperature asymmetry related to ${topic}.`,
      `Objective Impairment Testing: Quantify active and passive range of motion using universal goniometry, assess end-feel quality, grade isolated muscle strength via Manual Muscle Testing (MMT 0–5), and screen reflexes, dermatomes, or cardiorespiratory vitals as indicated in ${subject}.`,
      `Special Clinical & Diagnostic Correlation: Interpret provocative special tests, radiographic or electrodiagnostic findings, and functional movement patterns to confirm the primary source of dysfunction in ${topic}.`,
      'ICF Problem List & SMART Goals: Categorize findings into Body Structure/Function impairments, Activity limitations, and Participation restrictions to formulate Specific, Measurable, Achievable, Relevant, and Time-bound short-term and long-term physiotherapy goals.',
    ],
  });

  list.push({
    heading: 'Phase-Wise Physiotherapy Management & Therapeutic Progression',
    points: [
      'Phase I – Acute / Protective Management (Symptom Control): Prioritize tissue protection, relative rest, edema and pain modulation using appropriate positioning, cryotherapy or analgesic electrotherapy, gentle pain-free isometric activation, and clear patient education regarding aggravating postures.',
      `Phase II – Subacute / Mobility & Neuromuscular Restoration: Introduce graded active-assisted and active range-of-motion exercises, gentle capsular or soft-tissue mobilization where indicated, proprioceptive retraining, postural re-education, and controlled low-load closed-chain activation tailored to ${topic}.`,
      'Phase III – Strengthening & Functional Conditioning: Apply progressive resisted exercise (DeLorme/Oxford principles), eccentric-concentric control, core and proximal kinetic-chain stabilization, cardiovascular endurance training, and task-specific movement drills simulating occupational or daily demands.',
      'Phase IV – Return to Full Activity & Recurrence Prevention: Advance to agility, balance perturbation, ergonomic workstation or sports-technique correction, self-management flare-up strategies, and structured long-term home exercise adherence.',
      `Interdisciplinary Coordination: Align physiotherapy progression closely with medical, surgical, pharmacological, orthotic, or nursing interventions across ${unit} to optimize safe patient recovery.`,
    ],
  });

  list.push({
    heading: 'Therapeutic Modalities, Safety Precautions & Contraindications',
    points: [
      `Evidence-Based Modality Selection: Integrate electrotherapeutic or thermal physical agents strictly as purposeful adjuncts to active movement therapy for ${topic}—selecting appropriate dosage, frequency, and electrode placement based on tissue depth and healing phase.`,
      'Pre-Treatment Safety Screening: Verify intact cutaneous thermal and sharp-blunt sensation, inspect skin integrity for open wounds or rashes, check for metallic implants or pacemakers, and record baseline blood pressure, heart rate, and SpO₂ whenever systemic stress is anticipated.',
      'Absolute & Relative Contraindications: Avoid aggressive stretching, deep thermal heating, or high-load resistance in the presence of acute infection, malignancy, active deep vein thrombosis (DVT), unstable fracture, severe uncontrolled hypertension, or progressive neurological deficit.',
      'Adverse Response Monitoring: Continuously monitor symptom irritability during and 24 hours post-session; modify load, range, or modality dosage immediately if latent pain, joint effusion, dizziness, or abnormal fatigue occurs.',
      'Documentation & Medico-Legal Compliance: Record informed consent, exact treatment parameters, patient tolerance, and objective session-to-session progress in standard SOAP (Subjective, Objective, Assessment, Plan) notes.',
    ],
  });

  list.push({
    heading: 'Home Exercise Program, Outcome Measures & Prognostic Factors',
    points: [
      'Structured Home Exercise Prescription: Design a concise, illustrated 3-to-5 exercise home routine with written repetition, hold time, and daily frequency cues so patients maintain therapeutic gains between supervised physiotherapy sessions.',
      `Ergonomic & Lifestyle Counseling: Address daily movement mechanics, lifting ergonomics, sleep positioning, hydration, weight management, and energy conservation principles that directly reduce cumulative biomechanical strain on ${topic}.`,
      `Validated Clinical Outcome Tools: Track measurable recovery using reliable, responsive physiotherapy instruments (such as VAS/NPRS, goniometric ROM, MMT, Oswestry/WOMAC/DASH, Berg Balance Scale, or 6-Minute Walk Test as appropriate to ${subject}) while respecting Minimal Clinically Important Difference (MCID) thresholds.`,
      `Prognostic Modifiers & Adherence: Recognize that early diagnosis, consistent patient self-efficacy, absence of yellow-flag psychosocial barriers (fear-avoidance or catastrophizing), and well-paced loading strongly predict favorable functional outcomes in ${topic}.`,
      'Community & Secondary Prevention: Educate family caregivers and promote sustainable community physical activity guidelines to prevent chronic disability and hospital readmission.',
    ],
  });

  list.push({
    heading: 'Clinical Reasoning Case Integration & Evidence-Based Perspectives',
    points: [
      `Translating Theory to Bedside Practice: When encountering a clinical case involving ${topic} in ABVMU practical or long-essay exams, begin by linking the patient's primary functional complaint directly to the underlying anatomical or physiological impairment.`,
      'Prioritizing Active Rehabilitation: Contemporary systematic reviews and clinical practice guidelines consistently emphasize active patient-centered exercise, graded exposure, and therapeutic education over passive-only modalities for durable recovery.',
      'Biopsychosocial Clinical Lens: Evaluate sleep quality, occupational stress, caregiver support, and patient expectations alongside physical tissue pathology to deliver holistic, compassionate physiotherapy care.',
      'Common Exam Pitfalls to Avoid: Avoid writing unstructured wall-of-text paragraphs, omitting normal reference values, skipping contraindications, or forgetting to label axes and anatomical arrows on exam diagrams.',
      `Concluding Exam Summary: Summarize ${topic} in a crisp closing paragraph emphasizing early recognition, multidisciplinary collaboration, individualized physiotherapy dosage, and measurable restoration of independent quality of life.`,
    ],
  });

  return list;
}

function buildSupplementalExamPoints(
  topic: string,
  subject: string
): Array<[string, string[]]> {
  return [
    [
      'Pathomechanics, Compensatory Patterns & Functional Impact',
      [
        `Primary vs Secondary Biomechanical Compensation: When normal structural integrity or neuromuscular timing in ${topic} is disrupted, adjacent spinal segments, contralateral limbs, and synergistic muscle groups rapidly adopt energy-inefficient compensatory movement strategies that must be identified early during gait and posture analysis.`,
        `Kinetic Chain Overload Sequelae: Uncorrected mechanical malalignment around ${topic} transfers abnormal shear, torsional, and compressive loading proximally and distally, predisposing patients to secondary tendinopathy, myofascial trigger points, protective joint hypomobility, or chronic overuse syndromes.`,
        `Activities of Daily Living (ADL) & Occupational Burden: Evaluate how impairments linked to ${topic} specifically hinder bed mobility, sit-to-stand transfers, stair negotiation, overhead reaching, prolonged sitting, or workplace manual handling so physiotherapy exercises directly replicate meaningful life tasks.`,
        `Energy Cost & Cardiopulmonary Deconditioning: Chronic pain or movement avoidance associated with ${topic} lowers aerobic work capacity, promotes progressive skeletal muscle atrophy, and demands integrated endurance conditioning alongside localized impairment correction.`,
      ],
    ],
    [
      'Applied Medical, Surgical & Pharmacological Collaboration',
      [
        `Medical & Pharmacological Interface: Review concurrent analgesics, anti-inflammatory drugs, antispasticity agents, bronchodilators, anticoagulants, or cardiovascular medications prescribed alongside ${topic} because pharmacological timing directly affects exercise heart rate, pain masking, bleeding risk, and optimal rehabilitation windows.`,
        `Post-Operative & Immobilization Precautions: Whenever surgical fixation, arthroplasty, decompression, or plaster immobilization precedes physiotherapy for ${topic}, strictly honor orthopedic or neurosurgical weight-bearing orders, range-of-motion ceilings, and tissue-healing timelines.`,
        'Diagnostic Investigation Correlation: Cross-reference X-rays, MRI findings, nerve conduction studies, spirometry reports, ECG tracings, and laboratory inflammatory markers with physical exam findings rather than treating imaging abnormalities in isolation.',
        'Urgent Escalation & Red-Flag Communication: Establish clear clinical thresholds—such as sudden neurological deterioration, unexplained calf swelling suggesting DVT, chest pain, severe dyspnea, or wound dehiscence—that mandate immediate halt of therapy and referral back to the attending medical team.',
      ],
    ],
    [
      'Structured Clinical Case Synthesis & ABVMU Long-Essay Blueprint',
      [
        `Sample Bedside Case Reasoning for ${topic}: Consider an adult patient presenting to the physiotherapy outpatient department with progressive functional difficulty attributable to ${topic}; systematic intake begins with ruling out red flags, quantifying baseline pain and functional scores, and isolating the primary mechanical or neurophysiological driver.`,
        'Short-Term Goals (Weeks 1–2): Reduce resting irritability by at least two points on NPRS, restore safe protective movement patterns, establish independent home symptom-control techniques, and achieve confident patient understanding of tissue loading principles.',
        'Long-Term Goals (Weeks 4–12): Restore symmetrical functional range of motion and muscle strength (MMT Grade 4+ to 5), normalize gait or upper-limb kinematics without compensatory substitution, achieve clinically significant improvement on validated outcome scales, and return safely to full vocational or recreational participation.',
        'Re-Assessment & Discharge Criteria: Re-evaluate objective impairment metrics every one to two weeks, adapt exercise progression systematically using overload and specificity principles, and discharge patients with a written self-monitoring and relapse-prevention checklist.',
      ],
    ],
    [
      'Advanced Clinical Pearls & Multidisciplinary Integration',
      [
        `Inter-Segmental & Systemic Interactions: Evaluate how dysfunction in ${topic} influences neighboring joints, myofascial slings, central motor control patterns, and overall cardiorespiratory endurance during prolonged daily tasks.`,
        `Pediatric, Geriatric & Special Population Adaptations: Modify assessment positioning, exercise intensity, rest ratios, and safety supervision for pediatric growth plates, osteoporotic geriatric bone density, pregnancy, or multi-morbid medical patients encountered in ${subject}.`,
        `Assistive Devices, Orthotics & External Support: Determine when temporary splinting, taping, bracing, or ambulatory aids offload vulnerable tissues around ${topic} without inducing secondary disuse atrophy or dependency.`,
        'Objective Progression Criteria: Advance from one rehabilitation stage to the next strictly upon achieving objective clinical milestones—minimal resting pain, symmetrical active control, absence of post-exercise effusion, and safe functional movement quality.',
        `Quality Assurance & Ethical Practice: Uphold patient autonomy, clear bilingual communication, confidentiality, and reflective evidence-based clinical reasoning in every interaction involving ${topic}.`,
      ],
    ],
    [
      'ABVMU University Viva & Practical Examination Readiness',
      [
        `Structured 30-Second Viva Pitch: Practice summarizing the definition, primary classification, key diagnostic sign, and first-line physiotherapy intervention for ${topic} clearly and confidently for external examiners.`,
        `Bedside Demonstration Skills: Be prepared to demonstrate exact therapist hand placement, patient draping, verbal cueing, goniometer fulcrum alignment, or safe modality setup relevant to ${topic} during university practical assessments.`,
        `High-Yield Revision Mnemonics & Comparative Charts: Consolidate complex details of ${topic} into crisp tables, flowcharts, and labeled schematics during final-week exam revision to maximize recall speed under three-hour university exam conditions.`,
        `Lifelong Clinical Mastery in Physiotherapy: Mastering ${topic} within ${subject} builds an indispensable clinical foundation for internship rotations across orthopaedic, neurological, cardiopulmonary, pediatric, sports, and community physiotherapy departments.`,
      ],
    ],
  ];
}

export function buildFullExamAnswer(question: QuestionItem): ExpandedExamAnswer {
  const cached = cache.get(question.id);
  if (cached) return cached;

  const domain = classifyDomain(question.subjectId);
  const topic =
    question.topicName.trim() ||
    (question.unitTitle.includes(':')
      ? question.unitTitle.slice(question.unitTitle.indexOf(':') + 1).trim()
      : question.unitTitle);
  const subject = question.subjectName;
  const unit = question.unitTitle;

  const targetWords =
    question.type === QuestionType.VERY_SHORT
      ? 515
      : question.type === QuestionType.SHORT
        ? 1020
        : 2020;

  const intro = buildIntro(question, topic, subject, unit, domain);
  const resultSections: AnswerSection[] = [...question.sections];

  const enrichmentModules = buildDomainEnrichmentModules(question, topic, subject, unit, domain);
  let currentWords =
    countWords(intro) + resultSections.reduce((sum, s) => sum + secWords(s), 0);

  for (const mod of enrichmentModules) {
    if (currentWords >= targetWords - 35) break;
    const modWords = secWords(mod);
    if (currentWords + modWords <= targetWords + 95) {
      resultSections.push(mod);
      currentWords += modWords;
    } else {
      const remainingNeeded = targetWords - currentWords;
      const fittedPoints: string[] = [];
      let added = countWords(mod.heading);
      for (const pt of mod.points) {
        const pw = countWords(pt);
        if (added + pw <= remainingNeeded + 60 || fittedPoints.length === 0) {
          fittedPoints.push(pt);
          added += pw;
        }
        if (added >= remainingNeeded - 15) break;
      }
      if (fittedPoints.length > 0) {
        resultSections.push({ heading: mod.heading, points: fittedPoints });
        currentWords += added;
      }
    }
  }

  const supplementalBank = buildSupplementalExamPoints(topic, subject);
  let bankIdx = 0;
  while (currentWords < targetWords - 25 && bankIdx < supplementalBank.length) {
    const [heading, points] = supplementalBank[bankIdx++];
    const picked: string[] = [];
    let added = countWords(heading);
    for (const pt of points) {
      const pw = countWords(pt);
      if (currentWords + added + pw <= targetWords + 75 || picked.length === 0) {
        picked.push(pt);
        added += pw;
      }
      if (currentWords + added >= targetWords - 15) break;
    }
    if (picked.length > 0) {
      resultSections.push({ heading, points: picked });
      currentWords += added;
    }
  }

  const finalWordCount =
    countWords(intro) + resultSections.reduce((sum, s) => sum + secWords(s), 0);

  const built: ExpandedExamAnswer = {
    intro,
    sections: resultSections,
    totalWordCount: finalWordCount,
  };
  cache.set(question.id, built);
  return built;
}

export function buildFallbackHindi(question: QuestionItem): HindiQuestionContent {
  const topic =
    question.topicName.trim() ||
    (question.unitTitle.includes(':')
      ? question.unitTitle.slice(question.unitTitle.indexOf(':') + 1).trim()
      : question.unitTitle);

  const typeHindi =
    question.type === QuestionType.VERY_SHORT
      ? 'अति लघु उत्तर (~500 शब्द)'
      : question.type === QuestionType.SHORT
        ? 'लघु उत्तर (~1000 शब्द)'
        : 'दीर्घ उत्तर (~2000 शब्द)';

  const hindiQuestion = `${question.subjectName} (${topic}) — ${typeHindi}: ${question.question}`;
  const hindiAnswer =
    `यह प्रश्न ABVMU BPT पाठ्यक्रम के ${question.subjectName} (${question.unitTitle}) के अंतर्गत '${topic}' विषय से संबंधित है। ` +
    `परीक्षा में पूरे अंक पाने के लिए सबसे पहले '${topic}' की स्पष्ट परिभाषा और मूल एनाटॉमी/फिजियोलॉजी सिद्धांत लिखें, इसके बाद वर्गीकरण, क्लिनिकल लक्षण, मूल्यांकन (Assessment) एवं चरणबद्ध फिजियोथेरेपी प्रबंधन को बिंदुवार हेडिंग में प्रस्तुत करें। ` +
    `उत्तर के मध्य में पेंसिल से स्वच्छ नामांकित चित्र (Labeled Diagram) बनाना और मुख्य मेडिकल शब्दों को रेखांकित करना अत्यंत आवश्यक है। ` +
    `संक्षिप्त सार: ${question.summaryAnswer}`;

  return { hindiQuestion, hindiAnswer };
}
