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

Thiết kế lại luồng thu thập log từ hàng trăm microservices: Filebeat gửi log đi, Logstash parse, Elasticsearch lưu, Kibana để tra cứu. Mục tiêu là log về đủ, không rơi rớt, và tra được nhanh khi xử lý sự cố hay phân tích bảo mật.
