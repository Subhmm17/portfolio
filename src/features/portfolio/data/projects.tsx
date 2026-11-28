import {
  ChartLineIcon,
  DatabaseIcon,
  GitBranchIcon,
  ShieldCheckIcon,
} from "lucide-react"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "gitops-delivery-platform",
    title: "GitOps Delivery Platform",
    period: {
      start: "2024",
    },
    link: "https://github.com/Subhmm17",
    icon: <GitBranchIcon />,
    skills: [
      "ArgoCD",
      "Helm",
      "Argo Rollouts",
      "Kubernetes",
      "GKE",
      "External Secrets",
    ],
    description: `Re-platformed 39 mobility microservices from fragmented Skaffold/Kustomize setups into a unified ArgoCD + Helm GitOps model.
- Built the ArgoCD proof of concept and moved the first production service to production in 2 days.
- Authored a shared Helm chart, phased cutovers that adopt live resources in place, and Argo Rollouts canary templates with automated rollback validation.
- Introduced External Secrets Operator, standardized DORA metrics, and authored developer onboarding/runbooks.`,
    isExpanded: true,
  },
  {
    id: "cloud-governance-finops",
    title: "Cloud Governance & FinOps Automation",
    period: {
      start: "2024",
    },
    link: "https://github.com/Subhmm17",
    icon: <ChartLineIcon />,
    skills: [
      "GCP",
      "BigQuery",
      "Cloud Custodian",
      "Terraform",
      "FinOps",
      "GKE",
    ],
    description: `Built cost-optimization and governance workflows across 8 GCP cost centers.
- Used billing-export analysis to identify savings opportunities across CUDs, log retention, Cloud SQL, disk waste, and monitoring volume.
- Implemented Cloud Custodian policy-as-code, scaling to 22 policies per environment in 20 days with Slack/dashboard reporting.
- Right-sized GKE capacity by consolidating node pools and lowering autoscaling limits, reducing per-node Datadog monitoring cost by 66%.
- Decommissioned a dev GCP project in ~30 days, removing 42 deployments, 6 add-ons, 8 Redis instances, and 16 static IPs.`,
  },
  {
    id: "mongodb-atlas-consolidation",
    title: "MongoDB Atlas Cost & Architecture Consolidation",
    period: {
      start: "2025",
    },
    link: "https://github.com/Subhmm17",
    icon: <DatabaseIcon />,
    skills: ["MongoDB Atlas", "Terraform", "AWS", "GCP", "Migration"],
    description: `Led Atlas architecture consolidation and cost optimization for production workloads.
- Authored the MongoDB Atlas architecture/reorganization roadmap and executed live AWS-to-GCP Atlas migration.
- Led M400→M200 production downscale backed by feasibility assessment, downscale runbook, and controlled node resync.
- Migrated 101 manually created Atlas alerts into Terraform in batched imports with zero resource destruction.`,
  },
  {
    id: "pci-dss-aws-platform",
    title: "PCI DSS 4.0 Level 1 AWS Platform",
    period: {
      start: "2023",
    },
    link: "https://github.com/Subhmm17",
    icon: <ShieldCheckIcon />,
    skills: [
      "AWS",
      "Transit Gateway",
      "Aurora Global Database",
      "ECS Fargate",
      "PCI DSS 4.0",
      "Terraform",
    ],
    description: `Designed and hardened multi-region AWS infrastructure for a B2B stablecoin-backed card issuing platform.
- Built Transit Gateway hub-and-spoke across 8 environments in KR/MX/US with fully isolated cardholder-data VPCs.
- Enabled cross-region DR with Aurora Global Database and ran card/payment workloads on ECS Fargate and Lambda.
- Drove PCI DSS 4.0 Level 1 infrastructure certification (QSA signed-off), including segmentation testing, IAM remediation, Secureframe evidence, and US audit at 98%.
- Centralized security telemetry into CrowdStrike Falcon SIEM and hardened edge TLS to 1.3/PFS.`,
  },
]
