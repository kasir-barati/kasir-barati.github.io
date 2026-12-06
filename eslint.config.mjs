import js from '@eslint/js';
import json from '@eslint/json';
import perfectionist from 'eslint-plugin-perfectionist';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import validHref from './eslint-rules/valid-href.js';

const jsoncFiles = ['tsconfig*.json', '.vscode/*.json'];

export default defineConfig(
    globalIgnores(['dist', 'twin']),
    {
        files: ['**/*.{js,mjs,ts,tsx}'],
        extends: [js.configs.recommended],
    },
    {
        files: ['**/*.{ts,tsx}'],
        extends: [tseslint.configs.recommended],
        rules: {
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_[^_].*$|^_$',
                    varsIgnorePattern: '^_[^_].*$|^_$',
                },
            ],
        },
    },
    {
        files: ['src/**/*.{ts,tsx}'],
        extends: [
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: { globals: globals.browser },
    },
    {
        files: ['**/*.{js,mjs,ts,tsx}'],
        plugins: { perfectionist },
        rules: {
            'perfectionist/sort-named-imports': 'error',
            'perfectionist/sort-exports': 'error',
            'perfectionist/sort-imports': 'error',
            'perfectionist/sort-named-exports': 'error',
            'perfectionist/sort-enums': 'error',
        },
    },
    {
        files: ['*.{js,mjs,ts}', 'eslint-rules/*.js'],
        languageOptions: { globals: globals.node },
    },
    {
        files: ['**/*.json'],
        ignores: jsoncFiles,
        plugins: { json },
        language: 'json/json',
        extends: ['json/recommended'],
    },
    {
        files: jsoncFiles,
        plugins: { json },
        language: 'json/jsonc',
        extends: ['json/recommended'],
    },
    {
        files: ['src/data/{posts,*-flashcards}.json'],
        plugins: { local: { rules: { 'valid-href': validHref } } },
        rules: { 'local/valid-href': 'error' },
    },
);
