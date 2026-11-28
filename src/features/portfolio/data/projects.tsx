import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "gitops-delivery-platform",
    title: "GitOps Delivery Platform",
    period: {
      start: "2024",
    },
    link: "https://github.com/Subhmm17",
    skills: [
      "ArgoCD",
      "Helm",
      "Argo Rollouts",
      "Kubernetes",
      "GKE",
      "GitOps",
    ],
    description: `Re-platformed 39 mobility microservices into a single ArgoCD + Helm GitOps model.
- Enabled zero-downtime cutovers across services with standardized deployment patterns.
- Implemented Argo Rollouts canaries for safer progressive delivery.
- Improved deployment consistency and reduced operational risk during releases.`,
    isExpanded: true,
  },
  {
    id: "cloud-finops-automation",
    title: "Cloud Governance & FinOps Automation",
    period: {
      start: "2024",
    },
    link: "https://github.com/Subhmm17",
    skills: [
      "GCP",
      "BigQuery",
      "Cloud Custodian",
      "FinOps",
      "Automation",
    ],
    description: `Built cloud governance and cost-optimization workflows for GCP infrastructure.
- Identified $400K+/yr in potential GCP savings through billing-export audits.
- Reclaimed orphaned disks, snapshots, IPs, and keys.
- Reduced GKE compute cost by 66% through node-pool and workload optimization.`,
  },
  {
    id: "mongodb-atlas-consolidation",
    title: "MongoDB Atlas Cost & Architecture Consolidation",
    period: {
      start: "2025",
    },
    link: "https://github.com/Subhmm17",
    skills: ["MongoDB Atlas", "AWS", "GCP", "Migration", "Cost Optimization"],
    description: `Led architecture and cost consolidation for MongoDB Atlas.
- Created an architecture roadmap for consolidation and cost control.
- Executed live AWS to GCP migration planning and execution.
- Drove M400 to M200 downscale planning while maintaining performance requirements.`,
  },
  {
    id: "pci-dss-platform",
    title: "PCI DSS 4.0 Level 1 AWS Platform",
    period: {
      start: "2023",
    },
    link: "https://github.com/Subhmm17",
    skills: [
      "AWS",
      "Transit Gateway",
      "Aurora Global Database",
      "PCI DSS",
      "Disaster Recovery",
    ],
    description: `Supported infrastructure for a stablecoin card-issuing platform on AWS.
- Implemented Transit Gateway hub-and-spoke networking with isolated cardholder VPCs.
- Supported cross-region disaster recovery with Aurora Global Database across KR/US/LatAm.
- Contributed to PCI DSS 4.0 Level 1 compliance-oriented infrastructure controls.`,
  },
]
