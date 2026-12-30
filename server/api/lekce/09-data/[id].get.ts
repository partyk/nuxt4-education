// import { createError, defineHandler, getRouterParams } from 'nuxt/server'
// import { z } from 'zod'

// const paramsSchema = z.object({
//     id: z.coerce.number().int(),
// })
import {createError, defineHandler, getRouterParam} from 'nuxt/server';

const products = [
    {id: 1, name: 'Keramický hrnek', price: 249, stock: 12},
    {id: 2, name: 'Bezdrátová myš', price: 599, stock: 0},
    {id: 3, name: 'Turistický batoh', price: 1490, stock: 3},
    {id: 4, name: 'Stolní lampa', price: 899.5, stock: 7},
];

export default defineHandler((event) => {
    const id = Number(getRouterParam(event, 'id'));
    const product = products.find((item) => item.id === id);

    if (!product) {
        throw createError({status: 404, statusText: 'Product not found'});
    }

    return product;
});
