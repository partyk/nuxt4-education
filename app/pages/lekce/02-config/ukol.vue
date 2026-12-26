<script setup lang="ts">
const {priceAll, add} = useCart();
</script>

<template>
    <div>
        <p>
            {{ formatPrice(priceAll) }}
        </p>
        <button v-on:click.prevent="add(Math.floor(Math.random() * (1000 - 10 + 1)) + 10)">Add</button>
    </div>
</template>

<style scoped>

</style>
