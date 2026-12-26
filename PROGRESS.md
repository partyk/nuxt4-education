# Postup
Poslední lekce: 2, `nuxt.config.ts`, auto-imports, `app.vue` (hotovo, 2026-12-26)
Další: 3 routing (žák viděl video díl 2 „routing a navigation")

## Lekce
- [x] 1 Založení projektu (2026-12-26; v úkolu chybělo jen `formatPrice` v endpointu)
- [x] 2 Konfigurace a auto-imports (2026-12-26, kontrola správně)

## Slabá místa
- `server/routes` × `server/api` (prefix URL); auto-import v `shared/utils` neplatí pro podsložky

## Vrátit se k
- Moduly (`npx nuxt module add`), šablony `ui`, `content`, `module`, `layer`
- Před prvním commitem přidat `.claude/settings.local.json` do `.gitignore`

- `[ssr]` logy v konzoli (devLogs): v Nuxt 4.7.1 se samy nevypsaly, s pluginem na hook `dev:ssr-logs` ano; vrátit se u lekce 17

## Poznámky o tom, jak se mi učí
- Spíš preferuje explicitní importy, aby bylo vidět, odkud co je.
- Příkazy chce spouštět sám a ke každé volbě dostat vysvětlení.
