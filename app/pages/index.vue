<template>
    <main>
        <!-- CO: rozcestník, stránka pro URL / (pages/index.vue). NuxtLink přepíná bez načtení celé stránky -->
        <h1>Lekce Nuxt 4</h1>
        <ul>
            <li><NuxtLink to="/lekce/01-start">01 Založení projektu a struktura</NuxtLink></li>
            <li><NuxtLink to="/lekce/02-config">02 Konfigurace a auto-imports</NuxtLink></li>
            <li><NuxtLink to="/lekce/03-routing">03 Routing</NuxtLink></li>
            <li><NuxtLink to="/lekce/04-navigace">04 NuxtLink a navigateTo</NuxtLink></li>
            <li><NuxtLink to="/lekce/05-layouts">05 Layouts a přechody</NuxtLink></li>
            <li><NuxtLink to="/lekce/06-komponenty">06 Komponenty</NuxtLink></li>
            <li><NuxtLink to="/lekce/07-composables">07 Composables a utils</NuxtLink></li>
            <li><NuxtLink to="/lekce/08-styly">08 Assets a styly</NuxtLink></li>
            <li><NuxtLink to="/lekce/09-data">09 Načítání dat</NuxtLink></li>
            <li><NuxtLink to="/lekce/10-cache">10 Cache a sdílení dat</NuxtLink></li>
            <li><NuxtLink to="/lekce/11-stav">11 Stav</NuxtLink></li>
        </ul>
    </main>
</template>
