"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"
import { HugeiconsIcon } from "@hugeicons/react"
import { MinusSignIcon } from "@hugeicons/core-free-icons"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center rounded-3xl has-aria-invalid:border-oklch(0.577 0.245 27.325) has-aria-invalid:ring-3 has-aria-invalid:ring-oklch(0.577 0.245 27.325)/20 dark:has-aria-invalid:ring-oklch(0.577 0.245 27.325)/40 dark:has-aria-invalid:border-oklch(0.704 0.191 22.216) dark:has-aria-invalid:ring-oklch(0.704 0.191 22.216)/20 dark:dark:has-aria-invalid:ring-oklch(0.704 0.191 22.216)/40",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-9 items-center justify-center border-y border-r border-oklch(0.93 0.007 106.5) bg-oklch(0.93 0.007 106.5)/50 text-sm transition-all outline-none first:rounded-l-3xl first:border-l last:rounded-r-3xl aria-invalid:border-oklch(0.577 0.245 27.325) data-[active=true]:z-10 data-[active=true]:border-oklch(0.737 0.021 106.9) data-[active=true]:ring-3 data-[active=true]:ring-oklch(0.737 0.021 106.9)/30 data-[active=true]:aria-invalid:ring-oklch(0.577 0.245 27.325)/20 dark:data-[active=true]:aria-invalid:ring-oklch(0.577 0.245 27.325)/40 dark:border-oklch(1 0 0 / 15%) dark:bg-oklch(1 0 0 / 15%)/50 dark:aria-invalid:border-oklch(0.704 0.191 22.216) dark:data-[active=true]:border-oklch(0.58 0.031 107.3) dark:data-[active=true]:ring-oklch(0.58 0.031 107.3)/30 dark:data-[active=true]:aria-invalid:ring-oklch(0.704 0.191 22.216)/20 dark:dark:data-[active=true]:aria-invalid:ring-oklch(0.704 0.191 22.216)/40",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-oklch(0.153 0.006 107.1) duration-1000 dark:bg-oklch(0.988 0.003 106.5)" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <HugeiconsIcon icon={MinusSignIcon} strokeWidth={2} />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
