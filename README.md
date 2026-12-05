<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=225&color=0:05070c,45:143660,100:6db8ff&text=ASTRAFORGE&fontColor=ffffff&fontSize=57&fontAlignY=39&desc=WATCH%20THE%20EARTH%20RISE&descAlignY=61&descSize=17&animation=fadeIn" width="100%" alt="AstraForge animated heading"/>

<a href="#-explore-the-experience"><img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=600&size=17&duration=2800&pause=900&color=73C9FF&center=true&vCenter=true&width=700&lines=EARTH+%E2%86%92+MOON;One+journey.+An+entirely+new+perspective.;A+cinematic+lunar+expedition+concept.;Scroll+to+explore+the+unknown." alt="Animated AstraForge mission message"/></a>

<br/>

**A cinematic, interactive concept for experiencing lunar travel.**

[![Next.js](https://img.shields.io/badge/Next.js-16-05070c?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Explore](#-explore-the-experience) · [Mission Map](#-mission-mind-map) · [Architecture](#-technical-architecture) · [Launch Locally](#-run-locally)

<img src="./public/media/og.jpg" alt="AstraForge lunar expedition website cover" width="88%"/>

> [!IMPORTANT]
> **AstraForge is a concept website, not a real spaceflight or booking service.** The expedition itineraries, mission durations, launch window, base, and contact address are illustrative. No real flight availability or reservation is promised.

</div>

---

## 🌌 The big idea

**What if a trip to the Moon could be explored before it existed?**

AstraForge turns a futuristic expedition pitch into a scroll-led story. Visitors encounter an immersive **Earthrise** scene, follow a sequence of mission moments, trace a hypothetical **384,400 km** Earth-to-Moon route, explore three proposed mission experiences, and arrive at a conceptual reservation section.

<details>
<summary><b>🛰️ Mission dossier · Expand the concept overview</b></summary>

| Signal | Concept |
|:--|:--|
| ✦ Destination | The Moon |
| 🌍 Origin | Earth |
| 🌒 Landing setting | Mare Tranquillitatis |
| 🧑‍🚀 Narrative | Launch → lunar orbit → lunar base → surface exploration |
| 🧭 Interaction | Scroll-led sections and motion |
| 🚀 Packages | Orbiter, Lander, Resident |
| 🪐 Status | Creative / illustrative prototype |

</details>

## ✨ Explore the experience

| Scene | What the visitor sees |
|:--|:--|
| **01 · Earthrise** 🌍 | Cinematic opening that establishes the lunar-travel story |
| **02 · Mission Log** 📡 | Four narrative moments: launch, orbit, base arrival, first steps |
| **03 · Trajectory** 🛰️ | Scroll-driven Earth-to-Moon flight path, from parking orbit to descent |
| **04 · Missions** 🚀 | Three illustrative expedition tiers with different durations |
| **05 · Reserve** ✉️ | Conceptual manifest/reservation call to action with illustrative launch window |

### 🎞️ Mission moments

<div align="center">
  <img src="./public/media/cards/m1-launch.webp" alt="AstraForge launch scene" width="23%" />
  <img src="./public/media/cards/m2-orbit.webp" alt="AstraForge lunar orbit scene" width="23%" />
  <img src="./public/media/cards/m3-base.webp" alt="AstraForge lunar base scene" width="23%" />
  <img src="./public/media/cards/m4-walk.webp" alt="AstraForge lunar walk scene" width="23%" />
</div>

---

## 🧠 Mission mind map

```mermaid
mindmap
  root((ASTRAFORGE))
    Experience
      Earthrise
      Mission log
      Trajectory
      Mission choices
      Reserve concept
    Mission Story
      Launch
      Lunar orbit
      Base Tranquillity
      First steps
    Design
      Cinematic scenes
      Scroll storytelling
      Responsive layout
      Reduced-motion support
    Technology
      Next.js 16
      React 19
      TypeScript
      Tailwind CSS 4
      Lenis scrolling
```

## 🌎 Flight path · From Earth to Moon

```mermaid
flowchart LR
    A["🌍 Earth / Launch"] --> B["🛰️ Parking orbit"]
    B --> C["🚀 Trans-lunar injection"]
    C --> D["🌒 Lunar orbit insertion"]
    D --> E["🌕 Descent"]
    E --> F["👣 Lunar surface"]
    classDef earth fill:#153c60,stroke:#71caff,color:#fff;
    classDef space fill:#111827,stroke:#9cbcf2,color:#fff;
    classDef moon fill:#333b4b,stroke:#d8e5ff,color:#fff;
    class A earth;
    class B,C,D space;
    class E,F moon;
```

The path above is the **story told by the site**, not a flight-approved trajectory or a validated mission plan.

## 🚀 Choose your concept mission

| | 🛰️ Orbiter | 🌕 Lander | 🧑‍🚀 Resident |
|:--|:--|:--|:--|
| **Duration** | 6 days | 10 days | 28 days |
| **Experience** | Two lunar orbits, far-side flyover and Earthrise | Base Tranquillity stay and two surface excursions | Lunar day/night cycle, rover traverse and science crew rotation |
| **Focus** | Observation | Landing | Extended exploration |

> All packages and timelines are fictional concept offerings presented by the website.

---

## 🧩 Technical architecture

```mermaid
flowchart TD
    U["👩‍🚀 Visitor"] --> P["Next.js App Router"]
    P --> S["Client-side Site component"]
    S --> E["Earthrise"]
    S --> L["Mission Log"]
    S --> T["Trajectory"]
    S --> M["Missions"]
    S --> R["Reserve"]
    C["lib/content.ts · Narrative content"] -.-> S
    SC["lib/scroll.ts · Scroll behavior"] -.-> S
    H["hooks/use-reduced-motion · Accessibility"] -.-> S
    A["public/ · Images and visual assets"] -.-> S
    classDef primary fill:#123757,stroke:#73c9ff,color:#fff;
    classDef secondary fill:#1d2738,stroke:#a5b4fc,color:#fff;
    class P,S primary;
    class E,L,T,M,R,C,SC,H,A secondary;
```

### 🛠️ Built with

- **Next.js 16 / React 19:** App Router and interactive UI
- **TypeScript:** Typed application components
- **Tailwind CSS 4:** Responsive styling
- **Lenis:** Smooth scroll experience
- **Lucide React:** Iconography
- **Vercel Analytics:** Production-only analytics
- **Reduced-motion hook:** Adapts scrolling behavior to accessibility preferences

### 📁 Project structure

```text
AstraForge/
├── app/
│   ├── page.tsx           # Page entry
│   ├── layout.tsx         # Metadata, fonts, analytics
│   ├── globals.css        # Global styling
│   └── manifest.ts        # Web app metadata
├── components/
│   ├── site.tsx           # Full experience composition
│   ├── sections/          # Earthrise, log, trajectory, missions, reserve
│   └── ui/                # Reusable interface components
├── hooks/                 # Motion and interface hooks
├── lib/
│   ├── content.ts         # Central narrative and mission copy
│   ├── scroll.ts          # Scroll orchestration
│   └── utils.ts           # Utilities
└── public/
    ├── layers/            # Visual layers
    ├── media/             # Site imagery
    └── icon.svg           # Brand icon
```

---

## ⚡ Run locally

**Prerequisites:** Node.js and pnpm.

```bash
git clone https://github.com/ameer-maro/AstraForge.git
cd AstraForge
pnpm install
pnpm dev
```

Open **http://localhost:3000**.

For a production build:

```bash
pnpm build
pnpm start
```

The project specifies **pnpm 12.3.4** in `package.json`. Use a compatible Node.js runtime and pnpm installation.

## 🧭 Content & customization

Want to change the mission story? The central editable data lives in **[`lib/content.ts`](./lib/content.ts)**. This includes the navigation, story beats, flight trajectory, three mission tiers, reservation copy and illustrative launch window.

To adjust the visual storytelling, explore **[`components/sections/`](./components/sections)** and **[`lib/scroll.ts`](./lib/scroll.ts)**. Site imagery lives under **[`public/`](./public/)**.

<details>
<summary><b>🧪 What is functional vs. conceptual?</b></summary>

| Part | Description |
|:--|:--|
| Page rendering | Implemented as a Next.js application |
| Story sections | Implemented in React |
| Scroll behavior | Implemented by the scroll module |
| Mission cards | Illustrative descriptions |
| Launch countdown/window | Conceptual date, not an actual scheduled launch |
| Booking/reservation | Concept UI, not evidence of a working flight booking service |
| Public contact | Example-domain placeholder, not a functioning inbox |

</details>

## 🛣️ Ideas for future development

- [ ] Add a verified live deployment link
- [ ] Add actual desktop/mobile screenshots and demo footage
- [ ] Connect a real opt-in mailing list if the concept proceeds
- [ ] Expand keyboard accessibility and motion tests
- [ ] Add automated CI build validation
- [ ] Clearly differentiate fictional mission data from real-world spaceflight research

---

<div align="center">

### ✦ THE NEXT FRONTIER STARTS WITH A STORY.

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=120&color=0:05070c,50:143660,100:6db8ff" width="100%" alt="AstraForge footer wave"/>

**[↑ Return to orbit](#)** · **[View the code](https://github.com/ameer-maro/AstraForge)**

<sub>Made for exploration. ASTRAFORGE is an independent fictional lunar-expedition concept.</sub>

</div>
