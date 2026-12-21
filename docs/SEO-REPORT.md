# SEO Report – Jesus Gospel Ministries (jesusgospelministries.in)

Date: 11 December 2026. Covers the SEO rebuild of the website in this repository.

---

## 1. SEO audit report

### Before

- **One URL for everything.** The site was a single-page React app at `/`. Google saw one URL with one title and description.
- **Nothing crawlable without JavaScript.** The HTML Google first receives was an empty `<div id="root">`.
- **No technical basics.** There was no sitemap, no robots.txt, no canonical, no Open Graph or Twitter tags, no structured data and no web manifest. The favicon was a single JPG.
- **No pages for search to land on.** No branch, pastor, timings or events pages existed.
- **Weak image setup:**
  - File names like `apbc-meet-3.jpg` and `construction-07.jpg`.
  - Many images were 1–4 MB JPGs.
  - No WebP, no `width`/`height`, and no responsive sizes.
- **Render-blocking fonts.** Google Fonts loaded via a CSS `@import`.

### After

- **15 indexable pages, pre-rendered to static HTML at build time** (`npm run build`).
  - Every page's full text, links, images and structured data are in the HTML, so Google can read them without running JavaScript.
  - React then hydrates the page, so every interactive feature still works: menu, lightbox, gallery filters, videos, "Today" badges and UPI section.
- **Unique metadata per page:** title, meta description, canonical URL, Open Graph and Twitter card tags, and a breadcrumb trail (visible and in schema).
- **Automated SEO checks on every build.** The build fails if any page:
  - has more or fewer than one `<h1>`;
  - has a title over 62 characters;
  - has a description outside 70–165 characters;
  - shares a title or description with another page;
  - has an image without alt text.
- **Generated files:** `sitemap.xml` with image entries, `robots.txt`, a branded favicon set, an app manifest and a 1200×630 social share image.
- **Image work:**
  - All 96 photos were renamed to descriptive names (e.g. `ap-bishops-council-meet-3.jpg`, `church-construction-roof-slab-07.jpg`).
  - Each image gets WebP versions at 480/960/1600 px, served through `<picture>`, with `width`/`height`, lazy loading and real alt text and captions.
  - Video poster images were added and videos are set to `preload="none"`.
- **Optional GA4 and Search Console tags,** switched on by environment variables (see section 7).

**Tested in headless Chrome** on all 15 pages plus the 404 page at 390 px mobile width:

- Hydration succeeded with no console errors and no horizontal overflow.
- The mobile menu, lightbox and gallery filters work.
- No images are broken.

---

## 2. Optimized pages

| URL | Title |
|---|---|
| `/` | Jesus Gospel Ministries \| Christian Church in Andhra Pradesh |
| `/about/` | About Jesus Gospel Ministries – Our Mission & Vision |
| `/bishop-peram-sundara-rao/` | Bishop Peram Sundara Rao – Pastor Profile & Achievements |
| `/branches/` | Church Branches in Palnadu District \| Jesus Gospel Church |
| `/branches/machavaram/` | Jesus Gospel Church Machavaram – Worship & Prayer Timings |
| `/branches/kothapalem/` | Jesus Gospel Church Kothapalem – Worship & Prayer Timings |
| `/branches/piduguralla/` | Jesus Gospel Church Piduguralla – Worship & Prayer Timings |
| `/branches/vemavaram/` | Jesus Gospel Church Vemavaram – Worship & Prayer Timings |
| `/branches/pinnelli/` | Jesus Gospel Church Pinnelli – Worship & Prayer Timings |
| `/service-timings/` | Sunday Service & Prayer Meeting Timings \| Jesus Gospel Church |
| `/events/` | Church Events & Gospel Meetings \| Jesus Gospel Ministries |
| `/gallery/` | Church Photo Gallery \| Jesus Gospel Ministries |
| `/church-construction/` | New Church Construction Updates \| Jesus Gospel Ministries |
| `/bible-messages/` | Bible Messages & Telugu Scripture \| Jesus Gospel Ministries |
| `/contact/` | Contact Jesus Gospel Ministries – Machavaram, Andhra Pradesh |
| `/404.html` | Page not found (`noindex`, not in the sitemap) |

### How the requested content pages map to these URLs

