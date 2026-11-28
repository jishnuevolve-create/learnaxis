# Learn Axis Institute Website

A one-page marketing site for **Learn Axis Institute**, built with React 18, Vite 5, Tailwind CSS 3 and Lucide icons. Its main job is to bring in student enquiries through WhatsApp and an online enquiry form.

---

## 1. Install and run locally

Requirements: **Node.js 18 or newer** (https://nodejs.org).

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server at http://localhost:5173
```

> In development the enquiry form cannot reach the PHP handler, because Vite does not run PHP. It shows a clear "not sent" message, which is expected. Test real submissions on the live server, or switch the provider to Web3Forms or Formspree (see section 5).

## 2. Project structure

```
public/
  images/            photos (WebP), logo, social-share image
  enquiry.php        enquiry-form email handler for Hostinger (PHP)
  .htaccess          HTTPS, caching and compression rules for Apache
  favicon.svg  robots.txt  sitemap.xml
src/
  config/siteConfig.js   ← contact details, WhatsApp number, form provider
  data/courses.js        ← the course list (title, description, image)
  data/content.js        ← nav links, About statement, benefits, journey steps, careers, FAQ
  utils/whatsapp.js      WhatsApp click-to-chat link builder
  utils/submitEnquiry.js sends the form to the configured service
  utils/validation.js    form validation rules
  utils/smoothScroll.js  smooth scrolling (Lenis) and in-page link handling
  hooks/                 parallax, magnetic buttons, active-section tracking
  components/            one file per section, plus ui/ (Logo, Reveal, ScrollText, CountUp…)
  App.jsx  main.jsx  index.css
```

**Page sections, in order:** Hero (full-screen photo + program finder) → program ticker → About (scroll-revealed statement) → Courses (pinned horizontal showcase on desktop, swipe carousel on mobile) → Why Learn Axis (bento grid) → Getting started (5-step journey) → Career pathways → FAQ → Contact / enquiry form → Footer with final call-to-action.

All motion (intro, parallax, reveals, smooth scrolling) switches off automatically for visitors who enable *reduce motion* in their device settings.



## 3. Change contact details and the WhatsApp number

Open **`src/config/siteConfig.js`**. Every value in `[square brackets]` is a placeholder:

```js
contact: {
  phoneDisplay: '+91 98765 43210',   // how it appears on the site
  phoneDial: '919876543210',         // digits only, with country code (tap-to-call)
  email: 'info@learnaxis.in',
  address: 'Shop 12, Main Road, City, State 000000',
  mapUrl: 'https://maps.google.com/?q=...', // optional
},
whatsapp: {
  number: '919876543210',            // digits only: country code + number, no "+" or spaces
  displayNumber: '+91 98765 43210',
  defaultMessage: 'Hello Learn Axis Institute, ...',
},
```

This one change updates the navbar, hero, course cards, enquiry section, FAQ, footer and floating WhatsApp button. Links use the official `https://wa.me/<number>?text=<message>` format. Until a real number is set, WhatsApp opens and asks the visitor to pick a contact, so no link is broken.

**Social media:** add official profile URLs under `social`. Icons only appear for links that are filled in.

**Domain / SEO:** replace `https://www.example.com` in `index.html`, `public/sitemap.xml`, `public/robots.txt` and `siteConfig.siteUrl`. Also fill in the address placeholders in the JSON-LD block in `index.html`.

**Logo and colours:** the logo in the navbar and footer is a vector rebuild of the Learn Axis logo (`src/components/ui/Logo.jsx`), so it stays sharp at any size. The original file is `public/images/learn-axis-logo.png`. Brand colours come from the logo: teal `#01474F` and orange `#E8763A`. They're defined in `tailwind.config.js` as `brand` and `accent`. If you have an official SVG logo, it can replace the wordmark in `Logo.jsx`.

## 4. Update course information

Edit **`src/data/courses.js`**. Each course has:

| Field | Purpose |
|---|---|
| `id` | unique, URL-safe id |
| `title` | course name (used on cards, form dropdown, footer and WhatsApp messages) |
| `category` | small badge on the card |
| `description` | one or two sentences |
| `image` / `imageAlt` | photo in `public/images/` and its description |

Adding or removing an entry updates the grid, dropdown, footer and FAQ automatically. If you change course names, also update the `$COURSES` list at the top of `public/enquiry.php`, which only accepts known courses.

FAQ answers, benefits and career categories are in **`src/data/content.js`**.

**Images:** the photos are licensed stock images from Unsplash, used as stand-ins. To use real institute photos, put them in `public/images/` with the same file names, or point to new names in the data files. Portrait images around 900×1100 work best for course and career cards, and a wide image around 1800×1100 for the hero. WebP keeps them small.

## 5. Connect the enquiry form

Choose a provider in `siteConfig.enquiryForm.provider`. The form only shows success when the service confirms delivery. Otherwise visitors see an error and a one-click option to send the same details on WhatsApp.

### Option A: PHP mail on Hostinger (default, `provider: 'php'`)
1. Open `public/enquiry.php` and set:
   ```php
   const RECIPIENT_EMAIL = 'admissions@yourdomain.com';
   const FROM_EMAIL      = 'no-reply@yourdomain.com';
   ```
   `FROM_EMAIL` should be a mailbox on your own domain. Create it in **hPanel → Emails** so messages aren't marked as spam.
2. Build and upload (section 7). The form posts to `./enquiry.php`.
3. Send a test enquiry and check the inbox, including the spam folder.

The handler validates every field again on the server, blocks header injection, has a honeypot field against bots, and limits each visitor to one submission per 30 seconds.

### Option B: Web3Forms (`provider: 'web3forms'`)
Get a free access key at https://web3forms.com and paste it into `web3formsAccessKey`.

### Option C: Formspree (`provider: 'formspree'`)
Create a form at https://formspree.io and paste its endpoint, for example `https://formspree.io/f/abcdwxyz`, into `formspreeEndpoint`.

### Option D: Your own API (`provider: 'custom'`)
Set `customEndpoint`. The form POSTs JSON with these fields: `fullName, phone, email, course, contactMethod, message, submittedAt, page`. Reply with HTTP 2xx and `{ "success": true }`.

## 6. Production build

```bash
npm run build      # outputs the static site to /dist
npm run preview    # optional: preview the build at http://localhost:4173
```

The build inlines its CSS and JavaScript into `dist/index.html` (via `scripts/inline-build.mjs`). That means you can **double-click `dist/index.html` to view the site without a server**. Note that the root `index.html` is Vite's source file and only shows a "how to view" notice if opened directly.

## 7. Deploy to Hostinger Premium (shared hosting)

1. Run `npm run build`.
2. In **hPanel → Websites → Manage → File Manager**, open `public_html` and remove the default `default.php` or `index.php` if present.
3. Upload **everything inside `dist/`**, not the `dist` folder itself. That includes `index.html`, `images/`, `enquiry.php`, `.htaccess`, `favicon.svg`, `robots.txt` and `sitemap.xml`. The File Manager hides dot-files, so make sure `.htaccess` was uploaded. Uploading a zip and extracting it in place is the quickest way.
4. In **hPanel → Security → SSL**, enable the free SSL certificate. `.htaccess` redirects HTTP to HTTPS.
5. Configure the form (section 5) and send a test enquiry.
6. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

Asset paths are relative (`base: './'` in `vite.config.js`), so the site also works from a sub-folder.

## 7b. GitHub Pages (preview hosting)

The workflow in `.github/workflows/deploy-pages.yml` builds the site and publishes it to GitHub Pages on every push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The site is then served at `https://<user>.github.io/<repo>/`.

GitHub Pages only serves static files, so `enquiry.php` does not run there. While the site is hosted on Pages, set `enquiryForm.provider` to `'web3forms'` or `'formspree'` in `src/config/siteConfig.js`. On Hostinger the PHP handler works as described above.

## 8. Before going live

- [ ] All `[placeholders]` in `siteConfig.js`, `enquiry.php` and `index.html` replaced
- [ ] WhatsApp number tested on a phone
- [ ] Test enquiry received by email
- [ ] Domain updated in `index.html`, `sitemap.xml` and `robots.txt`
- [ ] Real institute photos and logo swapped in (optional)
- [ ] Only verified claims added (accreditation, placements, fees, durations)
