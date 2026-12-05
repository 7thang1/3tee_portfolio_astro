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

Redesigning how logs are collected from hundreds of microservices: Filebeat ships them, Logstash parses them, Elasticsearch stores them and Kibana is where they get searched. The goal is that every log arrives, none are dropped, and they can be searched quickly during an incident or a security investigation.
