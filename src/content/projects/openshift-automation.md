---
title: "Automated OpenShift Deployment"
status: "Operational"
metrics: ["Time saved: 40h/month", "Error rate: <1%"]
techStack: ["Ansible", "Terraform", "ArgoCD", "Bash"]
flow:
  - { label: "Bare-metal", icon: "server", note: "provision" }
  - { label: "Ansible", icon: "gear", note: "configure" }
  - { label: "OpenShift", icon: "cluster", note: "install" }
  - { label: "ArgoCD", icon: "sync", note: "GitOps" }
order: 1
---

Hệ thống tự động hóa quá trình deploy cụm OpenShift từ bare-metal đến production-ready. Tích hợp sẵn các cấu hình bảo mật và giám sát theo chuẩn của ngân hàng.
