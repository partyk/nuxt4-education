<script setup lang="ts">
import Lekce11Pager from '~/components/lekce11/Pager.vue';

/**
 * stav stránkování je v URL, žádný store ani useState
 * useRoute: aktuální adresa, z ní čteme ?page=
 */
const route = useRoute();
/** computed, aby se číslo změnilo spolu s URL (při přechodu mezi stránkami se komponenta nezakládá znovu) */
const page = computed(() => Number(route.query.page) || 1);

/**
 * CO: useFetch načte data pro vykreslení; data = odpověď, status = stav načítání
 * PROČ ne $fetch: po F5 volá endpoint jen server a prohlížeč si data vezme z payloadu
 * computed v query: při změně stránky se data načtou sama
 */
const {data, status} = await useFetch('/api/lekce/11-stav/products', {query: {page}});
</script>

<template>
    <main>
        <h1>Stránkování: useFetch</h1>
        <!-- status je při přechodu na jinou stranu chvíli 'pending' -->
        <p>{{ status === 'pending' ? 'načítám…' : 'načteno' }}</p>
        <ul>
            <!-- data?. proto, že před načtením (nebo po chybě) data nejsou -->
            <li v-for="item in data?.items" :key="item.id">{{ item.name }}</li>
        </ul>
        <Lekce11Pager :page="data?.page ?? 1" :pages="data?.pages ?? 1"/>

        <p>
            <NuxtLink to="/lekce/11-stav/strankovani-pinia">Totéž s Pinia</NuxtLink>
            |
            <NuxtLink to="/lekce/11-stav">Zpět</NuxtLink>
        </p>
    </main>
</template>
