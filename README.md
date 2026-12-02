# Restaurante Mi México — Edinburg, TX

Static site (no build step). Deploy on Vercel: import this repo, Framework Preset **Other**, leave build/output settings empty.

- `index.html` (Spanish) and `en/index.html` (English) — independently indexable pages. Keep menu prices, specials, contact details and their JSON-LD in sync when editing.
- `site.css`, `site.js` — shared layout, carousel, menu tabs and photo viewer. To preview from the repository root run `python -m http.server 8000` and open `http://localhost:8000/` or `/en/`.
- `img/` — optimized photos, logo, icons, `og-image.jpg` (social share card)
- `robots.txt`, `sitemap.xml` — search engines (AI crawlers explicitly allowed)
- `llms.txt` — plain-text facts for AI assistants (ChatGPT, Claude, Perplexity)
- `vercel.json` — caching, security headers, www → apex redirect

## After deploying
1. Verify the URL-prefix property `https://mi-mexico-flax.vercel.app/` in Google Search Console and submit [the sitemap](https://mi-mexico-flax.vercel.app/sitemap.xml). Bing Webmaster Tools can import the verified property.
2. Use the same website, name, address and phone number on the restaurant's verified Google Business Profile. Add opening hours and official social profile URLs once confirmed; lunch-special hours are not business hours.
3. If moving to `restaurantemimexico.com`, first connect and verify the domain and HTTPS in Vercel. Update the origin in both pages, `robots.txt`, `sitemap.xml` and `llms.txt` together; redirect the old origin and submit the new sitemap.
