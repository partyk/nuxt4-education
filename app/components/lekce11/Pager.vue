<script setup lang="ts">
/**
 * CO: odkazy na stránky, společné pro obě varianty výpisu
 * PROČ props: komponenta neví, odkud čísla jsou (useFetch i store), jen je vykreslí
 */
defineProps<{page: number, pages: number}>();
</script>

<template>
    <!-- NuxtLink vykreslí skutečné <a href>: fungují Zpět, otevření v nové kartě i vyhledávače.
         :to s pouhým query mění jen ?page=, cesta stránky zůstane -->
    <nav>
        <NuxtLink
                v-for="number in pages"
                :key="number"
                :to="{query: {page: number}}"
        >
            <strong v-if="number === page">[{{ number }}]</strong>
            <span v-else>{{ number }}</span>
            {{ ' ' }}
        </NuxtLink>
    </nav>
</template>
