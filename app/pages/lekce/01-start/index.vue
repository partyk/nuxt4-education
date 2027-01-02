<script setup lang="ts">
/** Tenhle řádek uvidíš v terminálu i v konzoli prohlížeče */
console.log('[page] setup běží na', import.meta.server ? 'serveru' : 'klientu');

/** useFetch: data pro vykreslení; stáhne je server a prohlížeč je dostane v payloadu */
const {data} = await useFetch('/api/lekce/01-start/info');
/** obyčejný ref: stav jen této stránky, po odchodu zmizí */
const kliknuti = ref(0);
</script>

<template>
    <main>
        <h1>01 Struktura projektu</h1>
        <!-- pozdrav() je ze shared/utils, bez importu -->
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
