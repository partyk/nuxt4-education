<script setup lang="ts">
/** layout jako objekt: kromě jména se layoutu předají props (title) */
definePageMeta({
    layout: {name: 'lekce', props: {title: 'Titulek druhé stránky'}},
    pageTransition: {name: 'fade', mode: 'out-in'},
});
</script>

<template>
    <main>
        <h1>Druhá stránka</h1>
    </main>
</template>
