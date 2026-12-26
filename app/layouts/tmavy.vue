<template>
    <div class="tmavy">
        <p><NuxtLink to="/lekce/05-layouts">Zpět do světlého layoutu</NuxtLink></p>
        <slot />
    </div>
</template>

<style scoped>
.tmavy {
  background: #222;
  color: #eee;
  padding: 1rem;
}
.tmavy a {
  color: #8cf;
}
</style>
