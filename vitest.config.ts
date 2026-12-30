import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Prints a line for every test, not only for every file.
    reporters: ['verbose'],
    include: ['{apps,packages}/*/src/**/*.test.ts'],
  },
});