- **About, Mission and Vision:** `/about/`.
- **Pastor Profile and Achievements:** `/bishop-peram-sundara-rao/`.
- **Branches:** `/branches/`, with one dedicated page per branch.
- **Prayer and Worship Timings:** `/service-timings/`.
- **Gospel Meetings:** a section of `/events/` (`/events/#gospel-meetings`). There is not yet enough distinct content for its own page, and a thin separate page would duplicate `/events/`.
- **Events:** `/events/`.
- **Construction Updates:** `/church-construction/`.
- **Gallery:** `/gallery/`.
- **Bible Messages and Sermons:** `/bible-messages/`.

### What each branch page contains

- Name in English and Telugu.
- Full address.
- An embedded Google Map and a "Get directions" link.
- A table of Sunday and prayer timings.
- Phone and WhatsApp contacts.
- Photos, where the church has supplied them.
- A local introduction.
- Its own `Church` schema.

### Preserved from the old single page

The home page keeps all of its sections and the old anchor links: `#about`, `#bishop`, `#branches`, `#events`, `#achievements`, `#gallery`, `#construction` and `#support`.

---

## 3. Keyword mapping

Each target phrase is mapped to one primary page, so pages don't compete with each other. Keywords appear in the title, the H1 or headings, and natural body text. They are not repeated or stuffed.

| Keyword | Primary page | Supporting pages |
|---|---|---|
| Jesus Gospel Ministries | `/` | `/about/`, `/contact/` |
| Jesus Gospel Ministries India | `/about/` ("…in Andhra Pradesh, India") | `/` |
| Christian Church in India / Andhra Pradesh | `/` | `/branches/` |
| Gospel Ministry in Andhra Pradesh | `/about/` | `/bishop-peram-sundara-rao/` |
| Christian Worship Services | `/service-timings/` | each branch page |
| Telugu Christian Prayer Meetings | `/service-timings/` | `/events/`, each branch page |
| Sunday Church Services | `/service-timings/` | each branch page ("Sunday worship 9:30 AM", etc.) |
| Christian Gospel Preaching | `/bible-messages/` | `/events/#gospel-meetings` |
| Local keywords: "church in Machavaram", "church in Piduguralla", "Jesus Gospel Church Kothapalem", "Jesus Gospel Church Vemavaram", "Jesus Gospel Church Pinnelli", Palnadu | the matching `/branches/<place>/` page | `/branches/` |
| Bishop Peram Sundara Rao | `/bishop-peram-sundara-rao/` | `/`, `/about/` |
| Telugu terms: ఆరాధన, ప్రార్థన, పర్ణశాలల పండుగ, place names in Telugu | the pages where they naturally appear | — |

---

## 4. Sitemap and robots.txt

- **`robots.txt`** (source file: `public/robots.txt`):
  ```
  User-agent: *
  Allow: /

  Sitemap: https://jesusgospelministries.in/sitemap.xml
  ```
- **`sitemap.xml`** is generated on every build from the route list in `src/routes.tsx`:
  - It lists all 15 canonical URLs.
  - Each URL has a `lastmod`, a `changefreq` and a priority.
  - Each URL lists the images on that page (`image:image`), which helps Google Images.
  - Adding a new route adds it to the sitemap automatically.
- **Redirects** (pick the one for your host):
  - `public/_redirects` (Netlify, Cloudflare Pages):
    - www and http go to `https://jesusgospelministries.in` with a 301.
    - `/index.html` goes to `/`.
    - Old URLs without a trailing slash go to the clean URL.
  - `public/.htaccess` (Apache, cPanel):
    - Forces HTTPS and the non-www host.
    - Redirects `/index.html` to `/` and serves `404.html` for missing pages.
    - Sets cache headers.
  - Other hosts (Vercel, Firebase, Nginx) need the same rules in their own config. Tell the developer which host you use.

---

## 5. Structured data (JSON-LD)

Each page has one `@graph`, and items are linked by `@id`:

