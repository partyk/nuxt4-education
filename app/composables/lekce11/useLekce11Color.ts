/** jeden klíč = jeden stav, ať ho zavolá kdokoli */
export function useLekce11Color() {
    return useState<string>('lekce11-color', () => 'zelená');
}
