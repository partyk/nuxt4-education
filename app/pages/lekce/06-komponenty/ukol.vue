<script setup lang="ts">
// import FormCounter from "~/components/form/FormCounter.vue";

useHead({
    title: 'Nuxt 4 lekce - 06 ukol'
});

const active = ref<boolean>(false);
</script>

<template>
    <div>
        <h2>Úkol 06</h2>
        <LazyLekce06FormCounter v-if="active"/>
        <button type="button" v-else @click.prevent="active = true">Napiš text</button>
    </div>
</template>

<style scoped>

</style>
