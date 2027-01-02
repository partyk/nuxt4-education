/**
 * CO: GET /api/lekce/01-start/cena; cesta i metoda plynou z názvu souboru
 * defineEventHandler: obsluha požadavku, vrácený objekt se pošle jako JSON
 */
export default defineEventHandler(() => {
    console.log('[server/api] běžím jen na serveru');

    return {
        name: 'Název položky',
        price: 2500,
    };
});
