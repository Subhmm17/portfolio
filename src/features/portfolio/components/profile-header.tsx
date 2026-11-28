import { USER } from "@/features/portfolio/data/user"


import { ProfileTaglines } from "./profile-taglines"
import { PronounceMyName } from "./pronounce-my-name"
import { VerifiedIcon } from "./verified-icon"

export function ProfileHeader() {
  return (
    <div className="screen-line-top screen-line-bottom grid grid-cols-[auto_1fr] grid-rows-[1fr_auto] overflow-y-clip border-x border-x-line after:z-1">
      <figure className="relative col-span-2 flex min-h-32 items-end justify-end overflow-hidden p-4 sm:col-span-1 sm:col-start-2 sm:min-h-40 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-brand)_0%,transparent_55%)] opacity-[0.08] dark:opacity-[0.12]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-brand/10 blur-2xl dark:bg-brand/15"
          aria-hidden
        />
        <div
          className="relative text-right font-mono text-[11px] leading-relaxed tracking-wide select-none"
          aria-hidden
        >
          <div className="text-brand/80 dark:text-brand/70">
            reliability · scale · automation
          </div>
          <div className="text-muted-foreground/70">
            kubernetes · cloud · gitops
          </div>
        </div>
      </figure>

      <div className="flex flex-col sm:row-span-2 sm:row-start-1">
        <div className="screen-line-top mt-auto shrink-0 border-r border-line">
          <div className="-mx-px my-0 flex outline-none">
            <div className="relative z-10 size-30 rounded-full min-[24rem]:size-32 sm:size-40">
              <img
                className="block size-full rounded-[inherit] object-cover object-[center_20%] grayscale contrast-110 select-none dark:hidden"
                src={USER.avatarOutline}
                alt="Avatar outline style"
              />
              <img
                className="hidden size-full rounded-[inherit] object-cover object-[center_20%] grayscale contrast-110 brightness-105 select-none dark:block"
                src={USER.avatarMonochrome}
                alt="Avatar monochrome style"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring-1 inset-ring-brand/30 dark:inset-ring-brand/40" />


            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="z-1 mt-auto border-t border-line">
          <div className="flex -translate-x-px items-center gap-2 pl-4">
            <h1 className="-translate-y-px text-3xl/none font-medium tracking-tight">
              {USER.displayName}
            </h1>

            <VerifiedIcon className="size-4.5 select-none" aria-hidden />

            {USER.namePronunciationUrl && (
              <PronounceMyName
                namePronunciationUrl={USER.namePronunciationUrl}
              />
            )}
          </div>

          <ProfileTaglines className="min-h-12.5 border-t border-line py-2 pl-4 sm:min-h-9">
            {USER.taglines}
          </ProfileTaglines>
        </div>
      </div>
    </div>
  )
}
