export default defineEventHandler(() => {
    console.log('[server/api] běžím jen na serveru');

    return {
        name: 'Název položky',
        price: 2500,
    };
});
