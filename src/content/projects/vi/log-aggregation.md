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

Thiết kế lại luồng thu thập log từ hàng trăm microservice: Filebeat gửi log đi, Logstash parse, Elasticsearch lưu, Kibana để tra cứu. Mục tiêu là log về đủ, không mất dòng nào, và tra được nhanh khi xử lý sự cố hay điều tra bảo mật.
