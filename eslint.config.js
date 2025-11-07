import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
    { 
        files: ['**/*.{js,mjs,cjs}'], 
        plugins: { js }, 
        extends: ['js/recommended'], 
        languageOptions: { globals: globals.node },
        rules: {
            'quotes': ['error', 'single'], // obliga a usar comill as siples
            'indent': ['error', 4], // obliga a usar indentacion de 4 espacios
            'semi': ['error', 'always'], // obliga a usar punto y coma
            'linebreak-style': ['error', 'windows'], // obliga a usar saltos de linea de windows (CRLF)
        } 
    },
]);
