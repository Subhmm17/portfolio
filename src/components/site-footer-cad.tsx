import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export function SiteFooterCad() {
  const links = [SOCIAL.github, SOCIAL.linkedin].filter(Boolean)

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="flex flex-col gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {USER.displayName}. Built with
            care for reliability.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {links.map((link) => (
              <a
                key={link.title}
                className="link-underline"
                href={link.href}
                target="_blank"
                rel="noopener"
              >
                {link.title}
              </a>
            ))}
            <a
              className="link-underline"
              href={SOURCE_CODE_GITHUB_URL}
              target="_blank"
              rel="noopener"
            >
              Source
            </a>
            <a
              className="link-underline"
              href={LICENSE.url}
              target="_blank"
              rel="noopener"
            >
              {LICENSE.name}
            </a>
          </div>
        </div>
      </div>

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}
