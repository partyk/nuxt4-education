import {defineHandler} from 'nuxt/server';
import {lekce10Products} from '../../../utils/lekce10';

let calls = 0;

export default defineHandler(async () => {
    calls++;
    console.log(`[10] seznam, volání č. ${calls}`);
    await new Promise((resolve) => setTimeout(resolve, 700));

    return {call: calls, items: lekce10Products};
});
