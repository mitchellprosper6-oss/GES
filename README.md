# GES website

New website for Geospatial Environmental Solutions (GES). Plain HTML, CSS and a little JavaScript, so it works on any web host (GitHub Pages, Netlify, cPanel, etc.) with no build step.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `boundary-surveys.html` | Boundary surveys (main SEO landing page) |
| `topographic-surveys.html` | Topographic surveys (second SEO landing page) |
| `services.html` | All services, in Commercial and Research groups |
| `research-papers.html` | Library of research papers |
| `help.html` | Access helpful information: "Know what type of service you will need?" quiz, survey types and FAQs |
| `projects.html` | Projects |
| `blog.html` + `blog-*.html` | Blog and individual posts |
| `about.html` | About: who we are, mission, team, why choose us, partners |
| `testimonials.html` | Testimonials (spaces for real client reviews) |
| `gallery.html` | Gallery of project photos |
| `contact.html` | Get in touch: form and contact details |

Shared files: `styles.css`, `site.js`, `sitemap.xml`, `robots.txt`.

## Adding your photos

Every photo space is a grey box with a label saying what picture should go there, and an HTML comment marked `PHOTO` just above it. To swap one:

1. Put your picture in the `images/` folder, for example `images/boundary-survey.jpg` (JPEG or WebP, ideally under 300 KB; wide hero photos about 2400 px across).
2. Replace the whole `<figure class="ph ...">...</figure>` block with the `<img ...>` line from the comment, changing the file name, e.g.
   `<img class="photo r4-3" src="images/boundary-survey.jpg" alt="Boundary survey of a farm in Kent">`
   Keep the classes from the comment (such as `fill` on the hero, banners and tall tiles) so the photo fills its space.
3. Write a short, descriptive `alt` text with words people search for (for example "boundary survey", the town). It helps Google.

## Projects, research papers, testimonials and blog

- **Projects** (`projects.html`): each card is a slot. Change its title, summary and category (`data-cat`: boundary, topographic, monitoring, video), replace the photo placeholder and point the link at a PDF (put PDFs in a `files/` folder) or video.
- **Research papers** (`research-papers.html`): each row is one paper. Change the title, authors, journal and year, and link the PDF or journal page.
- **Testimonials** (`testimonials.html`): replace each card's text with a real client's words, name or initials and town, with their permission.
- **Blog**: copy a `blog-*.html` post page, change the words and photo, and add a card for it in `blog.html` and a line in `sitemap.xml`.

## Contact form

As built, the form opens the visitor's email app with the enquiry filled in, addressed to contact@geoenvsol.co.uk. To receive enquiries directly without the email app, sign up for a free form service such as Formspree, then in `contact.html` change `<form id="cform" class="form" novalidate>` to `<form id="cform" class="form" action="https://formspree.io/f/YOUR_ID" method="POST">` and delete the "Contact form" block at the bottom of `site.js`.

## SEO built in

- Page titles and descriptions target "boundary survey" and "topographic survey" across England (and Wales).
- Structured data (schema.org) for the business, each landing service, FAQs and breadcrumbs, so Google can show rich results.
- `sitemap.xml` and `robots.txt`. After going live, submit `https://geoenvsol.co.uk/sitemap.xml` in Google Search Console.
- Canonical URLs point to `https://geoenvsol.co.uk/...`. If your old site used different page addresses, set up redirects from the old addresses to the new ones when you switch.
- Next steps that help most: claim or update your Google Business Profile with the same name, address and phone; add real photos with good alt text; add a share image (`og:image`, see the comment in each page head).

Check the areas served (England and Wales) and the boundary survey wording, which is new, and adjust to match the work you actually do.

## Security

The site is static: no database, no login, no server code and no third-party scripts, so there is very little to attack. What is built in:

- **No secrets in the site.** There are no API keys, passwords or tokens anywhere in the code. Keep it that way: if you ever need a key (for example a paid form or map service), put it in a serverless function or the service's own dashboard, never in these files.
- **Visitor input is treated as plain text.** The contact form never writes what people type into the page; it only URL-encodes it into an email. The library search only reads text. Inputs have length limits and a hidden spam trap.
- **Strict Content Security Policy.** Every page carries a CSP that only allows the site's own script and styles plus Google Fonts. No inline JavaScript or inline styles are used, so injected code cannot run.
- **Security headers for your host**, ready to go: `_headers` (Netlify, Cloudflare Pages), `vercel.json` (Vercel) and `.htaccess` (Apache / cPanel hosting). They add HTTPS-only (HSTS), clickjacking protection, no MIME sniffing, a strict referrer policy and a permissions policy. GitHub Pages cannot set headers; the CSP in each page still applies there, and you should tick "Enforce HTTPS" in the repo's Pages settings.
- **`.well-known/security.txt`** tells anyone who finds a problem how to report it. Update the Expires date each year.

### Your checklist (the parts only you can do)

1. **GitHub:** turn on two-factor authentication (Settings, Password and authentication), ideally with an authenticator app or passkey, not SMS. Keep the repo private. Add branch protection on `main` so changes go through a pull request.
2. **Domain registrar** (where geoenvsol.co.uk is registered): turn on two-factor authentication and registrar lock / transfer lock. Use a unique password.
3. **Hosting account:** turn on two-factor authentication. Make sure HTTPS is on and set to redirect.
4. **Email for the domain:** ask your email provider to set up SPF, DKIM and DMARC records, so nobody can send emails pretending to be contact@geoenvsol.co.uk.
5. **Passwords:** use a password manager and a different password for each of these accounts.
6. **Updates:** this site has no packages or plugins to update. If you later add any, turn on Dependabot alerts in the GitHub repo.
7. **After going live:** test your headers at securityheaders.com and your HTTPS at ssllabs.com.
