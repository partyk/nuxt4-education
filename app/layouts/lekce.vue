<script setup lang="ts">
/**
 * CO: layout, společný obal stránek (jako @layout.latte). Stránka si ho vybere v definePageMeta
 * stav layoutu přežije přechod mezi stránkami se stejným layoutem
 */
const kliknuti = ref(0);

const props = defineProps<{title?: string}>();
/** useAppConfig: hodnoty z app/app.config.ts */
const appConfig = useAppConfig();

/** computed: layout se mezi stránkami nevytváří znovu, hodnota se musí umět změnit */
const pageTitle = computed(() => props.title ?? appConfig.title);

/** useHead: nastaví <title> v HTML už na serveru a pak i v prohlížeči */
useHead({
    title: pageTitle,
});
</script>

<template>
    <div>
        <!-- hlavička a patička zůstávají, mění se jen obsah slotu -->
        <header>
            <NuxtLink to="/lekce/05-layouts">První</NuxtLink>
            |
            <NuxtLink to="/lekce/05-layouts/druha">Druhá</NuxtLink>
            |
            <NuxtLink to="/lekce/05-layouts/tmava">Tmavý layout</NuxtLink>
            |
            <NuxtLink to="/lekce/05-layouts/rozbita">Rozbitá</NuxtLink>
            |
            <NuxtLink to="/lekce/05-layouts/ukol">Úkol</NuxtLink>
            |
            <NuxtLink to="/lekce/05-layouts/ukol-druha">Úkol 2</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
            <button @click="kliknuti++">v layoutu: {{ kliknuti }}</button>
        </header>

        <!-- sem Nuxt vloží aktuální stránku -->
        <slot/>

        <footer>Patička z app/layouts/lekce.vue</footer>
    </div>
</template>

<!-- bez scoped: třídy přechodu se přidávají na kořen stránky -->
<style>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.4s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
