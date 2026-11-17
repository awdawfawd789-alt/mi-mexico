# Restaurante Mi México — restaurantemimexico.com

Static site (no build step). Deploy on Vercel: import this repo, Framework Preset **Other**, leave build/output settings empty.

- `index.html` — the whole site (ES/EN toggle, slideshow, menu, FAQ, map)
- `img/` — optimized photos, logo, icons, `og-image.jpg` (social share card)
- `robots.txt`, `sitemap.xml` — search engines (AI crawlers explicitly allowed)
- `llms.txt` — plain-text facts for AI assistants (ChatGPT, Claude, Perplexity)
- `vercel.json` — caching, security headers, www → apex redirect

## After deploying
1. Vercel → Project → Settings → Domains: add `restaurantemimexico.com` and `www.restaurantemimexico.com`.
2. Google Search Console: add the domain, submit `https://restaurantemimexico.com/sitemap.xml`.
3. Bing Webmaster Tools: import from Search Console.
4. Google Business Profile: set website to `https://restaurantemimexico.com`, keep name/address/phone identical to the site.
5. Fill in still-missing info: opening hours, Facebook & Instagram URLs (add to `sameAs` in the JSON-LD and the buttons in the Visit section).
