<script setup lang="ts">
import Lekce11Panel from '~/components/lekce11/Panel.vue';
import {useLekce11Color} from '~/composables/lekce11/useLekce11Color';

/** 1) useState: sdílený stav, přežije přechod mezi stránkami, F5 ho smaže */
const color = useLekce11Color();

/**
 * 2) useCookie: přežije F5 a server ho zná už při SSR
 * null v typu: přiřazením null se cookie smaže
 */
const visits = useCookie<number | null>('lekce11-visits', {
    default: () => 0,
    maxAge: 60 * 60 * 24, // bez maxAge zmizí se zavřením prohlížeče
    sameSite: 'lax',
});

/**
 * 3) callOnce: kód proběhne jednou, ne na serveru a pak znovu v prohlížeči
 * počítadla v useState, aby hodnoty ze serveru přešly do prohlížeče
 */
const setupCount = useState('lekce11-setup', () => 0);
const onceCount = useState('lekce11-once', () => 0);
const navigationCount = useState('lekce11-navigation', () => 0);

/** obyčejný kód v setup: při F5 běží na serveru i v prohlížeči */
console.log('[lekce 11] setup');
if (import.meta.client) {
    setupCount.value++;
}

await callOnce('lekce11-once', () => {
    console.log('[lekce 11] callOnce: jednou za život aplikace');
    onceCount.value++;
});

await callOnce('lekce11-navigation', () => {
    console.log('[lekce 11] callOnce navigation: při každém příchodu na stránku');
    navigationCount.value++;
}, {mode: 'navigation'});
</script>

<template>
    <main>
        <h1>11 Stav</h1>

        <h2>useState</h2>
        <p>Barva ve stránce: {{ color }}</p>
        <!-- komponenta bez props, a přesto ukazuje stejnou barvu -->
        <Lekce11Panel/>
        <!-- clearNuxtState: smaže hodnotu stavu s tímto klíčem -->
        <button type="button" @click="clearNuxtState('lekce11-color')">clearNuxtState</button>

        <h2>useCookie</h2>
        <p>Počet: {{ visits ?? 0 }}</p>
        <button type="button" @click="visits = (visits ?? 0) + 1">+1</button>
        <button type="button" @click="visits = null">smazat cookie</button>

        <h2>callOnce</h2>
        <ul>
            <li>setup v prohlížeči: {{ setupCount }}×</li>
            <li>callOnce: {{ onceCount }}×</li>
            <li>callOnce s mode navigation: {{ navigationCount }}×</li>
        </ul>

        <p>
            <NuxtLink to="/lekce/11-stav/rozbita">Pasti</NuxtLink>
            |
            <NuxtLink to="/lekce/11-stav/strankovani">Stránkování</NuxtLink>
            |
            <NuxtLink to="/lekce/11-stav/strankovani-pinia">Stránkování s Pinia</NuxtLink>
            |
            <NuxtLink to="/lekce/11-stav/ukol">úkol</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
        </p>
    </main>
</template>
