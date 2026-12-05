---
title: "Log Aggregation Platform"
status: "In Progress"
metrics: ["Bản ghi/ngày: ~1 tỉ", "Dung lượng/ngày: ~1TB"]
techStack: ["Filebeat", "Logstash", "Elasticsearch", "Kibana"]
flow:
  - { label: "Filebeat", icon: "ship", note: "gửi" }
  - { label: "Logstash", icon: "filter", note: "phân tích" }
  - { label: "Elastic", icon: "db", note: "~1TB/ngày" }
  - { label: "Kibana", icon: "chart", note: "tra cứu" }
order: 3
---

Kiến trúc lại luồng thu thập log từ hàng trăm microservices. Đảm bảo tính toàn vẹn dữ liệu, dễ dàng truy vấn sự cố và phân tích bảo mật.
