import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Shubham",
  lastName: "Mishra",
  displayName: "Shubham Mishra",
  username: "Subhmm17",
  gender: "male",
  pronouns: "he/him",
  bio: "Site Reliability / DevOps Engineer with 5+ years building reliable, secure, and cost-efficient cloud platforms across AWS and GCP.",
  taglines: [
    "Site Reliability / DevOps Engineer building reliable cloud platforms across AWS and GCP.",
    "Kubernetes, GitOps, observability, and FinOps — with production ownership.",
    "PCI DSS 4.0, multi-region DR, and secure-by-default infrastructure.",
  ],
  address: "Indore, India",
  phoneNumberB64: "KzkxODk2MjQzNTM2OA==", // E.164 format, base64 encoded
  emailB64: "c2h1YmhhbS5taXNocmExNzYzQGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://github.com/Subhmm17",
  jobTitle: "Senior DevOps Engineer",
  jobs: [
    {
      title: "Senior DevOps Engineer",
      company: "FLAH Cloud",
      website: "https://flahcloud.com",
      experienceId: "flah-cloud",
    },
  ],
  about: `- Site Reliability / DevOps Engineer with 5+ years of experience owning cloud infrastructure, platform engineering, reliability, security, and automation across AWS and GCP.
- Led GitOps re-platforming of 39 mobility microservices on GKE using Helm, ArgoCD, and Argo Rollouts; built SLO burn-rate alerting and resolved 4 customer-facing P0 incidents.
- Drove GCP FinOps and governance: 8-cost-center optimization plan, 66% per-node Datadog/GKE compute reduction, and Cloud Custodian policy-as-code.
- Designed multi-account, multi-region AWS infrastructure for a PCI DSS 4.0 Level 1 fintech platform with Transit Gateway, isolated CHD VPCs, Aurora Global Database DR, and ECS Fargate.
- AWS Certified Solutions Architect — Associate; Certified Kubernetes Administrator (CKA) in progress.
`,
  avatar: "/images/avatar.jpg",
  avatarOutline: "/images/avatar.jpg",
  avatarMonochrome: "/images/avatar.jpg",
  ogImage: "/og/simple?title=Shubham%20Mishra",
  ogVideo: "",
  namePronunciationUrl: "",
  timeZone: "Asia/Kolkata",
  keywords: [
    "Shubham Mishra",
    "Site Reliability Engineer",
    "DevOps Engineer",
    "SRE",
    "Kubernetes",
    "GKE",
    "AWS",
    "GCP",
    "ArgoCD",
    "Terraform",
    "GitOps",
    "FinOps",
    "PCI DSS",
  ],
  dateCreated: "2026-11-29", // YYYY-MM-DD
}
