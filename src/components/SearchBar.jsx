import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist-400"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search expenses..."
        className="w-full rounded-lg border border-mist-200 bg-white py-2 pl-9 pr-8 text-sm text-ink-900 placeholder:text-mist-400 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-900 dark:text-white"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-mist-400 hover:text-mist-600 dark:hover:text-mist-200"
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
