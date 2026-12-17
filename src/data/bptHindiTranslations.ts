import hindiData from './hindiTranslations.json';
import { HindiQuestionContent, QuestionItem } from '../model/bptModels';
import { buildFallbackHindi } from './bptComprehensiveAnswerBuilder';

const byQuestionId: Record<string, HindiQuestionContent> = hindiData as Record<
  string,
  HindiQuestionContent
>;

export function getHindiForQuestion(
  questionId: string,
  fallbackQuestion?: QuestionItem | null
): HindiQuestionContent | null {
  if (byQuestionId[questionId]) {
    return byQuestionId[questionId];
  }
  if (fallbackQuestion) {
    return buildFallbackHindi(fallbackQuestion);
  }
  return null;
}

export function getCuratedHindiById(questionId: string): HindiQuestionContent | null {
  return byQuestionId[questionId] ?? null;
}
