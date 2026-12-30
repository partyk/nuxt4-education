<script setup lang="ts">
const id = ref<number>(1);

const title = computed(() => `Lesson 9 - Úkol id: ${id.value}`);

useHead({title});

const {data, error, pending} = await useFetch(() => `/api/lekce/09-data/${id.value}`);
// error.value?.status === 404
</script>

<template>
    <div>
        <h2>
            Úkol id: {{ id }}
        </h2>
        <button v-on:click="id = 1">1</button>
        <button v-on:click="id = 2">2</button>
        <button v-on:click="id = 99">99</button>
        <p v-if="pending">
            Načítám
        </p>
        <p v-else-if="error">
            {{error.statusText || 'Došlo k chybě'}}
        </p>
        <p v-else>
            {{data?.name}}, {{data?.price}} Kč
        </p>
    </div>
</template>

<style scoped>

</style>
