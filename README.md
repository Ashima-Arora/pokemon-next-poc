# Pokémon field guide

A Next.js App Router and TypeScript proof of concept. The demo account is **John** with password **1234** (case-sensitive).

## Run locally

Install Node.js 22 LTS or later. From this folder run:

    npm ci
    npm run dev

Open http://localhost:3000. Installation generates a random local signing secret. To run a production build locally, use `npm run build` and `npm start`. Use `npm run typecheck` to check TypeScript. A deployment should supply the same private SESSION_SECRET of at least 32 characters to all instances and serve over HTTPS.

## Routes

| URL | Signed out | Signed in |
| --- | --- | --- |
| / | Login form | 404 |
| /random-pokemon | 404 | One random entry from the 20-Pokémon list |
| /pokemon-list | 404 | 20 linked cards |
| /pokemon-details?id=1 | 404 | Image, name and abilities |
| Any unknown page | 404 | 404 |

A successful login opens the random page. Each fresh random-page request draws independently, so consecutive results can match. Card links carry the Pokémon ID and the originating screen in the query string. The Back link returns to that screen. Direct detail links default to returning to the list. A missing or invalid ID displays the not-found page.

## Implementation

- The login and logout Server Actions set and clear a signed, expiring HTTP-only cookie. The route proxy handles disallowed visits before rendering starts.
- The shared protected layout contains the navigation. The current section is underlined, including on the detail page.
- Server Components fetch the supplied PokéAPI endpoints. Next.js caches successful Pokémon lookups for 24 hours. Random selection happens per request.
- App Router splits pages by route. The shared loading and error boundaries handle pending requests and provide a retry action. Cards use next/image to lazy-load Dream World artwork. The supplied unpkg URL returned HTTP 404, so the first 20 sprites are bundled from the PokeAPI/sprites repository (sprites/pokemon/other/dream-world).
- Runtime dependencies are Next.js, React and React DOM. Pokémon data and artwork require internet access.
