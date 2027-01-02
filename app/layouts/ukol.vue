<script setup lang="ts">
/** CO: layout s nadpisem; title dostane ze stránky přes definePageMeta (layout: {name, props}) */
defineProps<{title?: string}>();
</script>

<template>
    <div>
        <h2>{{ title }}</h2>
        <slot />
    </div>
</template>

<style lang="css">
/* třídy pro pageTransition {name: 'slide'}; bez scoped, přidávají se na kořen stránky */
.slide-enter-active,
.slide-leave-active {
    transition: opacity 0.4s, transform 0.4s;
}

.slide-enter-from {
    opacity: 0;
    transform: translateX(40px);
}

.slide-leave-to {
    opacity: 0;
    transform: translateX(-40px);
}
</style>
