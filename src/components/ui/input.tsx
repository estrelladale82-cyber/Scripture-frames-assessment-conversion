// 🏷️ TS: We only need React's type descriptions here, not its code — hence "import type".
import type * as React from "react"

import { cn } from "@/lib/utils"

// 🏷️ TS: Accept everything a normal <input> accepts — placeholder, value,
// onChange, aria-invalid, and so on.
function Input({
  className,
  type,
  "aria-invalid": ariaInvalid,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      aria-invalid={ariaInvalid}
      className={cn(
        "flex h-10 w-full rounded-sm border border-hairline bg-card px-3 py-2 text-sm text-ink placeholder:text-forest-light",
        "transition-colors outline-none focus-visible:border-brass",
        "aria-[invalid=true]:border-brick",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
