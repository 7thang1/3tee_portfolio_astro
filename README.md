<p align="center">
  <img src=".github/assets/preview-hero.jpg" alt="Thi Tan Thinh, System Administrator and Platform Engineer" width="100%">
</p>

<p align="center">
  <i>Personal site of a sysadmin who keeps banking platforms boring, in the good way.</i>
  <br>
  <a href="https://www.just3tee.com">www.just3tee.com</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-0a0e17?style=flat-square&logo=astro&logoColor=ff7ab6" alt="Astro">
  <img src="https://img.shields.io/badge/Red_Hat_OpenShift-0a0e17?style=flat-square&logo=redhatopenshift&logoColor=ee0000" alt="Red Hat OpenShift">
  <img src="https://img.shields.io/badge/Service_Mesh_3-0a0e17?style=flat-square&logo=istio&logoColor=b388ff" alt="OpenShift Service Mesh 3">
  <img src="https://img.shields.io/badge/Elastic_Stack-0a0e17?style=flat-square&logo=elasticstack&logoColor=00e5ff" alt="Elastic Stack">
  <img src="https://img.shields.io/badge/4×_Red_Hat_Certified-0a0e17?style=flat-square&logo=redhat&logoColor=ffd740" alt="4x Red Hat Certified">
  <img src="https://img.shields.io/badge/zero_JS_frameworks-0a0e17?style=flat-square" alt="Zero JS frameworks">
</p>

<br>

## ✦ &nbsp;*Preview*

<p align="center">
  <img src=".github/assets/preview-projects.jpg" alt="Projects section with pipeline diagrams" width="100%">
</p>

<br>

## ✦ &nbsp;*What's inside*

| | |
|---|---|
| **Type** | Inter and JetBrains Mono for most of the page, Instrument Serif italics for section titles and the name. |
| **Ambient layer** | Slow aurora, film grain and faint particles behind the page, all switched off under `prefers-reduced-motion`. |
| **Cluster heatmap** | A terminal panel in *About* with one cell per machine: ~50 OpenShift bare-metal nodes and ~200 VMs, shaded by load. Load drifts and the odd host does a rolling restart while the counters dip. The counts are real; the load is illustrative and says so. |
| **Light & dark** | Dark by default, with a steel-grey light theme beside it. The site follows the OS until you pick one, then remembers your choice. Terminals stay dark in both. |
| **Boot sequence** | On the first visit in a tab, the hero terminal prints a short boot log and the heatmap's machines come up one by one. Nothing waits for it, and reduced motion skips it. Replay with `?boot=1`. |
| **Seasons** | The site dresses up by the date in Vietnam: snow and a `north-pole` namespace for Christmas (1–26 Dec), fireworks and a live countdown for the new year (27 Dec – 3 Jan), hoa mai petals and a Tết greeting around Lunar New Year (from ~2.5 weeks before Tết to Rằm tháng Giêng). Each season rotates a few on-call jokes under the hero, runs two extra terminal commands, and adds a button to the heatmap (open a present, launch a firework, ask for lì xì) that makes a random machine answer. Preview with `?season=noel`, `?season=newyear`, `?season=tet` or turn it off with `?season=off`. Tết dates are listed for 2027–2029 in `Layout.astro`. |
| **Two languages** | Vietnamese at `/`, English at `/en/`. The switch keeps the section you were reading. |
| **Pipeline diagrams** | A project can declare a `flow:` in its frontmatter and gets a pipeline diagram with packets moving between the steps. |
| **Hand-drawn icons** | One small SVG icon set (`Icon.astro`), no icon library, no CDN. |
| **Content collections** | Experience, projects and certifications live in Markdown under `src/content/`. |
| **Contact** | The form opens your mail app with the message filled in (there is no backend), with a copy-the-address fallback. |
| **Accessibility** | Works without JavaScript, visible keyboard focus, 44px touch targets, WCAG AA text contrast in both themes, `prefers-reduced-motion` respected. |

<br>

## ✦ &nbsp;*Structure*

```text
src/
├── components/      Hero, About, Skills, Experience, Projects, Certifications, Contact…
│   ├── Icon.astro       hand-drawn line icons
│   ├── ClusterMap.astro cluster heatmap (About)
│   ├── HomePage.astro   the page, shared by both languages
│   └── Marquee.astro    tilted tech-stack ticker
├── content/
│   ├── experience/      vi/ and en/, one .md per role
│   ├── projects/        vi/ and en/, one .md per project (metrics, stack, optional flow / repo)
│   └── certifications/  shared by both languages
├── layouts/Layout.astro   <head>, theme bootstrap, Open Graph, hreflang
├── pages/
│   ├── index.astro      Vietnamese
│   └── en/index.astro   English
├── i18n.ts              UI strings for both languages
└── styles/
    ├── global.css       base design system
    ├── art.css          the editorial / illustration layer on top
    ├── theme.css        light theme, heatmap, layout and accessibility fixes
    └── season.css       Christmas, new year and Tết touches
src/scripts/site.js         terminal typing, heatmap, theme, navigation, contact form
```

<br>

## ✦ &nbsp;*Run it*

```bash
npm install
```

```bash
npm run dev      # http://localhost:4321
```

```bash
npm run build    # static output in ./dist
```

On Vercel the production domain is picked up automatically for absolute Open Graph and hreflang URLs. Elsewhere, set `SITE_URL=https://your.domain` before building.

<br>

## ✦ &nbsp;*Add a project*

Add the file to both `src/content/projects/vi/` and `src/content/projects/en/`, with the text, metric labels and flow notes in that language. Experience works the same way.

```markdown
---
title: "Log Aggregation Platform"
status: "In Progress"            # Operational | In Progress | Completed
metrics: ["Documents/day: ~1B", "Volume/day: ~1TB"]
techStack: ["Filebeat", "Logstash", "Elasticsearch", "Kibana"]
repo: "https://github.com/…"     # optional, links the project to GitHub
flow:                            # optional, draws the pipeline
  - { label: "Filebeat", icon: "ship",   note: "ship" }
  - { label: "Logstash", icon: "filter", note: "parse" }
  - { label: "Elastic",  icon: "db",     note: "~1TB/day" }
  - { label: "Kibana",   icon: "chart",  note: "query" }
order: 3
---

Short description, in Markdown.
```

Available flow icons: `server` `ship` `filter` `db` `chart` `gear` `cluster` `sync` `signal`.

<br>

---

<p align="center">
  <a href="mailto:tanthinhthi@gmail.com">Email</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/tanthinhthi/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://github.com/just3tee">GitHub</a>
  <br>
  <sub><i>Ho Chi Minh City</i></sub>
</p>
