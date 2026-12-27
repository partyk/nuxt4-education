export default defineEventHandler(() => {
    console.log('[server/api] běžím jen na serveru');

    return {
        zprava: pozdrav('server/api'),
        node: process?.version || 'none',
    };
});
