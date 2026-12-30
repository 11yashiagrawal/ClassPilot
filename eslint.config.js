import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const forbidImports = (group, message) => ({
  'no-restricted-imports': ['error', { patterns: [{ group, message }] }],
});

export default tseslint.config(
  { ignores: ['**/dist/**', '**/.next/**', '**/next-env.d.ts'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } },
  {
    files: ['apps/**'],
    rules: forbidImports(
      ['@classpilot/api', '@classpilot/worker', '@classpilot/web'],
      'Apps never import each other. Move shared code to packages/.',
    ),
  },
  {
    files: ['packages/core/**'],
    rules: forbidImports(
      ['express', '@prisma/*', 'bullmq', 'next', 'react', '@classpilot/*'],
      'core holds plain rules and types, so it must not depend on a framework or database.',
    ),
  },
  {
    files: ['apps/api/**', 'apps/worker/**', 'packages/**'],
    ignores: ['packages/config/src/load-config.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        {
          object: 'process',
          property: 'env',
          message:
            'Use loadConfigOrExit() from @classpilot/config, so every setting is checked at start-up.',
        },
      ],
    },
  },
  prettier,
);
