/**
 * CO: funkce ze shared/utils/, auto-import v app/ i v server/
 * PROČ: ukázka, že stejný kód běží na obou stranách
 *
 * @param odkud místo, které zdraví
 * @returns pozdrav jako text
 */
export function pozdrav(odkud: string): string {
    return `Ahoj z ${odkud}`;
}
