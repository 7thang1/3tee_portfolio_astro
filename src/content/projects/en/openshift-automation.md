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

Automated OpenShift cluster builds, from an empty bare-metal server to a cluster ready for production. Every new cluster comes up with the bank's security and monitoring baseline already in place.
