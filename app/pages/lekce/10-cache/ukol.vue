<script setup lang="ts">
useHead({
    title: 'Lesson 10 - úkol',
});

// stáhne seznam a uloží ho do cache pod klíčem; po F5 už na serveru, prohlížeč ho převezme z payloadu
const {data} = await useFetch('/api/lekce/10-cache/products', {key: 'lekce10-products-ukol'});
type Products = {
    call: number;
    items: {
        id: number,
        name: string,
        price: number,
        stock: number,
    }[];
};

// přístup do cache pod stejným klíčem, nic nestahuje; zápis do cache.value změní i data
const {data: cache} = useNuxtData<Products>('lekce10-products-ukol');

// hláška pro uživatele, prázdný řetězec = nic se nezobrazí
const message = ref('');

const handleAdd = async (id: number) => {
    message.value = '';
    const previous = cache.value; // záloha pro bod 3

    if (!previous) {
        return;
    }

    // optimistic update: obrazovka se změní hned, ještě před odpovědí serveru
    // přiřazuje se nový objekt, protože data jsou shallowRef a změnu uvnitř by Vue nevidělo
    cache.value = {
        ...previous, // všechno ostatní zůstane
        // upravený produkt je kopie, aby záloha zůstala beze změny
        items: previous.items.map((item) => item.id === id
            ? {...item, stock: item.stock - 1}
            : item),
    };
    try {
        // akce uživatele, proto $fetch a ne useFetch
        await $fetch(`/api/lekce/10-cache/products/${id}/buy`, {
            method: 'POST',
        });
        // stáhne seznam znovu, ať na obrazovce je skutečný stav ze serveru
        refreshNuxtData('lekce10-products-ukol');
    } catch {
        // server nákup odmítl (409), vrátí se stav před kliknutím
        cache.value = previous;
        message.value = 'Daný produkt chybí!';
    }
};
</script>

<template>
    <div>
        <h1>Úkol</h1>
        <p v-if="message">
            {{ message }}
        </p>
        <ul>
            <li v-for="item in data?.items" :key="item.id">
                <NuxtLink :to="`/lekce/10-cache/${item.id}`">{{ item.name }}</NuxtLink>
                , {{ item.stock }} ks
                <button type="button" v-on:click.prevent="handleAdd(item.id)">
                    Add
                </button>
            </li>
        </ul>
        <NuxtLink to="/lekce/10-cache">
            Zpět
        </NuxtLink>
    </div>
</template>

<style scoped>

</style>
