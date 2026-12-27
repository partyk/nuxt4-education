<script setup lang="ts">
// komponenty z app/components/ se neimportují
const graf = ref(false);
const modal = ref(false);
</script>

<template>
    <main>
        <h1>06 Komponenty</h1>

        <h2>Pojmenování podle cesty</h2>
        <Lekce06BaseBadge>auto-import</Lekce06BaseBadge>

        <h2>Lazy</h2>
        <button type="button" @click="graf = true">Zobrazit graf</button>
        <!-- kód komponenty se stáhne, až je v-if poprvé true -->
        <LazyLekce06HeavyChart v-if="graf"/>

        <h2>ClientOnly</h2>
        <ClientOnly>
            <Lekce06WindowWidth/>

            <!-- tohle je v HTML ze serveru, než se komponenta vytvoří v prohlížeči -->
            <template #fallback>
                <p>Šířka okna: zjišťuji…</p>
            </template>
        </ClientOnly>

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
