/** počítadlo volání, žije v paměti serveru jen pro potřeby ukázky */
let calls = 0;

/** PROČ: číslo prozradí, kolikrát se endpoint opravdu zavolal */
export default defineEventHandler(() => {
    calls++;
    console.log(`[09] counter, volání č. ${calls}`);

    return {calls};
});
