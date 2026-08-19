# shmyel Ashfaq Officials — website

A single-page couture site with a dedicated booking route, built with Next.js
(App Router) and plain JavaScript. No database, no server code: the booking form
hands off to WhatsApp.

---

## Running it

You need Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:3000 while you work
npm run build     # production build
npm start         # serve the production build
```

## Putting it online

**Vercel** is the shortest path: push this folder to GitHub, import the repo at
vercel.com, accept the defaults. Nothing needs configuring.

**Any static host** (cPanel, Hostinger, Netlify drop, S3): open `next.config.mjs`
and uncomment `output: 'export'`, run `npm run build`, then upload the generated
`out/` folder.

---

## Before you launch — five things to change

All of them except the testimonials live in **`lib/site.js`**, marked `CONFIRM`.

| What | Where | Currently |
|---|---|---|
| Instagram URL | `lib/site.js` → `instagram`, `instagramHandle` | A guess: `instagram.com/shmyelashfaqofficials`. Replace with the real handle. |
| Email address | `lib/site.js` → `email` | `shmyelashfaqofficial@gmail.com` — set up a real inbox or point it at an existing one. |
| Domain | `lib/site.js` → `url` | Used for Open Graph and search-engine tags. Set it once the domain is live. |
| City / address | `lib/site.js` → `addressCountry` | Only the country is published. Add street and city if you want the atelier to appear on Google Maps. |
| Testimonials | `components/ClientWords.jsx` | Three written placeholders. Replace with real quotes you have permission to publish. |

Also check the numbers in the copy, which were written as plausible defaults and
should match how you actually work:

- Turnaround times — "10–14 weeks" bridal, "4–6 weeks" formal — in
  `components/House.jsx` and `components/International.jsx`
- Handwork hours per piece (`≈ 400 hours` etc.) in `lib/dresses.js`
- Payment terms (half to start, half before shipping) in `components/International.jsx`
- Calling hours `09:00 – 21:00 PKT` in `lib/site.js` → `hours`

The phone number `+92 304 5393264` is already correct everywhere — header,
footer, floating button, booking hand-off and the search-engine markup all read
it from `lib/site.js`, so if it ever changes you edit one line.

---

## Photographs to supply

Drop your files in with **exactly these names** and the site picks them up. Every
slot currently holds a labelled placeholder, so nothing looks broken until you
replace them.

### Dresses — `public/images/dresses/` — **1200 × 1600 px (3:4 portrait)**

Every piece takes **three** photographs, shown as a carousel when someone opens
it. Same three shots for each piece, so the gallery stays consistent:

| Ending | What to shoot |
|---|---|
| `-1.jpg` | Full length — the whole piece, head to hem, on a stand or model |
| `-2.jpg` | Embellishment detail — macro, close enough that one stone fills the frame |
| `-3.jpg` | Back, or the piece in movement |

| Piece | Category | Files |
|---|---|---|
| Zarnigar | Bridal | `dress-01-1.jpg` `dress-01-2.jpg` `dress-01-3.jpg` |
| Mehtab | Bridal | `dress-02-1.jpg` `dress-02-2.jpg` `dress-02-3.jpg` |
| Shab-e-Noor | Bridal | `dress-03-1.jpg` `dress-03-2.jpg` `dress-03-3.jpg` |
| Gulzar | Formal | `dress-04-1.jpg` `dress-04-2.jpg` `dress-04-3.jpg` |
| Sarmaya | Formal | `dress-05-1.jpg` `dress-05-2.jpg` `dress-05-3.jpg` |
| Sadaf | Formal | `dress-06-1.jpg` `dress-06-2.jpg` `dress-06-3.jpg` |
| Chandni | Party | `dress-07-1.jpg` `dress-07-2.jpg` `dress-07-3.jpg` |
| Aatish | Party | `dress-08-1.jpg` `dress-08-2.jpg` `dress-08-3.jpg` |
| Naqsh | Party | `dress-09-1.jpg` `dress-09-2.jpg` `dress-09-3.jpg` |
| Rida | Made-to-measure | `dress-10-1.jpg` `dress-10-2.jpg` `dress-10-3.jpg` |
| Barg | Made-to-measure | `dress-11-1.jpg` `dress-11-2.jpg` `dress-11-3.jpg` |
| Silsila | Made-to-measure | `dress-12-1.jpg` `dress-12-2.jpg` `dress-12-3.jpg` |

Shoot everything at the same 3:4 ratio — nothing is cropped, so what you shoot
is what shows. Keep each file under about 400 KB. Thirty-six files in total; the
placeholders currently in place tell you which shot goes where.

### Handwork close-ups — `public/images/craft/` — **1000 × 1000 px (square)**

`craft-01.jpg` Zardozi · `craft-02.jpg` Dabka · `craft-03.jpg` Kundan ·
`craft-04.jpg` Aari · `craft-05.jpg` Naqshi · `craft-06.jpg` Moti & sitara

These want to be genuine macro shots — close enough that a single stone fills a
good part of the frame.

### Sharing card — `public/og.jpg` — **1200 × 630 px**

What people see when the link is pasted into WhatsApp, Instagram or Facebook. A
placeholder with your monogram is already there.

---

## Editing the collection

Everything about the twelve pieces — name, category, fabric, embellishment,
description, hours, alt text — lives in one file: **`lib/dresses.js`**. Add a
thirteenth piece by copying a block and adding a matching photograph. Set
`feature: true` on a piece to give it a gilt frame and keep its caption visible.

The category filters come from `CATEGORIES` at the top of the same file.

---

## How the booking form works

There is no backend and no monthly cost. When someone presses **Send on
WhatsApp**, the site writes their answers into a readable message and opens
WhatsApp with it already typed — they only have to press send. The confirmation
panel also offers an email fallback and your phone number in case the tab is
blocked.

Before sending, international clients see the call time in **both** their own
time zone and yours, and get a warning if the window they chose falls outside
09:00–21:00 PKT.

Deep links work too: `/book?piece=Zarnigar` opens the booking page with that
piece already named. Useful for replying to Instagram DMs.

---

## The design, briefly

**Colour.** Paper and very light beige carry the page, brown is kept for type
and the footer, gold is used only where a hand would touch something. Seven
named values at the top of `app/globals.css`:

| Token | Value | Where |
|---|---|---|
| `--paper` | `#FDFBF6` | the hero and the palest bands |
| `--beige` | `#F8F2E6` | the main ground |
| `--sand` | `#EFE6D3` | raised surfaces — inputs, tiles, quiet panels |
| `--espresso` | `#2A1C12` | type, the ribbon, the footer |
| `--cocoa` | `#3A2A1E` | raised surfaces on brown |
| `--gilt` | `#A87E2E` | gold |
| `--gilt-hi` | `#E8C86A` | gold catching the light, on brown only |

