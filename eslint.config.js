import prettier from 'eslint-config-prettier';
import js from '@eslint/js';
import { includeIgnoreFile } from '@eslint/compat';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import ts from 'typescript-eslint';
const gitignorePath = fileURLToPath(new URL('./.gitignore', import.meta.url));

export default ts.config(
  includeIgnoreFile(gitignorePath),
  js.configs.recommended,
  ...ts.configs.recommended,
  ...svelte.configs.recommended,
  prettier,
  ...svelte.configs.prettier,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser
      }
    }
  },
  {
    rules: {
      'svelte/block-lang': ['error', { script: 'ts', style: ['postcss', null] }],
      'svelte/button-has-type': 'error',
      'svelte/html-quotes': 'error',
      'svelte/prefer-derived-over-derived-by': 'error',
      'svelte/prefer-style-directive': 'error',
      'svelte/require-optimized-style-attribute': 'error',
      'svelte/spaced-html-comment': 'error',
      'svelte/valid-compile': ['error', { ignoreWarnings: true }]
    }
  },
  {
    files: ['src/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['$lib'],
              message: "$lib は使えません。#lib で参照してください。例: import { THEMES } from '#lib/themes.ts';"
            },
            {
              // group は .gitignore の書き方で先頭の # がコメントになるため、regex で書く
              regex: '^#lib/.*\\.js$',
              message: "#lib は実ファイルの拡張子で書いてください。例: import { THEMES } from '#lib/themes.ts';"
            }
          ]
        }
      ]
    }
  }
);
