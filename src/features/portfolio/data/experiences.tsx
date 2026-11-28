import { CodeXmlIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "flah-cloud",
    companyName: "FLAH Cloud",
    companyLogo: "/images/companies/flah-cloud.svg",
    companyWebsite: "https://flahcloud.com",
    location: "Indore, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Senior DevOps Engineer",
        employmentPeriod: {
          start: "08.2022",
        },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: `**Mobility platform (GCP / GKE)**
- Led migration of 39 mobility microservices from Skaffold/Kustomize to a unified Helm + ArgoCD GitOps platform, with Argo Rollouts canaries and External Secrets Operator.
- Resolved 4 customer-facing P0 incidents through root-cause fixes; set up SLO burn-rate alerting and eliminated ~48,000 daily Prometheus scrape errors.
- Right-sized GKE capacity and autoscaling limits, cutting node-pool ceilings and per-node Datadog monitoring cost by 66%; built an 8-cost-center GCP optimization plan.
- Implemented Cloud Custodian policy-as-code governance (22 policies/env), decommissioned a dev GCP project in ~30 days, and added production budget alerts.
- Led MongoDB Atlas M400→M200 downscale, migrated 101 Atlas alerts to Terraform, and executed live AWS-to-GCP Atlas migration.

**Fintech platform (AWS / PCI DSS 4.0 Level 1)**
- Designed multi-account, multi-region AWS Transit Gateway hub-and-spoke across 8 environments in KR/MX/US, with isolated cardholder-data VPCs.
- Enabled cross-region DR with Aurora Global Database across KR/US/LatAm and ran card/payment workloads on ECS Fargate and Lambda.
- Drove infrastructure side of PCI DSS 4.0 Level 1 certification (QSA signed-off): segmentation testing, IAM least-privilege remediation, Secureframe evidence, and US audit at 98%.
- Hardened edge security: TLS 1.3/PFS on internet-facing endpoints, Cloud Armor rate limits, Security Hub/GuardDuty/CloudTrail into CrowdStrike Falcon SIEM, Wiz CSPM, and GitHub OIDC.`,
        skills: [
          "Kubernetes",
          "GKE",
          "ArgoCD",
          "Helm",
          "Terraform",
          "GCP",
          "AWS",
          "ECS Fargate",
          "Aurora Global DB",
          "Datadog",
          "Prometheus",
          "Cloud Custodian",
          "PCI DSS 4.0",
          "FinOps",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
]
