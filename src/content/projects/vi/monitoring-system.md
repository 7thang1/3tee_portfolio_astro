---
title: "Centralized Monitoring System"
status: "Operational"
metrics: ["Máy ảo: ~200", "Node OCP bare-metal: ~50"]
techStack: ["ELK Stack", "APM", "Grafana", "OpenTelemetry"]
flow:
  - { label: "VM + OCP", icon: "server", note: "~250 hosts" }
  - { label: "OTel", icon: "signal", note: "collect" }
  - { label: "ELK + APM", icon: "db", note: "store" }
  - { label: "Grafana", icon: "chart", note: "visualize" }
order: 2
---

Một chỗ giám sát chung cho toàn bộ hạ tầng ảo hoá và container. Cảnh báo gửi qua email, Slack và SMS theo các ngưỡng đã được tinh chỉnh.
