import { Search } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

// 🏷️ TS: An "interface" is a checklist of the props this component expects.
// value    → the current search text (always a string)
// onChange → a function that receives the new text and returns nothing ("void")
interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

// 🏷️ TS: ": SearchBarProps" attaches the checklist to the props.
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex-1">
      <Label htmlFor="search" className="sr-only">
        Search frames by title or description
      </Label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-light"
        />
        <Input
          id="search"
          type="search"
          placeholder="Search frames…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-9"
        />
      </div>
    </div>
  )
}
