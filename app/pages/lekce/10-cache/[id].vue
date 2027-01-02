<script setup lang="ts">
/** CO: detail, který hned ukáže název ze seznamu a popis dotáhne */
const route = useRoute();
const id = Number(route.params.id);

/** data, která už načetl seznam: žádný požadavek, jen pohled do cache */
const {data: list} = useNuxtData<{items: {id: number; name: string}[]}>('lekce10-products');
const preview = computed(() => list.value?.items.find((item) => item.id === id));

/** bez await a s lazy: stránka se ukáže hned a detail se doplní */
const {data: product, error} = useFetch(`/api/lekce/10-cache/products/${id}`, {
    key: `lekce10-product-${id}`,
    lazy: true,
});
</script>

<template>
    <main>
        <h1>{{ product?.name ?? preview?.name ?? 'Načítám…' }}</h1>
        <p v-if="error">Chyba: {{ error.message }}</p>
        <p v-else>{{ product?.description ?? 'Popis se načítá…' }}</p>
        <p><NuxtLink to="/lekce/10-cache">Zpět na seznam</NuxtLink></p>
    </main>
</template>
