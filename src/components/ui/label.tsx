// 🏷️ TS: We only need React's type descriptions here, not its code — hence "import type".
import type * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"

import { cn } from "@/lib/utils"

// 🏷️ TS: "typeof LabelPrimitive.Root" means "whatever Radix's Label accepts".
// We borrow Radix's description of its own component.
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      className={cn(
        "text-sm font-medium leading-none text-ink peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
}

export { Label }
