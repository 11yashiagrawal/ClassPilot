import { QUESTION_TYPES } from '@classpilot/core';

export default function HomePage() {
  return (
    <main>
      <h1>ClassPilot</h1>
      <p>
        The website is running. It shares {QUESTION_TYPES.length} question types with the worker.
      </p>
    </main>
  );
}
