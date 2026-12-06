# Sahyadri Steel Studio

Website for Sahyadri Steel Studio, a women-led design studio for
stainless-steel kitchens, glass-and-steel wardrobes and vanities, with
studios in Shivamogga and Udupi, Karnataka.

Next.js 16, React 19, Tailwind CSS v4 and Motion, hosted on Cloudflare Workers through the
[OpenNext adapter](https://opennext.js.org/cloudflare).

## Run locally

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # Next.js production build
    npm run preview  # build for Cloudflare and run the Worker locally
    npm run lint

`npx tsc --noEmit` type-checks the project.

## Deploy

The site runs as a Cloudflare Worker (config in `wrangler.jsonc`, adapter
settings in `open-next.config.ts`). Sign in once with `npx wrangler login`,
then:

    npm run deploy   # build and publish to production (indexed by search engines)
    npm run upload   # build and upload a preview version (not indexed)

Only `npm run deploy` lets search engines index the site: it sets
`SITE_INDEXABLE`, which `src/app/layout.tsx` reads at build time (see
`scripts/cloudflare.mjs`). Previews and local builds always send `noindex`.

To deploy on every push instead, connect this repository in the Cloudflare
dashboard (Workers & Pages → the Worker → Settings → Builds) with the build
command `npx opennextjs-cloudflare build`, the production deploy command
`SITE_INDEXABLE=true npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy -- --keep-vars`
and the non-production deploy command `npx opennextjs-cloudflare upload -- --keep-vars`.

**Variables.** `NEXT_PUBLIC_*` values are written into the build, so they
belong in the Worker's *Build variables* (or your shell when deploying from
the command line). The rest are read when a request arrives and belong in
the Worker's *Variables and Secrets*:

| Variable | Where | What |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Build | The site's address, e.g. `https://sahyadristeelstudio.com` (no trailing slash). Used by the sitemap, robots.txt and link previews. |
| `NEXT_PUBLIC_STUDIO_EMAIL` | Build | The email shown on the site. |
| `FORM_ENDPOINT` | Secret | The `/exec` URL of the Google Apps Script that records enquiries in the sheet. |
| `FORM_SECRET` | Secret | A long random string, the same as the script's `FORM_SECRET` property. |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Secret | Optional: also email each enquiry through Resend. |

Deploys keep the variables set in the dashboard (`--keep-vars`). For local
values, use `.env.local`; it is not committed.

**Enquiry form.** Enquiries go to a Google Sheet through the Apps Script in
`scripts/enquiry-sheet.gs`, which can also email the studio. To set it up:

1. Open the sheet → Extensions → Apps Script, and replace the code with
   `scripts/enquiry-sheet.gs`.
2. Project Settings → Script properties: add `FORM_SECRET` (a long random
   string) and, optionally, `NOTIFY_EMAIL`.
3. Deploy → New deployment → Web app, execute as *Me*, access *Anyone*.
   Approve the permissions and copy the `/exec` URL.
4. In Cloudflare (the Worker → Settings → Variables and Secrets) add
   `FORM_ENDPOINT` (that URL) and `FORM_SECRET` (the same string) as secrets.
5. Archive any older deployment (Deploy → Manage deployments) so its URL
   stops working.

Rows land in a "Website enquiries" tab. If either secret is missing, or the
sheet can't be reached, the form hands the visitor to WhatsApp with their
details filled in, so no enquiry is lost.

**Spam limit.** The enquiry form allows 5 submissions a minute per visitor,
counted by Cloudflare's rate-limiting binding (`ENQUIRY_LIMITER` in
`wrangler.jsonc`). Under `next dev` an in-memory count stands in.

## Where to edit content

Almost everything a visitor reads lives in `src/data/`, so most updates
never touch a component.

| What | File |
| --- | --- |
| Every photograph (swap concept images for real ones) | `src/data/images.ts` |
| Site URL, WhatsApp, phone, email, Instagram | `src/data/site.ts` |
| Studio addresses, hours and phone numbers | `src/data/site.ts` (`locations`) |
| Solutions (kitchens, wardrobes, vanities, full home) and their pages | `src/data/services.ts` |
| Concept projects (set `completed: true` for real work) | `src/data/projects.ts` |
| Finishes, hardware, range sizes, kitchen accessories, the six studio numbers, testimonials, partner brands | `src/data/content.ts` |
| Instagram posts, and the switch that shows the section | `src/data/instagram.ts` |
| Header menu | `src/data/navigation.ts` |
| Partner logo files | `public/images/partners/` |
| Privacy page (placeholder) | `src/app/privacy/page.tsx` |

