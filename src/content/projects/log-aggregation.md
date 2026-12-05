---
title: "Log Aggregation Platform"
status: "In Progress"
metrics: ["Documents/day: ~1B", "Volume/day: ~1TB"]
techStack: ["Filebeat", "Logstash", "Elasticsearch", "Kibana"]
flow:
  - { label: "Filebeat", icon: "ship", note: "ship" }
  - { label: "Logstash", icon: "filter", note: "parse" }
  - { label: "Elastic", icon: "db", note: "~1TB/day" }
  - { label: "Kibana", icon: "chart", note: "query" }
order: 3
---

Kiến trúc lại luồng thu thập log từ hàng trăm microservices. Đảm bảo tính toàn vẹn dữ liệu, dễ dàng truy vấn sự cố và phân tích bảo mật.
