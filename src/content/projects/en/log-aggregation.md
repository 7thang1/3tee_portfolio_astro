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

A redesign of how logs get collected from hundreds of microservices: Filebeat ships them, Logstash parses them, Elasticsearch stores them and Kibana is where people search them. The goal is that no log goes missing and any of them can be found quickly during an incident or a security investigation.
