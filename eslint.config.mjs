export default [
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        console: 'readonly',
        process: 'readonly',
        module: 'readonly',
        require: 'readonly',
      },
    },
    rules: {
      camelcase: 'error',
      'no-console': 'warn',
      'max-lines-per-function': ['warn', 50],
      'no-unused-vars': 'error',
      'no-var': 'error',
      eqeqeq: 'error',
      complexity: ['warn', 10],
    },
  },
];
