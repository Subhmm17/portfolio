import { addQueryParams } from "@/utils/url"
import { FileDownIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Panel, PanelContent } from "@/features/portfolio/components/panel"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

export function SocialLinks() {
  return (
    <Panel className="screen-line-bottom-none screen-line-top-none">
      <h2 className="sr-only">Social links</h2>

      <PanelContent className="flex flex-col items-center gap-3">
        <ul className="flex flex-wrap items-center justify-center gap-2">
          {SOCIAL_LINKS.map((item) => (
            <li key={item.name}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      className="[&_svg:not([class*='size-'])]:size-4.5 hover:text-brand"
                      variant="eink"
                      size="icon-sm"
                      nativeButton={false}
                      render={
                        <a
                          href={addQueryParams(item.href, UTM_PARAMS)}
                          target="_blank"
                          rel="noopener"
                        >
                          {SOCIAL_ICONS[item.name]}
                          <span className="sr-only">{item.title}</span>
                        </a>
                      }
                    />
                  }
                />
                <TooltipContent>
                  {item.title} ({item.handle})
                </TooltipContent>
              </Tooltip>
            </li>
          ))}
          <li>
            <Button
              className="gap-1.5 hover:text-brand"
              variant="eink"
              size="sm"
              nativeButton={false}
              render={
                <a href="/shubham-mishra-resume.pdf" download target="_blank">
                  <FileDownIcon className="size-4" />
                  Resume
                </a>
              }
            />
          </li>
        </ul>

        <p className="font-handwritten text-sm tracking-tight text-muted-foreground select-none">
          let&apos;s connect
        </p>
      </PanelContent>
    </Panel>
  )
}
