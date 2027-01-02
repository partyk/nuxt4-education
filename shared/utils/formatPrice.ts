/** měna → locale; stránky jsou česky, takže i eura se píšou po česku (10 €) */
const locales = {
    CZK: 'cs-CZ',
    EUR: 'cs-CZ',
};

/**
 * CO: naformátuje cenu podle měny.
 * PROČ v shared/utils: cenu formátuje stránka i server.
 *
 * @param price {number}
 * @param currency {'CZK'|'EUR'} měna, ve které price už je (funkce nepřepočítává)
 */
export function formatPrice(price: number = 0, currency: keyof typeof locales = 'CZK'): string {
    return new Intl.NumberFormat(locales[currency], {
        style: 'currency',
        currency,
        // celé koruny bez ",00", haléře vždy na dvě místa
        trailingZeroDisplay: 'stripIfInteger',
    }).format(price);
}
