<script setup lang="ts">
/**
 * layout: který obal z app/layouts/ použít
 * pageTransition: animace při přechodu; out-in = stará zmizí, pak se ukáže nová
 */
definePageMeta({
    layout: 'lekce',
    pageTransition: {name: 'fade', mode: 'out-in'},
});
</script>

<template>
    <main>
        <h1>05 Layouts: první stránka</h1>
        <!-- text po přechodu zmizí (nová stránka), počítadlo v layoutu zůstane -->
        <input placeholder="napiš něco a přepni stránku">
    </main>
</template>
