import type { Metadata, Route } from "next"

import type { NavItem } from "@/types/nav"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "https://subhmm17.github.io/portfolio",
  ogImage: USER.ogImage,
  ogVideo: USER.ogVideo,
  description: USER.bio,
  keywords: USER.keywords,
}

// Metadata merges shallowly, so a page's openGraph must spread this to keep it.
export const SITE_OPEN_GRAPH = {
  siteName: SITE_INFO.name,
  url: "/",
  type: "profile",
  locale: "en_US",
  firstName: USER.firstName,
  lastName: USER.lastName,
  username: USER.username,
  gender: USER.gender,
  images: [
    {
      url: SITE_INFO.ogImage,
      width: 1200,
      height: 630,
      alt: SITE_INFO.name,
    },
  ],
} satisfies Metadata["openGraph"]

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/Subhmm17/portfolio/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#f7f9fc",
  dark: "#0f172a",
}

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Experience",
    href: "/#experience",
  },
  {
    title: "Projects",
    href: "/#projects",
  },
  {
    title: "Stack",
    href: "/#stack",
  },
  {
    title: "Recognition",
    href: "/#recognition",
  },
]

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]

export const X_HANDLE: string | undefined = undefined
export const GITHUB_USERNAME = SOCIAL.github.handle
export const SOURCE_CODE_GITHUB_REPO = "Subhmm17/portfolio"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/Subhmm17/portfolio"

export const SPONSORSHIP_URL = ""

export const UTM_PARAMS = {
  utm_source: "subhmm17-portfolio",
}
