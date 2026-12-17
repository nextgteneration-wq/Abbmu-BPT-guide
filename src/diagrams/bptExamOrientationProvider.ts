import { QUESTION_TYPE_META, QuestionItem, QuestionType } from '../model/bptModels';
import {
  DiagramVisualType,
  ExamDiagramSpec,
  ExamOrientationBlueprint,
} from './examDiagramModels';

function extractMustUnderlineKeywords(question: QuestionItem): string[] {
  const found = new Set<string>();

  const combinedText = [
    question.question,
    question.summaryAnswer,
    ...question.sections.flatMap((s) => [s.heading, ...s.points]),
    question.examTip ?? '',
  ].join(' ');

  const parenRegex = /\(([A-Za-z0-9\-–+/&%\s]{2,26})\)/g;
  let match: RegExpExecArray | null;
  while ((match = parenRegex.exec(combinedText)) !== null) {
    const token = match[1].trim();
    if (token.length >= 2 && token.length <= 22 && !token.toLowerCase().startsWith('e.g')) {
      found.add(token);
    }
  }

  for (const sec of question.sections) {
    for (const pt of sec.points) {
      const colonIdx = pt.indexOf(':');
      if (colonIdx >= 3 && colonIdx <= 28) {
        const lead = pt
          .slice(0, colonIdx)
          .trim()
          .replace(/^[•\-]\s*/, '')
          .trim();
        if (lead.split(/\s+/).length <= 4) {
          found.add(lead);
        }
      }
    }
  }

  const ignore = new Set([
    'Define',
    'Explain',
    'Describe',
    'Compare',
    'Discuss',
    'Classify',
    'Outline',
    'State',
    'Name',
    'What',
    'List',
  ]);
  const eponymRegex = /\b[A-Z][a-z]+(?:'s)?\s+[A-Z][a-z]+\b/g;
  while ((match = eponymRegex.exec(question.question)) !== null) {
    const phrase = match[0].trim();
    const firstWord = phrase.split(' ')[0];
    if (!ignore.has(firstWord)) {
      found.add(phrase);
    }
  }

  if (found.size < 4) {
    for (const sec of question.sections) {
      const cleanHeading = sec.heading.replace(/^\d+\.\s*/, '').trim();
      if (cleanHeading.length <= 28) found.add(cleanHeading);
    }
  }

  const arr = Array.from(found).slice(0, 6);
  if (arr.length > 0) return arr;
  return [
    question.subjectName.split('–')[0].trim(),
    QUESTION_TYPE_META[question.type].marksLabel,
    'Clinical Relevance',
  ];
}

export function getExamBlueprint(question: QuestionItem): ExamOrientationBlueprint {
  const keywords = extractMustUnderlineKeywords(question);
  switch (question.type) {
    case QuestionType.VERY_SHORT:
      return {
        wordTarget: '~500 Words',
        timeBudget: '5–7 Mins',
        examPresentationRuleEn:
          'Detailed ~500-word university answer: Clear opening definition, core anatomical/physiological principles, key values, labeled mini-diagram, and clinical PT significance.',
        examPresentationRuleHi:
          'लगभग 500 शब्दों का पूर्ण परीक्षा उत्तर: स्पष्ट परिभाषा, प्रमुख सिद्धांत, महत्वपूर्ण मान, नामांकित चित्र और क्लिनिकल फिजियोथेरेपी महत्व।',
        marksSplit: [
          { part: 'Definition & Basis', marks: '1M' },
          { part: 'Diagram & Clinical', marks: '1M' },
        ],
        mustUnderlineKeywords: keywords,
        checklistItems: [
          'Clear opening definition & core concept explained thoroughly',
          'Key numerical values & anatomical/clinical terms underlined',
          'Neat labeled mini-diagram / schematic practiced',
        ],
      };

    case QuestionType.SHORT:
      return {
        wordTarget: '~1000 Words',
        timeBudget: '12–15 Mins',
        examPresentationRuleEn:
          'Comprehensive ~1000-word structured answer: Definition → Mechanism & Classification → Neat Labeled Diagram → Assessment & Clinical Physiotherapy Application.',
        examPresentationRuleHi:
          'लगभग 1000 शब्दों का संरचित उत्तर: परिभाषा → क्रियाविधि व वर्गीकरण → नामांकित चित्र (Diagram) → मूल्यांकन एवं क्लिनिकल फिजियोथेरेपी उपयोग।',
        marksSplit: [
          { part: 'Definition', marks: '1M' },
          { part: 'Core Theory', marks: '2M' },
          { part: 'Labeled Diagram', marks: '1M' },
          { part: 'Clinical / PT', marks: '1M' },
        ],
        mustUnderlineKeywords: keywords,
        checklistItems: [
          'Opening definition & classification stated clearly',
          'Point-wise bullet headings covering ~1000 words of exam depth',
          'Neat pencil-drawn labeled diagram included',
          'Clinical assessment, precautions & physiotherapy application highlighted',
        ],
      };

    case QuestionType.LONG:
      return {
        wordTarget: '~2000 Words',
        timeBudget: '25–30 Mins',
        examPresentationRuleEn:
          'Exhaustive ~2000-word ABVMU essay: Introduction → Detailed Pathomechanics/Anatomy → Mandatory Labeled Diagram (3M) → Assessment → Phase-Wise PT Protocol & Outcome Measures.',
        examPresentationRuleHi:
          'लगभग 2000 शब्दों का संपूर्ण ABVMU दीर्घ उत्तर: परिचय → विस्तृत एनाटॉमी/रोग-तंत्र → नामांकित चित्र (3 अंक) → मूल्यांकन → चरणबद्ध फिजियोथेरेपी प्रबंधन एवं प्रोग्नोसिस।',
        marksSplit: [
          { part: 'Introduction', marks: '2M' },
          { part: 'Core Theory', marks: '4M' },
          { part: 'Labeled Diagram', marks: '3M' },
          { part: 'Clinical / PT Mgmt', marks: '6M' },
        ],
        mustUnderlineKeywords: keywords,
        checklistItems: [
          'Introduction, epidemiology & classification written under clear headings',
          'All core theory, assessment & special tests covered (~2000-word depth)',
          'Large neat labeled exam diagram drawn with arrows',
          'Phase-wise physiotherapy protocol, precautions & outcome measures completed',
        ],
      };
  }
}

const curatedDiagrams: Record<string, ExamDiagramSpec> = {
  // SEMESTER 1
  s1_anat1_vs1: {
    titleEn: "Hilton's Law – Shared Nerve Supply Triad",
    titleHi: 'हिल्टन का नियम – साझा तंत्रिका आपूर्ति त्रिकोण',
    figureTag: 'Fig. • Quick 2M Exam Sketch',
    visualType: DiagramVisualType.TRIAD_CYCLE,
    centerLabel: 'Single Mixed\nNerve',
    primaryLabels: [
      'Joint Capsule\n(Pain / Proprioception)',
      'Muscles Moving Joint\n(Reflex Spasm)',
      'Overlying Skin\n(Referred Pain)',
    ],
    howToDrawTipEn:
      "Draw a simple triangle with 'Mixed Nerve' in center and arrows to Joint, Muscle, and Skin.",
    howToDrawTipHi: "केंद्र में 'Mixed Nerve' लिखकर Joint, Muscle और Skin की ओर 3 तीर बनाएं।",
    diagramMarksNote: '+0.5–1M Edge in 2M Answer',
  },
  s1_anat1_vs2: {
    titleEn: 'Rotator Cuff (SITS) – Glenohumeral Cuff',
    titleHi: 'रोटेटर कफ (SITS) – कंधे की मांसपेशियाँ',
    figureTag: 'Fig. • Anatomical Schematic',
    visualType: DiagramVisualType.SHOULDER_ROTATOR_CUFF,
    centerLabel: 'Humeral Head\nin Glenoid',
    primaryLabels: [
      'Supraspinatus (Top)',
      'Infraspinatus (Post)',
      'Teres Minor (Post-Inf)',
      'Subscapularis (Ant)',
    ],
    howToDrawTipEn:
      'Draw the glenoid oval + humeral head circle, then wrap S-I-T posteriorly/superiorly and Subscapularis anteriorly.',
    howToDrawTipHi:
      'ग्लिनॉइड और ह्यूमरस का गोल चित्र बनाकर ऊपर व पीछे S-I-T और आगे Subscapularis दर्शाएं।',
    diagramMarksNote: 'High-Yield SITS Diagram',
  },
  s1_anat1_vs3: {
    titleEn: "Unhappy Triad of O'Donoghue (Knee)",
    titleHi: "ओ'डोनोग्यू का अनहैप्पी ट्रायड (घुटना)",
    figureTag: 'Fig. • Knee Injury Schematic',
    visualType: DiagramVisualType.KNEE_JOINT,
    subVariant: 'UNHAPPY_TRIAD',
    centerLabel: 'Valgus + ER\nForce',
    primaryLabels: ['ACL Tear', 'MCL Tear', 'Medial Meniscus', 'Lateral Impact →'],
    howToDrawTipEn:
      'Sketch femur on tibia, show lateral impact arrow, and star-mark ACL, MCL, and Medial Meniscus.',
    howToDrawTipHi:
      'फीमर व टिबिया बनाकर बाहर से बल का तीर दिखाएं तथा ACL, MCL व Medial Meniscus को चिह्नित करें।',
    diagramMarksNote: 'Guaranteed 2/2 Marks',
  },
  s1_anat1_s1: {
    titleEn: 'Carpal Tunnel – Transverse Cross-Section',
    titleHi: 'कार्पल टनल – अनुप्रस्थ काट (Cross-Section)',
    figureTag: 'Fig. • ABVMU 5M Must-Draw',
    visualType: DiagramVisualType.CARPAL_TUNNEL,
    centerLabel: 'Carpal Tunnel\n(10 Structures)',
    primaryLabels: [
      'Flexor Retinaculum (Roof)',
      'Median Nerve (Superficial)',
      '4 FDS + 4 FDP Tendons',
      'FPL Tendon (Radial Bursa)',
      'Carpal Bones (Floor)',
    ],
    howToDrawTipEn:
      'Draw a U-shaped carpal bone floor, stretch a flat roof (Flexor Retinaculum), place yellow Median Nerve at top + 9 tendons inside.',
    howToDrawTipHi:
      'U-आकार की कार्पल हड्डियाँ व ऊपर फ्लेक्सर रेटिनाकुलम बनाएं, भीतर Median Nerve व 9 टेंडन दिखाएं।',
    diagramMarksNote: '+1.5 Marks Value in 5M',
  },
  s1_anat1_s2: {
    titleEn: 'Knee Locking (Screw-Home) & Popliteus Unlocking',
    titleHi: 'घुटने का लॉकिंग एवं पॉप्लिटियस अनलॉकिंग तंत्र',
    figureTag: 'Fig. • Knee Arthrokinematics',
    visualType: DiagramVisualType.KNEE_JOINT,
    subVariant: 'LOCKING',
    centerLabel: 'Screw-Home\nLast 15–20°',
    primaryLabels: [
      'Medial Condyle (Longer)',
      'Lock: Femur Med. Rot',
      'Unlock: Popliteus Muscle',
      'Cruciates Taut',
    ],
    howToDrawTipEn:
      'Draw femoral condyles on tibia with curved rotation arrows showing medial femoral rotation (locking) and Popliteus pull (unlocking).',
    howToDrawTipHi:
      'फीमर व टिबिया पर लॉकिंग (Medial Rotation) और अनलॉकिंग (Popliteus) के घुमावदार तीर बनाएं।',
    diagramMarksNote: '+1.5 Marks Value in 5M',
  },
  s1_anat1_l1: {
    titleEn: 'Brachial Plexus (C5–T1): R-T-D-C-B Schematic',
    titleHi: 'ब्रेकियल प्लेक्सस (C5–T1) नामांकित चित्र',
    figureTag: 'Fig. • Mandatory 15M University Diagram',
    visualType: DiagramVisualType.BRACHIAL_PLEXUS,
    centerLabel: "Erb's (C5-C6)\nKlumpke's (C8-T1)",
    primaryLabels: [
      'Roots (C5–T1)',
      'Trunks (U/M/L)',
      'Divisions (A/P)',
      'Cords (Lat/Post/Med)',
      'Branches (M-A-R-M-U)',
    ],
    howToDrawTipEn:
      "Draw 5 columns left-to-right (R-T-D-C-B). Circle Erb's Point at Upper Trunk & mark Klumpke's at Lower Trunk.",
    howToDrawTipHi:
      "बाएँ से दाएँ 5 कॉलम (Roots→Trunks→Divisions→Cords→Branches) बनाएं और Erb's व Klumpke's बिंदु चिह्नित करें।",
    diagramMarksNote: '+3–4 Marks Value in Long Answer',
  },
  s1_anat1_l2: {
    titleEn: 'Glenohumeral (Shoulder) Joint – Stability & Ligaments',
    titleHi: 'कंधे का जोड़ (Glenohumeral Joint) संरचना',
    figureTag: 'Fig. • Mandatory 15M Diagram',
    visualType: DiagramVisualType.SHOULDER_ROTATOR_CUFF,
    subVariant: 'FULL_SHOULDER',
    centerLabel: 'Ball & Socket\nGlenoid Labrum',
    primaryLabels: [
      'Acromion & Coracoacromial Arch',
      'Supraspinatus (Dynamic Top)',
      'Subacromial Bursa',
      'Inferior Capsule (Axillary Pouch)',
    ],
    howToDrawTipEn:
      'Draw shallow glenoid + labrum, large humeral head (3:1 ratio), acromion roof above, and label SITS cuff & inferior capsule.',
    howToDrawTipHi:
      'उथला ग्लिनॉइड + लैब्रम, बड़ा ह्यूमरल हेड, ऊपर एक्रोमियन और चारों ओर रोटेटर कफ दर्शाएं।',
    diagramMarksNote: '+3 Marks Value in Long Answer',
  },
  s1_phys1_vs3: {
    titleEn: 'Spirometry – Lung Volumes & Capacities',
    titleHi: 'स्पाइरोमेट्री – फेफड़ों के आयतन एवं क्षमताएँ',
    figureTag: 'Fig. • Spirogram Curve',
    visualType: DiagramVisualType.WAVEFORM_CURVE,
    subVariant: 'SPIROMETRY_CURVE',
    centerLabel: 'TLC = 6000 mL',
    primaryLabels: ['TV = 500 mL', 'IRV = 3000 mL', 'ERV = 1100 mL', 'RV = 1200 mL', 'VC = 4600 mL'],
    howToDrawTipEn:
      'Draw tidal waves in middle, tall peak up (IRV), deep trough down (ERV), and shaded Residual Volume (RV) at bottom.',
    howToDrawTipHi:
      'बीच में TV की छोटी तरंगें, ऊपर IRV शिखर, नीचे ERV और सबसे नीचे RV (1200 mL) की रेखा खींचें।',
    diagramMarksNote: 'High-Scoring Visual Sketch',
  },
  s1_phys1_s1: {
    titleEn: 'Neuromuscular Junction (NMJ) & Myasthenia Gravis',
    titleHi: 'न्यूरोमस्कुलर जंक्शन (NMJ) संरचना',
    figureTag: 'Fig. • Synapse Schematic',
    visualType: DiagramVisualType.NEURAL_PATHWAY,
    subVariant: 'NMJ',
    centerLabel: 'Synaptic Cleft\n(ACh Release)',
    primaryLabels: [
      'Motor Axon Terminal (Ca²⁺ Influx)',
      'ACh Vesicles Exocytosis',
      'Nicotinic Receptors (Blocked in MG)',
      'Motor End Plate → Action Potential',
    ],
    howToDrawTipEn:
      'Draw axon bulb with ACh vesicles above synaptic cleft, folded motor end plate below with Nicotinic ACh receptors.',
    howToDrawTipHi:
      'ऊपर ACh वेसिकल वाला एक्सॉन सिरा, बीच में सिनेप्टिक क्लेफ्ट और नीचे निकोटिनिक रिसेप्टर बनाएं।',
    diagramMarksNote: '+1.5 Marks Value in 5M',
  },
  s1_phys1_s2: {
    titleEn: 'Oxygen–Hemoglobin Dissociation Curve (Sigmoid)',
    titleHi: 'ऑक्सीजन-हीमोग्लोबिन वियोजन वक्र (Sigmoid Curve)',
    figureTag: 'Fig. • ABVMU Physiology Graph',
    visualType: DiagramVisualType.WAVEFORM_CURVE,
    subVariant: 'OXY_HB_CURVE',
    centerLabel: 'Right Shift\n(↑CO₂, ↑Temp, ↓pH)',
    primaryLabels: [
      'Y-Axis: % HbO₂ Saturation',
      'X-Axis: PO₂ (mmHg)',
      'Normal S-Curve (P50 = 27)',
      'Right Shift → O₂ Unloading',
    ],
    howToDrawTipEn:
      "Draw X-axis (PO₂ 0–100) and Y-axis (% Sat 0–100). Sketch S-shaped curve and a dashed Right-Shift curve labeled 'CADET faces Right'.",
    howToDrawTipHi:
      'X-अक्ष पर PO₂ और Y-अक्ष पर % संतृप्ति लेकर S-आकार का वक्र और दाईं ओर शिफ्ट (डैश रेखा) बनाएं।',
    diagramMarksNote: '+2 Marks Graph in 5M',
  },
  s1_phys1_l1: {
    titleEn: 'Excitation–Contraction Coupling & Sliding Filament',
    titleHi: 'उत्तेजना-संकुचन युग्मन एवं स्लाइडिंग फिलामेंट चरण',
    figureTag: 'Fig. • Molecular Pathway Flowchart',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      '1. Action Potential along T-Tubule → SR Releases Ca²⁺',
      '2. Ca²⁺ Binds Troponin-C → Tropomyosin Shifts',
      '3. Myosin Head Binds Actin → Cross-Bridge Power Stroke',
      '4. ATP Binding → Detachment & Sarcomere Shortening (H-Zone ↓)',
    ],
    howToDrawTipEn:
      'Draw the 4-step cascade box + small sarcomere showing Z-lines moving closer while A-band stays constant.',
    howToDrawTipHi:
      '4 चरणों का फ्लोचार्ट बनाएं और लिखें कि A-बैंड समान रहता है जबकि I-बैंड व H-ज़ोन छोटे होते हैं।',
    diagramMarksNote: '+3 Marks Flowchart in 15M',
  },
  s1_phys1_l2: {
    titleEn: 'Cardiac Cycle (0.8 sec) & ECG Correlation',
    titleHi: 'हृदय चक्र (0.8 सेकंड) एवं ईसीजी तरंग',
    figureTag: 'Fig. • Wiggers / ECG Schematic',
    visualType: DiagramVisualType.WAVEFORM_CURVE,
    subVariant: 'CARDIAC_CYCLE',
    centerLabel: '0.8 sec Total\n(Sys 0.3 / Dia 0.5)',
    primaryLabels: [
      'P-Wave: Atrial Systole (0.1s)',
      'QRS: Vent. Systole (0.3s) + S1 (LUB)',
      'T-Wave: Repolarization + S2 (DUB)',
      'Ventricular Diastole (0.5s)',
    ],
    howToDrawTipEn:
      'Sketch clean P–QRS–T wave with S1 (AV closure) under QRS and S2 (Semilunar closure) after T-wave.',
    howToDrawTipHi:
      'P-QRS-T तरंग बनाएं, QRS के नीचे S1 (LUB) और T तरंग के अंत में S2 (DUB) ध्वनि चिह्नित करें।',
    diagramMarksNote: '+3 Marks Value in 15M',
  },
  s1_bio_l1: {
    titleEn: 'Glycolysis (Embden-Meyerhof Pathway) – Key Steps',
    titleHi: 'ग्लाइकोलाइसिस पथ – मुख्य नियामक चरण',
    figureTag: 'Fig. • Metabolic Flowchart',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      'Glucose → G-6-P  [Hexokinase ★ -1 ATP]',
      'Fructose-6-P → F-1,6-BP  [PFK-1 Rate Limiting ★ -1 ATP]',
      'Payoff Phase: 2× GAP → 2× PEP  [+2 NADH, +2 ATP]',
      'PEP → 2× Pyruvate  [Pyruvate Kinase ★ +2 ATP] → Lactate (Anaerobic)',
    ],
    howToDrawTipEn:
      'Star-mark the 3 irreversible enzymes (Hexokinase, PFK-1, Pyruvate Kinase) and box Net ATP (Aerobic 7 vs Anaerobic 2).',
    howToDrawTipHi:
      '3 अपरिवर्तनीय एंजाइम (Hexokinase, PFK-1, Pyruvate Kinase) पर स्टार लगाएं और नेट ATP बॉक्स में लिखें।',
    diagramMarksNote: '+3 Marks Pathway in 15M',
  },

  // SEMESTER 2
  s2_anat2_l1: {
    titleEn: 'Pyramidal (Corticospinal) Tract – Course & Decussation',
    titleHi: 'पिरामिडल (कॉर्टिकोस्पाइनल) ट्रैक्ट मार्ग',
    figureTag: 'Fig. • Mandatory Neuroanatomy Diagram',
    visualType: DiagramVisualType.NEURAL_PATHWAY,
    subVariant: 'CORTICOSPINAL',
    centerLabel: 'Pyramidal Decussation\n(85% Cross in Medulla)',
    primaryLabels: [
      'Motor Cortex (Area 4 – Betz Cells)',
      'Internal Capsule (Posterior Limb)',
      'Medullary Pyramid (85% Cross)',
      'Lateral CST → Anterior Horn (LMN)',
    ],
    howToDrawTipEn:
      'Draw 4 horizontal CNS levels (Cortex → Internal Capsule → Medulla → Spinal Cord) showing 85% decussation to Lateral CST.',
    howToDrawTipHi:
      'कॉर्टेक्स, इंटरनल कैप्सूल, मेडुला (85% क्रॉसिंग) और स्पाइनल कॉर्ड के 4 स्तरों में मार्ग दर्शाएं।',
    diagramMarksNote: '+3–4 Marks Value in 15M',
  },
  s2_phys2_vs1: {
    titleEn: 'Muscle Spindle vs Golgi Tendon Organ (GTO)',
    titleHi: 'मसल स्पिंडल बनाम गॉल्जी टेंडन ऑर्गन',
    figureTag: 'Fig. • Quick Comparison Sketch',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'Muscle Spindle',
      'In PARALLEL with muscle',
      'Detects Length / Stretch',
      'Ia & II Afferents',
      'Causes Stretch Reflex (+)',
    ],
    secondaryLabels: [
      'Golgi Tendon Organ',
      'In SERIES at MTJ',
      'Detects Tension / Force',
      'Ib Afferents',
      'Autogenic Inhibition (–)',
    ],
    howToDrawTipEn:
      'Draw parallel box for Muscle Spindle (+) vs in-series tendon box for GTO (–).',
    howToDrawTipHi:
      'मसल स्पिंडल को समानांतर (+) और GTO को टेंडन के साथ श्रेणीक्रम (–) में दर्शाएं।',
    diagramMarksNote: 'Instant 2/2 Visual Clarity',
  },
  s2_phys2_s1: {
    titleEn: "Melzack & Wall's Pain Gate Control Theory",
    titleHi: 'मेलज़ैक एवं वॉल का पेन गेट कंट्रोल सिद्धांत',
    figureTag: 'Fig. • ABVMU 5M Must-Draw',
    visualType: DiagramVisualType.NEURAL_PATHWAY,
    subVariant: 'PAIN_GATE',
    centerLabel: 'Substantia Gelatinosa\n(SG = GATE)',
    primaryLabels: [
      'Aβ Large Fibers (TENS/Rubbing) → (+) SG',
      'SG Inhibits (–) T-Cell → GATE CLOSED',
      'Aδ / C Pain Fibers → (–) SG & (+) T-Cell',
      'T-Cell Projection → Brain (Pain Perception)',
    ],
    howToDrawTipEn:
      "Draw Aβ (+) and C-fiber (–) entering SG box, with SG inhibiting T-Cell leading to Brain. Circle '+' and '–' signs!",
    howToDrawTipHi:
      "Aβ (+) और C-फाइबर (–) को SG गेट से जोड़ें जो T-Cell को रोकता है; '+' और '–' चिह्न स्पष्ट बनाएं।",
    diagramMarksNote: '+2 Marks Value in 5M',
  },
  s2_bio1_vs1: {
    titleEn: 'Convex–Concave Rule (Kaltenborn Arthrokinematics)',
    titleHi: 'उत्तल-अवतल नियम (Roll & Slide दिशा)',
    figureTag: 'Fig. • Biomechanics Vector Sketch',
    visualType: DiagramVisualType.LEVER_BIOMECHANICS,
    subVariant: 'CONVEX_CONCAVE',
    centerLabel: 'Roll vs Slide',
    primaryLabels: [
      'Convex on Concave → OPPOSITE',
      'Concave on Convex → SAME',
      'E.g. Shoulder Abd: Roll Up, Glide Down',
      'E.g. Knee Ext: Roll & Glide Anterior',
    ],
    howToDrawTipEn:
      'Draw a convex ball rolling UP while sliding DOWN inside a concave socket (opposite arrows).',
    howToDrawTipHi: 'अवतल सॉकेट में उत्तल सिरे पर ऊपर रोल और नीचे स्लाइड के विपरीत तीर बनाएं।',
    diagramMarksNote: 'Guaranteed 2/2 Marks',
  },
  s2_bio1_s1: {
    titleEn: 'Three Classes of Human Musculoskeletal Levers',
    titleHi: 'मानव शरीर में उत्तोलक (Levers) के तीन प्रकार',
    figureTag: 'Fig. • Biomechanics Lever Diagram',
    visualType: DiagramVisualType.LEVER_BIOMECHANICS,
    subVariant: 'THREE_LEVERS',
    centerLabel: 'MA = EA / RA',
    primaryLabels: [
      'Class I (E–F–L): Atlanto-Occipital',
      'Class II (F–L–E): Calf Raise (MA > 1)',
      'Class III (F–E–L): Biceps Curl (Speed)',
    ],
    howToDrawTipEn:
      "Sketch 3 horizontal bars with Fulcrum (▲), Effort (↑), and Load (↓) using mnemonic 'FLE 1-2-3' (middle component).",
    howToDrawTipHi:
      '3 क्षैतिज रेखाओं पर ▲(Fulcrum), ↑(Effort), ↓(Load) दिखाएं — ट्रिक: FLE 1-2-3।',
    diagramMarksNote: '+2 Marks Value in 5M',
  },
  s2_bio1_l1: {
    titleEn: 'Hip Joint Single-Leg Stance & Contralateral Cane',
    titleHi: 'हिप जॉइंट बायोमैकेनिक्स एवं विपरीत छड़ी (Cane) का सिद्धांत',
    figureTag: 'Fig. • Mandatory 15M Biomechanics Diagram',
    visualType: DiagramVisualType.LEVER_BIOMECHANICS,
    subVariant: 'HIP_LEVER',
    centerLabel: '1st Class Lever\nJRF ≈ 3× BW',
    primaryLabels: [
      'Fulcrum: Femoral Head',
      'Effort: Gluteus Medius (Short Arm d1)',
      'Load: Body Weight (Long Arm d2)',
      'Contralateral Cane → ↓ Hip JRF by 40%',
    ],
    howToDrawTipEn:
      'Draw pelvic seesaw over stance femoral head: short abductor lever arm (d1) vs long body weight arm (d2), plus upward cane force on opposite side.',
    howToDrawTipHi:
      'फीमरल हेड को आधार (▲) मानकर एक ओर Gluteus Medius (छोटी भुजा) व दूसरी ओर शरीर भार + विपरीत छड़ी दिखाएं।',
    diagramMarksNote: '+3–4 Marks Value in 15M',
  },

  // SEMESTER 3
  s3_ex1_vs2: {
    titleEn: 'DeLorme vs Oxford PRE Regimens (10 RM)',
    titleHi: 'डीलोर्म बनाम ऑक्सफ़ोर्ड PRE तुलना',
    figureTag: 'Fig. • PRE Comparison',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'DeLorme (Ascending)',
      'Set 1: 10 reps @ 50% 10RM',
      'Set 2: 10 reps @ 75% 10RM',
      'Set 3: 10 reps @ 100% 10RM',
      'Built-in Warm-Up',
    ],
    secondaryLabels: [
      'Oxford (Descending)',
      'Set 1: 10 reps @ 100% 10RM',
      'Set 2: 10 reps @ 75% 10RM',
      'Set 3: 10 reps @ 50% 10RM',
      'Accounts for Fatigue',
    ],
    howToDrawTipEn:
      'Draw ascending steps (50→75→100%) on left and descending steps (100→75→50%) on right.',
    howToDrawTipHi: 'बाएँ चढ़ते चरण (50→75→100%) और दाएँ उतरते चरण (100→75→50%) दर्शाएं।',
    diagramMarksNote: 'Instant 2/2 Comparison',
  },
  s3_el1_vs1: {
    titleEn: 'Rheobase & Chronaxie on SD Curve',
    titleHi: 'रियोबेस एवं क्रोनेक्सी (SD वक्र पर)',
    figureTag: 'Fig. • Quick Graph Sketch',
    visualType: DiagramVisualType.WAVEFORM_CURVE,
    subVariant: 'SD_CURVE',
    centerLabel: 'Chronaxie @ 2×R',
    primaryLabels: [
      'Rheobase (R): Min current at 300ms',
      'Chronaxie: Pulse width at 2× Rheobase',
      'Normal Chronaxie: < 1 ms',
      'Denervated: > 10 ms',
    ],
    howToDrawTipEn:
      'Draw an L-shaped curve, mark flat tail as Rheobase (R), go up to 2R and drop to X-axis for Chronaxie.',
    howToDrawTipHi: 'L-आकार का वक्र खींचकर निचले सिरे पर R और 2R से नीचे X-अक्ष पर Chronaxie दिखाएं।',
    diagramMarksNote: '+1M Edge in 2M Answer',
  },
  s3_el1_s1: {
    titleEn: 'Conventional vs Acupuncture-Like TENS',
    titleHi: 'कन्वेंशनल बनाम एक्यूपंक्चर-लाइक TENS',
    figureTag: 'Fig. • Electrotherapy Matrix',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'Conventional TENS',
      'High Freq: 80–120 Hz',
      'Short Pulse: 50–100 μs',
      'Sensory Level (No Twitch)',
      'Pain Gate Theory (Fast)',
    ],
    secondaryLabels: [
      'Acupuncture-Like TENS',
      'Low Freq: 2–4 Hz',
      'Long Pulse: 150–250 μs',
      'Strong Motor Twitch',
      'Endorphin Release (Longer)',
    ],
    howToDrawTipEn:
      'Present as a clean 2-column box comparing Frequency, Pulse Width, Intensity, and Mechanism.',
    howToDrawTipHi: 'आवृत्ति, पल्स अवधि, तीव्रता और तंत्र की 2-कॉलम तुलना तालिका बनाएं।',
    diagramMarksNote: '+1.5 Marks Visual Matrix',
  },
  s3_el1_l1: {
    titleEn: 'Strength–Duration (SD) Curve: 3 Nerve States',
    titleHi: 'स्ट्रेंथ-ड्यूरेशन (SD) वक्र – 3 अवस्थाएँ',
    figureTag: 'Fig. • Mandatory 15M Electrotherapy Graph',
    visualType: DiagramVisualType.WAVEFORM_CURVE,
    subVariant: 'SD_CURVE',
    centerLabel: 'Kink = Reinnervation',
    primaryLabels: [
      'Normal: Low Flat Curve (0.01–300ms)',
      'Partially Denervated: Shifted + KINK',
      'Completely Denervated: Steep Right',
      'Y: Intensity (mA) | X: Pulse (ms)',
    ],
    howToDrawTipEn:
      "Plot Intensity (Y) vs Pulse Duration 0.01–300ms (X). Draw 3 distinct curves and label the 'Kink' on Partially Denervated curve!",
    howToDrawTipHi:
      'तीव्रता (Y) व समय (X) पर 3 वक्र बनाएं: सामान्य, आंशिक (Kink सहित) और पूर्ण डीनर्वेटेड।',
    diagramMarksNote: '+3–4 Marks Graph in 15M',
  },
  s3_bio2_l1: {
    titleEn: 'Normal Human Gait Cycle: Stance (60%) & Swing (40%)',
    titleHi: 'सामान्य मानव चाल चक्र (Gait Cycle): 60% / 40%',
    figureTag: 'Fig. • Mandatory 15M Gait Timeline',
    visualType: DiagramVisualType.GAIT_CYCLE,
    centerLabel: '100% Gait Cycle\n(Double Support = 20%)',
    primaryLabels: ['IC 0%', 'LR 10%', 'MSt 30%', 'TSt 50%', 'PSw 60%'],
    secondaryLabels: ['ISw 73%', 'MSw 87%', 'TSw 100%'],
    howToDrawTipEn:
      'Draw a 0–100% horizontal bar split at 60% (Stance) & 40% (Swing), label all 8 Rancho phases and shade two 10% Double Support zones.',
    howToDrawTipHi:
      '0–100% पट्टी को 60% Stance व 40% Swing में बाँटें, सभी 8 Rancho चरण व दोनों Double Support क्षेत्र दिखाएं।',
    diagramMarksNote: '+3–4 Marks Value in 15M',
  },
  s3_pat_vs2: {
    titleEn: "Virchow's Triad for Deep Vein Thrombosis (DVT)",
    titleHi: 'डीवीटी (DVT) के लिए विर्चो का त्रिकोण',
    figureTag: 'Fig. • Pathology Triad',
    visualType: DiagramVisualType.TRIAD_CYCLE,
    centerLabel: 'Thrombosis\n(DVT)',
    primaryLabels: [
      'Venous Stasis\n(Immobility)',
      'Endothelial Injury\n(Surgery/Trauma)',
      'Hypercoagulability\n(Clotting Factors ↑)',
    ],
    howToDrawTipEn:
      "Draw an equilateral triangle with 'DVT' in center and the 3 Virchow factors at the vertices.",
    howToDrawTipHi:
      "केंद्र में 'DVT' लिखकर तीनों कोनों पर Stasis, Endothelial Injury व Hypercoagulability लिखें।",
    diagramMarksNote: 'Guaranteed 2/2 Triad',
  },

  // SEMESTER 4
  s4_ex2_vs1: {
    titleEn: "Maitland's Grades I–IV Joint Mobilization",
    titleHi: 'मैटलैंड के ग्रेड I–IV जॉइंट मोबिलाइज़ेशन',
    figureTag: 'Fig. • Range of Motion Oscillations',
    visualType: DiagramVisualType.PYRAMID_HIERARCHY,
    primaryLabels: [
      'Grade IV: Small Amp @ End Range (Stretch)',
      'Grade III: Large Amp into Resistance (Stretch)',
      'Grade II: Large Amp Mid-Range (Pain Relief)',
      'Grade I: Small Amp Beginning of ROM (Pain)',
    ],
    howToDrawTipEn:
      'Draw a horizontal ROM bar A→B showing small/large oscillation waves: I–II for Pain, III–IV for Stiffness.',
    howToDrawTipHi: 'ROM रेखा पर ग्रेड I–II (दर्द निवारण) और III–IV (जकड़न खोलना) की तरंगें दर्शाएं।',
    diagramMarksNote: '+1M Edge in 2M Answer',
  },
  s4_el2_vs1: {
    titleEn: 'Interferential Therapy (IFT) – 4-Pole Cloverleaf',
    titleHi: 'इंटरफेरेंशियल थेरेपी (IFT) – 4-पोल बीट आवृत्ति',
    figureTag: 'Fig. • Electrotherapy Circuit',
    visualType: DiagramVisualType.ELECTROTHERAPY_MODALITY,
    subVariant: 'IFT',
    centerLabel: 'Beat Freq\n= 100 Hz',
    primaryLabels: [
      'Circuit A: 4000 Hz',
      'Circuit B: 4100 Hz',
      'Deep Tissue Interference Zone',
      'Low Skin Impedance',
    ],
    howToDrawTipEn:
      'Draw 4 diagonal electrodes crossing in center to form a cloverleaf beat zone (4100 − 4000 = 100 Hz).',
    howToDrawTipHi: '4 क्रॉस इलेक्ट्रोड बनाकर केंद्र में क्लोवरलीफ क्षेत्र (4100 - 4000 = 100 Hz) दर्शाएं।',
    diagramMarksNote: 'Classic 2M IFT Sketch',
  },
  s4_el2_vs2: {
    titleEn: 'Therapeutic Ultrasound: 1 MHz vs 3 MHz Depth',
    titleHi: 'अल्ट्रासाउंड: 1 MHz बनाम 3 MHz गहराई',
    figureTag: 'Fig. • Tissue Penetration Layers',
    visualType: DiagramVisualType.ELECTROTHERAPY_MODALITY,
    subVariant: 'ULTRASOUND',
    centerLabel: 'Transducer\n(Piezoelectric)',
    primaryLabels: [
      '3 MHz: Superficial (1–2 cm • Tendons/Skin)',
      '1 MHz: Deep (3–5 cm • Hip/Deep Muscle)',
      'Coupling Gel eliminates Air Reflection',
    ],
    howToDrawTipEn:
      'Draw skin/fat/muscle/bone layers under a transducer head with short arrow for 3 MHz (1–2 cm) and deep arrow for 1 MHz (3–5 cm).',
    howToDrawTipHi:
      'त्वचा से हड्डी तक परतें बनाकर 3 MHz (1–2 cm) व 1 MHz (3–5 cm) गहराई के तीर दिखाएं।',
    diagramMarksNote: 'High-Yield 2M Sketch',
  },
  s4_el2_l1: {
    titleEn: 'Shortwave Diathermy (SWD) – Condenser Field Methods',
    titleHi: 'शॉर्टवेव डायथर्मी (SWD) – इलेक्ट्रोड विधि',
    figureTag: 'Fig. • 15M Electrotherapy Schematic',
    visualType: DiagramVisualType.ELECTROTHERAPY_MODALITY,
    subVariant: 'SWD',
    centerLabel: '27.12 MHz\n11 m Wavelength',
    primaryLabels: [
      'Contra-Planar (Deep Through Joint)',
      'Co-Planar (Superficial Back/Spine)',
      'Cross-Fire (Deep Cavities)',
      'Spacing: 2–4 cm Air/Pad Gap',
    ],
    howToDrawTipEn:
      'Draw Contra-planar (plates opposite across limb) and Co-planar (plates side-by-side) showing electric field lines.',
    howToDrawTipHi:
      'Contra-Planar (आमने-सामने) व Co-Planar (एक ही तरफ) प्लेट और उनके बीच विद्युत क्षेत्र रेखाएँ बनाएं।',
    diagramMarksNote: '+3 Marks Value in 15M',
  },

  // SEMESTER 5 & 6
  s5_ort_s1: {
    titleEn: '5 Stages of Secondary (Indirect) Fracture Healing',
    titleHi: 'अस्थि-भंग (Fracture) भरने के 5 चरण',
    figureTag: 'Fig. • Orthopaedics Flowchart',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      '1. Hematoma Formation (Days 1–5) – Fibrin Clot',
      '2. Inflammation & Granulation (Week 1–2)',
      '3. Soft Callus (Cartilage / Fibrocartilage, Weeks 2–3)',
      '4. Hard Callus (Woven Bone Ossification, Weeks 4–12)',
      "5. Remodeling (Lamellar Bone – Wolff's Law, Months–Years)",
    ],
    howToDrawTipEn:
      "Draw 5 sequential boxes connected by downward arrows and highlight 'Wolff's Law' in Stage 5.",
    howToDrawTipHi:
      "ऊपर से नीचे 5 क्रमागत चरण बॉक्स बनाएं और चरण 5 में 'Wolff's Law' रेखांकित करें।",
    diagramMarksNote: '+1.5 Marks Flowchart in 5M',
  },
  s5_cp_vs1: {
    titleEn: 'COPD Phenotypes: Pink Puffer vs Blue Bloater',
    titleHi: 'COPD: पिंक पफ़र बनाम ब्लू ब्लोटर',
    figureTag: 'Fig. • Clinical Comparison',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'Pink Puffer (Emphysema)',
      'Severe Dyspnea, Pursed-Lip',
      'Thin / Barrel Chest',
      'PaO₂ Near Normal (Pink)',
      'Minimal Cough',
    ],
    secondaryLabels: [
      'Blue Bloater (Chr. Bronchitis)',
      'Productive Cough ≥3 mo',
      'Cyanosis (Blue) & Edema',
      'Hypercapnia (↑PaCO₂)',
      'Cor Pulmonale Common',
    ],
    howToDrawTipEn:
      'Use a 2-column box contrasting Emphysema (Pink/Thin/Dyspnea) vs Chronic Bronchitis (Blue/Edema/Sputum).',
    howToDrawTipHi:
      'दो कॉलम में एम्फायसीमा (पिंक पफ़र) व क्रोनिक ब्रोंकाइटिस (ब्लू ब्लोटर) के 4 मुख्य अंतर लिखें।',
    diagramMarksNote: 'Guaranteed 2/2 Marks',
  },
  s5_cp_vs2: {
    titleEn: 'Obstructive vs Restrictive Spirometry Pattern',
    titleHi: 'ऑब्सट्रक्टिव बनाम रिस्ट्रिक्टिव स्पाइरोमेट्री',
    figureTag: 'Fig. • Diagnostic Comparison',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'Obstructive (COPD/Asthma)',
      'FEV1/FVC Ratio < 70%',
      'FEV1 Markedly Decreased',
      'TLC Normal or Increased',
      'Air Trapping Present',
    ],
    secondaryLabels: [
      'Restrictive (ILD/Scoliosis)',
      'FEV1/FVC Normal/High (>70%)',
      'Both FEV1 & FVC Reduced',
      'TLC Markedly Decreased',
      'Reduced Lung Compliance',
    ],
    howToDrawTipEn:
      'Highlight the diagnostic anchor: FEV1/FVC < 0.70 = Obstructive vs Reduced TLC = Restrictive.',
    howToDrawTipHi: 'FEV1/FVC < 70% (ऑब्सट्रक्टिव) और कम TLC (रिस्ट्रिक्टिव) को बॉक्स में चिह्नित करें।',
    diagramMarksNote: 'High-Yield 2M Table',
  },
  s5_gm_l1: {
    titleEn: 'Osteoarthritis (OA) vs Rheumatoid Arthritis (RA)',
    titleHi: 'ऑस्टियोआर्थराइटिस (OA) बनाम रूमेटॉइड आर्थराइटिस (RA)',
    figureTag: 'Fig. • Mandatory 15M Differential Matrix',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'Osteoarthritis (OA)',
      'Degenerative (Wear & Tear)',
      'Asymmetric Weight-Bearing',
      'Morning Stiffness < 30 min',
      'X-Ray: Osteophytes, Sclerosis',
    ],
    secondaryLabels: [
      'Rheumatoid Arthritis (RA)',
      'Autoimmune Synovitis',
      'Symmetric Small Joints (MCP)',
      'Morning Stiffness > 60 min',
      'Swan-Neck, Boutonniere, RF+',
    ],
    howToDrawTipEn:
      'Draw a full differential box covering Pathology, Joints, Stiffness Duration, X-Ray findings, and PT Goals.',
    howToDrawTipHi:
      'रोग-तंत्र, प्रभावित जोड़, सुबह की जकड़न, एक्स-रे और फिजियोथेरेपी लक्ष्यों की 2-कॉलम तालिका बनाएं।',
    diagramMarksNote: '+3 Marks Matrix in 15M',
  },
  s6_neu_s1: {
    titleEn: "UMN vs LMN (Bell's Palsy) Facial Nerve Lesion",
    titleHi: 'UMN बनाम LMN (बेल्स पाल्सी) फेशियल नर्व अंतर',
    figureTag: 'Fig. • Neuro-Clinical Schematic',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'UMN Facial Palsy (Stroke)',
      'Contralateral Lower Face Only',
      'Forehead SPARED (Bilateral)',
      'Eye Closure Preserved',
      "Normal Bell's Reflex",
    ],
    secondaryLabels: [
      "LMN Facial Palsy (Bell's)",
      'Entire Ipsilateral Half of Face',
      'Forehead Wrinkles LOST',
      "Lagophthalmos (Bell's Phenom.)",
      'Loss of Nasolabial Fold',
    ],
    howToDrawTipEn:
      'Sketch two simple face ovals: shade only lower contralateral quarter for UMN vs entire ipsilateral half for LMN.',
    howToDrawTipHi:
      'दो चेहरे बनाकर UMN में केवल निचला भाग और LMN में पूरा एक तरफ़ का चेहरा शेड करें।',
    diagramMarksNote: '+2 Marks Clinical Sketch',
  },
  s6_cbr_vs1: {
    titleEn: 'WHO ICF (2001) – Three Functioning Domains',
    titleHi: 'WHO ICF मॉडल के 3 कार्यशीलता क्षेत्र',
    figureTag: 'Fig. • Biopsychosocial Triad',
    visualType: DiagramVisualType.TRIAD_CYCLE,
    centerLabel: 'Health Condition\n+ Context Factors',
    primaryLabels: [
      'Body Structure &\nFunction (Impairment)',
      'Activity\n(Limitation)',
      'Participation\n(Restriction)',
    ],
    howToDrawTipEn:
      'Draw the 3 interconnected ICF boxes with bidirectional arrows and Environmental/Personal factors at the bottom.',
    howToDrawTipHi: 'Body Function, Activity और Participation को दो-तरफ़ा तीरों से जोड़ें।',
    diagramMarksNote: 'Guaranteed 2/2 WHO Diagram',
  },

  // SEMESTER 7 & 8
  s7_pn1_vs1: {
    titleEn: 'Brunnstrom 6 Stages of Stroke Motor Recovery',
    titleHi: 'ब्रनस्ट्रॉम के 6 मोटर रिकवरी चरण (Stroke)',
    figureTag: 'Fig. • Recovery Progression Ladder',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      'Stage 1: Flaccidity (No voluntary movement)',
      'Stage 2: Basic Limb Synergies Appear + Mild Spasticity',
      'Stage 3: Voluntary Synergies + PEAK Spasticity',
      'Stage 4–5: Out-of-Synergy Movement + Decreasing Spasticity',
      'Stage 6: Isolated Joint Control & Near-Normal Coordination',
    ],
    howToDrawTipEn: "Draw an ascending 1→6 ladder and star Stage 3 as 'Peak Spasticity'.",
    howToDrawTipHi: "1 से 6 की सीढ़ी बनाकर चरण 3 पर 'अधिकतम स्पास्टिसिटी' चिह्नित करें।",
    diagramMarksNote: '+1M Edge in 2M Answer',
  },
  s7_pc1_vs1: {
    titleEn: 'Active Cycle of Breathing Technique (ACBT)',
    titleHi: 'एक्टिव साइकिल ऑफ़ ब्रीदिंग तकनीक (ACBT)',
    figureTag: 'Fig. • Cyclic Chest PT Diagram',
    visualType: DiagramVisualType.TRIAD_CYCLE,
    centerLabel: 'ACBT Cycle\n(Airway Clearance)',
    primaryLabels: [
      '1. Breathing Control\n(Relaxed Diaphragmatic)',
      '2. Thoracic Expansion\n(3–4 Deep Breaths + Hold)',
      '3. Forced Expiration\n(FET / Huffing)',
    ],
    howToDrawTipEn: 'Draw a clockwise 3-node cycle connecting BC → TEE → FET back to BC.',
    howToDrawTipHi:
      'घड़ी की दिशा में 3 चरणों का चक्र बनाएं: Breathing Control → Thoracic Expansion → Huffing।',
    diagramMarksNote: 'Classic 2M Chest PT Cycle',
  },
  s7_pc1_l1: {
    titleEn: '4 Phases of Cardiac Rehabilitation Post-MI',
    titleHi: 'मायोकार्डियल इन्फ़ार्क्शन के बाद कार्डियक रिहैब के 4 चरण',
    figureTag: 'Fig. • 15M Cardiopulmonary Flowchart',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      'Phase I (In-Patient / CCU): 1–3 METs, Early Ambulation & Education',
      'Phase II (Supervised Out-Patient): 3–6 METs, ECG-Monitored Aerobic',
      'Phase III (Community Maintenance): 6–8 METs, Independent FITT',
      'Phase IV (Lifelong Secondary Prevention): Risk Factor Control',
    ],
    howToDrawTipEn:
      'Draw 4 progression blocks with MET levels (1–3 → 3–6 → 6–8 METs) and box the red-flag stop criteria.',
    howToDrawTipHi:
      '4 चरणों का फ्लोचार्ट बनाएं और प्रत्येक चरण के MET स्तर (1–3, 3–6, 6–8 METs) लिखें।',
    diagramMarksNote: '+3 Marks Flowchart in 15M',
  },
  s7_sp1_l1: {
    titleEn: 'Accelerated ACL Reconstruction (ACLR) Rehab Timeline',
    titleHi: 'ACL पुनर्निर्माण (ACLR) रिहैबिलिटेशन चरण',
    figureTag: 'Fig. • Sports PT Protocol Flowchart',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      'Phase 1 (0–2 Wks): Full Extension 0°, Swelling Control, Quad Sets',
      'Phase 2 (2–6 Wks): Flexion 120°+, Normal Gait, Closed-Chain Squats',
      'Phase 3 (6–16 Wks): Progressive Strength, Proprioception, Jogging',
      'Phase 4 (6–9+ Mos): Agility, Plyometrics, LSI ≥ 90% Return-to-Sport',
    ],
    howToDrawTipEn:
      "Draw 4 time-based phase boxes ending with 'LSI ≥ 90% on Hop & Quad Strength Tests'.",
    howToDrawTipHi: '4 समयबद्ध चरण बनाएं और अंत में Return-to-Sport हेतु LSI ≥ 90% बॉक्स में लिखें।',
    diagramMarksNote: '+3 Marks Protocol in 15M',
  },
  s7_res_vs1: {
    titleEn: 'Type I (Alpha) vs Type II (Beta) Statistical Error',
    titleHi: 'टाइप I (अल्फ़ा) बनाम टाइप II (बीटा) त्रुटि',
    figureTag: 'Fig. • Biostatistics Matrix',
    visualType: DiagramVisualType.COMPARISON_SPLIT,
    primaryLabels: [
      'Type I Error (α)',
      'False POSITIVE',
      'Rejecting TRUE Null (H₀)',
      'α Usually Set at 0.05',
      'Controlled by p-value',
    ],
    secondaryLabels: [
      'Type II Error (β)',
      'False NEGATIVE',
      'Failing to Reject FALSE H₀',
      'Power = 1 − β (≥ 80%)',
      'Reduced by ↑ Sample Size',
    ],
    howToDrawTipEn:
      'Draw a crisp 2-column box: Type I = False Positive (α) vs Type II = False Negative (β, Power = 1−β).',
    howToDrawTipHi:
      'दो कॉलम में Type I (False Positive, α) व Type II (False Negative, β, Power=1-β) लिखें।',
    diagramMarksNote: 'Guaranteed 2/2 Matrix',
  },
  s7_res_l1: {
    titleEn: 'Hierarchy of Evidence Pyramid (EBP)',
    titleHi: 'साक्ष्य पदानुक्रम पिरामिड (Hierarchy of Evidence)',
    figureTag: 'Fig. • Mandatory 15M Research Pyramid',
    visualType: DiagramVisualType.PYRAMID_HIERARCHY,
    primaryLabels: [
      'Systematic Reviews & Meta-Analysis (Highest)',
      'Randomized Controlled Trials (RCTs)',
      'Cohort & Case-Control Observational Studies',
      'Case Series, Case Reports & Expert Opinion (Base)',
    ],
    howToDrawTipEn:
      'Draw a 4-tier triangle pyramid with Systematic Reviews/Meta-Analysis at apex and Expert Opinion at base.',
    howToDrawTipHi:
      '4 स्तरों का पिरामिड बनाएं: शीर्ष पर Systematic Review/Meta-Analysis और आधार पर Expert Opinion।',
    diagramMarksNote: '+3 Marks Pyramid in 15M',
  },
  s8_po2_s1: {
    titleEn: 'Cobb Angle Measurement & Scoliosis Thresholds',
    titleHi: 'कॉब एंगल (Cobb Angle) मापन एवं स्कोलियोसिस सीमा',
    figureTag: 'Fig. • Spine X-Ray Schematic',
    visualType: DiagramVisualType.LEVER_BIOMECHANICS,
    subVariant: 'COBB_ANGLE',
    centerLabel: 'Cobb Angle\n(Scoliosis)',
    primaryLabels: [
      '< 20°: Observation + Schroth PT',
      '20°–40°: TLSO / Boston Brace + PT',
      '> 45°–50°: Surgical Spinal Fusion',
      'End Vertebrae Perpendicular Intersect',
    ],
    howToDrawTipEn:
      'Draw an S-curved spine, draw tangent lines on the most tilted upper & lower vertebrae, drop perpendiculars to mark Cobb Angle.',
    howToDrawTipHi:
      'S-आकार की रीढ़ बनाकर सबसे झुके ऊपर-नीचे कशेरुकाओं से लंब रेखाएँ खींचकर कॉब कोण दिखाएं।',
    diagramMarksNote: '+2 Marks Clinical Sketch',
  },
  s8_sp2_vs1: {
    titleEn: 'Female Athlete Triad (RED-S Core)',
    titleHi: 'फ़ीमेल एथलीट ट्रायड के 3 घटक',
    figureTag: 'Fig. • Sports Medicine Triad',
    visualType: DiagramVisualType.TRIAD_CYCLE,
    centerLabel: 'Female Athlete\nTriad',
    primaryLabels: [
      'Low Energy Availability\n(± Disordered Eating)',
      'Menstrual Dysfunction\n(Amenorrhea)',
      'Low Bone Mineral\nDensity (Stress Fx)',
    ],
    howToDrawTipEn:
      'Draw a triangle connecting Energy Availability ↔ Menstrual Function ↔ Bone Mineral Density.',
    howToDrawTipHi:
      'त्रिकोण के तीन कोनों पर Low Energy, Amenorrhea और Low Bone Density को तीरों से जोड़ें।',
    diagramMarksNote: 'Guaranteed 2/2 Triad',
  },
  s8_sp2_l1: {
    titleEn: '6-Step Graduated Return-to-Play (RTP) After Concussion',
    titleHi: 'कन्कशन के बाद 6-चरणीय Return-to-Play प्रोटोकॉल',
    figureTag: 'Fig. • 15M Sports Protocol Flowchart',
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: [
      'Step 1–2: Relative Rest (24–48h) → Light Aerobic (≤70% HRmax)',
      'Step 3: Sport-Specific Drills (Skating/Running, NO Head Impact)',
      'Step 4: Non-Contact Training & Progressive Resistance',
      'Step 5–6: Full-Contact Practice (MD Clearance) → Full Game Play',
    ],
    howToDrawTipEn:
      "Draw ascending steps with 'Min 24 hrs per step — If symptoms return, drop back 1 step'.",
    howToDrawTipHi:
      'चढ़ते क्रम के 6 चरण लिखें और नोट दें: प्रति चरण न्यूनतम 24 घंटे, लक्षण लौटने पर 1 चरण पीछे।',
    diagramMarksNote: '+3 Marks Flowchart in 15M',
  },
};

