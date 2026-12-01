"use client"

import * as React from "react"
import { cn } from "cn"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker"

import { Button, buttonVariants } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeftIcon, ArrowRightIcon, ArrowDownIcon } from "@hugeicons/core-free-icons"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar bg-oklch(1 0 0) p-3 [--cell-radius:var(--radius-4xl)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent dark:bg-oklch(0.153 0.006 107.1)",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-(--cell-radius)",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-oklch(1 0 0) opacity-0 dark:bg-oklch(0.228 0.013 107.4)",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label"
            ? "text-sm"
            : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-oklch(0.58 0.031 107.3) dark:[&>svg]:text-oklch(0.737 0.021 106.9)",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-oklch(0.58 0.031 107.3) select-none dark:text-oklch(0.737 0.021 106.9)",
          defaultClassNames.weekday
        ),
        week: cn("mt-2 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] text-oklch(0.58 0.031 107.3) select-none dark:text-oklch(0.737 0.021 106.9)",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)",
          props.showWeekNumber
            ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)"
            : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)",
          defaultClassNames.day
        ),
        range_start: cn(
          "relative isolate z-0 rounded-l-(--cell-radius) bg-oklch(0.966 0.005 106.5) after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-oklch(0.966 0.005 106.5) dark:bg-oklch(0.286 0.016 107.4) dark:after:bg-oklch(0.286 0.016 107.4)",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn(
          "relative isolate z-0 rounded-r-(--cell-radius) bg-oklch(0.966 0.005 106.5) after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-oklch(0.966 0.005 106.5) dark:bg-oklch(0.286 0.016 107.4) dark:after:bg-oklch(0.286 0.016 107.4)",
          defaultClassNames.range_end
        ),
        today: cn(
          "rounded-(--cell-radius) bg-oklch(0.966 0.005 106.5) text-oklch(0.153 0.006 107.1) data-[selected=true]:rounded-none dark:bg-oklch(0.286 0.016 107.4) dark:text-oklch(0.988 0.003 106.5)",
          defaultClassNames.today
        ),
        outside: cn(
          "text-oklch(0.58 0.031 107.3) aria-selected:text-oklch(0.58 0.031 107.3) dark:text-oklch(0.737 0.021 106.9) dark:aria-selected:text-oklch(0.737 0.021 106.9)",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-oklch(0.58 0.031 107.3) opacity-50 dark:text-oklch(0.737 0.021 106.9)",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <HugeiconsIcon icon={ArrowLeftIcon} strokeWidth={2} className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <HugeiconsIcon icon={ArrowRightIcon} strokeWidth={2} className={cn("size-4", className)} {...props} />
            )
          }

          return (
            <HugeiconsIcon icon={ArrowDownIcon} strokeWidth={2} className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-oklch(0.737 0.021 106.9) group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-oklch(0.737 0.021 106.9)/50 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-end=true]:bg-oklch(0.228 0.013 107.4) data-[range-end=true]:text-oklch(0.988 0.003 106.5) data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-oklch(0.966 0.005 106.5) data-[range-middle=true]:text-oklch(0.153 0.006 107.1) data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) data-[range-start=true]:bg-oklch(0.228 0.013 107.4) data-[range-start=true]:text-oklch(0.988 0.003 106.5) data-[selected-single=true]:bg-oklch(0.228 0.013 107.4) data-[selected-single=true]:text-oklch(0.988 0.003 106.5) dark:hover:text-oklch(0.153 0.006 107.1) [&>span]:text-xs [&>span]:opacity-70 dark:group-data-[focused=true]/day:border-oklch(0.58 0.031 107.3) dark:group-data-[focused=true]/day:ring-oklch(0.58 0.031 107.3)/50 dark:data-[range-end=true]:bg-oklch(0.93 0.007 106.5) dark:data-[range-end=true]:text-oklch(0.228 0.013 107.4) dark:data-[range-middle=true]:bg-oklch(0.286 0.016 107.4) dark:data-[range-middle=true]:text-oklch(0.988 0.003 106.5) dark:data-[range-start=true]:bg-oklch(0.93 0.007 106.5) dark:data-[range-start=true]:text-oklch(0.228 0.013 107.4) dark:data-[selected-single=true]:bg-oklch(0.93 0.007 106.5) dark:data-[selected-single=true]:text-oklch(0.228 0.013 107.4) dark:dark:hover:text-oklch(0.988 0.003 106.5)",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
