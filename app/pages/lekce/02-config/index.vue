<script setup lang="ts">
/** useHead: <title> této stránky přebije výchozí z nuxt.config */
useHead({title: 'Nuxt 4 lekce 2'});
/** dvě volání = dva nezávislé stavy; useCounter je auto-importovaný */
const counter = useCounter();
const {count, increment} = useCounter(10);
</script>

<template>
    <main>
        <h1>02 Konfigurace a auto-imports</h1>

        <!-- PAST: ref schovaný v objektu se v šabloně sám nerozbalí -->
        <p>
            Špatně:
            <!-- @vue-expect-error záměrná past -->
            {{ counter.count  + 1 }}
        </p>
        <!-- proměnná na nejvyšší úrovni se rozbalí -->
        <p>Správně: {{ count + 1 }}</p>

        <button @click="increment">count = {{ count }}</button>
        <p>
            <NuxtLink :to="`${$route.path}/ukol`">Úkol</NuxtLink>
        </p>
        <p>
            <NuxtLink to="/">Zpět na rozcestník</NuxtLink>
        </p>
    </main>
</template>
