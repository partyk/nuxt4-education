<script setup lang="ts">
import {articles} from "#shared/utils/articles.ts";

// jen v [slug].vue
definePageMeta({
    validate: route => articles.includes(String(route.params.slug)),
})

const route = useRoute()
</script>

<template>
  <main>
    <h2>Článek {{ route.params.slug }}</h2>
      {{route.params}}
    <NuxtLink to="/lekce/03-routing/ukol">Zpět</NuxtLink>
  </main>
</template>
