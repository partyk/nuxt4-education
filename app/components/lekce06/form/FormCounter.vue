<script setup lang="ts">
/** CO: textové pole, jehož obsah přežije F5 díky localStorage */
const keyName = 'countText';
const description = ref<string>('');
const count = computed(():number => description.value.length || 0);
const handleChange = () => {
    localStorage.setItem(keyName, description.value);
};

/** localStorage na serveru není, proto se čte až v onMounted (běží jen v prohlížeči) */
onMounted(() => {
    description.value = localStorage.getItem(keyName) || '';
});
</script>

<template>
    <form action="">
        <textarea v-model="description" v-on:input="handleChange" />
        <p>
            Délka textu je {{count}}
        </p>
    </form>
</template>

<style scoped>

</style>
