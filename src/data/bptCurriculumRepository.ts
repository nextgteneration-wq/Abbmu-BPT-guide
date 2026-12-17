import rawSemestersData from './rawSemesters.json';
import { BptSemester, BptSubject, QuestionItem, QuestionType } from '../model/bptModels';
import { enrichSemesters, RawSemester } from './bptTopicQuestionBankGenerator';
import { getHindiForQuestion } from './bptHindiTranslations';

const semesters: BptSemester[] = enrichSemesters(rawSemestersData as RawSemester[]);
const allSubjects: BptSubject[] = semesters.flatMap((s) => s.subjects);
const allQuestions: QuestionItem[] = allSubjects.flatMap((s) => s.questions);

const semesterByNumber = new Map<number, BptSemester>(semesters.map((s) => [s.number, s]));
const subjectById = new Map<string, BptSubject>(allSubjects.map((s) => [s.id, s]));
const questionById = new Map<string, QuestionItem>(allQuestions.map((q) => [q.id, q]));

export const BptCurriculumRepository = {
  semesters,
  allSubjects,
  allQuestions,

  getSemester(number: number): BptSemester | undefined {
    return semesterByNumber.get(number);
  },

  getSubject(subjectId: string): BptSubject | undefined {
    return subjectById.get(subjectId);
  },

  getQuestion(questionId: string): QuestionItem | undefined {
    return questionById.get(questionId);
  },

  getQuestionsForSubject(subjectId: string, typeFilter?: QuestionType | null): QuestionItem[] {
    const list = subjectById.get(subjectId)?.questions ?? [];
    return typeFilter ? list.filter((q) => q.type === typeFilter) : list;
  },

  searchQuestions(
    query: string,
    typeFilter: QuestionType | null = null,
    semesterFilter: number | null = null
  ): QuestionItem[] {
    const trimmed = query.trim().toLowerCase();
    return allQuestions.filter((item) => {
      if (semesterFilter !== null && item.semesterNumber !== semesterFilter) return false;
      if (typeFilter !== null && item.type !== typeFilter) return false;
      if (!trimmed) return true;

      if (
        item.question.toLowerCase().includes(trimmed) ||
        item.summaryAnswer.toLowerCase().includes(trimmed) ||
        item.subjectName.toLowerCase().includes(trimmed) ||
        item.unitTitle.toLowerCase().includes(trimmed) ||
        item.topicName.toLowerCase().includes(trimmed)
      ) {
        return true;
      }

      if (
        item.sections.some(
          (sec) =>
            sec.heading.toLowerCase().includes(trimmed) ||
            sec.points.some((pt) => pt.toLowerCase().includes(trimmed))
        )
      ) {
        return true;
      }

      const hindi = getHindiForQuestion(item.id, item);
      if (
        hindi &&
        (hindi.hindiQuestion.toLowerCase().includes(trimmed) ||
          hindi.hindiAnswer.toLowerCase().includes(trimmed))
      ) {
        return true;
      }
      return false;
    });
  },
};
