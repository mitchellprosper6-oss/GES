# GES website

New website for Geospatial Environmental Solutions (GES). Plain HTML, CSS and a little JavaScript, so it works on any web host (GitHub Pages, Netlify, cPanel, etc.) with no build step.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `boundary-surveys.html` | Boundary surveys (main SEO landing page) |
| `topographic-surveys.html` | Topographic surveys (second SEO landing page) |
| `services.html` | All services |
| `about.html` | About, mission and team |
| `library.html` | Library of reports, research, outputs, photos, videos, guides |
| `contact.html` | Get in touch: form and contact details |

Shared files: `styles.css`, `site.js`, `sitemap.xml`, `robots.txt`.

## Adding your photos

Every photo space is a dashed box in the HTML marked with an `IMAGE PLACEHOLDER` comment. To swap one:

1. Put your picture in the `images/` folder, for example `images/drone-flight.jpg` (JPEG or WebP, ideally under 300 KB).
2. Replace the whole `<figure class="ph" ...>...</figure>` block with the line from the comment above it, e.g.
   `<img class="photo" src="images/drone-flight.jpg" alt="Drone surveying a coal tip in South Wales" style="aspect-ratio:4/3">`
3. Write a short, descriptive `alt` text that includes words people search for (for example "boundary survey", "Pontypridd"). It helps Google.

## Library items

Each card in `library.html` is a slot. Change its title, description and category (`data-cat`: reports, research, outputs, photos, video, guides), replace the cover placeholder, and point the `Open` link at your PDF (put PDFs in a `files/` folder) or video URL.

## Contact form

As built, the form opens the visitor's email app with the enquiry filled in, addressed to contact@geoenvsol.co.uk. To receive enquiries directly without the email app, sign up for a free form service such as Formspree, then in `contact.html` change `<form id="cform" class="form" novalidate>` to `<form id="cform" class="form" action="https://formspree.io/f/YOUR_ID" method="POST">` and delete the "Contact form" block at the bottom of `site.js`.

## SEO built in

- Page titles and descriptions target "boundary survey" and "topographic survey" with Pontypridd, Cardiff and South Wales.
- Structured data (schema.org) for the business, each landing service, FAQs and breadcrumbs, so Google can show rich results.
- `sitemap.xml` and `robots.txt`. After going live, submit `https://geoenvsol.co.uk/sitemap.xml` in Google Search Console.
- Canonical URLs point to `https://geoenvsol.co.uk/...`. If your old site used different page addresses, set up redirects from the old addresses to the new ones when you switch.
- Next steps that help most: claim or update your Google Business Profile with the same name, address and phone; add real photos with good alt text; add a share image (`og:image`, see the comment in each page head).

Check the areas served (Pontypridd, Rhondda Cynon Taf, Cardiff, South Wales) and the boundary survey wording, which is new, and adjust to match the work you actually do.
