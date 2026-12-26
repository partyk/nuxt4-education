// @ts-check
import partyk from 'eslint-config-standart-partyk';
import partykVue from 'eslint-config-standart-partyk/vue';
import withNuxt from './.nuxt/eslint.config.mjs';

// pořadí: Nuxt (parsery, TypeScript, Vue) → vlastní styl → výjimky pro TS
export default withNuxt(
    ...partyk,
    ...partykVue,
    {
        name: 'projekt/typescript',
        files: ['**/*.{ts,mts,vue}'],
        rules: {
            // auto-imports (ref, useFetch…) by hlásil jako nedefinované; neznámá jména hlídá TypeScript
            'no-undef': 'off',
            // JS verze nerozumí typům, nahrazují je verze z typescript-eslint
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': ['error', {args: 'none', caughtErrors: 'none', ignoreRestSiblings: true}],
            'no-redeclare': 'off',
            'no-use-before-define': 'off',
            'no-useless-constructor': 'off',
            'no-dupe-class-members': 'off',
        },
    },
);