function summarizeShort(text: string, maxLen = 58): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length <= maxLen ? clean : `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function cleanTitle(q: string): string {
  const stripped = q
    .replace(
      /^(Define|Describe|Explain|Discuss|Outline|State|List|Name|Classify|What is|What are|Formulate|Design|Detail|Expand|Match|How do|How does)\s+/i,
      ''
    )
    .replace(/[.?:]+$/, '');
  return stripped.length <= 42 ? stripped : `${stripped.slice(0, 40).trimEnd()}…`;
}

function extractFlowSteps(question: QuestionItem, maxCount: number): string[] {
  if (question.sections.length > 0) {
    return question.sections.slice(0, maxCount).map((sec, idx) => {
      const cleanH = sec.heading.replace(/^\d+\.\s*/, '').trim();
      const firstPt = sec.points[0] ? summarizeShort(sec.points[0]) : '';
      return firstPt ? `${idx + 1}. ${cleanH}: ${firstPt}` : `${idx + 1}. ${cleanH}`;
    });
  }
  const sentences = question.summaryAnswer
    .split(/\n|\.\s+|;\s+/)
    .map((s) => s.trim().replace(/\.$/, ''))
    .filter((s) => s.length > 6);
  if (sentences.length >= 2) {
    return sentences.slice(0, maxCount).map((s, idx) => `${idx + 1}. ${summarizeShort(s)}`);
  }
  return [
    `1. Core Concept: ${summarizeShort(question.summaryAnswer)}`,
    `2. Key Clinical Application in ${question.subjectName.split('–')[0].trim()}`,
    `3. Exam Recall: ${summarizeShort(question.examTip || 'Underline key medical terms')}`,
  ];
}

function extractNodes(question: QuestionItem, count: number): string[] {
  const raw =
    question.sections.length > 0
      ? question.sections.map((s) => s.heading.replace(/^\d+\.\s*/, '').trim())
      : question.summaryAnswer
          .split(/\n|;|\(1\)|\(2\)|\(3\)|\.\s+/)
          .map((s) => s.trim().replace(/\.$/, ''))
          .filter((s) => s.length > 5);
  const padded = raw.slice(0, count).map((s) => summarizeShort(s, 34));
  while (padded.length < count) {
    padded.push(`Clinical Factor ${padded.length + 1}`);
  }
  return padded;
}

function buildTopicAwareDiagram(question: QuestionItem): ExamDiagramSpec {
  const qLower = question.question.toLowerCase();
  const marksNote =
    question.type === QuestionType.VERY_SHORT
      ? '+0.5–1M Edge in 2M Answer'
      : question.type === QuestionType.SHORT
        ? '+1.5 Marks Value in 5M'
        : '+3 Marks Value in Long Answer';
  const figTag =
    question.type === QuestionType.VERY_SHORT
      ? 'Fig. • Quick 2M Exam Sketch'
      : question.type === QuestionType.SHORT
        ? 'Fig. • ABVMU 5M Schematic'
        : 'Fig. • ABVMU 15M Exam Diagram';

  if (qLower.includes('differentiate') || qLower.includes('compare') || qLower.includes(' vs ')) {
    const leftItems: string[] = [];
    const rightItems: string[] = [];
    if (question.sections.length >= 2) {
      leftItems.push(question.sections[0].heading.replace(/^\d+\.\s*/, '').slice(0, 30));
      leftItems.push(...question.sections[0].points.slice(0, 3).map((p) => summarizeShort(p)));
      rightItems.push(question.sections[1].heading.replace(/^\d+\.\s*/, '').slice(0, 30));
      rightItems.push(...question.sections[1].points.slice(0, 3).map((p) => summarizeShort(p)));
    } else {
      const parts = question.summaryAnswer
        .split(/[;.]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 8);
      leftItems.push('Aspect A', ...parts.slice(0, 2).map((p) => summarizeShort(p)));
      rightItems.push('Aspect B', ...parts.slice(2, 4).map((p) => summarizeShort(p)));
      if (rightItems.length === 1) rightItems.push('Compare mechanism & PT relevance');
    }
    return {
      titleEn: `${cleanTitle(question.question)} – Comparison Matrix`,
      titleHi: `${question.subjectName} – तुलनात्मक आरेख`,
      figureTag: figTag,
      visualType: DiagramVisualType.COMPARISON_SPLIT,
      primaryLabels: leftItems,
      secondaryLabels: rightItems,
      howToDrawTipEn:
        'Draw a neat 2-column comparison box with underlined headings so the examiner spots differences instantly.',
      howToDrawTipHi: 'दो स्पष्ट कॉलम की तालिका बनाकर मुख्य अंतर रेखांकित करें।',
      diagramMarksNote: marksNote,
    };
  }

  if (
    qLower.includes('triad') ||
    qLower.includes('three ') ||
    qLower.includes('cycle') ||
    qLower.includes('feedback')
  ) {
    return {
      titleEn: `${cleanTitle(question.question)} – Schematic Cycle`,
      titleHi: `${question.subjectName} – त्रिकोणीय / चक्रीय आरेख`,
      figureTag: figTag,
      visualType: DiagramVisualType.TRIAD_CYCLE,
      centerLabel: question.subjectName.split('–')[0].trim().slice(0, 18),
      primaryLabels: extractNodes(question, 3),
      howToDrawTipEn:
        'Draw 3 connected boxes in a triangle/cycle with directional arrows and concise medical labels.',
      howToDrawTipHi: 'तीन मुख्य घटकों को त्रिकोण/चक्र में तीरों से जोड़कर नामांकित करें।',
      diagramMarksNote: marksNote,
    };
  }

  if (
    qLower.includes('gait') ||
    qLower.includes('crutch') ||
    qLower.includes('6mwt') ||
    qLower.includes('walk')
  ) {
    return {
      titleEn: `${cleanTitle(question.question)} – Gait & Phase Schematic`,
      titleHi: 'चाल (Gait) एवं चरण आरेख',
      figureTag: figTag,
      visualType: DiagramVisualType.GAIT_CYCLE,
      centerLabel: 'Stance 60% | Swing 40%',
      primaryLabels: ['IC', 'LR', 'MSt', 'TSt', 'PSw'],
      secondaryLabels: ['ISw', 'MSw', 'TSw'],
      howToDrawTipEn:
        'Draw the Stance (60%) & Swing (40%) bar and mark where the gait deviation or assistive device acts.',
      howToDrawTipHi: '60% Stance व 40% Swing पट्टी बनाकर संबंधित चाल चरण को चिह्नित करें।',
      diagramMarksNote: marksNote,
    };
  }

  if (
    qLower.includes('iontophoresis') ||
    qLower.includes('cryotherapy') ||
    qLower.includes('tens') ||
    qLower.includes('diathermy')
  ) {
    return {
      titleEn: `${cleanTitle(question.question)} – Modality Schematic`,
      titleHi: 'इलेक्ट्रोथेरेपी / मोडैलिटी आरेख',
      figureTag: figTag,
      visualType: DiagramVisualType.ELECTROTHERAPY_MODALITY,
      subVariant: 'GENERIC_MODALITY',
      centerLabel: 'Therapeutic\nDose & Field',
      primaryLabels: extractNodes(question, 3),
      howToDrawTipEn:
        'Sketch electrode/applicator placement on skin with current/thermal flow arrows and label polarity/depth.',
      howToDrawTipHi:
        'त्वचा पर इलेक्ट्रोड/उपकरण की स्थिति व ऊर्जा प्रवाह के तीर बनाकर नामांकित करें।',
      diagramMarksNote: marksNote,
    };
  }

  if (
    qLower.includes('scale') ||
    qLower.includes('grade') ||
    qLower.includes('score') ||
    qLower.includes('glasgow') ||
    qLower.includes('ashworth') ||
    qLower.includes('t-score') ||
    qLower.includes('hierarchy')
  ) {
    return {
      titleEn: `${cleanTitle(question.question)} – Clinical Grading Schematic`,
      titleHi: 'क्लिनिकल ग्रेडिंग / स्केल आरेख',
      figureTag: figTag,
      visualType: DiagramVisualType.PYRAMID_HIERARCHY,
      primaryLabels: extractFlowSteps(question, 4),
      howToDrawTipEn:
        'Draw a stepped grading ladder/pyramid from mild/base to severe/top with exact cut-off numbers.',
      howToDrawTipHi: 'न्यूनतम से अधिकतम ग्रेड/स्कोर को स्तरबद्ध पिरामिड या तालिका में लिखें।',
      diagramMarksNote: marksNote,
    };
  }

  return {
    titleEn: `${cleanTitle(question.question)} – Exam Flowchart`,
    titleHi: `${question.subjectName} – परीक्षा फ्लोचार्ट`,
    figureTag: figTag,
    visualType: DiagramVisualType.FLOWCHART_STEPS,
    primaryLabels: extractFlowSteps(question, 4),
    howToDrawTipEn:
      'Draw this clean top-to-bottom flowchart with arrows in the margin or center — examiners award quick marks for visual flow!',
    howToDrawTipHi:
      'उत्तर पुस्तिका में ऊपर से नीचे तीर वाला यह स्पष्ट फ्लोचार्ट बनाएं — इससे अतिरिक्त अंक मिलते हैं।',
    diagramMarksNote: marksNote,
  };
}

export function getExamDiagram(question: QuestionItem): ExamDiagramSpec {
  return curatedDiagrams[question.id] ?? buildTopicAwareDiagram(question);
}
