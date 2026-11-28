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
        title: "Site Reliability Engineer",
        employmentPeriod: {
          start: "08.2023",
        },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: `- Re-platformed 39 mobility microservices to a single ArgoCD + Helm GitOps model with zero-downtime cutovers and Argo Rollouts canaries.
- Identified $400K+/yr in GCP savings through billing-export audits and reclaimed orphaned disks, snapshots, IPs, and keys; reduced GKE compute cost by 66%.
- Led MongoDB Atlas cost and architecture consolidation, including live AWS to GCP migration and M400 to M200 downscale planning.
- Supported PCI DSS 4.0 Level 1 AWS infrastructure with Transit Gateway hub-and-spoke, isolated cardholder VPCs, and Aurora Global Database DR across KR/US/LatAm.
- Built SLO burn-rate alerting and improved observability with Datadog, Prometheus/Thanos, Grafana Loki/Alloy, and GCP IAP.
- Operated 550+ production replicas on GKE with topology-spread constraints, Server-Side Apply, and root-cause incident response for 4 P0 outages.`,
        skills: [
          "Kubernetes",
          "GKE",
          "ArgoCD",
          "Helm",
          "Terraform",
          "GCP",
          "AWS",
          "Datadog",
          "Prometheus",
          "Grafana",
          "FinOps",
          "PCI DSS",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
]
