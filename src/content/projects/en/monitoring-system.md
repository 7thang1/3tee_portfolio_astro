---
title: "Centralized Monitoring System"
status: "Operational"
metrics: ["VMs: ~200", "OCP bare-metal nodes: ~50"]
techStack: ["ELK Stack", "APM", "Grafana", "OpenTelemetry"]
flow:
  - { label: "VM + OCP", icon: "server", note: "~250 hosts" }
  - { label: "OTel", icon: "signal", note: "collect" }
  - { label: "ELK + APM", icon: "db", note: "store" }
  - { label: "Grafana", icon: "chart", note: "visualize" }
order: 2
---

One place to watch the whole virtualised and container estate. Alerts go out by email, Slack and SMS on thresholds that have been tuned over time.
