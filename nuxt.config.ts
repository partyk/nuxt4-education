// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    modules: ['@nuxt/eslint'],
    eslint: {
        // lint při každé změně v dev serveru
        checker: {
            // výchozí 'eslint/use-at-your-own-risk' s ESLint 10 nefunguje
            eslintPath: 'eslint',
        },
    },
    // kontrola typů v dev serveru i při buildu (potřebuje balíček vue-tsc)
    typescript: {typeCheck: true},
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},

    // dev server jen pro tento počítač, ne pro celou síť
    devServer: {host: '127.0.0.1'},

    // platí pro <head> všech stránek
    app: {
        head: {
            htmlAttrs: {lang: 'cs'},
            title: 'Nuxt 4 lekce',
            meta: [{
                name: 'description',
                content: 'Testovací meta',
            }],
        },
    },
});
