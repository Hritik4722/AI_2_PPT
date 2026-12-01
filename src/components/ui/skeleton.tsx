import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-2xl bg-oklch(0.966 0.005 106.5) dark:bg-oklch(0.286 0.016 107.4)", className)}
      {...props}
    />
  )
}

export { Skeleton }
