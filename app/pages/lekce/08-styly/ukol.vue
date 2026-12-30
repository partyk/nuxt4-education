<script setup lang="ts">
import slunce from '~/assets/lekce08/slunce.svg';
// ref drží přímo hodnotu pro CSS, typ string si TypeScript odvodí
const color = ref('green');

function toggleColor() {
    color.value = color.value === 'green' ? 'blue' : 'green';
}
useHead({
    title: 'Lekce 8 - Úkol',
});
</script>

<template>
    <div class="karta">
        <h2>Ukol</h2>
        <img src="/lekce08/public.svg" alt="" loading="lazy" width="160" height="60">
        <img src="~/assets/lekce08/mesic.svg" alt="měsíc z assets" loading="lazy" width="60" height="60">
        <img v-bind:src="slunce" alt="" loading="lazy" width="60" height="60">
        <button type="button" v-on:click="toggleColor">Barva: {{color}}</button>
    </div>
</template>

<style scoped lang="scss">
.karta {
    // Vue z v-bind() udělá CSS proměnnou na elementu a při změně refu ji přepíše
    @include ramecek(v-bind(color));
    margin: $mezera 0;
}
</style>
