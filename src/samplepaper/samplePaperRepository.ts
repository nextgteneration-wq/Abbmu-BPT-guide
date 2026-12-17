import { BptCurriculumRepository } from '../data/bptCurriculumRepository';
import { getHindiForQuestion } from '../data/bptHindiTranslations';
import { BptSubject, QuestionType } from '../model/bptModels';
import {
  SamplePaper,
  SamplePaperQuestion,
  SamplePaperSection,
} from './samplePaperModels';

function buildPaperForSubject(
  semesterNumber: number,
  semesterRoman: string,
  academicYear: string,
  subject: BptSubject
): SamplePaper {
  const bankLongs = subject.questions.filter((q) => q.type === QuestionType.LONG);
  const bankShorts = subject.questions.filter((q) => q.type === QuestionType.SHORT);
  const bankVeryShorts = subject.questions.filter((q) => q.type === QuestionType.VERY_SHORT);

  const unitTopics: Array<[string, string]> = subject.units.flatMap((unit) =>
    unit.topics.map((topic): [string, string] => [unit.title, topic])
  );

  // Section A: 3 Long Essay Questions (2 x 15 = 30 Marks)
  const longQuestions: SamplePaperQuestion[] = bankLongs.slice(0, 3).map((q, idx) => ({
    numberLabel: `Q${idx + 1}`,
    questionEn: q.question,
    questionHi: getHindiForQuestion(q.id, q)?.hindiQuestion ?? q.question,
    marks: 15,
    linkedQuestionId: q.id,
  }));

  let topicCursor = 0;
  while (longQuestions.length < 3 && topicCursor < unitTopics.length) {
    const [uTitle, topic] = unitTopics[topicCursor++];
    const num = longQuestions.length + 1;
    longQuestions.push({
      numberLabel: `Q${num}`,
      questionEn: `Discuss in detail about ${topic} (${uTitle}) with clinical significance and physiotherapy relevance.`,
      questionHi: `${topic} (${uTitle}) का क्लिनिकल महत्व एवं फिजियोथेरेपी उपयोगिता सहित विस्तार से वर्णन कीजिए।`,
      marks: 15,
      linkedQuestionId: null,
    });
  }

  // Section B: 6 Short Answer Questions (5 x 5 = 25 Marks)
  const shortQuestions: SamplePaperQuestion[] = bankShorts.slice(0, 6).map((q, idx) => ({
    numberLabel: `Q${idx + 1}`,
    questionEn: q.question,
    questionHi: getHindiForQuestion(q.id, q)?.hindiQuestion ?? q.question,
    marks: 5,
    linkedQuestionId: q.id,
  }));

  const shortTemplates: Array<[(t: string) => string, (t: string) => string]> = [
    [
      (t) => `Write a short note on ${t} with clinical examples.`,
      (t) => `${t} पर क्लिनिकल उदाहरण सहित संक्षिप्त टिप्पणी लिखिए।`,
    ],
    [
      (t) => `Explain the key principles and clinical assessment of ${t}.`,
      (t) => `${t} के प्रमुख सिद्धांत एवं क्लिनिकल मूल्यांकन समझाएँ।`,
    ],
    [
      (t) => `Describe indications, contraindications, and mechanism of ${t}.`,
      (t) => `${t} के संकेत, निषेध एवं कार्यप्रणाली का वर्णन करें।`,
    ],
    [
      (t) => `Classify and outline the management approach for ${t}.`,
      (t) => `${t} का वर्गीकरण और प्रबंधन रूपरेखा लिखें।`,
    ],
  ];

  let shortIdx = 0;
  while (shortQuestions.length < 6 && unitTopics.length > 0) {
    const [, topic] = unitTopics[(topicCursor + shortIdx) % unitTopics.length];
    const [enFn, hiFn] = shortTemplates[shortIdx % shortTemplates.length];
    const num = shortQuestions.length + 1;
    shortQuestions.push({
      numberLabel: `Q${num}`,
      questionEn: enFn(topic),
      questionHi: hiFn(topic),
      marks: 5,
      linkedQuestionId: null,
    });
    shortIdx++;
  }

  // Section C: 10 Very Short Answer Questions (10 x 2 = 20 Marks)
  const veryShortQuestions: SamplePaperQuestion[] = bankVeryShorts.slice(0, 10).map((q, idx) => ({
    numberLabel: `Q${idx + 1}`,
    questionEn: q.question,
    questionHi: getHindiForQuestion(q.id, q)?.hindiQuestion ?? q.question,
    marks: 2,
    linkedQuestionId: q.id,
  }));

  const vsTemplates: Array<[(t: string) => string, (t: string) => string]> = [
    [(t) => `Define ${t} in brief.`, (t) => `${t} की संक्षिप्त परिभाषा लिखिए।`],
    [
      (t) => `Enumerate two key clinical features of ${t}.`,
      (t) => `${t} के दो प्रमुख क्लिनिकल लक्षण लिखिए।`,
    ],
    [
      (t) => `State two important physiotherapy uses of ${t}.`,
      (t) => `${t} के दो प्रमुख फिजियोथेरेपी उपयोग लिखिए।`,
    ],
    [
      (t) => `Write two contraindications or precautions related to ${t}.`,
      (t) => `${t} से संबंधित दो सावधानियाँ या निषेध लिखिए।`,
    ],
    [
      (t) => `Mention the normal value or key classification of ${t}.`,
      (t) => `${t} का सामान्य मान या मुख्य वर्गीकरण लिखिए।`,
    ],
  ];

  let vsIdx = 0;
  while (veryShortQuestions.length < 10 && unitTopics.length > 0) {
    const [, topic] = unitTopics[vsIdx % unitTopics.length];
    const [enFn, hiFn] = vsTemplates[vsIdx % vsTemplates.length];
    const num = veryShortQuestions.length + 1;
    veryShortQuestions.push({
      numberLabel: `Q${num}`,
      questionEn: enFn(topic),
      questionHi: hiFn(topic),
      marks: 2,
      linkedQuestionId: null,
    });
    vsIdx++;
  }

  const sections: SamplePaperSection[] = [
    {
      sectionTitleEn: 'Section A — Long Essay Questions',
      sectionTitleHi: 'खंड अ — दीर्घ उत्तरीय प्रश्न',
      instructionEn:
        'Attempt any TWO questions. Draw neat labeled diagrams wherever necessary. (2 × 15 = 30 Marks)',
      instructionHi:
        'किन्हीं दो प्रश्नों के उत्तर लिखिए। जहाँ आवश्यक हो स्वच्छ नामांकित चित्र बनाएँ। (2 × 15 = 30 अंक)',
      type: QuestionType.LONG,
      totalSectionMarks: 30,
      questions: longQuestions,
    },
    {
      sectionTitleEn: 'Section B — Short Answer Questions',
      sectionTitleHi: 'खंड ब — लघु उत्तरीय प्रश्न',
      instructionEn:
        'Attempt any FIVE questions. Answer concisely in structured bullet points. (5 × 5 = 25 Marks)',
      instructionHi:
        'किन्हीं पाँच प्रश्नों के संक्षिप्त व बिंदुवार उत्तर लिखिए। (5 × 5 = 25 अंक)',
      type: QuestionType.SHORT,
      totalSectionMarks: 25,
      questions: shortQuestions,
    },
    {
      sectionTitleEn: 'Section C — Very Short Answer Questions',
      sectionTitleHi: 'खंड स — अति लघु उत्तरीय प्रश्न',
      instructionEn:
        'Attempt ALL TEN questions. Answer in 2–4 crisp lines each. (10 × 2 = 20 Marks)',
      instructionHi:
        'सभी दस प्रश्नों के उत्तर 2–4 संक्षिप्त पंक्तियों में लिखिए। (10 × 2 = 20 अंक)',
      type: QuestionType.VERY_SHORT,
      totalSectionMarks: 20,
      questions: veryShortQuestions,
    },
  ];

  return {
    id: `paper_${subject.id}`,
    semesterNumber,
    semesterRoman,
    subjectId: subject.id,
    subjectCode: subject.code,
    subjectName: subject.name,
    academicYear,
    paperTitle: `${subject.code} • Model Question Paper`,
    maxMarks: 75,
    durationHours: 3,
    sections,
    totalQuestionCount: sections.reduce((sum, s) => sum + s.questions.length, 0),
  };
}

const allPapers: SamplePaper[] = BptCurriculumRepository.semesters.flatMap((semester) =>
  semester.subjects.map((subject) =>
    buildPaperForSubject(
      semester.number,
      semester.roman,
      semester.academicYear,
      subject
    )
  )
);

const paperById = new Map<string, SamplePaper>(allPapers.map((p) => [p.id, p]));
const paperBySubjectId = new Map<string, SamplePaper>(allPapers.map((p) => [p.subjectId, p]));

export const SamplePaperRepository = {
  allPapers,
  getPaperById(paperId: string): SamplePaper | undefined {
    return paperById.get(paperId);
  },
  getPaperForSubject(subjectId: string): SamplePaper | undefined {
    return paperBySubjectId.get(subjectId);
  },
  getPapersForSemester(semesterNumber: number): SamplePaper[] {
    return allPapers.filter((p) => p.semesterNumber === semesterNumber);
  },
};
