<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=240&color=0:05070c,50:15385f,100:70baff&text=ASTRAFORGE&fontColor=ffffff&fontSize=62&fontAlignY=38&desc=THE%20COSMOS%20IS%20YOUR%20CLASSROOM&descAlignY=62&animation=fadeIn" width="100%" alt="AstraForge animated banner"/>

<img src="./public/icon.svg" width="88" alt="AstraForge icon"/>

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&size=19&duration=2600&pause=850&color=77C8FF&center=true&vCenter=true&width=650&lines=Watch+the+Earth+rise.;Explore+eight+worlds.;Discover+the+Milky+Way.;Every+discovery+begins+with+looking+up." alt="Animated exploration messages"/>

**An immersive digital observatory. A cinematic journey through our cosmic neighborhood.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Neon](https://img.shields.io/badge/Neon-Auth-00e599?style=for-the-badge&logo=neon&logoColor=black)](https://neon.com/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Explore](#exploration-deck) • [Planet atlas](#planet-atlas) • [Mind maps](#cosmic-mind-maps) • [Engineering](#engineering-notes) • [Launch locally](#development)

<img src="./public/media/og.jpg" width="90%" alt="AstraForge cover artwork"/>

</div>

---

## Exploration deck

AstraForge is a space education website that combines scroll-driven storytelling, interactive planetary models, scientific reading panels and optional explorer accounts. It has evolved from a lunar travel concept into a public exploration experience.

| Module | Experience |
|---|---|
| 🌍 Earthrise | Six photographic layers, drifting dust, cinematic scroll transitions and illustrative telemetry |
| 📓 Field notes | Four clickable observation stories with expanded reading panels |
| 🪐 Solar System | Eight selectable planets, animated orbits, pause control and scientific properties |
| 🌌 Universe | NASA image cards and reading panels about stars, the Milky Way and galaxies |
| 👤 Explorer | Guest access, avatar selection and optional email/password accounts |
| ✨ Astra guide | Tap to cycle through curated astronomy facts; not a generative AI service |

<div align="center">
<img src="./public/media/cards/m1-launch.webp" width="23%" alt="Earth observation"/>
<img src="./public/media/cards/m2-orbit.webp" width="23%" alt="Lunar observation"/>
<img src="./public/media/cards/m3-base.webp" width="23%" alt="Lunar science"/>
<img src="./public/media/cards/m4-walk.webp" width="23%" alt="Lunar footprints"/>
</div>

### Earthrise: six layers, one horizon

The opening scene uses sky, Earth, moonscape, crater frame, astronaut and ground layers. Scroll progress controls their position, scale and opacity. A canvas adds drifting dust, while the HUD displays narrative telemetry rather than live spacecraft measurements.

### Field notes: four windows into discovery

| Observation | Focus |
|---|---|
| Observe | Earth's curvature and perspective from space |
| Discover | The Moon's ancient impact record |
| Understand | Instruments, rocks and lunar dust |
| Wonder | The longevity of lunar footprints |

## Planet atlas

The following approximate values are drawn from the application's content dataset. AU means astronomical unit; years are Earth years. The interactive orbit visualization is illustrative, not to scale.

| Planet | Diameter (km) | Distance (AU) | Orbital period (years) |
|---|---:|---:|---:|
| Mercury | 4,879 | 0.39 | 0.24 |
| Venus | 12,104 | 0.72 | 0.62 |
| Earth | 12,742 | 1.00 | 1 |
| Mars | 6,779 | 1.52 | 1.88 |
| Jupiter | 139,820 | 5.20 | 11.86 |
| Saturn | 116,460 | 9.58 | 29.45 |
| Uranus | 50,724 | 19.2 | 84 |
| Neptune | 49,244 | 30.1 | 164.8 |

<details>
<summary><b>🌠 Open the deep-space dossier</b></summary>

| Topic | Approximate scale | Learning focus |
|---|---|---|
| Stars | Sun: 4.6 billion years old | Gravity and fusion |
| Milky Way | 100,000 light-years across | Spiral structure and the Orion Spur |
| Universe | 13.8 billion years old | Galaxies, cosmic web and ancient light |

</details>

<div align="center">
<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&size=16&duration=2400&pause=700&color=77C8FF&center=true&width=600&lines=8+PLANETS;6+EARTHRISE+LAYERS;4+FIELD+NOTES;ONE+COSMIC+JOURNEY" alt="Animated feature counter"/>
</div>

---

## Cosmic mind maps

Nine diagrams document the experience, learning model, interaction flow and engineering.

### 01 · Cosmic experience

```mermaid
mindmap
  root((AstraForge))
    Earthrise
      Lunar horizon
      Parallax layers
      Telemetry
    Field notes
      Observe
      Discover
      Understand
      Wonder
    Solar System
      Eight planets
      Animated orbits
      Planet details
    Universe
      Stars
      Milky Way
      Galaxies
    Explorer
      Guest
      Neon Auth
      Astra guide
```

### 02 · Solar System

```mermaid
mindmap
  root((Sun))
    Terrestrial planets
      Mercury
      Venus
      Earth
      Mars
    Gas giants
      Jupiter
      Saturn
    Ice giants
      Uranus
      Neptune
```

### 03 · Cosmic scale

```mermaid
flowchart LR
  A[Earth] --> B[Solar System] --> C[Orion Spur] --> D[Milky Way] --> E[Wider universe]
```

### 04 · Earthrise animation

```mermaid
flowchart TD
  A[Scroll input] --> B[Lenis and frame loop]
  B --> C[Normalized progress]
  C --> D[Sky and dust]
  C --> E[Earth and moonscape]
  C --> F[Crater and astronaut]
  C --> G[Ground and telemetry]
  D --> H[Composited scene]
  E --> H
  F --> H
  G --> H
```

### 05 · Explorer access

```mermaid
flowchart TD
  A[Public exploration] --> B{Explorer dialog}
  B --> C[Guest mode]
  B --> D[Email and password]
  D --> E[Neon Auth]
  E --> F[Authenticated session]
  F --> G[Protected explorer API]
  C --> H[Public content]
  F --> H
```

### 06 · Learning journey

```mermaid
mindmap
  root((Discover))
    Observe
      Earth from space
      Lunar surface
    Understand
      Planetary properties
      Orbital periods
    Expand
      Stellar fusion
      Galactic structure
      Cosmic history
    Revisit
      Reading panels
      Curated facts
```

### 07 · Application architecture

```mermaid
flowchart TD
  A[Next.js App Router] --> B[Site component]
  B --> C[Earthrise]
  B --> D[Field Notes]
  B --> E[Solar System]
  B --> F[Universe]
  B --> G[Explorer dialog]
  B --> H[Space Guide]
  I[lib/content.ts] --> C
  I --> D
  I --> E
  I --> F
  I --> H
  J[Scroll and motion hooks] --> C
  G --> K[Same-origin auth API]
  K --> L[Neon Auth]
```

### 08 · Planet interaction

```mermaid
flowchart LR
  A[Choose planet] --> B[Selected model] --> C[Scientific details]
  D[Pause control] --> E[Orbit animation]
  F[Resume control] --> E
```

### 09 · Technology map

```mermaid
mindmap
  root((Engineering))
    Frontend
      React 19
      Next.js 16
      TypeScript
    Styling
      Tailwind CSS 4
      Lucide icons
    Motion
      Lenis
      Canvas
      Frame loop
    Identity
      Neon Auth
      Session checks
    Content
      Planet data
      Field notes
      Curated facts
```


---

## Engineering notes

- **Rendering:** Next.js App Router and React client components.
- **Motion:** a shared requestAnimationFrame loop advances Lenis and invokes subscribed scene callbacks. Scroll-driven transforms are applied directly rather than through React state on each frame.
- **Accessibility:** reduced-motion preferences influence smooth scrolling and scene animation.
- **Content:** planet properties, narrative copy and curated facts are centralized in [lib/content.ts](./lib/content.ts).
- **Identity:** Neon Auth handles authenticated sessions through same-origin API routes; guest mode is not authorization.
- **Visual assets:** local imagery and layered scenes, with NASA imagery in the universe section.

### Source navigation

| Path | Responsibility |
|---|---|
| [app/](./app/) | App Router, layout and API routes |
| [components/site.tsx](./components/site.tsx) | Experience composition |
| [components/sections/](./components/sections/) | Cinematic and educational sections |
| [components/space-guide.tsx](./components/space-guide.tsx) | Curated fact guide |
| [hooks/](./hooks/) | Motion and interface hooks |
| [lib/scroll.ts](./lib/scroll.ts) | Shared frame loop |
| [lib/content.ts](./lib/content.ts) | Scientific and narrative content |
| [public/](./public/) | Visual assets |

---

## Development

```sh
pnpm install
cp .env.example .env.local
# Fill in the Auth URL and a generated cookie secret.
pnpm dev
```

The Next.js app requires Node.js 20.9 or newer. On managed environments whose outbound networking requires HTTP proxy variables, start the server with `NODE_USE_ENV_PROXY=1` on a Node.js version supporting it.

## Neon Auth

Auth uses `@neon/auth` Managed Better Auth through same-origin `/api/auth/*` handlers. No database password is needed in the app.

Development resources:

- Project: `solitary-dust-10865314`
- Isolated branch: `astraforge-exploration` (`br-royal-heart-bko0dwbd`)
- Auth URL: `https://ep-fancy-leaf-bko1swtt.neonauth.c-2.ap-southeast-2.aws.neon.tech/neondb/auth`

Set these server environment variables locally and on your deployment host:

| Variable | Value |
| --- | --- |
| `NEON_AUTH_BASE_URL` | The intended Neon branch's Auth URL, including `/neondb/auth` |
| `NEON_AUTH_COOKIE_SECRET` | A secret of at least 32 characters; generate using `openssl rand -base64 32` |

Register the deployment's exact HTTPS origin in that branch's Neon Auth trusted domains before enabling sign-in there. Localhost and this task's Cloud preview are configured. Keep `.env.local` and cookie secrets out of Git. Use a separate production branch and custom SMTP for production email delivery; this development branch uses Neon's shared sender. Password-reset delivery has not been verified with a real inbox.

All exploration sections are public by design. `/api/explorer` demonstrates an authenticated server-side session check and returns 401 without a user session. Never use the guest-mode local-storage flag to authorize private data.

## Validation

```sh
pnpm exec tsc --noEmit
pnpm build
```

Verified in headless Chromium: planet selection, fact cycling, guest persistence after reload, mobile navigation and overflow, Neon sign-up, session restoration, sign-out, incorrect-password feedback, sign-in, and the reset-password page. The authenticated API returned 200 with a session and 401 without one. Recheck these flows after configuring a production origin. Reset email delivery and token redemption remain unverified.

The generated imagery is illustrative. Scientific copy and planet data live in `lib/content.ts`.


## Future exploration

Potential enhancements, not existing features: accessible keyboard navigation for every planetary interaction, expanded astronomy lessons, verified citations for each scientific fact, automated regression tests, and a verified public deployment link.

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&size=18&duration=3000&pause=1000&color=77C8FF&center=true&width=600&lines=KEEP+LOOKING+UP.;THE+UNIVERSE+IS+WAITING." alt="Animated closing message"/>

[Return to the stars](#) · [Explore the repository](https://github.com/ameer-maro/AstraForge)

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=130&color=0:05070c,50:15385f,100:70baff" width="100%" alt="Cosmic footer"/>

</div>
