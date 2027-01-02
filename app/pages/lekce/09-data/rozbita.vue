<script setup lang="ts">
/** PAST: $fetch v setupu běží na serveru a při hydrataci v prohlížeči znovu */
const spatne = await $fetch('/api/lekce/09-data/counter');

/** OPRAVA: useFetch pošle výsledek ze serveru do prohlížeče v payloadu */
const {data: spravne} = await useFetch('/api/lekce/09-data/counter', {key: 'lekce09-rozbita'});
</script>

<template>
    <main>
        <h1>Past: $fetch v setupu</h1>
        <!-- po F5 se v konzoli liší od HTML ze serveru, useFetch ne -->
        <p>$fetch: volání č. {{ spatne.calls }}</p>
        <p>useFetch: volání č. {{ spravne?.calls }}</p>
        <NuxtLink to="/lekce/09-data">Zpět</NuxtLink>
    </main>
</template>
