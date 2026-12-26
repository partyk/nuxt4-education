<script setup lang="ts">
import {articles} from '#shared/utils/articles.ts';
</script>

<template>
    <div>
        <NuxtLink to="/lekce/03-routing">Zpět</NuxtLink>
        <h1>Úkol</h1>
        <ul>
            <li v-for="(item, index) in articles" :key="index">
                <RouterLink :to="`/lekce/03-routing/ukol/${item}`">
                    Článek {{item}}
                </RouterLink>
            </li>
        </ul>
        <NuxtPage />
    </div>
</template>

<style scoped>

</style>
