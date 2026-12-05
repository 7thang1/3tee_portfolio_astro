---
title: "Centralized Monitoring System"
status: "Operational"
metrics: ["Máy ảo: ~200", "Node OCP bare-metal: ~50"]
techStack: ["ELK Stack", "APM", "Grafana", "OpenTelemetry"]
flow:
  - { label: "VM + OCP", icon: "server", note: "~250 máy" }
  - { label: "OTel", icon: "signal", note: "thu thập" }
  - { label: "ELK + APM", icon: "db", note: "lưu trữ" }
  - { label: "Grafana", icon: "chart", note: "hiển thị" }
order: 2
---

Xây dựng hệ thống giám sát tập trung cho toàn bộ hạ tầng ảo hóa và container. Cảnh báo tự động đa kênh (Email, Slack, SMS) với các rule threshold được tối ưu hóa.
