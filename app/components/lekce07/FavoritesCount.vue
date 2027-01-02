<script setup lang="ts">
/** CO: ukazuje počet oblíbených bez props; bere ho ze sdíleného stavu v composable */
const {count} = useLekce07Favorites();
</script>

<template>
    <p>Oblíbené: {{ count }} {{ pluralCz(count, 'položka', 'položky', 'položek') }}</p>
</template>

<style scoped>

</style>
