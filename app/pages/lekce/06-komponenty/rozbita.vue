<script setup lang="ts">
/** ZÁMĚRNÁ CHYBA: server nemá window, takže vykreslí jiný text než prohlížeč */
const sirka = import.meta.client ? window.innerWidth : 0;
</script>

<template>
    <main>
        <h1>06 Past: hydration mismatch</h1>
        <!-- sleduj konzoli: Vue ohlásí, že HTML ze serveru nesedí s prohlížečem -->
        <p>Šířka okna: {{ sirka }} px</p>

        <p><NuxtLink to="/lekce/06-komponenty">Zpět</NuxtLink></p>
    </main>
</template>
