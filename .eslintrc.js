module.exports = {
  parser: '@typescript-eslint/parser',
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:lx/normal',
    'prettier'
  ],
  globals: {
    __VERSION__: 'readonly',
    __DEV__: 'readonly'
  },
  plugins: ['@typescript-eslint', 'lx', 'prettier'],
  parserOptions: {
    ecmaVersion: 'esnext',
    sourceType: 'module',
    ecmaFeatures: {
      legacyDecorators: true
    }
  },
  env: {
    browser: true,
    node: true
  },
  rules: {
    'prettier/prettier': ['error'],
    '@typescript-eslint/no-var-requires': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    'no-unused-vars': 'off',
    'no-proto': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/no-empty-function': 'warn',
    'no-redeclare': 'off', // todo...是否考虑打开？目前重载时会冲突
    'no-new-func': 'off',
    // '@typescript-eslint/no-empty-function': 'warn'
    '@typescript-eslint/ban-types': 'off',
    'node/no-callback-literal': 'off'
  }
};
