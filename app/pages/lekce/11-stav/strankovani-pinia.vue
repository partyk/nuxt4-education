<script setup lang="ts">
import Lekce11Pager from '~/components/lekce11/Pager.vue';
import {useLekce11ProductsStore} from '~/stores/lekce11/useLekce11ProductsStore';

/** všichni, kdo zavolají tuhle funkci, dostanou tentýž store */
const store = useLekce11ProductsStore();
const route = useRoute();
/** stránka, kterou chceme podle URL; store.page je ta, kterou už máme načtenou */
const wanted = computed(() => Number(route.query.page) || 1);

/** useAsyncData: po F5 načte jen server, prohlížeč dostane store v payloadu */
await useAsyncData('lekce11-products', async (_nuxtApp, {signal}) => {
    await store.load(wanted.value, signal);
    return true; // data jsou ve storu, handler jen nesmí vrátit undefined
}, {watch: [wanted]});
</script>

<template>
    <main>
        <h1>Stránkování: Pinia</h1>
        <!-- store v šabloně bez .value: refy v něm se rozbalí samy -->
        <p>Vybráno: {{ store.selectedCount }} ({{ store.selected.join(', ') || 'nic' }})</p>
        <ul>
            <li v-for="item in store.items" :key="item.id">
                <label>
                    <input
                            type="checkbox"
                            :checked="store.selected.includes(item.id)"
                            @change="store.toggle(item.id)"
                    >
                    {{ item.name }}
                </label>
            </li>
        </ul>
        <!-- čísla bere ze storu, ne z URL: zvýrazní se až po načtení -->
        <Lekce11Pager :page="store.page" :pages="store.pages"/>

        <p>
            <NuxtLink to="/lekce/11-stav/strankovani">Totéž bez storu</NuxtLink>
            |
            <NuxtLink to="/lekce/11-stav">Zpět</NuxtLink>
        </p>
    </main>
</template>
