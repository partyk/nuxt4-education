<script setup lang="ts">
// stav layoutu přežije přechod mezi stránkami se stejným layoutem
const kliknuti = ref(0);

const props = defineProps<{title?: string}>();
const appConfig = useAppConfig();

// computed: layout se mezi stránkami nevytváří znovu, hodnota se musí umět změnit
const pageTitle = computed(() => props.title ?? appConfig.title);

useHead({
    title: pageTitle,
});
</script>

<template>
    <div>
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
