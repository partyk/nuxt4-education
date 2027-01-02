/** CO: oblíbené položky v useState. PROČ: víc komponent vidí stejný seznam bez props a emit */
export function useLekce07Favorites() {
    const ids = useState<string[]>('lekce07-favorites', () => []);

    const isFavorite = (id: string): boolean => ids.value.includes(id);

    // id je string, stejně jako v poli položek
    const toggle = (id: string): void => {
        if (isFavorite(id)) {
            ids.value = ids.value.filter((item) => item !== id);
        } else {
            ids.value.push(id);
        }
    };

    const count = computed((): number => ids.value.length);

    return {toggle, isFavorite, count};
}
