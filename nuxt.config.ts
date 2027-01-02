// https://nuxt.com/docs/api/configuration/nuxt-config
import {fileURLToPath} from 'node:url';
import checker from 'vite-plugin-checker';

export default defineNuxtConfig({
    modules: ['@nuxt/eslint', '@pinia/nuxt'],
    // auto-import i z podsložek app/composables/lekceNN/ (výchozí je jen nejvyšší úroveň)
    imports: {dirs: ['~/composables/**']},
    // ESLint ve stejném checkeru jako vue-tsc, hlášky jsou pak i v panelu Problems
    // globální styly, na všech stránkách
    css: ['~/assets/css/main.css'],
    vite: {
        // proměnné a mixiny dostupné v každém SCSS
        css: {preprocessorOptions: {scss: {additionalData: '@use "~/assets/scss/_promenne.scss" as *;\n'}}},
        plugins: [
            checker({
                // Vite má kořen v app/, cesty níž chceme od kořene projektu
                root: fileURLToPath(new URL('.', import.meta.url)),
                eslint: {
                    lintCommand: 'eslint app server shared',
                    watchPath: ['app', 'server', 'shared'],
                },
            }),
        ],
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
