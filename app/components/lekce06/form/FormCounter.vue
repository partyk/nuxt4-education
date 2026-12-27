<script setup lang="ts">
const keyName = 'countText';
const description = ref<string>('');
const count = computed(():number => description.value.length || 0);
const handleChange = () => {
    localStorage.setItem(keyName, description.value);
};

onMounted(() => {
    description.value = localStorage.getItem(keyName) || '';
});
</script>

<template>
    <form action="">
        <textarea v-model="description" v-on:input="handleChange"></textarea>
        <p>
            Délka textu je {{count}}
        </p>
    </form>
</template>

<style scoped>

</style>
