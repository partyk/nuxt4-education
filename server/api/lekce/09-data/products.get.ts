/**
 * CO: seznam produktů s hledáním ?q=
 * PROČ: na něm je vidět reaktivní query, stav načítání a serializace Date
 */
export default defineEventHandler(async (event) => {
    // getQuery: parametry z URL (jako $_GET)
    const {q = ''} = getQuery(event);
    console.log(`[09] products, q="${q}"`);
    // umělé zpomalení, ať je vidět stav načítání
    await new Promise((resolve) => setTimeout(resolve, 700));

    const products = [
        {id: 1, name: 'Keramický hrnek', price: 249, stock: 12},
        {id: 2, name: 'Bezdrátová myš', price: 599, stock: 0},
        {id: 3, name: 'Turistický batoh', price: 1490, stock: 3},
        {id: 4, name: 'Stolní lampa', price: 899.5, stock: 7},
    ];

    return {
        items: products.filter((p) => p.name.toLowerCase().includes(String(q).toLowerCase())),
        createdAt: new Date(),
    };
});
