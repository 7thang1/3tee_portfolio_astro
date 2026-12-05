<p align="center">
  <img src=".github/assets/banner.svg" alt="Thi Tan Thinh — System Administrator & Platform Engineer" width="100%">
</p>

<p align="center">
  <i>Personal portfolio of a sysadmin who keeps banking platforms boring — in the good way.</i>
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
  <img src=".github/assets/preview-hero.jpg" alt="Hero section" width="100%">
</p>

<p align="center">
  <img src=".github/assets/preview-projects.jpg" alt="Projects section with pipeline diagrams" width="100%">
</p>

<br>

## ✦ &nbsp;*What's inside*

| | |
|---|---|
| **Editorial type** | Inter + JetBrains Mono for the engineering voice, *Instrument Serif* italics for the human one. |
| **Ambient layer** | Drifting aurora, film grain, tinted particles — all calm, all switched off under `prefers-reduced-motion`. |
| **Infra constellation** | A generative SVG in *About*: one dot per machine — ~50 OpenShift bare-metal nodes orbiting the control plane, ~200 VMs around them. Seeded, so every build draws the same sky. |
| **Pipeline diagrams** | Each project can declare a `flow:` in its frontmatter and gets an animated diagram — packets literally travel Filebeat → Logstash → Elastic → Kibana. |
| **Hand-drawn icons** | One small SVG icon set (`Icon.astro`), no icon library, no CDN. |
| **Content collections** | Experience, projects and certifications live in Markdown under `src/content/`. |

<br>

## ✦ &nbsp;*Structure*

```text
src/
├── components/      Hero, About, Skills, Experience, Projects, Certifications, Contact…
│   ├── Icon.astro       hand-drawn line icons
│   ├── InfraArt.astro   generative infrastructure constellation
│   └── Marquee.astro    tilted tech-stack ticker
├── content/
│   ├── experience/      one .md per role
│   ├── projects/        one .md per project (metrics, stack, optional flow / repo)
│   └── certifications/
├── layouts/Layout.astro
├── pages/index.astro
└── styles/
    ├── global.css       base design system
    └── art.css          the editorial / illustration layer on top
public/script.js         particles, terminal typing, reveals, card spotlight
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

<br>

## ✦ &nbsp;*Add a project*

```markdown
---
title: "Log Aggregation Platform"
status: "In Progress"            # Operational | In Progress | Completed
metrics: ["Documents/day: ~1B", "Volume/day: ~1TB"]
techStack: ["Filebeat", "Logstash", "Elasticsearch", "Kibana"]
repo: "https://github.com/…"     # optional — shows the GitHub icon
flow:                            # optional — draws the pipeline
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
  <sub><i>Ho Chi Minh City — all systems operational.</i></sub>
</p>
