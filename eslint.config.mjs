import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // 基本設定
  {
    ignores: [
      '**/coverage',
      '.vscode/**',
      'test-results/**',
      'playwright-report/**',
    ],
    rules: {
      'no-unused-vars': 'error',
      'no-extra-parens': 'off',
      'no-multi-spaces': 2,
      '@stylistic/comma-dangle': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/no-multiple-template-root': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },
  // E2Eテスト用の設定
  {
    files: ['tests/e2e/**/*.ts', 'tests/e2e/**/*.js'],
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
)
