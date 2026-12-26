<script setup lang="ts">
import {formatPrice} from '#shared/utils/formatPrice.ts';
const {data} = await useFetch('/api/lekce/01-start/cena');
</script>

<template>
    <p>
        {{data.name}} {{formatPrice(data.price)}}
    </p>
</template>

<style scoped>

</style>
