<script setup lang="ts">
const id = ref<number, string>(1);
const {data} = await useFetch('/api/lekce/01-start/products');

const handleSubmit = async () => {
    await navigateTo({
        name: 'lekce-03-routing-produkt-id',
        params: {
            id: id.value,
        },
    });
};
</script>
<template>
    <div>
        <NuxtLink to="/lekce/04-navigace/">Zpět na rozcestník</NuxtLink>
        <h1>
            Úkol
        </h1>
        <ul>
            <li>
                <NuxtLink to="/lekce/04-navigace/ukol" exact-active-class="active">
                    Produkty
                </NuxtLink>
            </li>
            <li v-for="(item, index) in data" :key="index">
                <NuxtLink
                        :to="{
                            name: 'lekce-03-routing-produkt-id',
                            params: {
                                id: item.id,
                            },
                        }">
                    Produkt {{item.name}} cena {{formatPrice(item.price)}}
                </NuxtLink>
            </li>
        </ul>
        <form @submit.prevent="handleSubmit">
            <input v-model="id" type="number">
            <button>Odeslat</button>
        </form>
    </div>
</template>

<style lang="css" scoped>
.active {
    color: red;
}
</style>
