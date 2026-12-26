export function useCounter(start = 0) {
    // uvnitř funkce: každé volání dostane vlastní stav
    const count = ref(start);
    const increment = () => count.value++;

    return {count, increment};
}