Every text-and-background pair was checked against WCAG AA and passes.

**Type.** Playfair Display for headings, Palatino for everything else.

Palatino Linotype is a licensed Microsoft/Linotype font and cannot legally be
served as a webfont, so the site asks the visitor's own machine for it first:
Windows has Palatino Linotype, macOS and iOS have Palatino, and both are used
automatically where present. Anywhere it is missing — Android, most Linux, which
is a large share of Pakistani visitors — the browser downloads **Vollkorn**
instead, a free humanist serif of similar warmth and weight, so the page never
falls back to something unrelated. Bold Palatino is the voice of every label,
button, filter and item of navigation; running paragraphs stay at regular weight
because long passages set in bold get tiring to read.

Both faces are served from your own site rather than from Google, so the page
loads faster and works offline.

**Motion.** The site now carries a good deal of it, all of it animating only
position and transparency so nothing stutters:

- the scroll-driven assembly in the hero, unchanged
- a gold thread down the left gutter that stitches itself as you read the page
- gold dust drifting slowly behind everything
- a ribbon of technique names running across the page, which pauses on hover
- headings that assemble from scattered letterforms
- gallery tiles that fly in from offset depths and lock to the grid
- counters that tally up when they come into view
- handwork photographs that drift at a different speed to the page
- a sheen that sweeps across the gold buttons on hover
- the hero copy arriving in sequence on load
- a slow push-in on whichever photograph is open in the lightbox
- section dividers drawn as thread stitching across the viewport
- a full-bleed piece showcase that advances on its own, with arrows, arrow-key
  navigation, swipe, a thumbnail rail and a progress bar; it pauses the moment
  you touch it
- a five-stage journey rail that fills with gold as you scroll through it
- an ambient interlude band where candlelight drifts across the dark and gold
  threads draw themselves across the frame — all of it SVG and CSS, a few
  hundred bytes rather than a video file, so it costs nothing to load
- a month calendar and time-slot buttons in the booking form instead of plain
  fields

All of it is switched off for anyone whose device asks for reduced motion — they
get the finished page with simple fades and nothing that moves.

## Project map

```
app/
  layout.js          page metadata, fonts, search-engine markup, header/footer
  page.js            the single page — sections in order
  globals.css        all styling, tokens at the top
  book/              the dedicated booking route
components/
  Assembly.jsx       the hero animation
  Gown.jsx           the drawn gown the stones land on
  Collections.jsx    filters, grid, lightbox
  Booking.jsx        the form, time zones, WhatsApp hand-off
  Motion.jsx         reveal effects used across sections
  Header, Footer, House, Craft, International, ClientWords, WhatsAppFab
lib/
  site.js            name, phone, WhatsApp, Instagram, email  ← edit this first
  dresses.js         the collection
  particles.js       the maths behind the assembly
public/
  logo-mark.png      your monogram, background removed
  logo-tile.png      monogram on black, for sharing cards
  images/            photographs
  fonts/             the two typefaces, served from your own site
```

---

## Adding your own photographs

Full instructions are in `public/images/dresses/HOW-TO-ADD-YOUR-PHOTOS.txt`, next
to the files themselves. In short: save your photograph over the placeholder that
already has the right filename, run `npm run build`, and upload the new `out`
folder.

A piece can carry one, two or three photographs. If you only have one shot of
something, add the `-1` file and change `frames('05', '...')` to
`frames('05', '...', 1)` in `lib/dresses.js` — the carousel arrows, thumbnails
and hover swap disappear on their own.

## Client diaries

`/client-diaries` is a page of individual commissions, each with **three
photographs** — one large, two beneath as a pair. Files are
`diary-01-1.jpg`, `diary-01-2.jpg`, `diary-01-3.jpg` through `diary-04-3.jpg`,
all **1400 × 1000 landscape**, in `public/images/diaries/`. Captions live
alongside each photograph in `lib/diaries.js`.

The page shows individual commissions — what was asked for, what
was changed, and how each piece was made. The four entries in `lib/diaries.js`
are **written placeholders**: replace them with real commissions, and only
publish a client's words with their permission. Photographs go in
`public/images/diaries/` at 1400 × 1000 landscape.

## India is not in the country list

The booking form's country menu covers 197 countries; India was left out at your
instruction. It lives in `lib/countries.js` and can be added back in one line.
