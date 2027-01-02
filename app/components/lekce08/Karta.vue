<!-- CO: rámeček se slotem. PROČ: ukázka scoped stylů a toho, komu patří obsah slotu -->
<template>
    <div class="karta">
        <slot/>
    </div>
</template>

<style scoped lang="scss">
// $mezera a ramecek přidává additionalData z nuxt.config, žádný @use tu není
.karta {
    @include ramecek(var(--barva-hlavni));
    margin: $mezera 0;
}
</style>
