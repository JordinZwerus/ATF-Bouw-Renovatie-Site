@AGENTS.md

# Projectconventies — ATF Bouw website

## Bestandsnaamgeving

| Type        | Patroon                     | Voorbeeld                            |
| ----------- | --------------------------- | ------------------------------------ |
| Component   | `kebab-case.jsx`            | `hero.jsx`, `project-card.jsx`       |
| Hook        | `use-[kebab-case].jsx`      | `use-scroll-position.jsx`            |
| Utility     | `[verb]-[noun].js`          | `get-project-images.js`              |
| Page        | `page.jsx` (Next.js)        | `app/contact/page.jsx`               |

Bestandsnamen zijn altijd kebab-case. De React-functienaam binnenin is PascalCase.

## Mappenstructuur

```
app/                     → Next.js pages — geen logica, alleen imports
  layout.jsx             → root layout (default export vereist door Next.js)
  page.jsx               → default export vereist door Next.js
  contact/page.jsx
  projecten/page.jsx
  projecten/[slug]/page.jsx
components/
  layout/                → nav.jsx, footer.jsx
  sections/
    home/                → hero.jsx, about-section.jsx, services-section.jsx, …
    contact/             → contact-form.jsx
  ui/                    → button.jsx, project-card.jsx, logo.jsx, …
  animations/            → reveal.jsx
hooks/                   → custom hooks (use-[kebab-case].jsx)
lib/
  content.js             → company config, services[], projects[]
  projects.js            → getAllProjects(), getProject(), getAdjacentProjects()
  utils.js               → cn(), EASING
messages/nl.json         → alle Nederlandse UI-strings
i18n/request.js          → next-intl server config
```

## Componenten

- Functienaam: **PascalCase, named export** — `export const Hero = () => {}`
- **Geen default exports** — behalve Next.js pages en layouts (vereist door het framework)
- Barrel files zijn NIET nodig voor dit project
- Helperfuncties en constanten die alleen door één component worden gebruikt, leven direct in de component-body (als `useMemo`/`useCallback` of als gewone variabele bovenaan de functie). Echt herbruikbare helpers horen in `/lib/utils.js` of `/lib/content.js`.
- **Geen top-level functies of constanten in component-bestanden** tenzij het stijlconstanten zijn die buiten de rendercyclus moeten leven (zoals `cva` configs of `const INPUT = cn(...)`)
- Namen zijn volledig uitgeschreven — geen afkortingen

## Componentstructuur

De body van een component is altijd in deze volgorde:

1. **Hooks** (alle hook-aanroepen op één regel, in volgorde van langste naar kortste regel)
2. **Multi-line state/memo's**
3. **Callbacks/handlers**
4. **Return** — één JSX-expressie

```jsx
export const Hero = () => {
  const t = useTranslations('hero');
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event) => {
    // ...
  };

  return (
    <section onMouseMove={handleMouseMove}>
      {/* ... */}
    </section>
  );
};
```

## Exports

```js
// ✅ Altijd named export
export const Button = () => {};
export const ProjectCard = () => {};

// ❌ Default export (alleen voor Next.js pages/layouts)
export default Button;

// ✅ Next.js page — default vereist
export default function ContactPage() {}
```

## Imports

- Altijd `@/` alias — nooit relatieve paden behalve voor bestanden in dezelfde map
- `@/components/…`, `@/lib/…`, `@/hooks/…`, `@/messages/…`

## i18n (next-intl)

- **Alle** Nederlandse tekst hoort in `messages/nl.json` — nooit hardcoded in components
- Sleutelstructuur: `namespace.key` in camelCase — `t('hero.heading1')`, `t('form.nameLabel')`
- Server components: `getTranslations('namespace')`, met `setRequestLocale('nl')` bovenaan
- Client components: `useTranslations('namespace')`
- Arrays ophalen: `t.raw('projectTypes')` (niet `t('projectTypes')`)
- Sla vertaalsleutels op naar inhoud, niet naar waar ze gerenderd worden: `submit` (niet `form-submit-button-label`)

## State

| Type              | Aanpak                     |
| ----------------- | -------------------------- |
| Lokale UI-state   | `useState`                 |
| Formulierstate    | `react-hook-form`          |
| URL-state         | `useSearchParams` (indien nodig) |
| Globale state     | ❌ Geen Redux, geen Zustand |

## Code-stijl

- **Altijd `async`/`await`** — nooit `.then()`
- Inline `style` minimaal houden — gebruik Tailwind of CSS-variabelen
- Geen `?? []` of andere defensive defaults tenzij echt nodig — laat `undefined` doorstromen via optional chaining

## Hooks

Bestanden in `/hooks/` volgen het patroon `use-[kebab-case].jsx`.
Hooks retourneren herbruikbare utilities — navigatiehelpers, formatters, scroll-state.
Omsluit geen enkele fetch in een hook tenzij het substantieel extra werk doet.
