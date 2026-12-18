# Toba Ayoola — Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Motion · GSAP · Lenis · Lucide · Aceternity UI / React Bits–style effects

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploy to GitHub + Vercel

```bash
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Talesoftoba/<your-repo>.git
git push -u origin main
```

Then on [vercel.com/new](https://vercel.com/new): **Import** the repo → framework is detected as Next.js → **Deploy**.
Add the environment variables below in *Project → Settings → Environment Variables*.

## Your portrait photo

- **Permanent for everyone:** put your photo at `public/images/portrait.jpg` and push.
- **Quick preview in your browser:** in development, click the portrait to choose a photo.
  On the live site, open `https://your-site.vercel.app/?edit=true`, then click the portrait.
  (This is stored only in your own browser — use the file above to publish it.)

There is no "upload" badge on the card; visitors just see the photo.

## Project screenshots

Each project card shows, in order: `public/images/projects/<slug>.png` → an automatic live screenshot → an illustration.
For crisp, permanent images run:

```bash
npm i -D playwright
npx playwright install chromium
node scripts/capture-screenshots.mjs
```

then commit the three PNGs.

## Contact form

The form posts to `/api/contact`, which sends mail through [Resend](https://resend.com) (free tier).
Set these in Vercel (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_TO_EMAIL` | Where messages are delivered |
| `CONTACT_FROM_EMAIL` | Verified sender (default works for testing) |
| `NEXT_PUBLIC_SITE_URL` | Your final domain (SEO / Open Graph) |

Until `RESEND_API_KEY` is set, the form falls back to opening the visitor's email app.

## Things to personalise

- `lib/data.ts` — name, links, projects, About story, experience. **Replace the X (Twitter) link** (`site.x`).
- `lib/tech-tiles.ts` — the icon tiles in the Tech Stack card.
- `tailwind.config.ts` / `app/globals.css` — colours and theme.

## Structure

```
app/                  layout, page, API route, robots, sitemap, icon
components/
  sections/           hero, about, tech-stack, projects (GSAP scroll stack + swipe deck), experience, contact
  effects/            Spotlight, Meteors (Aceternity-style) · SplitText, Magnet, ShinyText, SpotlightCard (React Bits-style) · Reveal
  providers/          Lenis smooth scroll synced with GSAP ScrollTrigger
  ui/                 shadcn/ui components (button, badge, input)
lib/                  data, utils, scroll helper, tech tiles
```
