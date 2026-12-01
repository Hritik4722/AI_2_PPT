import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-4xl border border-oklch(0.93 0.007 106.5) border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-oklch(0.737 0.021 106.9) focus-visible:ring-3 focus-visible:ring-oklch(0.737 0.021 106.9)/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-oklch(0.577 0.245 27.325) aria-invalid:ring-3 aria-invalid:ring-oklch(0.577 0.245 27.325)/20 dark:aria-invalid:border-oklch(0.577 0.245 27.325)/50 dark:aria-invalid:ring-oklch(0.577 0.245 27.325)/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 dark:border-oklch(1 0 0 / 10%) dark:focus-visible:border-oklch(0.58 0.031 107.3) dark:focus-visible:ring-oklch(0.58 0.031 107.3)/30 dark:aria-invalid:border-oklch(0.704 0.191 22.216) dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/20 dark:dark:aria-invalid:border-oklch(0.704 0.191 22.216)/50 dark:dark:aria-invalid:ring-oklch(0.704 0.191 22.216)/40",
  {
    variants: {
      variant: {
        default: "bg-oklch(0.228 0.013 107.4) text-oklch(0.988 0.003 106.5) hover:bg-oklch(0.228 0.013 107.4)/80 dark:bg-oklch(0.93 0.007 106.5) dark:text-oklch(0.228 0.013 107.4) dark:hover:bg-oklch(0.93 0.007 106.5)/80",
        outline:
          "border-oklch(0.93 0.007 106.5) bg-oklch(1 0 0) hover:bg-oklch(0.966 0.005 106.5) hover:text-oklch(0.153 0.006 107.1) aria-expanded:bg-oklch(0.966 0.005 106.5) aria-expanded:text-oklch(0.153 0.006 107.1) dark:bg-transparent dark:hover:bg-oklch(0.93 0.007 106.5)/30 dark:border-oklch(1 0 0 / 10%) dark:bg-oklch(0.153 0.006 107.1) dark:hover:bg-oklch(0.286 0.016 107.4) dark:hover:text-oklch(0.988 0.003 106.5) dark:aria-expanded:bg-oklch(0.286 0.016 107.4) dark:aria-expanded:text-oklch(0.988 0.003 106.5) dark:dark:hover:bg-oklch(1 0 0 / 15%)/30",
        secondary:
          "bg-oklch(0.966 0.005 106.5) text-oklch(0.228 0.013 107.4) hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-oklch(0.966 0.005 106.5) aria-expanded:text-oklch(0.228 0.013 107.4) dark:bg-oklch(0.286 0.016 107.4) dark:text-oklch(0.988 0.003 106.5) dark:aria-expanded:bg-oklch(0.286 0.016 107.4) dark:aria-expanded:text-oklch(0.988 0.003 106.5)",
        ghost:
          "hover:bg-oklch(0.966 0.005 106.5) hover:text-oklch(0.153 0.006 107.1) aria-expanded:bg-oklch(0.966 0.005 106.5) aria-expanded:text-oklch(0.153 0.006 107.1) dark:hover:bg-oklch(0.966 0.005 106.5)/50 dark:hover:bg-oklch(0.286 0.016 107.4) dark:hover:text-oklch(0.988 0.003 106.5) dark:aria-expanded:bg-oklch(0.286 0.016 107.4) dark:aria-expanded:text-oklch(0.988 0.003 106.5) dark:dark:hover:bg-oklch(0.286 0.016 107.4)/50",
        destructive:
          "bg-oklch(0.577 0.245 27.325)/10 text-oklch(0.577 0.245 27.325) hover:bg-oklch(0.577 0.245 27.325)/20 focus-visible:border-oklch(0.577 0.245 27.325)/40 focus-visible:ring-oklch(0.577 0.245 27.325)/20 dark:bg-oklch(0.577 0.245 27.325)/20 dark:hover:bg-oklch(0.577 0.245 27.325)/30 dark:focus-visible:ring-oklch(0.577 0.245 27.325)/40 dark:bg-oklch(0.704 0.191 22.216)/10 dark:text-oklch(0.704 0.191 22.216) dark:hover:bg-oklch(0.704 0.191 22.216)/20 dark:focus-visible:border-oklch(0.704 0.191 22.216)/40 dark:focus-visible:ring-oklch(0.704 0.191 22.216)/20 dark:dark:bg-oklch(0.704 0.191 22.216)/20 dark:dark:hover:bg-oklch(0.704 0.191 22.216)/30 dark:dark:focus-visible:ring-oklch(0.704 0.191 22.216)/40",
        link: "text-oklch(0.228 0.013 107.4) underline-offset-4 hover:underline dark:text-oklch(0.93 0.007 106.5)",
      },
      size: {
        default:
          "h-9 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "h-10 gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
