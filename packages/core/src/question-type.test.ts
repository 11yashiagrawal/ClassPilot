import { describe, expect, it } from 'vitest';
import { QUESTION_TYPES, isQuestionType, markedBy } from './question-type.js';

describe('question types', () => {
  it('leaves written and numerical answers to the teacher', () => {
    const markedByTeacher = QUESTION_TYPES.filter((type) => markedBy(type) === 'TEACHER');

    expect(markedByTeacher).toEqual(['SHORT_ANSWER', 'LONG_ANSWER', 'NUMERICAL']);
  });

  it('accepts a known type', () => {
    expect(isQuestionType('MCQ')).toBe(true);
  });

  it.each(['mcq', 'ESSAY', '', null, 7])('refuses %s', (value) => {
    expect(isQuestionType(value)).toBe(false);
  });
});
