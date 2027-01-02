<script setup lang="ts">
import CurrencySwitch from '~/components/lekce11/CurrencySwitch.vue';

useHead({
    title: 'Lesson 11 - úkol',
});

// 1. composable app/composables/lekce11/useLekce11Currency.ts: měna 'CZK' nebo 'EUR',
//    po F5 zůstane (platnost 1 rok) a server ji vykreslí rovnou správně
const {currency} = useLekce11Currency();
// 2. komponenta app/components/lekce11/CurrencySwitch.vue se dvěma tlačítky;
//    tady na stránce vypiš cenu 250 Kč ve zvolené měně (1 EUR = 25 Kč), bez props a emit
// 3. pomocí callOnce ulož do useState čas prvního vykreslení a vypiš ho;
//    po přechodu pryč a zpět se nesmí změnit
</script>

<template>
    <main>
        <h1>Úkol</h1>
        <p>
            {{currency}}
        </p>
        <CurrencySwitch v-bind:price="10"/>
        <p><NuxtLink to="/lekce/11-stav">Zpět</NuxtLink></p>
    </main>
</template>
