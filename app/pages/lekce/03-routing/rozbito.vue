<!-- CO: rodičovská routa ke složce rozbito/. PROČ: past, bez NuxtPage se potomek neukáže -->
<template>
    <main>
        <!-- ZÁMĚRNĚ: chybí <NuxtPage />, potomek se nemá kam vykreslit -->
        <h1>Rodič bez NuxtPage</h1>
        <NuxtLink to="/lekce/03-routing">Zpět</NuxtLink>
    </main>
</template>
