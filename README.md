# ATF Bouw & Renovatie — portfolio site

Premium, geanimeerde portfolio-website voor ATF Bouw & Renovatie. Statische
Next.js-site, geen database, geen externe API's.

## Tech stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** (via `@theme inline` in `app/globals.css`)
- **Framer Motion** voor scroll-reveal en micro-animaties
- **Lucide React** voor iconen
- **shadcn-stijl componenten** waar nuttig (Button, formulier)

## Eerste keer draaien op een nieuwe laptop

```bash
# 1. Pak het project uit / clone de repo
# 2. Installeer dependencies
npm install

# 3. Start de dev server
npm run dev

# Open http://localhost:3000
```

## Beschikbare commands

| Command         | Wat het doet                                           |
| --------------- | ------------------------------------------------------ |
| `npm run dev`   | Start lokale dev server op http://localhost:3000       |
| `npm run build` | Maakt een productie-build                              |
| `npm start`     | Draait de productie-build (`npm run build` moet eerst) |
| `npm run lint`  | ESLint check                                           |

## Project-structuur

```
ATF-Bouw-Renovatie-Site/
├── app/
│   ├── layout.tsx              ← root layout met Inter font, Nav, Footer
│   ├── page.tsx                ← homepage
│   ├── globals.css             ← brand-tokens + Tailwind v4 theme
│   ├── not-found.tsx           ← 404
│   ├── sitemap.ts              ← /sitemap.xml
│   ├── robots.ts               ← /robots.txt
│   ├── projecten/
│   │   ├── page.tsx            ← alle projecten
│   │   └── [slug]/page.tsx     ← project detail (dynamic)
│   └── contact/
│       └── page.tsx
├── components/
│   ├── Logo.tsx                ← wordmark — vervangen door echt logo zodra klaar
│   ├── Nav.tsx                 ← sticky navigatie met mobile menu
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx      ← disabled met "binnenkort"-tooltip
│   ├── ProjectCard.tsx         ← project preview kaart
│   ├── ContactForm.tsx         ← formulier, logt nu naar console
│   ├── animations/Reveal.tsx   ← scroll-reveal wrapper
│   ├── sections/               ← homepage secties
│   │   ├── Hero.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── ProjectsPreview.tsx
│   │   └── CTASection.tsx
│   └── ui/button.tsx           ← shadcn-stijl Button (variants)
└── lib/
    ├── content.ts              ← alle content: bedrijf, diensten, projecten
    └── utils.ts                ← cn() class merger
```

## Content aanpassen

Alle teksten staan in [`lib/content.ts`](./lib/content.ts):

- `company` — bedrijfsgegevens (KvK, BTW, e-mail, telefoon)
- `aboutParagraphs` — alinea's "Over Arne"
- `services` — drie diensten
- `projects` — lijst projecten, elk met `slug`, `location`, `type`,
  `shortDescription`, `fullDescription` en een `gradient` voor de
  placeholder-tegel
- `projectTypes` — opties in het contactformulier

## Foto's plaatsen

De projecten gebruiken nu **gradient-placeholders**. Iedere plek waar een
echte foto hoort, is gemarkeerd met `{/* TODO: vervang met echte foto */}`.
Zoek dit comment terug in:

- `components/ProjectCard.tsx`
- `app/projecten/[slug]/page.tsx`

Vervang de placeholder `<div>` door een `<Image>`-component uit
`next/image`. Plaats de bestanden in `public/projecten/<slug>/...`.

## Logo

`components/Logo.tsx` is een tijdelijke wordmark (ATF + accent-puntje + "Bouw &
Renovatie"). Zodra Arne een eigen logo heeft: vervang de inhoud van dit
component. De `inverted` prop bepaalt of het op donkere achtergrond komt.

## Contactformulier

Het formulier logt nu naar `console.log` en toont een success-state. Voor
echte mail-verzending kun je later bijvoorbeeld een Next.js Server Action
toevoegen, of een dienst zoals Resend / Formspree integreren.

## Brand-tokens

Vastgelegd in `app/globals.css` onder `:root` en gemapt naar Tailwind via
`@theme inline`:

| Token                  | Waarde    | Gebruik                             |
| ---------------------- | --------- | ----------------------------------- |
| `--color-bg`           | `#faf6ef` | Warme crème achtergrond             |
| `--color-bg-warm`      | `#f2ebe0` | Iets dieper crème                   |
| `--color-ink`          | `#1a1814` | Warm zwart (tekst, donkere secties) |
| `--color-ink-soft`     | `#3d342b` | Body text                           |
| `--color-muted`        | `#8a7860` | Labels, eyebrows                    |
| `--color-accent`       | `#b85c3a` | Terracotta hoofdaccent              |
| `--color-accent-dark`  | `#6b3220` | Hover-state                         |
| `--color-accent-light` | `#d4a88a` | Subtiel accent op donkere bg        |

In Tailwind te gebruiken als `bg-[var(--color-accent)]`,
`text-[var(--color-ink)]`, enz.

## SEO

- Per-pagina metadata (`title`, `description`, `canonical`, OG-tags)
- Automatische `/sitemap.xml` en `/robots.txt` via App Router
- `LocalBusiness` JSON-LD op de homepage
- Taal-attribuut `lang="nl"`

Pas `siteUrl` aan in `app/layout.tsx`, `app/sitemap.ts` en `app/robots.ts`
zodra de definitieve domeinnaam staat.

## Bedrijfsinformatie

- **Naam**: ATF Bouw & Renovatie
- **KvK**: 94604479
- **BTW**: NL005094844B26
- **Vestiging**: Hendrik-Ido-Ambacht
- **Werkgebied**: Zuid-Holland en omgeving
- **E-mail**: arneflach@atfbouw-renovatie.nl
- **Telefoon**: placeholder — vul in `lib/content.ts` aan zodra bekend
- **WhatsApp**: nog niet ingesteld — knop staat op disabled
