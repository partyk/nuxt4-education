/**
 * CO: endpoint, který vrací údaje o serveru
 * PROČ: process.version je jen v Node, takže je vidět, že kód běží na serveru
 */
export default defineEventHandler(() => {
    console.log('[server/api] běžím jen na serveru');

    return {
        zprava: pozdrav('server/api'),
        node: process?.version || 'none',
    };
});
