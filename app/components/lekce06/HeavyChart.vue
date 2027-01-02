<script setup lang="ts">
/**
 * CO: "těžká" komponenta pro ukázku Lazy. PROČ: její kód nemá smysl stahovat, dokud není vidět
 * vypíše se v prohlížeči, až se komponenta opravdu vytvoří
 */
onMounted(() => console.log('Lekce06HeavyChart je v DOM'));

const hodnoty: number[] = [40, 90, 60, 120, 75];
</script>

<template>
    <svg width="200" height="130" role="img" aria-label="Ukázkový graf">
        <rect
                v-for="(hodnota, i) in hodnoty"
                :key="i"
                :x="i * 40"
                :y="130 - hodnota"
                width="30"
                :height="hodnota"
        />
    </svg>
</template>
