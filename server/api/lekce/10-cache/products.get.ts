import {defineHandler} from 'nuxt/server';
import {lekce10Products} from '../../../utils/lekce10';

/** CO: pomalý seznam s počítadlem volání. PROČ: je poznat, jestli data přišla z cache, nebo ze serveru */
let calls = 0;

/** defineHandler z nuxt/server: novější zápis defineEventHandler s explicitním importem */
export default defineHandler(async () => {
    calls++;
    console.log(`[10] seznam, volání č. ${calls}`);
    await new Promise((resolve) => setTimeout(resolve, 700));

    return {call: calls, items: lekce10Products};
});
