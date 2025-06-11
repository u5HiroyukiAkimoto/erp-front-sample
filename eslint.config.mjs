import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  ignores: ['**/coverage', '.vscode/**'],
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
})
