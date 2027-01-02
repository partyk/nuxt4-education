import {computed} from 'vue';

/** CO: composable košíku (funkce se stavem, název začíná use). PROČ: logika mimo komponentu, dá se znovu použít */
export function useCart() {
    // uvnitř funkce: každé volání dostane vlastní stav
    const prices = ref<number[]>([]);
    const add = (price: number): number => prices.value.push(price);

    const priceAll = computed((): number => prices.value.reduce((accumulator, currentValue) => accumulator + currentValue, 0));

    return {prices, add, priceAll};
}
