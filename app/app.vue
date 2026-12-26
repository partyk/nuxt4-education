<template>
    <div>
        <NuxtRouteAnnouncer />
        <!-- NuxtLayout obalí stránku layoutem z app/layouts/ -->
        <NuxtLayout>
            <!-- Sem se vykreslí stránka z app/pages/ odpovídající URL -->
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>
