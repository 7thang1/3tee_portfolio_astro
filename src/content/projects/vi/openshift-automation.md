---
title: "Automated OpenShift Deployment"
status: "Operational"
metrics: ["Tiết kiệm: 40h/tháng", "Tỉ lệ lỗi: <1%"]
techStack: ["Ansible", "Terraform", "ArgoCD", "Bash"]
flow:
  - { label: "Bare-metal", icon: "server", note: "chuẩn bị" }
  - { label: "Ansible", icon: "gear", note: "cấu hình" }
  - { label: "OpenShift", icon: "cluster", note: "cài đặt" }
  - { label: "ArgoCD", icon: "sync", note: "GitOps" }
order: 1
---

Hệ thống tự động hóa quá trình deploy cụm OpenShift từ bare-metal đến production-ready. Tích hợp sẵn các cấu hình bảo mật và giám sát theo chuẩn của ngân hàng.
