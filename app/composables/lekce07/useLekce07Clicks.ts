/** useState: jedna hodnota pro celou aplikaci, na serveru zvlášť pro každý request */
export function useLekce07Clicks() {
    const clicks = useState<number>('lekce07-clicks', () => 0);
    const add = () => clicks.value++;

    return {clicks, add};
}
