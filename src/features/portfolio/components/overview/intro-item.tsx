import { cn } from "@/lib/utils"
import { IconTile } from "@/components/ui/icon-tile"

export function IntroItemIcon({
  className,
  ...props
}: React.ComponentProps<typeof IconTile>) {
  return (
    <IconTile
      className={cn(
        "text-brand/80 [&_svg]:text-brand [&_svg]:opacity-80",
        className
      )}
      {...props}
    />
  )
}

export function IntroItem({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-4 font-mono text-sm", className)}
      {...props}
    />
  )
}

export function IntroItemContent({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return <p className={cn("text-balance", className)} {...props} />
}

export function IntroItemLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("link", className)}
      target="_blank"
      rel="noopener"
      {...props}
    />
  )
}
