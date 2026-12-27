<script setup lang="ts">
const {count} = useLekce07Favorites();
</script>

<template>
    <p>Oblíbené: {{ count }} {{ pluralCz(count, 'položka', 'položky', 'položek') }}</p>
</template>

<style scoped>

</style>
