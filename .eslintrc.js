module.exports = {
  parser: '@typescript-eslint/parser',
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:lx/normal',
    'prettier'
  ],
  ignorePatterns: ['node_nodules/'],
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
    'no-redeclare': 'off',
    'no-new-func': 'off',
    // '@typescript-eslint/no-empty-function': 'warn'
    '@typescript-eslint/ban-types': 'off',
    'node/no-callback-literal': 'off',
    'prefer-spread': 'off', // fn.apply
    'no-useless-call': 'off' // fn.apply
  }
};
