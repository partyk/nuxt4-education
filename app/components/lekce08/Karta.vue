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
