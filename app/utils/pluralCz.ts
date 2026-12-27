// util: čistá funkce, žádný stav ani Vue, se stejným vstupem vrátí totéž
export function pluralCz(n: number, jeden: string, dva: string, pet: string): string {
    if (n === 1) {
        return jeden;
    }
    return n >= 2 && n <= 4 ? dva : pet;
}