A few short lists sit beside the component that shows them: the studio
facts (`Studio.tsx`), process steps (`Process.tsx`), reasons for steel
(`WhySteel.tsx`), the contact steps (`Contact.tsx`) and the budget bands in
the enquiry form (`EnquiryForm.tsx`).

## How the site is put together

- **Home page** (`src/app/page.tsx`): seven chapters, each carried by one
  photograph or one idea: Hero (the lighting film), Studio (who we are), Spaces (the
  rooms, kitchens first and large), Material (`WhySteel.tsx`: colour outside,
  steel inside; the one place the monsoon is mentioned), Instagram ("From the
  studio"), Process (with timings) and Visit (the two studios, booking and
  WhatsApp). Testimonials ("Homes, as lived in.") sit between Process and
  Visit: short passages from homeowners' Google reviews of the Shivamogga
  studio, in their own words. The finish builder and partner
  logos live on the kitchens page; the full enquiry form on `/contact`.
- **Hero** (`Hero.tsx`): a short film that plays once a visit on load. A dark
  kitchen island's three pendants switch on one after another, warm light
  spreads over the room, and the studio's name then the headline and buttons
  appear. A refresh or a return to the page shows the finished scene; scrolling
  or pressing a key hurries it to the end; `FILM_LENGTH` sets its length.
  Visitors who prefer reduced motion, and browsers without JavaScript, see the
  lit scene straight away. Scrolling away has a parallax: the room drifts at a
  fraction of the scroll while the words rise and fade.
- **Page transitions**: pages cross-fade (`<ViewTransition>` in
  `layout.tsx`), and a room's photograph on the home page carries into its
  page's hero (`room-<slug>` in `Spaces.tsx` and the solution page). The
  header is held above them; reduced-motion visitors get none.
- **Calls to action**: "Book a studio visit" (brass, the next step) and "Plan
  on WhatsApp"; the header's button is "Visit". Quotes are discussed in the
  conversation, not asked for up front.
- **Solution pages** (`src/app/services/[slug]/page.tsx`): one per entry in
  `services.ts`, each with a photo gallery that opens to a full-screen viewer
  (`Gallery.tsx`). The kitchens page adds the finish builder; the wardrobes
  page adds the wardrobe planner. On phones both keep their preview pinned
  under the header while the options scroll.
- **Enquiry form** (`EnquiryForm.tsx`): posts to `/api/enquiry`, which
  checks it and passes it to the Google Apps Script in `FORM_ENDPOINT` (and
  to Resend email, if configured). If delivery isn't possible it hands the
  enquiry to WhatsApp instead. Reference images always go via WhatsApp (`formAcceptsFiles`).
- **Sections hide themselves when empty**: testimonials and partners
  disappear while their lists are empty; Instagram follows `showInstagram`.
- **Styles**: design tokens, section spacing and shared classes (`.section`,
  `.folio`, `.display`, `.btn`) are in `src/app/globals.css`.
- **Images**: `next/image` with a custom loader (`src/lib/image-loader.ts`).
  Unsplash photos are resized by Unsplash's CDN. Local photographs (in
  `public/images/accessories`, `studio`, `stock` and `projects`) have WebP
  copies at several widths made by `node scripts/images.mjs`, listed in
  `src/data/image-variants.ts`; each screen gets the smallest copy wide
  enough. **Run the script after adding or replacing a photograph.** An empty
  `src` shows a brushed-steel "photograph to come" plate.
