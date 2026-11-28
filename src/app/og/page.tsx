import { USER } from "@/features/portfolio/data/user"

export default function Page() {
  return (
    <div className="max-w-screen overflow-x-clip">
      <div className="mx-auto flex h-screen flex-col items-center justify-center gap-4 md:max-w-3xl">
        <div className="font-mono text-sm text-muted-foreground">
          {USER.jobTitle}
        </div>
        <div className="text-5xl font-medium tracking-tight">
          {USER.displayName}
        </div>
      </div>
    </div>
  )
}
