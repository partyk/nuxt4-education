/**
 * CO: server/utils/ se auto-importuje v serverovém kódu
 * PROČ: seznam, detail i nákup musí pracovat se stejnými daty
 * data drží server v paměti, po restartu dev serveru se vrátí na začátek
 */
export const lekce10Products = [
    {id: 1, name: 'Keramický hrnek', price: 249, stock: 12},
    {id: 2, name: 'Bezdrátová myš', price: 599, stock: 2},
    {id: 3, name: 'Turistický batoh', price: 1490, stock: 3},
];
