<script setup lang="ts">
const {visits} = useLekce07Leak();

// jen na serveru: každé načtení stránky přičte jedničku do cookie
if (import.meta.server) {
    visits.value++;
}
</script>

<template>
    <main>
        <h1>07 Počítadlo návštěv</h1>
        <p>Tvoje návštěvy: {{ visits }}</p>

        <p><NuxtLink to="/lekce/07-composables">Zpět</NuxtLink></p>
    </main>
</template>
