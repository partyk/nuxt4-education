/**
 * CO: serverový endpoint GET /api/lekce/11-stav/products (cesta i metoda plynou z názvu souboru)
 * PROČ: stránkuje server, prohlížeč dostane jen 5 položek, které zobrazí
 */

import {defineHandler, getQuery} from 'nuxt/server';

/** data jen pro ukázku, jinak by tu byl dotaz do databáze s LIMIT a OFFSET */
const products = Array.from({length: 23}, (_, i) => ({id: i + 1, name: `Produkt ${i + 1}`}));
const perPage = 5;

/** defineHandler: obsluha požadavku; co vrátí, to se pošle jako JSON (něco jako akce presenteru) */
export default defineHandler(async (event) => {
    const pages = Math.ceil(products.length / perPage);
    // query je vstup od uživatele: nesmysl i číslo mimo rozsah srovnáme
    const page = Math.min(Math.max(Math.trunc(Number(getQuery(event).page)) || 1, 1), pages);

    // log v terminálu dev serveru ukáže, kdy a kolikrát se endpoint opravdu volal
    console.log(`[11] výpis, strana ${page}`);
    // umělé zpomalení, aby bylo vidět načítání
    await new Promise((resolve) => setTimeout(resolve, 300));

    return {page, pages, items: products.slice((page - 1) * perPage, page * perPage)};
});
