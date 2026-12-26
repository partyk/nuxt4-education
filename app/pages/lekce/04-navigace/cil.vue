<script setup lang="ts">
const route = useRoute();
</script>

<template>
    <main>
        <h1>Cíl</h1>
        <p>q = {{ route.query.q ?? 'nic' }}</p>
        <NuxtLink to="/lekce/04-navigace">Zpět</NuxtLink>
    </main>
</template>
