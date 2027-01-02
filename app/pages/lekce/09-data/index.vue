<script setup lang="ts">
/** hledaný text, posílá se jako ?q= */
const search = ref('');

/** reaktivní query: změna refu spustí nové načtení */
const {data, status, error, refresh} = await useFetch('/api/lekce/09-data/products', {
    query: {q: search},
    // upraví odpověď dřív, než se uloží do payloadu
    transform: (response) => ({
        ...response,
        items: response.items.map((p) => ({...p, available: p.stock > 0})),
    }),
});

/** lazy: navigace na stránku nečeká, stav hlídáme sami */
const {data: counter, status: counterStatus} = useFetch('/api/lekce/09-data/counter', {
    key: 'lekce09-lazy',
    lazy: true,
});

/** useAsyncData: vlastní funkce, třeba víc požadavků najednou */
const {data: summary} = await useAsyncData('lekce09-summary', async () => {
    const [products, cena] = await Promise.all([
        $fetch('/api/lekce/09-data/products'),
        $fetch('/api/lekce/01-start/cena'),
    ]);

    return {count: products.items.length, price: cena.price};
});

/** $fetch: akce vyvolaná uživatelem */
const clicked = ref<number>();

async function ping() {
    const response = await $fetch('/api/lekce/09-data/counter');
    clicked.value = response.calls;
}
</script>

<template>
    <main>
        <h1>09 Načítání dat</h1>

        <h2>useFetch</h2>
        <!-- useFetch vrací refy: data, status, error a funkci refresh -->
        <input v-model="search" type="search" placeholder="Hledat">
        <button type="button" @click="refresh()">Načíst znovu</button>
        <p>status: {{ status }}</p>
        <p v-if="error">Chyba: {{ error.message }}</p>
        <ul>
            <li v-for="item in data?.items" :key="item.id">
                {{ item.name }}, {{ item.price }} Kč {{ item.available ? '' : '(vyprodáno)' }}
            </li>
        </ul>
        <!-- server vrací Date, do aplikace ale dorazí string -->
        <p>createdAt: {{ data?.createdAt }} ({{ typeof data?.createdAt }})</p>

        <h2>lazy</h2>
        <p>{{ counterStatus === 'pending' ? 'Načítám…' : `Volání č. ${counter?.calls}` }}</p>

        <h2>useAsyncData</h2>
        <p>Produktů: {{ summary?.count }}, cena z jiného endpointu: {{ summary?.price }} Kč</p>

        <h2>$fetch po kliknutí</h2>
        <button type="button" @click="ping">Zavolat server</button>
        <p v-if="clicked">Volání č. {{ clicked }}</p>

        <p>
            <NuxtLink to="/lekce/09-data/rozbita">Past s $fetch v setupu</NuxtLink>
            |
            <NuxtLink to="/lekce/09-data/ukol">Úkol</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
        </p>
    </main>
</template>
