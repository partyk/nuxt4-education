# Postup
Poslední lekce: 6, Komponenty (hotovo, 2026-12-27)
Další: 7 composables a `utils/`; zbývá 24 lekcí z 30 + závěrečný projekt

## Lekce
- [x] 1 Založení projektu (2026-12-26; v úkolu chybělo jen `formatPrice` v endpointu)
- [x] 2 Konfigurace a auto-imports (2026-12-26, kontrola správně)
- [x] 3 Routing (2026-12-26; `articles.ts` je v `shared/utils/`)
- [x] 4 Navigace (2026-12-26; úkol hotový, kontrolní otázky zapsány do slabých míst)
- [x] 5 Layouts a přechody (2026-12-26; samostatný layout `ukol.vue` s nadpisem žák vynechal)
- [x] 6 Komponenty (2026-12-27; úkol hotový, kontrola správně po doplnění)

## Slabá místa
- `NuxtLink` × `@click="navigateTo()"` (skutečný `<a href>`); cizí URL v `navigateTo` vyžaduje `external: true`
- `server/routes` × `server/api` (prefix URL); auto-import v `shared/utils` neplatí pro podsložky
- vnořené routy: `foo.vue` je obal s `<NuxtPage>`, `foo/index.vue` je sourozenec `[id].vue`
- TypeScript: `[]` jako typ znamená prázdné pole (správně `string[]`), `number` × `Number`
- `Lazy`: odkládá stažení kódu, vykreslení řídí `v-if`; bez `v-if` se stáhne hned
- hydratace: po F5 server i klient a výsledky se musí shodovat; při navigaci odkazem jen klient
- `ref` v objektu se v šabloně sám nerozbalí; `push` vrací délku, ne pole

## Vrátit se k
- Typecheck (lekce 25): dev ani build typy nekontrolují; chce `vue-tsc` + `nuxt typecheck` nebo `typescript.typeCheck`. Zkouška 2026-12-27 v kopii našla chyby i v lekcích 01, 02, 04 a v `useCart.ts`
- ESLint checker: v `nuxt.config.ts` je `eslintPath: 'eslint'` (obchází chybu `@nuxt/eslint` 1.17.0 s ESLint 10); po upgradu zkusit odebrat
- Varování `css.devSourcemap` je chyba Nuxtu 4.7.1 (nuxt/nuxt#37334), neškodná; zmizí s upgradem
- Moduly (`npx nuxt module add`), šablony `ui`, `content`, `module`, `layer`
- `[ssr]` logy v konzoli (devLogs): v Nuxt 4.7.1 se samy nevypsaly, s pluginem na hook `dev:ssr-logs` ano; vrátit se u lekce 17
- Prefetch komponent v dev režimu neběží (jen v `build` + `preview`)

## Poznámky o tom, jak se mi učí
- Spíš preferuje explicitní importy, aby bylo vidět, odkud co je.
- Příkazy chce spouštět sám a ke každé volbě dostat vysvětlení.
