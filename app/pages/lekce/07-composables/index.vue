<script setup lang="ts">
/** util jde importovat i explicitně, bez importu by fungoval také */
import {pluralCz} from '~/utils/pluralCz';

/** dvě volání, jeden stav (stejný klíč useState) */
const prvni = useLekce07Clicks();
const druhy = useLekce07Clicks();

/** composable, který si sám hlídá velikost okna (viz useLekce07Width) */
const {width} = useLekce07Width();
</script>

<template>
    <main>
        <h1>07 Composables a utils</h1>

        <h2>Sdílený stav přes useState</h2>
        <button type="button" @click="prvni.add()">Přidat klik</button>
        <p>
            Druhé volání vidí:
            {{ druhy.clicks.value }} {{ pluralCz(druhy.clicks.value, 'klik', 'kliky', 'kliků') }}
        </p>

        <h2>Composable s lifecycle hooky</h2>
        <p>Šířka okna: {{ width ?? 'zjišťuji…' }}</p>

        <p>
            <NuxtLink to="/lekce/07-composables/rozbita">Počítadlo návštěv (opravená past)</NuxtLink>
            |
            <NuxtLink to="/lekce/07-composables/ukol">Úkol 7</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
        </p>
    </main>
</template>
