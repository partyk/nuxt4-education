import {defineStore} from 'pinia';

/** TypeScript: tvar jedné položky, editor pak napovídá item.id a item.name */
type Product = {id: number, name: string};

/**
 * CO: Pinia store, sdílený stav s logikou; první argument je jeho jméno v DevTools a v payloadu
 * PROČ tady: výběr položek musí přežít přechod mezi stránkami výpisu
 */
export const useLekce11ProductsStore = defineStore('lekce11-products', () => {
    /** state: data storu (ve Vuexu state) */
    const items = ref<Product[]>([]);
    const page = ref(1);
    const pages = ref(1);
    const selected = ref<number[]>([]);

    /** getter: hodnota odvozená ze stavu, sama se přepočítá */
    const selectedCount = computed(() => selected.value.length);

    /**
     * akce: obyčejné funkce, které stav mění (žádné mutations)
     *
     * @param wanted číslo stránky
     * @param signal zruší rozběhnutý požadavek
     */
    async function load(wanted: number, signal?: AbortSignal) {
        // signal: při rychlém klikání se starší požadavek zruší a nepřepíše novější
        // $fetch a ne useFetch: akce jen stáhne data, o SSR se stará useAsyncData ve stránce
        const data = await $fetch('/api/lekce/11-stav/products', {query: {page: wanted}, signal});
        items.value = data.items;
        page.value = data.page;
        pages.value = data.pages;
    }

    /**
     * přidá nebo odebere id z výběru; drží se id, protože položky se se stránkou vymění
     *
     * @param id id položky
     */
    function toggle(id: number) {
        selected.value = selected.value.includes(id)
            ? selected.value.filter((item) => item !== id)
            : [...selected.value, id];
    }

    // co se nevrátí, to se nepřenese ze serveru do prohlížeče
    return {items, page, pages, selected, selectedCount, load, toggle};
});
