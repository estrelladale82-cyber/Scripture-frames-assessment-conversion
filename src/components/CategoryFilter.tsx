import { CATEGORIES } from "@/data/products"
import { cn } from "@/lib/utils"
import type { Category } from "@/types/product"

// 🏷️ TS: The filter can be either real category OR the word "all".
// The "|" symbol means "or".
type FilterValue = Category | "all"

// 🏷️ TS: The props checklist — the selected value, and a function to change it.
interface CategoryFilterProps {
  value: FilterValue
  onChange: (value: FilterValue) => void
}

// 🏷️ TS: A list ("[]") of objects, each with a value and a label.
const OPTIONS: { value: FilterValue; label: string }[] = [{ value: "all", label: "All Frames" }, ...CATEGORIES]

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div role="group" aria-label="Filter by category" className="flex gap-2">
      {OPTIONS.map((option) => {
        const isActive = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "border-brass bg-brass text-white"
                : "border-hairline bg-transparent text-forest hover:border-brass/50"
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
