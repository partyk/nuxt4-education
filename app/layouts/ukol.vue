<script setup lang="ts">
const props = defineProps<{ title?: string }>();
</script>

<template>
    <div>
        <h2>{{ title }}</h2>
        <slot />
    </div>
</template>

<style lang="css">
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
