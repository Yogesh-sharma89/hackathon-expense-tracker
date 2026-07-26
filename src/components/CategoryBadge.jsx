import { CATEGORY_COLORS } from '../data/dummyExpenses'

export default function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#6E7488'
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ backgroundColor: `${color}1A`, color }}
    >
      {category}
    </span>
  )
}
