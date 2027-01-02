import {createError, defineHandler, getRouterParam} from 'nuxt/server';
import {lekce10Products} from '../../../../utils/lekce10';

/** CO: detail produktu. PROČ pomalý: aby byl vidět náhled z dat, která už má seznam */
export default defineHandler(async (event) => {
    const id = Number(getRouterParam(event, 'id'));
    const product = lekce10Products.find((item) => item.id === id);

    if (!product) {
        throw createError({status: 404, statusText: 'Product not found'});
    }

    console.log(`[10] detail ${id}`);
    // pomalejší detail, ať je vidět náhled ze seznamu
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {...product, description: `Podrobný popis produktu ${product.name}.`};
});
