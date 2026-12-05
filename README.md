<p align="center">
  <img src=".github/assets/preview-hero.jpg" alt="The site's opening screen: name, role, and a heatmap of the 50 OpenShift nodes and 200 VMs" width="100%">
</p>

# 3tee

Personal site of Thi Tan Thinh, System Administrator at SACOMBANK. Built with Astro, no JavaScript framework.

The page reads like an on-call console. The opening screen pairs the name with a heatmap of the fleet I run: one cell per machine, about 50 OpenShift bare-metal nodes and 200 VMs. The counts are real and the load is illustrative, which the panel says. Load drifts and a host now and then goes through a rolling restart while its counter dips. That heatmap is the only thing on the page that moves by itself.

Colour carries status and nothing else: green for running, amber for hot, red for restarting, and one blue for links. Type is the Red Hat family: Display for headings, Text for reading, Mono only where the machines are talking.

<p align="center">
  <img src=".github/assets/preview-projects.jpg" alt="Projects section in the light theme, each project with its pipeline and numbers" width="100%">
</p>

## Features

- Dark and light themes. The site follows the OS until you pick one, then remembers your choice.
- Vietnamese at `/`, English at `/en/`. The language switch keeps the section you were reading.
- Projects can declare a `flow:` in their frontmatter and get a pipeline diagram.
- Works without JavaScript. Keyboard focus is visible, touch targets are at least 44px, text contrast meets WCAG AA in both themes, and `prefers-reduced-motion` stops the heatmap.
- Open Graph images per language (`public/og-vi.jpg`, `public/og-en.jpg`).

## Structure

```text
src/
├── components/            one file per section, plus:
│   ├── ClusterMap.astro   the fleet heatmap
│   ├── HomePage.astro     the page, shared by both languages
│   └── Icon.astro         line icons, no icon library
├── content/
│   ├── experience/        vi/ and en/, one .md per role
│   ├── projects/          vi/ and en/, one .md per project
│   └── certifications/    shared by both languages
├── layouts/Layout.astro   <head>, theme bootstrap, Open Graph, hreflang
├── pages/                 index.astro (vi) and en/index.astro
├── i18n.ts                interface text for both languages
└── styles/site.css        the whole stylesheet
public/script.js           theme, navigation, heatmap, copy-email
```

## Run it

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

## Add a project

Add the file to both `src/content/projects/vi/` and `src/content/projects/en/`, with the text, metric labels and flow notes in that language. Experience works the same way.

```markdown
---
title: "Log Aggregation Platform"
status: "In Progress"            # Operational | In Progress | Completed
metrics: ["Documents/day: ~1B", "Volume/day: ~1TB"]
techStack: ["Filebeat", "Logstash", "Elasticsearch", "Kibana"]
repo: "https://github.com/…"     # optional, links the title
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
