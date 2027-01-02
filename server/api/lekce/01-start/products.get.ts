/**
 * CO: endpoint se seznamem produktů (data natvrdo místo databáze)
 * PROČ: aplikace si je stáhne přes useFetch
 */
export default defineEventHandler(() => {
    console.log('[server/api] běžím jen na serveru');

    return [
        {id: 1, name: 'Keramický hrnek', price: 249},
        {id: 2, name: 'Bezdrátová myš', price: 599},
        {id: 3, name: 'Turistický batoh', price: 1490},
        {id: 4, name: 'Stolní lampa', price: 899.5},
    ];
});
