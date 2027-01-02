<!-- CO: kořen celé aplikace. PROČ: co je tady, platí pro všechny stránky -->
<template>
    <div>
        <!-- po přechodu na jinou stránku ohlásí její titulek čtečkám obrazovky -->
        <NuxtRouteAnnouncer />
        <!-- NuxtLayout obalí stránku layoutem z app/layouts/ -->
        <NuxtLayout>
            <!-- Sem se vykreslí stránka z app/pages/ odpovídající URL -->
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>
