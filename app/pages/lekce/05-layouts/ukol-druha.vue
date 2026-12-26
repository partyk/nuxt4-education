<script setup lang="ts">
definePageMeta({
    layout: {
        name: 'ukol',
        props: {
            title: 'Úkol druhý',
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
        <h1>Úkol 2</h1>
    </main>
</template>
