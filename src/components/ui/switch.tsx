"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border-2 transition-all outline-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-oklch(0.737 0.021 106.9) focus-visible:ring-3 focus-visible:ring-oklch(0.737 0.021 106.9)/30 aria-invalid:border-oklch(0.577 0.245 27.325) aria-invalid:ring-3 aria-invalid:ring-oklch(0.577 0.245 27.325)/20 data-[size=default]:h-5 data-[size=default]:w-11 data-[size=sm]:h-4 data-[size=sm]:w-7 dark:aria-invalid:border-oklch(0.577 0.245 27.325)/50 dark:aria-invalid:ring-oklch(0.577 0.245 27.325)/40 data-checked:border-oklch(0.228 0.013 107.4) data-checked:bg-oklch(0.228 0.013 107.4) group-has-[:focus-visible]/field-label:data-checked:border-oklch(0.228 0.013 107.4) data-unchecked:border-transparent data-unchecked:bg-oklch(0.93 0.007 106.5)/90 group-has-[:focus-visible]/field-label:data-unchecked:border-transparent data-disabled:cursor-not-allowed data-disabled:opacity-50 dark:focus-visible:border-oklch(0.58 0.031 107.3) dark:focus-visible:ring-oklch(0.58 0.031 107.3)/30 dark:aria-invalid:border-oklch(0.704 0.191 22.216) dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/20 dark:dark:aria-invalid:border-oklch(0.704 0.191 22.216)/50 dark:dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/40 dark:data-checked:border-oklch(0.93 0.007 106.5) dark:data-checked:bg-oklch(0.93 0.007 106.5) dark:group-has-[:focus-visible]/field-label:data-checked:border-oklch(0.93 0.007 106.5) dark:data-unchecked:bg-oklch(1 0 0 / 15%)/90",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full bg-oklch(1 0 0) shadow-sm ring-0 transition-transform not-dark:bg-clip-padding group-data-[size=default]/switch:h-4 group-data-[size=default]/switch:w-6 group-data-[size=sm]/switch:h-3 group-data-[size=sm]/switch:w-4 data-checked:translate-x-[calc(100%-8px)] dark:data-checked:bg-oklch(0.988 0.003 106.5) data-unchecked:translate-x-0 dark:data-unchecked:bg-oklch(0.153 0.006 107.1) dark:bg-oklch(0.153 0.006 107.1) dark:dark:data-checked:bg-oklch(0.228 0.013 107.4) dark:dark:data-unchecked:bg-oklch(0.988 0.003 106.5)"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
