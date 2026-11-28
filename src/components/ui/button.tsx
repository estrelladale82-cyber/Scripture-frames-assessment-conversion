import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-parchment-light hover:bg-forest",
        brass:
          "bg-brass text-white hover:bg-brass-light",
        outline:
          "border border-hairline bg-transparent text-ink hover:bg-parchment-light",
        ghost: "text-ink hover:bg-parchment-light",
        destructive: "bg-brick text-white hover:opacity-90",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// 🏷️ TS: Three descriptions joined with "&" (meaning "and"):
// 1. React.ComponentProps<"button"> → everything a normal <button> accepts
// 2. VariantProps<typeof buttonVariants> → your variants (brass, outline...)
//    and sizes, read automatically from the cva setup above
// 3. { asChild?: boolean } → an optional true/false switch
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
