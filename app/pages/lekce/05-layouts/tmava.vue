<script setup lang="ts">
/** jiný layout: při přechodu se vymění celý obal, nejen stránka */
definePageMeta({
    layout: 'tmavy',
    pageTransition: {name: 'fade', mode: 'out-in'},
});
</script>

<template>
    <main>
        <h1>Stránka v tmavém layoutu</h1>
    </main>
</template>
