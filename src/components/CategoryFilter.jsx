import { CATEGORIES } from '../data/dummyExpenses'

export default function CategoryFilter({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-mist-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-900 dark:text-white"
    >
      <option value="All">All Categories</option>
      {CATEGORIES.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  )
}
