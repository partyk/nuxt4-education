/**
 * util: čistá funkce, žádný stav ani Vue, se stejným vstupem vrátí totéž
 *
 * @param n počet
 * @param jeden tvar pro 1
 * @param dva tvar pro 2–4
 * @param pet tvar pro 0 a 5+
 * @returns správný tvar slova
 */
export function pluralCz(n: number, jeden: string, dva: string, pet: string): string {
    if (n === 1) {
        return jeden;
    }
    return n >= 2 && n <= 4 ? dva : pet;
}
