"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon, Copy01Icon } from "@hugeicons/core-free-icons"

const codeBlockVariants = cva(
  "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-2xl text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-oklch(0.737 0.021 106.9)/30 data-[size=sm]:rounded-xl data-[size=sm]:text-xs dark:has-[>[data-slot=code-block-content]:focus-visible]:ring-oklch(0.58 0.031 107.3)/30",
  {
    variants: {
      variant: {
        default:
          "bg-oklch(0.966 0.005 106.5) text-oklch(0.153 0.006 107.1) ring-1 ring-oklch(0.153 0.006 107.1)/5 dark:ring-oklch(0.153 0.006 107.1)/10 dark:bg-oklch(0.286 0.016 107.4) dark:text-oklch(0.988 0.003 106.5) dark:ring-oklch(0.988 0.003 106.5)/5 dark:dark:ring-oklch(0.988 0.003 106.5)/10",
        destructive:
          "bg-oklch(0.577 0.245 27.325)/5 text-oklch(0.577 0.245 27.325) ring-1 ring-oklch(0.577 0.245 27.325)/15 dark:bg-oklch(0.577 0.245 27.325)/10 dark:ring-oklch(0.577 0.245 27.325)/20 dark:bg-oklch(0.704 0.191 22.216)/5 dark:text-oklch(0.704 0.191 22.216) dark:ring-oklch(0.704 0.191 22.216)/15 dark:dark:bg-oklch(0.704 0.191 22.216)/10 dark:dark:ring-oklch(0.704 0.191 22.216)/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function CodeBlock({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof codeBlockVariants> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn(codeBlockVariants({ variant }), className)}
      {...props}
    />
  )
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-5 pt-5 text-oklch(0.58 0.031 107.3) group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pt-3 group-data-[variant=destructive]/code-block:text-oklch(0.577 0.245 27.325) *:has-[>[data-slot=code-block-title]]:min-w-0 dark:text-oklch(0.737 0.021 106.9) dark:group-data-[variant=destructive]/code-block:text-oklch(0.704 0.191 22.216)",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "min-w-0 truncate font-sans text-sm font-medium text-oklch(0.153 0.006 107.1) group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-oklch(0.577 0.245 27.325) [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-4 group-data-[size=sm]/code-block:[&_svg:not([class*='size-'])]:size-3.5 *:[svg]:me-1.5 dark:text-oklch(0.988 0.003 106.5) dark:group-data-[variant=destructive]/code-block:text-oklch(0.704 0.191 22.216)",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1 *:data-[slot=button]:hover:bg-oklch(0.153 0.006 107.1)/5 dark:*:data-[slot=button]:hover:bg-oklch(0.153 0.006 107.1)/10 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-4 [[data-slot=code-block]>&]:top-4 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-2 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-oklch(1 0 0) [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-oklch(0.153 0.006 107.1)/10 dark:*:data-[slot=button]:hover:bg-oklch(0.988 0.003 106.5)/5 dark:dark:*:data-[slot=button]:hover:bg-oklch(0.988 0.003 106.5)/10 dark:[[data-slot=code-block]>&]:*:[button]:bg-oklch(0.153 0.006 107.1) dark:[[data-slot=code-block]>&]:*:[button]:ring-oklch(0.988 0.003 106.5)/10",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockCopyButton({
  value,
  variant = "ghost",
  size = "icon-xs",
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) {
      return
    }

    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  return (
    <>
      <Button
        data-slot="code-block-copy-button"
        data-copied={copied || undefined}
        variant={variant}
        size={size}
        aria-label={copied ? "Copied" : "Copy"}
        className={cn(
          "hover:bg-oklch(0.153 0.006 107.1)/5 dark:hover:bg-oklch(0.153 0.006 107.1)/10 dark:hover:bg-oklch(0.988 0.003 106.5)/5 dark:dark:hover:bg-oklch(0.988 0.003 106.5)/10",
          className
        )}
        onClick={(event) => {
          onClick?.(event)
          navigator.clipboard
            .writeText(value)
            .then(() => setCopied(true))
            .catch(() => {})
        }}
        {...props}
      >
        {copied ? (
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
        ) : (
          <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  )
}

function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: React.ComponentProps<"pre"> & {
  wrap?: boolean
  lineNumbers?: boolean
  startLine?: number
}) {
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn(
        "min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-5 py-5 text-start font-mono leading-relaxed outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:py-3 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
        className
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0"
      >
        {lineNumbers && typeof children === "string"
          ? children
              .replace(/\n$/, "")
              .split("")
              .map((line, index) => (
                <CodeBlockLine key={index}>{line}</CodeBlockLine>
              ))
          : children}
      </code>
    </pre>
  )
}

const codeBlockLineVariants = cva(
  "relative -mx-5 block min-h-lh px-5 group-data-[size=sm]/code-block:-mx-3 group-data-[size=sm]/code-block:px-3 before:min-w-6 before:text-end before:text-oklch(0.58 0.031 107.3) after:absolute after:start-1 after:top-0 after:text-oklch(0.58 0.031 107.3) after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_''] dark:before:text-oklch(0.737 0.021 106.9) dark:after:text-oklch(0.737 0.021 106.9)",
  {
    variants: {
      variant: {
        default: "",
        added: "bg-oklch(0.153 0.006 107.1)/5 after:content-['+'] dark:bg-oklch(0.988 0.003 106.5)/5",
        removed: "bg-oklch(0.577 0.245 27.325)/10 after:text-oklch(0.577 0.245 27.325) after:content-['−'] dark:bg-oklch(0.704 0.191 22.216)/10 dark:after:text-oklch(0.704 0.191 22.216)",
        highlighted: "bg-oklch(0.153 0.006 107.1)/5 dark:bg-oklch(0.988 0.003 106.5)/5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) {
  // An empty line holds a newline so copying a selection keeps blank lines.
  const empty =
    children === undefined ||
    children === null ||
    children === "" ||
    (Array.isArray(children) && children.length === 0)

  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={cn(codeBlockLineVariants({ variant }), className)}
      {...props}
    >
      <span data-slot="code-block-line-content" className="min-w-0">
        {empty ? "" : children}
      </span>
    </span>
  )
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-footer"
      className={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-5 pb-5 text-oklch(0.58 0.031 107.3) group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pb-3 dark:text-oklch(0.737 0.021 106.9)",
        className
      )}
      {...props}
    />
  )
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
}
