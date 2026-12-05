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

Tự động dựng cụm OpenShift từ máy bare-metal trống đến lúc chạy được production. Cụm dựng xong đã có sẵn cấu hình bảo mật và giám sát theo chuẩn của ngân hàng.
