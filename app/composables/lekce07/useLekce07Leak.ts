/**
 * ZÁMĚRNÁ CHYBA: ref mimo funkci vznikne jednou pro celý Node proces,
 * na serveru ho tedy sdílí všichni návštěvníci
 */
// eslint-disable-next-line no-restricted-syntax -- záměrná past
const visits = ref(0);

export function useLekce07Leak() {
    // OPRAVA: smaž `const visits` nahoře a odkomentuj další řádek
    // (cookie drží počet zvlášť pro každý prohlížeč a přežije F5)
    // const visits = useCookie<number>('lekce07-visits', {default: () => 0});

    return {visits};
}