- **SEO**: each page builds its title, description, canonical address and
  link-preview tags through `pageMetadata` in `src/lib/metadata.ts` (the
  home page's wording lives there too). Structured data for the business,
  and for each solution page with its breadcrumb, is in
  `src/lib/structured-data.ts`. Plus `sitemap.ts` and `robots.ts`.
- **Link previews**: the picture shown when a page is shared is drawn by
  `src/lib/og-card.tsx` from the `opengraph-image.tsx` files (one for the
  home page, one per solution) and saved as a small JPEG with `sharp`, so
  WhatsApp shows it.

## Design system

Tokens and classes live in `src/app/globals.css`. Keep to these rules when adding a section:

- **Type:** Fraunces for headlines, Geist for reading, Geist Mono for real figures only.
  Headlines have ranks: `.h-peak` (one or two per page), `.h-lg` / `.h-statement`,
  `.h-md`, `.h-sm`. Text is `.lede`, body, `.note` or `.caption`; nothing below 13px.
- **Emphasis:** `<em>` in a headline is the italic, never a paler colour, and is
  kept for two moments a page.
- **Colour:** one cream ground (`--ivory`), espresso for photography and film bands,
  a true steel grey (`--steel`, `--steel-line`) for hairlines. Brass fill
  (`.btn-primary`) means the next step and is used for nothing else.
- **Ornament:** `.dim`, a dimension line from a shop drawing. No decorative gradients,
  pills, boxes around content, rounded corners or shadows. Gradients stay only where
  they are material: the finish renders.
- **Spacing:** `--space-chapter` between chapters, `--space-passage` inside them.
- **Layout:** no section label above every heading, and each section gets its own
  arrangement, so the page doesn't repeat one template.

## Kitchen finish preview

`KitchenPreview.tsx` lays finishes over a real photograph, using the shade maps and
material tiles in `public/images/kitchen-preview/`. `scripts/kitchen-preview.py`
builds them, and explains how to run it.

## Theme

One fixed palette, defined in `:root` in `globals.css`: Warm Ivory `#E8D8C5` (ground),
Soft Sand `#CBB49A` (panels), Deep Espresso `#2B211B` (ink), Bronze Brown `#825326`
(accent), Antique Gold `#B88A52` (highlight), Charcoal Steel `#383331`, Warm Stone
`#A99A8B` and Cream White `#F7F1E8`.

## Rules for content

- **No wood in any image.** The studio works in steel and glass only, so
  no photograph may show wood fronts or wooden cabinetry. Wood-look finishes
  in the finish library are printed finishes on steel and are fine.
- **Our own photographs first.** The `work…` entries in
  `src/data/images.ts` are the studio's own installations
  (`public/images/projects/`, resized to 2400px with EXIF and location data
  removed). Originals stay in the git-ignored `source-material/` folder,
  whose README maps each one to its site file. Room heroes and galleries
  lead with them. Royalty-free images
  (Unsplash or Pexels licence) fill only the slots with no strong photograph
  of our own yet.
- **Concepts stay labelled.** Stock images are shown as concept visuals.
  Add a location, client or budget to a project only once it is a real,
  completed job.
- **Partners and reviews need permission.** List a brand only once the
  partnership and the right to show its logo are confirmed; publish a
  review only with the client's consent.
- **Don't send test enquiries to the live form.** When testing the form,
  block or intercept requests to `script.google.com`, or point
  `FORM_ENDPOINT` in `.env.local` at a test copy of the script.

## Before launch

- [ ] Publish with `npm run deploy`, which is what lets search engines index the site.
- [ ] Connect the real domain to the Worker (Settings → Domains & Routes) and set `NEXT_PUBLIC_SITE_URL` to it.
- [ ] Fill in `site.phone`, `site.email` and each studio's address, hours and phone.
- [ ] Replace the sample testimonials (`sample: true`) with real reviews.
- [ ] Set the range sizes in `finishRange` (`src/data/content.ts`).
- [ ] Work one or two real figures (homes completed, years) into the Studio copy.
- [ ] Confirm the right to use the accessory photos in `public/images/accessories/`
      (from the brochure and suppliers, some showing wood), or replace them.
- [ ] Replace concept images with the studio's own photography, and fill
      the empty `src` entries in `images.ts`.
- [ ] Publish a reviewed privacy policy in `src/app/privacy/page.tsx`.
- [ ] Add Instagram posts and set `showInstagram = true` when ready.
- [ ] Confirm the final logo (the header uses `Wordmark.tsx`).
