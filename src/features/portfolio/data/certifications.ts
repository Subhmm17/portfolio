import type { Certification } from "@/features/portfolio/types/certifications"

export const CERTIFICATIONS: Certification[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    issuerIconName: "aws",
    issueDate: "2024-01-01",
    credentialID: "AWS SAA",
    credentialURL:
      "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
  },
  {
    title: "Certified Kubernetes Administrator (CKA) — In Progress",
    issuer: "The Linux Foundation",
    issuerIconName: "kubernetes",
    issueDate: "2026-05-01",
    credentialID: "In Progress",
    credentialURL:
      "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/",
  },
]
