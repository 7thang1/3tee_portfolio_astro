---
title: "Centralized Monitoring System"
status: "Operational"
metrics: ["Máy ảo: ~200", "Node OCP bare-metal: ~50"]
techStack: ["ELK Stack", "APM", "Grafana", "OpenTelemetry"]
flow:
  - { label: "VM + OCP", icon: "server", note: "~250 máy" }
  - { label: "OTel", icon: "signal", note: "thu thập" }
  - { label: "ELK + APM", icon: "db", note: "lưu trữ" }
  - { label: "Grafana", icon: "chart", note: "trực quan hoá" }
order: 2
---

Một chỗ giám sát chung cho toàn bộ hạ tầng ảo hoá và container. Cảnh báo tự gửi qua Email, Slack và SMS, theo các ngưỡng đã được tinh chỉnh.
