const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
	{
    files: ['src/**/*.js'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				...globals.browser,
			},
		},
	rules: {
      	semi: ['error', 'always'],           // обязательна точка с запятой
      	quotes: ['error', 'single'],         // одинарные кавычки
	  	'no-unused-vars': 'warn',
    }
	},
	 {
    files: ['__test__/**/*.js', 'tests/**/*.js'],
    	languageOptions: {
      	ecmaVersion: 2022,
      	sourceType: 'module',
      	globals: {
        	...globals.jest,
      	},
    },
    rules: {
      'no-undef': 'error', 
    },
  },

  // Исключаем dist/ и node_modules/
  {
    ignores: ['dist/', 'node_modules/', 'coverage/', '*.config.js',]
  }
];
