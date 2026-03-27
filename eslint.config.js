const js = require('@eslint/js');

module.exports = [
    js.configs.recommended,
    {
        rules: {
            'no-console': 'off',
            'no-unused-vars': 'warn',
            'eqeqeq': 'error',
            'no-var': 'error',
        }
    }
];
