<p align="center">
  <img src=".github/assets/banner.svg" alt="Thi Tan Thinh, System Administrator and Platform Engineer" width="100%">
</p>

<p align="center">
  <i>Personal portfolio of a sysadmin who keeps banking platforms boring, in the good way.</i>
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
| Cyanotype blueprint | A Prussian-blue drafting sheet with a 24/120px grid, paper texture and a sheet border. Amber marks things that are up and Ready, and nothing else. |
| The fleet | The hero draws the real infrastructure with one mark per machine: about 50 OpenShift bare-metal nodes around the control plane and about 200 VMs outside them. On load the hosts come up from the centre outwards while the counters climb. Afterwards the cluster keeps moving: rings turn, packets travel out to the nodes, a host now and then restarts and the counter dips, and hosts near the pointer lift up. |
| Pen-plotter reveals | As you scroll, icons are drawn stroke by stroke, section titles wipe in over a baseline, the skills table is ruled row by row, and the experience timeline grows with the scroll position. |
| Type | Fraunces for everything a person reads, IBM Plex Mono where a machine is talking. |
| Drawings | Skills are a bill of materials, experience sits on a datum line, and each project is a pipeline drawing built from `flow:` in its frontmatter. Packets run between the stages. |
| Icons | One small hand-drawn SVG set in `Icon.astro`. There is no icon library or CDN. |
| Contact | The form opens your mail app with the message already filled in. |
| Accessibility | The page works without JavaScript, keyboard focus is visible, `prefers-reduced-motion` turns the animation off, and there is no horizontal scroll down to 390px. |

<br>

## ✦ &nbsp;*Structure*

```text
src/
├── components/      Hero, About, Skills, Experience, Projects, Certifications, Contact…
│   ├── Fleet.astro      blueprint drawing of the fleet (hero)
│   └── Icon.astro       hand-drawn line icons
├── content/
│   ├── experience/      one .md per role
│   ├── projects/        one .md per project (metrics, stack, optional flow / repo)
│   └── certifications/
├── layouts/Layout.astro
├── pages/index.astro
└── styles/
    └── blueprint.css    the whole design system
public/script.js         fleet animation, scroll reveals, crosshair, navigation, contact form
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
  <sub><i>Ho Chi Minh City. All systems operational.</i></sub>
</p>
