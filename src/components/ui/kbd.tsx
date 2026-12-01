import { cn } from "cn"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5.5 w-fit min-w-5.5 items-center justify-center gap-1 rounded-lg bg-oklch(0.966 0.005 106.5) px-1.5 font-sans text-xs font-medium text-oklch(0.58 0.031 107.3) select-none in-data-[slot=input-group]:bg-oklch(0.93 0.007 106.5) in-data-[slot=tooltip-content]:bg-oklch(1 0 0)/20 in-data-[slot=tooltip-content]:text-oklch(1 0 0) dark:in-data-[slot=tooltip-content]:bg-oklch(1 0 0)/10 [&_svg:not([class*='size-'])]:size-3 dark:bg-oklch(0.286 0.016 107.4) dark:text-oklch(0.737 0.021 106.9) dark:in-data-[slot=input-group]:bg-oklch(1 0 0 / 15%) dark:in-data-[slot=tooltip-content]:bg-oklch(0.153 0.006 107.1)/20 dark:in-data-[slot=tooltip-content]:text-oklch(0.153 0.006 107.1) dark:dark:in-data-[slot=tooltip-content]:bg-oklch(0.153 0.006 107.1)/10",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
