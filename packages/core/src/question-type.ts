/** The only list of question types. Every app imports it from here. */
export const QUESTION_TYPES = [
  'MCQ',
  'MULTI_SELECT',
  'TRUE_FALSE',
  'MATCH',
  'ASSERTION_REASON',
  'FILL_BLANK',
  'SHORT_ANSWER',
  'LONG_ANSWER',
  'NUMERICAL',
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];
export type MarkedBy = 'CODE' | 'TEACHER';

// Record<QuestionType, ...> needs an entry for every type, so adding a type to the
// list above without deciding who marks it stops the build.
const MARKED_BY: Record<QuestionType, MarkedBy> = {
  MCQ: 'CODE',
  MULTI_SELECT: 'CODE',
  TRUE_FALSE: 'CODE',
  MATCH: 'CODE',
  ASSERTION_REASON: 'CODE',
  FILL_BLANK: 'CODE',
  SHORT_ANSWER: 'TEACHER',
  LONG_ANSWER: 'TEACHER',
  NUMERICAL: 'TEACHER',
};

export function markedBy(type: QuestionType): MarkedBy {
  return MARKED_BY[type];
}

/** Checks a value from outside our code, such as a request body or an AI reply. */
export function isQuestionType(value: unknown): value is QuestionType {
  return QUESTION_TYPES.some((type) => type === value);
}
