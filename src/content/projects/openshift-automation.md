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

Tự động hoá việc dựng cụm OpenShift, từ máy bare-metal trống đến lúc sẵn sàng chạy production. Cụm dựng xong đã có sẵn cấu hình bảo mật và giám sát theo chuẩn của ngân hàng.
