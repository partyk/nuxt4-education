<script setup lang="ts">
</script>
<template>
    <main>
        <!-- CO: ukázky routování. Routy nikde neregistruješ, vznikají ze souborů v pages/ -->
        <h1>03 Routing</h1>
        <ul>
            <li>
                <NuxtLink to="/lekce/03-routing/produkt/1">Produkt 1 (dynamická routa)</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/03-routing/produkt/2?barva=cervena">Produkt 2 s query</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/03-routing/produkt/abc">Neplatné ID (404)</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/03-routing/ucet">Účet (vnořené routy)</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/03-routing/rozbito/detail">Rozbité vnoření</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/03-routing/ukol">Úkol</NuxtLink>
            </li>
        </ul>
        <NuxtLink to="/">Zpět na rozcestník</NuxtLink>
    </main>
</template>
