<div align="center">

<img src=".github/readme/logo.webp" alt="KB Solar Energy logo" width="84" />

# KB Solar Energy

The website of a solar installer in Thailand. It shows real installations, estimates savings and turns visitors into quote requests.

[**Visit the live site**](https://www.kb-solarenergy.com) &nbsp;|&nbsp; [Installations](https://www.kb-solarenergy.com/projects) &nbsp;|&nbsp; [Buyer guides](https://www.kb-solarenergy.com/blog)

![React 18](https://img.shields.io/badge/React_18-0D1B2E?logo=react&logoColor=61DAFB) ![Tailwind CSS 3](https://img.shields.io/badge/Tailwind_CSS_3-0D1B2E?logo=tailwindcss&logoColor=38BDF8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0D1B2E?logo=framer&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-0D1B2E?logo=vercel&logoColor=white)

<a href="https://www.kb-solarenergy.com"><img src=".github/readme/home.webp" alt="KB Solar home page with owner Kru Ball in front of a solar rooftop" width="100%" /></a>

</div>

## The project

KB Solar designs and installs solar systems for homes, shops, hotels and factories. Someone thinking about solar wants to know three things before they call: what it costs, what it saves, and whether the team has done a job like theirs.

The site is built around those questions. It is in Thai with a full English version, and made to work well on phones.

| 88 | 24 | 116 | 2 |
| :---: | :---: | :---: | :---: |
| installations, each with its own page | Thai provinces covered, plus Laos | pages ready for search engines | languages |

## What we built

### Every installation is a page

Each job has its own address with photos, equipment, panel capacity and estimated savings. Visitors can browse by building type or province.

<a href="https://www.kb-solarenergy.com/projects/sigenergy-20kw-3-phase-ev-charger-bangkok-48"><img src=".github/readme/job.webp" alt="Page for a 20 kW installation in Bangkok" width="100%" /></a>

### A map of the work

Pick a province to see the jobs there. Bangkok and its neighbours get a magnified inset, because they are too small to tap at country scale.

<img src=".github/readme/map.webp" alt="Map of Thailand shaded by number of installations, with a magnified Bangkok area" width="100%" />

### A savings calculator that uses real prices

Enter a monthly bill and the share of power used by day. The calculator suggests a system size, its package price, the monthly saving and the payback time. It counts only the power used while the panels are producing, so the estimate stays cautious.

<img src=".github/readme/calculator.webp" alt="Calculator result for a 4,500 baht monthly bill" width="100%" />

### Made for the phone in your hand

The quote form is mostly taps, and it carries over the answers from the calculator. A LINE chat button stays on screen for people who would rather message.

<img src=".github/readme/phones.webp" alt="Four phone screens: Thai home page, installation page, calculator result and quote form" width="100%" />

### Pages for specific buyers

Fifteen guides and news posts, plus a dedicated page for [EV owners and three-phase homes](https://www.kb-solarenergy.com/solar-ev-3-phase), answer common questions. The guides link to matching installations.

<a href="https://www.kb-solarenergy.com/solar-ev-3-phase"><img src=".github/readme/ev.webp" alt="Page about solar for EV charging and three-phase homes" width="100%" /></a>

## Faster on slow phones

Time until the first content is visible, before and after the December 2026 speed work:

| Page | Before | After |
| --- | ---: | ---: |
| Home | 12.4 s | **1.3 s** |
| Installations | 12.6 s | **0.8 s** |
| EV and three-phase | 7.1 s | **0.8 s** |

<sub>Lab test with a simulated phone: 390 px screen, slow 4G (1.6 Mbps, 150 ms delay) and a processor slowed four times. Large photos finish loading later.</sub>

Three changes made the difference:

- **Content first.** Pages arrive as finished HTML, and React takes over without redrawing them. A loading screen used to cover content that was already there.
- **Only the code a page needs.** The first download went from 333 KB to 66 KB of compressed JavaScript.
- **Photos cut for the screen.** Phones get smaller copies in place of desktop files.

## How it works

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset=".github/readme/flow-phone-dark.webp" />
  <source media="(max-width: 600px)" srcset=".github/readme/flow-phone-light.webp" />
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/flow-dark.webp" />
  <img src=".github/readme/flow-light.webp" alt="Hand-drawn diagram: jobs, guides and prices in src/data become 116 finished pages, served by Vercel to phones and computers. Each quote request is saved twice, by email and in a Google Sheet; if both fail, the visitor is offered LINE or phone." width="100%" />
</picture>

- **One source for content.** Jobs, guides and prices live in [`src/data`](src/data). Adding a job there creates its page, map entry and sitemap entry.
- **Readable without JavaScript.** [`scripts/prerender.js`](scripts/prerender.js) writes each page with its own title, share image and structured data for search engines and AI assistants.
- **Enquiries are kept twice.** The form sends an email and saves a copy to a Google Sheet. If both fail, the visitor is offered LINE and phone.

## Run it locally

You need Node.js 20 or newer. The repository includes the original job photos, so a shallow clone saves time.

```bash
git clone --depth 1 https://github.com/Teera235/KBsolar.git
cd KBsolar
npm install
npm start
```

The site opens at `http://localhost:3000`. The quote form there is connected to the real inbox, so please do not send test enquiries.

| Command | What it does |
| --- | --- |
| `npm start` | Runs the development server |
| `npm run build` | Builds the site and prerenders every page into `build/` |
| `npm run media` | Creates web-sized photos after you add a job |

Merging to `main` publishes the site through Vercel.

## Credits

Designed and developed by [Teerathap Yaisungnoen](https://github.com/Teera235) for KB Solar Energy Co., Ltd.

© KB Solar Energy. All rights reserved.
