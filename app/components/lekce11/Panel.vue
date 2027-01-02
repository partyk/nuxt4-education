<script setup lang="ts">
import {useLekce11Color} from '~/composables/lekce11/useLekce11Color';

/** žádné props ani emit: stejný klíč vrací stejný stav jako ve stránce */
const color = useLekce11Color();
</script>

<template>
    <fieldset>
        <legend>Komponenta Lekce11Panel</legend>
        <p>Barva: {{ color }}</p>
        <button type="button" @click="color = color === 'zelená' ? 'modrá' : 'zelená'">
            přepnout z komponenty
        </button>
    </fieldset>
</template>
