module.exports = {
  root: true,
  env: { browser: true, es2020: true, node },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', '--jsx', '.jsx'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: {
    react: { version: '18.2', }

  },
  plugins: ['react-refresh'],
  rules: {
    // Prevent nested <p> and <a> tags
    'react/no-nested-children': 'warn', // Custom rule for nested tags (you may need to implement this if not available)
    'react/jsx-no-duplicate-props': 'warn',
    'react/jsx-no-comment-textnodes': 'warn',
    'react/no-unescaped-entities': 'warn',
    // Additional rules you might find helpful
    'react/jsx-no-literals': [
      'error',
      {
        noStrings: true,
        ignoreProps: true,
      },
    ],

    
    'react-refresh/only-export-components': [
      'warn',
      "eslint-disable no-unused-vars",
      { allowConstantExport: true },
    ],
  },
}
