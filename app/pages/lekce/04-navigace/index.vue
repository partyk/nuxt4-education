<script setup lang="ts">
const hledat = ref('');

/** programová navigace: až po akci uživatele, proto ne NuxtLink */
async function odeslat() {
    await navigateTo({path: '/lekce/04-navigace/cil', query: {q: hledat.value}});
}
</script>

<template>
    <main>
        <h1>04 Navigace</h1>

        <!-- NuxtLink: <a href> s přepnutím bez načtení stránky a s prefetch kódu cíle -->
        <ul>
            <li>
                <NuxtLink to="/lekce/04-navigace/cil">NuxtLink (prefetch, když je vidět)</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/04-navigace/hover" prefetch-on="interaction">prefetch až po najetí myší</NuxtLink>
            </li>
            <li><a href="/lekce/04-navigace/cil?q=a">obyčejné &lt;a&gt; (načte celou stránku znovu)</a></li>
            <li>
                <NuxtLink to="/lekce/04-navigace/cil" replace>replace (nepřidá záznam do historie)</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/robots.txt" external>soubor z public/ (external)</NuxtLink>
            </li>
            <li>
                <NuxtLink to="https://nuxt.com" target="_blank">externí web</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/04-navigace/stare">přesměrování navigateTo</NuxtLink>
            </li>
            <li>
                <NuxtLink to="/lekce/04-navigace/ukol">Úkol</NuxtLink>
            </li>
        </ul>

        <!-- custom: NuxtLink nevykreslí <a>, jen předá data do slotu -->
        <NuxtLink
                v-slot="{ href, navigate, prefetch, shouldPrefetch }"
                to="/lekce/04-navigace/cil?q=tlacitko"
                prefetch-on="interaction"
                custom
        >
            <button
                    type="button"
                    :data-href="href"
                    @click="navigate"
                    @pointerenter="shouldPrefetch('interaction') && prefetch()"
                    @focus="shouldPrefetch('interaction') && prefetch()"
            >
                Odkaz jako tlačítko
            </button>
        </NuxtLink>

        <!-- formulář: cíl se zná až po odeslání, proto navigateTo ve funkci -->
        <form @submit.prevent="odeslat">
            <input v-model="hledat" placeholder="hledaný text">
            <button>Hledat</button>
        </form>

        <NuxtLink to="/">Zpět na rozcestník</NuxtLink>
    </main>
</template>
