/** ZÁMĚRNÁ CHYBA: konstanta mimo funkci je na serveru jedna pro všechny návštěvníky */
const emptyCart = {items: [] as string[]};

export function useLekce11Cart() {
    // useState výchozí hodnotu nekopíruje, vrací přímo to, co dostal
    // OPRAVA: useState('lekce11-cart', () => ({items: [] as string[]}))
    return useState('lekce11-cart', () => emptyCart);
}
