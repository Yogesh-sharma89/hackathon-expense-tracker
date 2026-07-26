import { ArrowUpDown } from 'lucide-react'

const OPTIONS = [
  { value: 'date-desc', label: 'Date: Newest first' },
  { value: 'date-asc', label: 'Date: Oldest first' },
  { value: 'amount-desc', label: 'Amount: High to low' },
  { value: 'amount-asc', label: 'Amount: Low to high' },
]

export default function SortSelect({ value, onChange }) {
  return (
    <div className="relative cursor-pointer">
      <ArrowUpDown
        size={14}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist-400"
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-mist-200 bg-white py-2 pl-8 pr-3 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-900 dark:text-white"
      >
        {OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
