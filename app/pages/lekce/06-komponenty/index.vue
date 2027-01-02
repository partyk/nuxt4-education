<script setup lang="ts">
/**
 * komponenty z app/components/ se neimportují
 * přepínače: graf se vytvoří a okno otevře až po kliknutí
 */
const graf = ref(false);
const modal = ref(false);
</script>

<template>
    <main>
        <h1>06 Komponenty</h1>

        <h2>Pojmenování podle cesty</h2>
        <!-- jméno = cesta ve složce components + jméno souboru -->
        <Lekce06BaseBadge>auto-import</Lekce06BaseBadge>

        <h2>Lazy</h2>
        <button type="button" @click="graf = true">Zobrazit graf</button>
        <!-- kód komponenty se stáhne, až je v-if poprvé true -->
        <LazyLekce06HeavyChart v-if="graf"/>

        <h2>ClientOnly</h2>
        <!-- ClientOnly: obsah se na serveru nevykreslí. PROČ: komponenta potřebuje window -->
        <ClientOnly>
            <Lekce06WindowWidth/>

            <!-- tohle je v HTML ze serveru, než se komponenta vytvoří v prohlížeči -->
            <template #fallback>
                <p>Šířka okna: zjišťuji…</p>
            </template>
        </ClientOnly>

        <!-- Teleport: okno je v kódu tady, ale v DOM se vloží jinam (viz Modal.vue) -->
        <h2>Teleport</h2>
        <button type="button" @click="modal = true">Otevřít okno</button>
        <Lekce06Modal v-model="modal"/>

        <p>
            <NuxtLink to="/lekce/06-komponenty/rozbita">Past: hydration mismatch</NuxtLink>
            |
            <NuxtLink to="/lekce/06-komponenty/ukol">Úkol</NuxtLink>
            |
            <NuxtLink to="/">Rozcestník</NuxtLink>
        </p>
    </main>
</template>
