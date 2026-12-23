import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default [
  ...tseslint.configs.recommended,
  playwright.configs['flat/recommended'],
  {
    files: ['**/*.ts', '**/*.js'],
    // Without it typescript-eslint sees both this directory and the workspace
    // root as candidates when one run lints src and e2e/src, and fails to parse.
    languageOptions: {
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    // Override or add rules here
    rules: {},
  },
];
