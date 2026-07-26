import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useSelector } from 'react-redux'
import { useMemo } from 'react'
import { getCategoryTotals } from '../utils/dateUtils'
import { CATEGORY_COLORS } from '../data/dummyExpenses'
import { formatCurrency } from '../utils/formatCurrency'
import SkeletonChart from './skeletons/SkeletonChart'
import EmptyState from './EmptyState'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { category, total } = payload[0].payload
  return (
    <div className="card px-3 py-2 text-sm">
      <p className="font-medium text-ink-900 dark:text-white">{category}</p>
      <p className="font-mono" style={{ color: CATEGORY_COLORS[category] }}>
        {formatCurrency(total)}
      </p>
    </div>
  )
}

export default function CategoryPieChart() {
  const expenses = useSelector((state) => state.expenses.expenses)
  const loading = useSelector((state) => state.expenses.loading)

  const data = useMemo(() => getCategoryTotals(expenses), [expenses])

  if (loading) return <SkeletonChart />

  return (
    <div className="card p-5">
      <h3 className="mb-4 font-display text-sm font-semibold text-ink-900 dark:text-white">
        Spending by Category
      </h3>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={data}
              dataKey="total"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#6E7488'} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: '#6E7488' }}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <EmptyState
          title="No category data"
          message="Add a few expenses to see how your spending breaks down."
        />
      )}
    </div>
  )
}
