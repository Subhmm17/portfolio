import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Shubham",
  lastName: "Mishra",
  displayName: "Shubham Mishra",
  username: "Subhmm17",
  gender: "male",
  pronouns: "he/him",
  bio: "Site Reliability Engineer focused on Kubernetes, GitOps, cloud reliability, and FinOps.",
  taglines: [
    "Site Reliability Engineer focused on Kubernetes, GitOps, cloud reliability, and FinOps.",
    "Building reliable cloud platforms on GCP and AWS.",
    "GitOps, observability, and cost-efficient infrastructure.",
  ],
  address: "Indore, India",
  phoneNumberB64: "KzkxODk2MjQzNTM2OA==", // E.164 format, base64 encoded
  emailB64: "c2h1YmhhbS5taXNocmExNzYzQGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://github.com/Subhmm17",
  jobTitle: "Site Reliability Engineer",
  jobs: [
    {
      title: "Site Reliability Engineer",
      company: "FLAH Cloud",
      website: "https://flahcloud.com",
      experienceId: "flah-cloud",
    },
  ],
  about: `- Site Reliability Engineer with 3+ years of experience operating cloud-native infrastructure on GCP and Kubernetes (GKE).
- Re-platformed 39 mobility microservices to a single ArgoCD + Helm GitOps model with zero-downtime cutovers and Argo Rollouts canaries.
- Drove FinOps initiatives identifying $400K+/yr in GCP savings and cutting GKE compute cost by 66%.
- Supported PCI DSS 4.0 Level 1 infrastructure on AWS, including Transit Gateway hub-and-spoke, isolated cardholder VPCs, and Aurora Global Database DR across KR/US/LatAm.
- Experienced in SLO burn-rate alerting, incident response, Datadog, Prometheus/Thanos, Terraform, and MongoDB Atlas administration.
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
    "SRE",
    "DevOps",
    "Kubernetes",
    "GKE",
    "AWS",
    "GCP",
    "ArgoCD",
    "Terraform",
    "GitOps",
    "FinOps",
  ],
  dateCreated: "2026-11-29", // YYYY-MM-DD
}
