<script setup lang="ts">
/** CO: přepínaný název obrázku, na kterém je vidět rozdíl */
const nazev = ref('slunce');

/** PAST: cesta poskládaná za běhu, build ji nevidí a soubor do výstupu nepřidá */
const spatne = computed(() => `~/assets/lekce08/${nazev.value}.svg`);

/** OPRAVA: glob vyjmenuje soubory už při buildu */
const obrazky = import.meta.glob<string>('~/assets/lekce08/*.svg', {eager: true, query: '?url', import: 'default'});
const spravne = computed(() => Object.entries(obrazky)
    .find(([cesta]) => cesta.endsWith(`/${nazev.value}.svg`))?.[1]);
</script>

<template>
    <main>
        <h1>Past: dynamická cesta do assets</h1>
        <button type="button" @click="nazev = nazev === 'slunce' ? 'mesic' : 'slunce'">Přepnout</button>

        <p>Špatně: <img :src="spatne" alt="rozbitý obrázek"></p>
        <p>Správně: <img :src="spravne" :alt="nazev"></p>

        <NuxtLink to="/lekce/08-styly">Zpět</NuxtLink>
    </main>
</template>
