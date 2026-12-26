// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},

    // platí pro <head> všech stránek
    app: {
        head: {
            htmlAttrs: {lang: 'cs'},
            title: 'Nuxt 4 lekce',
            meta: [{
                name: 'description',
                content: 'Testovací meta'
            }]
        },
    },
})
