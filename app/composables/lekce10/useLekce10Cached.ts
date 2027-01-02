/**
 * vlastní useFetch s cache, která přežije odchod ze stránky (F5 ne)
 * createUseFetch: vyrobí useFetch s přednastavenými volbami, aby se neopakovaly u každého volání
 */
export const useLekce10Cached = createUseFetch({
    getCachedData(key, nuxtApp, ctx) {
        // refresh() a refreshNuxtData() chtějí čerstvá data
        if (ctx.cause === 'refresh:manual' || ctx.cause === 'refresh:hook') {
            return undefined;
        }

        // co vrátí getCachedData, to se použije místo požadavku (undefined = stáhni znovu)
        return nuxtApp.payload.data[key] ?? nuxtApp.static.data[key];
    },
});
