<script setup lang="ts">
const currencyRatio = {
    'CZK': 25,
    'EUR': 1,
};
const {price} = defineProps({
    price: {
        type: Number,
        default: 0,
    },
});
const createTime = useState<Date | null>('lekce11-create-time', () => null);
const {currency, setCurrency} = useLekce11Currency();

const showPrice = computed(() => price * currencyRatio[currency.value]);

await callOnce('lekce11-create-time', () => {
    createTime.value = new Date();
});
</script>

<template>
    <div>
        <button type="button" v-on:click.prevent="setCurrency(currency === 'CZK' ? 'EUR' : 'CZK')">
            {{currency === 'CZK' ? 'EUR' : 'CZK'}}
        </button>
        <p>
            {{formatPrice(showPrice, currency)}}
        </p>
        <p>
            Cena v korunách {{formatPrice(price * 25, 'CZK')}}
        </p>
        <p>
            Cena v euro {{formatPrice(price * currencyRatio.EUR, 'EUR')}}
        </p>
        <p>
            Create time {{createTime?.toLocaleString('cs-CZ', {timeZone: 'Europe/Prague'})}}
        </p>
    </div>
</template>

<style scoped>

</style>
