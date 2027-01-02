<script setup lang="ts">
/**
 * PAST: getCachedData ignoruje ctx.cause, takže cache vyhraje i nad refresh()
 * getCachedData rozhoduje, jestli se místo požadavku použijí uložená data
 */
const {data, refresh} = await useFetch('/api/lekce/10-cache/products', {
    key: 'lekce10-broken',
    getCachedData: (key, nuxtApp, ctx) => {
        console.log(ctx);
        // refresh() a refreshNuxtData() chtějí čerstvá data
        // if (ctx.cause === 'refresh:manual' || ctx.cause === 'refresh:hook') {
        //     return undefined;
        // }
        return nuxtApp.payload.data[key];
    },
});
</script>

<template>
    <main>
        <h1>Past: volání č. {{ data?.call }}</h1>
        <button type="button" @click="refresh()">refresh (nic neudělá)</button>
        <p><NuxtLink to="/lekce/10-cache">Zpět</NuxtLink></p>
    </main>
</template>
