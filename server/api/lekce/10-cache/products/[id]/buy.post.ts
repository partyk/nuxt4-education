import {createError, defineHandler, getRouterParam} from 'nuxt/server';
import {lekce10Products} from '../../../../../utils/lekce10';

export default defineHandler((event) => {
    const id = Number(getRouterParam(event, 'id'));
    const product = lekce10Products.find((item) => item.id === id);

    if (!product || product.stock < 1) {
        throw createError({status: 409, statusText: 'Out of stock'});
    }

    product.stock--;

    return product;
});
