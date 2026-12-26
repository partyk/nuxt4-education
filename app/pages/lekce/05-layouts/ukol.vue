<script setup lang="ts">
definePageMeta({
    layout: {
        name: 'ukol',
        props: {
            title: 'Úkol první',
        },
    },
    pageTransition: {
        name: 'slide',
        mode: 'out-in', // default },
    },
});
</script>

<template>
    <main>
        <h1>Úkol 1</h1>
    </main>
</template>
