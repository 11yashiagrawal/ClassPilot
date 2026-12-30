import { loadConfigOrExit } from '@classpilot/config';
import { QUESTION_TYPES } from '@classpilot/core';

loadConfigOrExit();

// There is no queue yet, so this prints one line and ends. On day 3 it will wait for jobs.
console.log(`Worker started. It knows ${QUESTION_TYPES.length} question types.`);