| Page | Schema types |
|---|---|
| `/` | WebPage, Organization, WebSite, Church, Person |
| `/about/` | AboutPage, BreadcrumbList |
| `/bishop-peram-sundara-rao/` | ProfilePage, BreadcrumbList, Person (jobTitle, alumniOf, hasCredential, memberOf) |
| `/branches/` | CollectionPage, BreadcrumbList, Organization, Church ×5 |
| `/branches/<place>/` | WebPage, BreadcrumbList, Church (address, hasMap, telephone, image, containedInPlace, recurring `event`s with eventSchedule) |
| `/service-timings/` | WebPage, BreadcrumbList, Event ×5 (recurring meetings) |
| `/events/` | WebPage, BreadcrumbList, Event ×5, VideoObject |
| `/gallery/` | CollectionPage, BreadcrumbList, VideoObject ×2 |
| `/church-construction/` | WebPage, BreadcrumbList, VideoObject ×3 |
| `/bible-messages/` | WebPage, BreadcrumbList, VideoObject |
| `/contact/` | ContactPage, BreadcrumbList, Organization |

### Validation done

- Every JSON-LD block on every built page was parsed successfully.
- `@id` references resolve.
- Each page's canonical matches its URL.

### Data integrity

- Everything in the schema comes from the church's own materials: brochure, calendars, certificates, ID cards and the address card.
- **No reviews or ratings were added.**
- No founder date, membership numbers or other unconfirmed facts were added.
- **Event schema covers only the real recurring meetings,** such as the 5th-of-month all-night prayer and the weekly meetings:
  - Each event uses its published day and time and `eventSchedule` in Asia/Kolkata.
  - The "next" `startDate` is computed at build time, so rebuild the site at least monthly (see section 8).

### Your validation step after going live

Run these URLs through Google's Rich Results Test (search.google.com/test/rich-results) and the Schema Markup Validator (validator.schema.org):

- `/`
- `/branches/machavaram/`
- `/events/`
- `/bishop-peram-sundara-rao/`

---

## 6. Technical SEO checklist

- [x] A unique title (≤62 chars) and meta description (70–165 chars) on every page. The build enforces this.
- [x] A self-referencing canonical on every page; the 404 page is `noindex`.
- [x] Clean, lowercase, hyphenated URLs with a trailing slash.
- [x] Exactly one H1 per page and a logical H2/H3 hierarchy.
- [x] Visible breadcrumbs plus BreadcrumbList schema.
- [x] Pre-rendered HTML, so content is crawlable without JavaScript.
- [x] `sitemap.xml` (with images) and `robots.txt`.
- [x] Open Graph and Twitter `summary_large_image` tags, with a 1200×630 share image.
- [x] Favicons at 32, 192 and 512 px, an apple-touch-icon, a web manifest and `theme-color`.
- [x] `lang="en-IN"`, with Telugu text in Unicode so it is indexable.
- [x] Structured data: Organization, WebSite, Church, Person, Event, VideoObject and BreadcrumbList.
- [x] **Images:**
  - Descriptive file names, alt text and captions.
  - WebP in responsive sizes.
  - `width`/`height` set, which prevents layout shift (CLS).
  - Lazy loading below the fold, and `fetchpriority=high` on the hero image.
- [x] **Videos:** poster images, `preload="none"` and explicit dimensions.
- [x] **Performance:**
  - Fonts use preconnect and `display=swap`, with no `@import`.
  - About 77 KB of gzipped JavaScript.
  - Static HTML.
- [x] **Accessibility:**
  - A skip link and `aria-current` in the navigation.
  - Labelled buttons and a keyboard-closable lightbox.
  - Semantic `<address>`, `<table>` and `<figure>`.
  - Sufficient contrast.
- [x] **Mobile:** responsive at 390 px with no horizontal overflow, tested in headless Chrome.
- [x] HTTPS, non-www and `/index.html` redirects, in `_redirects` and `.htaccess`.
- [x] Optional GA4 and Search Console verification through environment variables.
- [ ] **HTTPS certificate** is active on the live domain (the host needs to confirm this).
- [ ] **Google Business Profile** for Jesus Gospel Church, Machavaram (see section 7).

---

## 7. Google Search Console and Analytics setup

1. **Verify the site.**
   1. Go to search.google.com/search-console and add a property.
   2. **Recommended: Domain property.** Enter `jesusgospelministries.in` and add the TXT record Google gives you at your domain registrar's DNS settings. This covers http, https and www.
   3. **Alternative: URL-prefix property** with the HTML tag method.
      - Copy only the `content="…"` value.
      - Create `.env.production` in the project with `VITE_GOOGLE_SITE_VERIFICATION=<that value>`, or set it in your host's environment variables.
      - Run `npm run build`, deploy, then click **Verify**.
