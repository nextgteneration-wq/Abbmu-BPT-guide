import { QuestionType } from '../model/bptModels';

export interface SamplePaperQuestion {
  numberLabel: string;
  questionEn: string;
  questionHi: string;
  marks: number;
  linkedQuestionId?: string | null;
}

export interface SamplePaperSection {
  sectionTitleEn: string;
  sectionTitleHi: string;
  instructionEn: string;
  instructionHi: string;
  type: QuestionType;
  totalSectionMarks: number;
  questions: SamplePaperQuestion[];
}

export interface SamplePaper {
  id: string;
  semesterNumber: number;
  semesterRoman: string;
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  academicYear: string;
  paperTitle: string;
  maxMarks: number;
  durationHours: number;
  sections: SamplePaperSection[];
  totalQuestionCount: number;
}
