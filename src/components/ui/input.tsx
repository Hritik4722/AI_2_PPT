import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-3xl border border-oklch(0.93 0.007 106.5) border-transparent bg-oklch(0.93 0.007 106.5)/50 px-3 py-1 text-base transition-[color,box-shadow,background-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-oklch(0.153 0.006 107.1) placeholder:text-oklch(0.58 0.031 107.3) focus-visible:border-oklch(0.737 0.021 106.9) focus-visible:ring-3 focus-visible:ring-oklch(0.737 0.021 106.9)/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-oklch(0.577 0.245 27.325) aria-invalid:ring-3 aria-invalid:ring-oklch(0.577 0.245 27.325)/20 md:text-sm dark:aria-invalid:border-oklch(0.577 0.245 27.325)/50 dark:aria-invalid:ring-oklch(0.577 0.245 27.325)/40 dark:border-oklch(1 0 0 / 10%) dark:bg-oklch(1 0 0 / 15%)/50 dark:file:text-oklch(0.988 0.003 106.5) dark:placeholder:text-oklch(0.737 0.021 106.9) dark:focus-visible:border-oklch(0.58 0.031 107.3) dark:focus-visible:ring-oklch(0.58 0.031 107.3)/30 dark:aria-invalid:border-oklch(0.704 0.191 22.216) dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/20 dark:dark:aria-invalid:border-oklch(0.704 0.191 22.216)/50 dark:dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
