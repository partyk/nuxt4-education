<script setup lang="ts">
/**
 * CO: dynamická routa, [id] je parametr (/produkt/5)
 * definePageMeta: nastavení stránky, které Nuxt čte při buildu
 */
definePageMeta({
    // vrátí false → 404, stránka se vůbec nevykreslí
    validate: route => /^\d+$/.test(String(route.params.id)),
});

/** useRoute: aktuální adresa, params a query */
const route = useRoute();
</script>

<template>
    <main>
        <h1>Produkt {{ route.params.id }}</h1>
        <!-- parametr z URL je vždy text -->
        <p>typeof id: {{ typeof route.params.id }}</p>
        <p>barva z query: {{ route.query.barva ?? 'neuvedena' }}</p>
        <NuxtLink to="/lekce/03-routing">Zpět</NuxtLink>
    </main>
</template>
