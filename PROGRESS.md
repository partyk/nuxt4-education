# Postup
Poslední lekce: 5, Layouts a přechody (hotovo, 2026-12-26)
Další: 6 komponenty (až žák řekne); ESLint nastaven 2026-12-26 (`eslint-config-standart-partyk` 3.0.0-beta.0 + `@nuxt/eslint`)

## Lekce
- [x] 1 Založení projektu (2026-12-26; v úkolu chybělo jen `formatPrice` v endpointu)
- [x] 2 Konfigurace a auto-imports (2026-12-26, kontrola správně)
- [x] 3 Routing (2026-12-26; `articles.ts` je v `shared/utils/`)
- [x] 4 Navigace (2026-12-26; úkol hotový, kontrolní otázky zapsány do slabých míst)
- [x] 5 Layouts a přechody (2026-12-26; samostatný layout `ukol.vue` s nadpisem žák vynechal)

## Slabá místa
- `NuxtLink` × `@click="navigateTo()"` (skutečný `<a href>`); cizí URL v `navigateTo` vyžaduje `external: true`
- `server/routes` × `server/api` (prefix URL); auto-import v `shared/utils` neplatí pro podsložky
- vnořené routy: `foo.vue` je obal s `<NuxtPage>`, `foo/index.vue` je sourozenec `[id].vue`
- TypeScript: `[]` jako typ znamená prázdné pole (správně `string[]`), `number` × `Number`

## Vrátit se k
- ESLint checker: v `nuxt.config.ts` je `eslintPath: 'eslint'` (obchází chybu `@nuxt/eslint` 1.17.0 s ESLint 10); po upgradu zkusit odebrat
- Varování `css.devSourcemap` je chyba Nuxtu 4.7.1 (nuxt/nuxt#37334), neškodná; zmizí s upgradem
- Moduly (`npx nuxt module add`), šablony `ui`, `content`, `module`, `layer`
- `[ssr]` logy v konzoli (devLogs): v Nuxt 4.7.1 se samy nevypsaly, s pluginem na hook `dev:ssr-logs` ano; vrátit se u lekce 17
- Prefetch komponent v dev režimu neběží (jen v `build` + `preview`)

## Poznámky o tom, jak se mi učí
- Spíš preferuje explicitní importy, aby bylo vidět, odkud co je.
- Příkazy chce spouštět sám a ke každé volbě dostat vysvětlení.
