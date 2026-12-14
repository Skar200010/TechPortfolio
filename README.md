# Sohan Khedekar — Interactive Room Portfolio

A full rebuild of the original single-file HTML portfolio as a real React + Vite
project — with the same content and flow, a more creative home screen, working
project/automation doodles, and a **pull-cord room lamp** that switches the site
between dark and light mode.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the build
```

## The flow

1. The site opens inside Sohan's room. The lights are off, the monitor glows,
   and the wall clock shows live Mumbai (IST) time. A wall calendar shows the
   current month and highlights today's date.
2. **Grab the bead on the hanging cord and pull it down** to switch the room
   light on (or off). The cord stretches, snaps back, plays a small click, and
   the whole site follows the room light: dark mode = lights off, light mode =
   lights on. The choice is saved in `localStorage`.
3. Click the laptop (or use the shortcut) to zoom through the screen into the
   portfolio. The intro can be replayed from the contact section.
4. On the site, the same lamp hangs at the top-right as a quick theme switch,
   and the footer has an accessible lights toggle.

## What is included

- **Interactive room home screen** — window with sun/moon, live wall clock,
  corkboard, shelf, plant, mug, books, laptop, and a draggable pull-cord lamp.
- **Real, project-specific doodles** — CRM buildings + dashboard, fingerprint
  beneficiary app, field attendance/map suite, pharma admin, vendor billing
  automation, and TrendKart deals/affiliate feed.
- **Automation & ops section** — XLSX → MIS, WhatsApp Business webhooks, AWS
  deploy lane, RBAC + JWT guard, each with its own doodle.
- **Desk objects** — six clickable objects with meaningful hover notes that are
  rendered in a fixed layer (never clipped by the shelf).
- Hero with a typing terminal and animated developer, skills marquee, about,
  pinned horizontal project gallery, career timeline, stats, contact, footer.
- Live Mumbai clock in the nav and in the room, plus a themed wall calendar
  showing the current month with today's date highlighted.
- Light/dark themes, sound toggle, custom cursor, spotlight, code-glyph canvas,
  scroll progress, reduced-motion support.
- Fully responsive down to narrow phones.

## Stack

React 18, Vite 5, GSAP + ScrollTrigger, hand-written CSS, inline SVG art.
No UI framework and no image assets — everything is drawn in code.

## Project structure

```
index.html                  Vite entry + font/meta/theme preload
src/
  main.jsx                  React entry
  App.jsx                   page composition + intro lifecycle
  data/portfolio.js         all content: profile, projects, jobs, automations
  context/ThemeContext.jsx  dark/light theme state + persistence
  hooks/useMumbaiClock.js   live IST clock, reduced-motion, media query
  lib/sound.js              synthesised lamp click + grab sound
  components/
    RoomIntro.jsx           the room, drag cord, live clock, zoom transition
    LampToggle.jsx          fixed pendant-lamp theme switch
    Hero.jsx                headline, terminal, developer
    Terminal.jsx            typing terminal loop
    DeskShelf.jsx           six clickable desk objects + hover cards
    Work.jsx                pinned horizontal gallery + project doodles
    Doodles.jsx             project + automation SVG illustrations
    Automation.jsx          automation & ops section
    Experience.jsx          timeline + animated stats
    ...
  styles/global.css         design system, room lighting, responsive rules
```

All editable content lives in `src/data/portfolio.js` — update names, projects,
jobs, stats, automation items, or the desk objects there.

## Notes

- The original single-file portfolio is preserved at the project root as
  `Sohan Khedekar — Full Stack Developer.html` for reference; Vite ignores it.
- Room lighting is driven by the theme: `data-theme="light"` lights the room,
  `data-theme="dark"` turns it off. CSS custom properties handle the cross-fade.
- The pull interaction supports mouse, touch, and keyboard (focus the cord and
  press Enter/Space). Dragging on touch is enabled with `touch-action: none` on
  the room overlay.
- `prefers-reduced-motion` disables the intro zoom, background canvas, cursor,
  and looping motion while keeping all content and controls available.
