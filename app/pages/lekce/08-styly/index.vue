<script setup lang="ts">
import Karta from '~/components/lekce08/Karta.vue';
/** import obrázku vrací jeho výslednou URL (ve webpacku totéž dělá asset loader) */
import slunce from '~/assets/lekce08/slunce.svg';

/** ref, na který se napojí CSS přes v-bind() */
const barva = ref('#7c3aed');
</script>

<template>
    <main>
        <h1>08 Assets a styly</h1>

        <h2>public/ a app/assets/</h2>
        <!-- public/: URL se nemění; assets/: projde buildem a dostane v názvu hash -->
        <img src="/lekce08/public.svg" alt="soubor z public">
        <img src="~/assets/lekce08/mesic.svg" alt="měsíc z assets">
        <img :src="slunce" alt="slunce z importu">

        <h2>scoped, SCSS a :deep()</h2>
        <Karta>
            <p class="v-karte">Text poslaný do slotu</p>
        </Karta>

        <h2>v-bind() v CSS</h2>
        <input v-model="barva" type="color">
        <p class="barevny">Barva z refu</p>

        <h2>CSS Modules</h2>
        <!-- CSS Modules: $style je objekt s vygenerovanými jmény tříd -->
        <p :class="$style.zvyrazneny">Třída s vygenerovaným jménem</p>

        <p>
            <NuxtLink to="/lekce/08-styly/rozbita">Past s dynamickou cestou</NuxtLink>
            |
            <NuxtLink to="/lekce/08-styly/ukol">Úkol</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
        </p>
    </main>
</template>

<style scoped lang="scss">
// obsah slotu patří stránce, ale .karta patří komponentě, proto :deep()
:deep(.karta) {
    background: #f1f5f9;
}

.v-karte {
    margin: 0;
    font-weight: bold;
}

.barevny {
    color: v-bind(barva);
}
</style>

<style module>
.zvyrazneny {
    background: #fef08a;
}
</style>
