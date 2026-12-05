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

Xây dựng hệ thống giám sát tập trung cho toàn bộ hạ tầng ảo hóa và container. Cảnh báo tự động đa kênh (Email, Slack, SMS) với các rule threshold được tối ưu hóa.
