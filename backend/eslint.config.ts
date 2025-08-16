import tseslint from 'typescript-eslint'

import baseConfig from '../eslint.config'

export default tseslint.config(
  {
    extends: [...baseConfig],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
)
