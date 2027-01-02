<script setup lang="ts">
/** výchozí chování: po návratu na stránku se načítá znovu */
const {data, status} = await useFetch('/api/lekce/10-cache/products', {key: 'lekce10-products'});

/** stejný endpoint, ale s vlastní cache (musí mít jiný klíč, má jiné volby) */
const {data: cached, refresh} = await useLekce10Cached('/api/lekce/10-cache/products', {key: 'lekce10-cached'});
</script>

<template>
    <main>
        <h1>10 Cache a sdílení dat</h1>

        <h2>Výchozí useFetch: volání č. {{ data?.call }}</h2>
        <p>status: {{ status }}</p>
        <ul>
            <li v-for="item in data?.items" :key="item.id">
                <NuxtLink :to="`/lekce/10-cache/${item.id}`">{{ item.name }}</NuxtLink>, {{ item.stock }} ks
            </li>
        </ul>
        <!-- refreshNuxtData: stáhne data znovu; clearNuxtData: jen je zahodí. Obojí podle klíče, odkudkoli -->
        <button type="button" @click="refreshNuxtData('lekce10-products')">refreshNuxtData</button>
        <button type="button" @click="clearNuxtData('lekce10-products')">clearNuxtData</button>

        <h2>Vlastní cache: volání č. {{ cached?.call }}</h2>
        <button type="button" @click="refresh()">refresh</button>

        <p>
            <NuxtLink to="/lekce/10-cache/rozbita">Past: refresh, který nic nedělá</NuxtLink>
            |
            <NuxtLink to="/lekce/10-cache/ukol">úkol</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
        </p>
    </main>
</template>
