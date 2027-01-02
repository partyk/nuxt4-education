<script setup lang="ts">
/** defineModel: obousměrná vazba, rodič píše v-model bez vlastního emit */
const otevreno = defineModel<boolean>({required: true});
</script>

<template>
    <!-- #teleports je jediný cíl, který Nuxt umí vykreslit i na serveru -->
    <Teleport to="#teleports">
        <div v-if="otevreno" class="modal">
            <p>Jsem v DOM mimo stránku, uvnitř &lt;div id="teleports"&gt;.</p>
            <button type="button" @click="otevreno = false">Zavřít</button>
        </div>
    </Teleport>
</template>

<style scoped>
.modal {
    position: fixed;
    inset: 30% 20% auto;
    padding: 20px;
    background: white;
    border: 2px solid black;
}
</style>
