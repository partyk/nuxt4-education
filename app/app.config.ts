/**
 * CO: nastavení aplikace, které smí vidět prohlížeč; čte se přes useAppConfig()
 * PROČ ne runtimeConfig: nejde o tajemství ani o hodnotu z .env, zabalí se do buildu
 */
export default defineAppConfig({
    title: 'Nuxt 4 lekce',
});
