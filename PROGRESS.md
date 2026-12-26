# Postup
Poslední lekce: 3, Routing v `pages/` (hotovo, 2026-12-26)
Další: 4 `NuxtLink`, `navigateTo`, prefetching

## Lekce
- [x] 1 Založení projektu (2026-12-26; v úkolu chybělo jen `formatPrice` v endpointu)
- [x] 2 Konfigurace a auto-imports (2026-12-26, kontrola správně)
- [x] 3 Routing (2026-12-26; `articles.ts` doporučeno přesunout z `pages/` do `app/utils/`)

## Slabá místa
- `server/routes` × `server/api` (prefix URL); auto-import v `shared/utils` neplatí pro podsložky
- vnořené routy: `foo.vue` je obal s `<NuxtPage>`, `foo/index.vue` je sourozenec `[id].vue`
- TypeScript: `[]` jako typ znamená prázdné pole (správně `string[]`), `number` × `Number`

## Vrátit se k
- Moduly (`npx nuxt module add`), šablony `ui`, `content`, `module`, `layer`
- Před prvním commitem přidat `.claude/settings.local.json` do `.gitignore`

- `[ssr]` logy v konzoli (devLogs): v Nuxt 4.7.1 se samy nevypsaly, s pluginem na hook `dev:ssr-logs` ano; vrátit se u lekce 17

## Poznámky o tom, jak se mi učí
- Spíš preferuje explicitní importy, aby bylo vidět, odkud co je.
- Příkazy chce spouštět sám a ke každé volbě dostat vysvětlení.
