<script setup lang="ts">
definePageMeta({
    layout: 'lekce',
    pageTransition: {name: 'fade', mode: 'out-in'},
});
</script>

<!-- ZÁMĚRNĚ rozbité: dva kořenové elementy ukazují past s přechodem, neopravovat -->
<!-- eslint-disable vue/no-multiple-template-root -->
<template>
    <h1>Rozbitá stránka</h1>
    <p>Má dva kořenové elementy.</p>
</template>
