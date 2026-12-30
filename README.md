# Kwaku Agyeman-Manu Junior — personal site

Personal site built with [Astro](https://astro.build).

## Run it
    npm install      # first time only
    npm run dev      # opens at http://localhost:4321

## Add things
Copy the `_template.md` in each folder, rename it, fill it in:
- Essays → `src/content/writing/`
- Reviews (books, games, films, shows) → `src/content/reviews/`
- Projects → `src/content/projects/`

`draft: true` = visible locally, hidden on the live site.

## Update your status
Edit `src/data/site.ts`: tagline, links, "current coordinates", and what you're reading.

## Colors and fonts
`src/styles/global.css` — the `:root` block (day) and `[data-watch='night']` block (night).
