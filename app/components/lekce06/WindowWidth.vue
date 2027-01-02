<script setup lang="ts">
/** window smí být přímo v setup jen proto, že komponentu vkládáme do <ClientOnly> */
const sirka = ref(window.innerWidth);
</script>

<template>
    <p>Šířka okna: {{ sirka }} px</p>
</template>
