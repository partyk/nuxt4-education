<script setup lang="ts">
// Tenhle řádek uvidíš v terminálu i v konzoli prohlížeče
console.log('[page] setup běží na', import.meta.server ? 'serveru' : 'klientu');

const {data} = await useFetch('/api/lekce/01-start/info');
const kliknuti = ref(0);
</script>

<template>
    <main>
        <h1>01 Struktura projektu</h1>
        <p>{{ pozdrav('app/pages') }}</p>
        <p>{{ data?.zprava }}, Node {{ data?.node }}</p>
        <button @click="kliknuti++">Kliknuto {{ kliknuti }}×</button>
        <p>
            <NuxtLink to="/lekce/01-start/ukol">Úkol</NuxtLink>
        </p>
        <p>
            <NuxtLink to="/">Zpět na rozcestník</NuxtLink>
        </p>
    </main>
</template>
