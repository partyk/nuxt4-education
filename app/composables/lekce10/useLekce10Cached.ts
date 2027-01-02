// vlastní useFetch s cache, která přežije odchod ze stránky (F5 ne)
export const useLekce10Cached = createUseFetch({
    getCachedData(key, nuxtApp, ctx) {
        // refresh() a refreshNuxtData() chtějí čerstvá data
        if (ctx.cause === 'refresh:manual' || ctx.cause === 'refresh:hook') {
            return undefined;
        }

        return nuxtApp.payload.data[key] ?? nuxtApp.static.data[key];
    },
});
