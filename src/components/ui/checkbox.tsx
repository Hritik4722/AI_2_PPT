"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-oklch(0.93 0.007 106.5) border-transparent bg-oklch(0.93 0.007 106.5)/90 transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-transparent after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-oklch(0.737 0.021 106.9) focus-visible:ring-3 focus-visible:ring-oklch(0.737 0.021 106.9)/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-oklch(0.577 0.245 27.325) aria-invalid:ring-3 aria-invalid:ring-oklch(0.577 0.245 27.325)/20 aria-invalid:aria-checked:border-oklch(0.228 0.013 107.4) dark:aria-invalid:border-oklch(0.577 0.245 27.325)/50 dark:aria-invalid:ring-oklch(0.577 0.245 27.325)/40 data-checked:border-oklch(0.228 0.013 107.4) data-checked:bg-oklch(0.228 0.013 107.4) data-checked:text-oklch(0.988 0.003 106.5) group-has-[:focus-visible]/field-label:data-checked:border-oklch(0.228 0.013 107.4) dark:data-checked:bg-oklch(0.228 0.013 107.4) dark:border-oklch(1 0 0 / 10%) dark:bg-oklch(1 0 0 / 15%)/90 dark:focus-visible:border-oklch(0.58 0.031 107.3) dark:focus-visible:ring-oklch(0.58 0.031 107.3)/30 dark:aria-invalid:border-oklch(0.704 0.191 22.216) dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/20 dark:aria-invalid:aria-checked:border-oklch(0.93 0.007 106.5) dark:dark:aria-invalid:border-oklch(0.704 0.191 22.216)/50 dark:dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/40 dark:data-checked:border-oklch(0.93 0.007 106.5) dark:data-checked:bg-oklch(0.93 0.007 106.5) dark:data-checked:text-oklch(0.228 0.013 107.4) dark:group-has-[:focus-visible]/field-label:data-checked:border-oklch(0.93 0.007 106.5) dark:dark:data-checked:bg-oklch(0.93 0.007 106.5)",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
