<script setup lang="ts">
/**
 * CO: stará adresa, která jen přesměruje (navigateTo přímo v setup)
 * na serveru z toho bude HTTP 301, v prohlížeči jen změna routy
 */
await navigateTo('/lekce/04-navigace/cil?q=presmerovano', {redirectCode: 301});
</script>

<template>
    <div />
</template>
