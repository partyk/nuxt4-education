<script setup lang="ts">
import {useLekce11Cart} from '~/composables/lekce11/useLekce11Cart';

/** PAST 1: ref se na serveru a v prohlížeči spočítá zvlášť, useState se přenese v payloadu */
const fromRef = ref(Math.round(Math.random() * 1000));
const fromState = useState('lekce11-random', () => Math.round(Math.random() * 1000));

/** PAST 2: výchozí hodnota stavu je sdílená konstanta (viz composable) */
const cart = useLekce11Cart();
const route = useRoute();

if (import.meta.server && typeof route.query.add === 'string') {
    cart.value.items.push(route.query.add);
}
</script>

<template>
    <main>
        <h1>Past 1: ref × useState</h1>
        <p>ref: {{ fromRef }}</p>
        <p>useState: {{ fromState }}</p>

        <h1>Past 2: cizí košík</h1>
        <p>V košíku: {{ cart.items.join(', ') || 'nic' }}</p>

        <p><NuxtLink to="/lekce/11-stav">Zpět</NuxtLink></p>
    </main>
</template>
