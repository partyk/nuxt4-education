export type Currency = 'CZK' | 'EUR';

export const allowCurrency = [
    'CZK',
    'EUR',
];

export const defaultCurrency = 'CZK';

export function useLekce11Currency() {
    const cookie = useCookie<Currency>('lekce11-currency', {
        default: () => defaultCurrency,
        maxAge: 60 * 60 * 24 * 365, // bez maxAge zmizí se zavřením prohlížeče
        sameSite: 'lax',
    });

    // ven pustíme jen povolenou měnu, cokoli jiného se čte jako CZK
    const currency = computed<Currency>(() =>
        allowCurrency.includes(cookie.value) ? cookie.value : defaultCurrency,
    );

    const setCurrency = (value: Currency) => {
        cookie.value = value;
    };

    return {currency, setCurrency};
}
