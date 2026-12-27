/**
 * @param price {number}
 */
export function formatPrice(price: number = 0): string {
    return new Intl.NumberFormat('cs-CZ', {
        style: 'currency',
        currency: 'CZK',
        // celé koruny bez ",00", haléře vždy na dvě místa
        trailingZeroDisplay: 'stripIfInteger',
    }).format(price);
}
