<script setup lang="ts">
const {toggle, isFavorite} = useLekce07Favorites();
type Polozka = {
    id: string;
    nazev: string;
};

const polozky: Polozka[] = [
    {id: 'jablko', nazev: 'Jablko'},
    {id: 'hruska', nazev: 'Hruška'},
    {id: 'svestka', nazev: 'Švestka'},
];
</script>

<template>
    <div>
        <h2>Úkol 07</h2>
        <Lekce07FavoritesCount />
        <ul>
            <li v-for="polozka in polozky" :key="polozka.id">
                {{ polozka.nazev }}
                <button type="button" @click="toggle(polozka.id)">
                    {{ isFavorite(polozka.id) ? 'ano' : 'ne'}}
                </button>
                <!-- sem tlačítko pro přidání a odebrání z oblíbených -->
            </li>
        </ul>
        <NuxtLink to="/lekce/07-composables">Zpět</NuxtLink>
    </div>
</template>

<style scoped>

</style>