2. **Submit the sitemap.** Go to Sitemaps, enter `sitemap.xml`, and click Submit.
3. **Request indexing.** Use URL Inspection on `/`, `/branches/` and each branch page, and click **Request indexing**.
4. **Check after 1–2 weeks:**
   - Pages report: are all 15 pages indexed?
   - Enhancements: are breadcrumbs, events and videos valid?
   - Core Web Vitals and Mobile usability.
5. **Google Analytics 4.**
   1. Create a GA4 property and web stream at analytics.google.com.
   2. Copy the Measurement ID (`G-XXXXXXX`).
   3. Set `VITE_GA_MEASUREMENT_ID=G-XXXXXXX`, then rebuild and deploy.
   4. In Search Console, open Settings, then Associations, and link the GA4 property.
6. **Google Business Profile.** This matters most for local search ("church near me", "church in Machavaram").
   1. At business.google.com, create a profile for **Jesus Gospel Church, Machavaram**.
      - Category: *Church*.
      - Use exactly the address and phone on the website.
      - Set the website to `https://jesusgospelministries.in/branches/machavaram/`.
      - Add Sunday and weekday hours and photos.
   2. Repeat for each branch that has a building and a person who can receive Google's verification.
   3. Keep the name, address and phone identical everywhere (NAP consistency).
   4. Reviews should come only from real members. Do not post or buy reviews.

---

## 8. Remaining SEO issues and recommendations

### Needs information from the church

1. **Branch addresses.**
   - Postal codes are confirmed only for Machavaram (522435) and Piduguralla (522413).
   - Kothapalem, Vemavaram and Pinnelli need full addresses with PIN codes.
   - All branches need exact map pins. The maps currently search by address text.
   - Send these and they go into `src/data/site.ts`.
2. **Mission and vision wording** on `/about/` is drawn from Mark 16:15 and John 3:16, which the church uses on its banner and logo. The church should confirm or rewrite it.
3. **Email domain.** The listed email is `info@jesusgospelchurch.com`, a different domain from the website (`jesusgospelministries.in`). Confirm this address works; an address @jesusgospelministries.in would be more consistent.
4. **Sermons.** `/bible-messages/` has scripture used in church materials, but no sermon recordings or written messages yet. Regular sermon posts (text, or YouTube with a summary) would be the biggest content win for "gospel preaching" searches.
5. **Branch photos.** Kothapalem and Vemavaram have no photos yet.

### Technical follow-ups

6. **Rebuild regularly.** Rebuild and redeploy at least once a month, or set up a scheduled build on the host. Event `startDate`s in the schema and `lastmod` in the sitemap are set at build time. Visible dates on the page update automatically in the browser.
7. **Videos are not compressed** (15 MB in total) because no video encoder was available. One 33 MB video from the WhatsApp exports was left out. Re-encoding to H.264 at about 1 Mbps, or uploading to YouTube and embedding, would help mobile speed.
8. **Image weight.** `public/images` is about 49 MB, mostly the original JPGs kept for downloads and lightbox fallbacks. Pages load the WebP versions, so visitors don't pay this cost, but hosting storage does.
9. **Short construction clips.** Two construction videos are only 2 seconds long; longer clips would make better VideoObjects.
10. **Unused files.** `src/assets/chruch.jpg`, `senior-pastor.jpg`, `sister.jpg` and `src/assets/gallery/rev-peram-sundharao.jpg` are unused and can be deleted.
11. **Hosting.** Hosting is unknown. Use `_redirects` (Netlify, Cloudflare) or `.htaccess` (Apache), and confirm HTTPS plus the www → non-www redirect on the live domain.
12. **Lint warnings.** Two remaining react-refresh warnings affect development hot-reload only, not SEO or users.

### How to update content

All church facts live in **`src/data/site.ts`**:

- branches, addresses, timings and phone numbers;
- photos and captions;
- videos and scripture.

Edit that file and run `npm run build`. The pages, sitemap, schema and SEO checks all update from it.
