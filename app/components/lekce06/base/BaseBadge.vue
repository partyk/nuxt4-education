<!-- Název: cesta lekce06/base + soubor BaseBadge = <Lekce06BaseBadge> (opakované "Base" se vypustí) -->
<template>
    <strong class="badge"><slot/></strong>
</template>

<style scoped>
.badge {
    padding: 0 8px;
    border: 1px solid currentcolor;
    border-radius: 8px;
}
</style>
