# Postup
Poslední lekce: 11, stav (hotovo, 2027-01-02)
Další: 12 server/api (metody, query, body, validace); zbývá 19 lekcí z 30 + závěrečný projekt

## Lekce
- [x] 1 Založení projektu (2026-12-26; v úkolu chybělo jen `formatPrice` v endpointu)
- [x] 2 Konfigurace a auto-imports (2026-12-26, kontrola správně)
- [x] 3 Routing (2026-12-26; `articles.ts` je v `shared/utils/`)
- [x] 4 Navigace (2026-12-26; úkol hotový, kontrolní otázky zapsány do slabých míst)
- [x] 5 Layouts a přechody (2026-12-26; samostatný layout `ukol.vue` s nadpisem žák vynechal)
- [x] 6 Komponenty (2026-12-27; úkol hotový, kontrola správně po doplnění)
- [x] 7 Composables a utils (2026-12-27; úkol hotový, bonus `useCookie` neudělán)
- [x] 8 Assets a styly (2026-12-30; `v-bind()` v úkolu doplnil lektor, kontrola 3 opravena)
- [x] 9 useFetch, useAsyncData, $fetch (2026-12-30; úkol hotový, kontrolní otázky po vysvětlení)
- [x] 10 Cache a sdílení dat (2026-12-31; úkol hotový s pomocí u bodu 2, kontrolní otázky 1 a 2 po vysvětlení)
- [x] 11 Stav (2027-01-02; úkol s měnou hotový, kontrolní otázky 1 a 3 správně, 2 po vysvětlení; Pinia a stránkování jako ukázka, úkol `clearSelected` + výběr přes F5 neudělán)

## Slabá místa
- `useState` výchozí hodnotu nekopíruje: konstanta mimo funkci je na serveru sdílená všemi návštěvníky (zopakovat)
- `useCookie`: hodnota je vstup od uživatele, typ za běhu nic nehlídá a `default` platí jen bez cookie (vysvětleno, zopakovat)
- cache: kde leží (paměť prohlížeče, F5 ji smaže) a `getCachedData` + `ctx.cause` (proč jinak nefunguje `refresh`); zopakovat
- objekty se předávají odkazem: záloha před optimistic update potřebuje kopii měněného objektu
- `$fetch` × `useFetch`: akce uživatele × data pro vykreslení; po F5 volá endpoint server a prohlížeč data bere z payloadu (vysvětleno 2×, zopakovat)
- `useAsyncData`: víc požadavků do jednoho výsledku nebo data, která nejdou z URL
- `scoped` rodiče nezasáhne vnitřní elementy potomka (jen jeho kořen a obsah slotu), jinak `:deep()`
- `NuxtLink` × `@click="navigateTo()"` (skutečný `<a href>`); cizí URL v `navigateTo` vyžaduje `external: true`
- `server/routes` × `server/api` (prefix URL); auto-import v `shared/utils` neplatí pro podsložky
- vnořené routy: `foo.vue` je obal s `<NuxtPage>`, `foo/index.vue` je sourozenec `[id].vue`
- TypeScript: `[]` jako typ znamená prázdné pole (správně `string[]`), `number` × `Number`
- `Lazy`: odkládá stažení kódu, vykreslení řídí `v-if`; bez `v-if` se stáhne hned
- hydratace: po F5 server i klient a výsledky se musí shodovat; při navigaci odkazem jen klient
- `ref` v objektu se v šabloně sám nerozbalí; `push` vrací délku, ne pole
- kód pro aplikaci i server patří do `shared/utils/`, ne `app/utils/`
- `ref` mimo funkci vzniká na serveru i v prohlížeči; liší se, kdo ho sdílí (opravná otázka správně)

## Vrátit se k
- Pinia: `storeToRefs`, `$patch`, `$subscribe`, `pinia-plugin-persistedstate` (ptal se na persistenci); stránkování `/lekce/11-stav/strankovani-pinia` čeká na úkol
- Lekce 7: `useLekce07Leak.ts` je v rozbité variantě, ale odkaz říká „opravená past“; rozhodnout, co upravit
- Lekce 14 (žák se ptal): serverová cache s expirací (`defineCachedEventHandler`, `maxAge`) × klientská `getCachedData`; paměť procesu × `$_SESSION` / APCu, více instancí
- Server kód od lekce 9 psát přes `defineHandler` z `nuxt/server` (Nuxt 4.7+, explicitní import); starší ukázky mají auto-importovaný `defineEventHandler` z h3. Probrat v lekci 12
- Lekce 13 a 14 (žák se ptal): dočasná data na serveru, která přežijí refresh (session s id v cookie, `useStorage`), ukázat na košíku
- Typecheck (lekce 25): dev ani build typy nekontrolují; chce `vue-tsc` + `nuxt typecheck` nebo `typescript.typeCheck`. Zkouška 2026-12-27 v kopii našla chyby i v lekcích 01, 02, 04 a v `useCart.ts`
- ESLint běží přes `vite-plugin-checker` v `nuxt.config.ts` (2026-12-27), hlášky jsou v panelu Problems; checker z `@nuxt/eslint` vypnutý
- Varování `css.devSourcemap` je chyba Nuxtu 4.7.1 (nuxt/nuxt#37334), neškodná; zmizí s upgradem
- Moduly (`npx nuxt module add`), šablony `ui`, `content`, `module`, `layer`
- `[ssr]` logy v konzoli (devLogs): v Nuxt 4.7.1 se samy nevypsaly, s pluginem na hook `dev:ssr-logs` ano; vrátit se u lekce 17
- Prefetch komponent v dev režimu neběží (jen v `build` + `preview`)

## Poznámky o tom, jak se mi učí
- Ukázky chce všude okomentované: co to je a proč (zapsáno i do skillu, 2027-01-02).
- Composables a komponenty lekce patří do podsložky `lekceNN/` (`app/composables/lekce11/`), ať kořen nebobtná.
- Spíš preferuje explicitní importy, aby bylo vidět, odkud co je.
- Příkazy chce spouštět sám a ke každé volbě dostat vysvětlení.
