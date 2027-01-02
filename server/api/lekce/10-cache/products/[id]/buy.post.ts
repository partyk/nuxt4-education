import {createError, defineHandler, getRouterParam} from 'nuxt/server';
import {lekce10Products} from '../../../../../utils/lekce10';

/**
 * CO: nákup kusu; .post.ts = jen metoda POST, protože mění data
 * PROČ: na něm se zkouší optimistic update a obnovení cache
 */
export default defineHandler((event) => {
    const id = Number(getRouterParam(event, 'id'));
    const product = lekce10Products.find((item) => item.id === id);

    // kontrola patří na server, tlačítko v prohlížeči jde obejít
    if (!product || product.stock < 1) {
        throw createError({status: 409, statusText: 'Out of stock'});
    }

    product.stock--;

    return product;
});
