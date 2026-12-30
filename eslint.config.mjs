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
    {
        name: 'projekt/vue',
        files: ['**/*.vue'],
        rules: {
            // povolí dlouhé i zkrácené zápisy: v-on: i @, v-bind: i :, v-slot: i #
            'vue/v-on-style': 'off',
            'vue/v-bind-style': 'off',
            'vue/v-slot-style': 'off',
        },
    },
    {
        name: 'projekt/stav-mimo-funkci',
        // jen .ts soubory: ve .vue je horní úroveň <script setup> uvnitř komponenty
        files: ['app/{composables,utils}/**/*.ts', 'shared/**/*.ts', 'server/utils/**/*.ts'],
        rules: {
            'no-restricted-syntax': ['error',
                {
                    selector: ':matches(Program, Program > ExportNamedDeclaration) > VariableDeclaration > VariableDeclarator > CallExpression.init[callee.name=/^(ref|shallowRef|reactive|shallowReactive|computed)$/]',
                    message: 'Stav mimo funkci se na serveru sdílí mezi návštěvníky. Přesuň ho dovnitř funkce nebo použij useState.',
                },
                {
                    selector: ':matches(Program, Program > ExportNamedDeclaration) > VariableDeclaration > VariableDeclarator > CallExpression.init[callee.name=/^(useState|useCookie|useRuntimeConfig|useNuxtApp)$/]',
                    message: 'Nuxt composable mimo funkci nemá kontext aplikace. Zavolej ho uvnitř funkce.',
                },
                {
                    selector: ':matches(Program, Program > ExportNamedDeclaration) > VariableDeclaration[kind!="const"]',
                    message: 'Proměnná mimo funkci, do které jde zapisovat, se na serveru sdílí mezi návštěvníky.',
                },
            ],
        },
    },
);
