<!-- CO: rodič vnořených rout. Soubor ucet.vue a složka ucet/ se stejným jménem tvoří dvojici -->
<template>
    <main>
        <h1>Účet (rodič)</h1>
        <NuxtLink to="/lekce/03-routing/ucet">Přehled</NuxtLink> |
        <NuxtLink to="/lekce/03-routing/ucet/nastaveni">Nastavení</NuxtLink> |
        <NuxtLink to="/lekce/03-routing">Zpět</NuxtLink>

        <!-- sem se vykreslí potomek z ucet/ -->
        <NuxtPage />
    </main>
</template>
