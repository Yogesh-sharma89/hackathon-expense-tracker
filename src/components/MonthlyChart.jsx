import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useSelector } from 'react-redux'
import { useMemo } from 'react'
import { getMonthlyTotals } from '../utils/dateUtils'
import { formatCurrency } from '../utils/formatCurrency'
import SkeletonChart from './skeletons/SkeletonChart'
import EmptyState from './EmptyState'

function CustomTooltip({ active, payload, label }) {

  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-sm">
      <p className="font-medium text-ink-900 dark:text-white">{label}</p>
      <p className="font-mono text-violet-500">{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

export default function MonthlyChart() {
  
  const expenses = useSelector((state) => state.expenses.expenses)
  const loading = useSelector((state) => state.expenses.loading)

  const data = useMemo(() => getMonthlyTotals(expenses, 6), [expenses])
  
  const hasData = data.some((d) => d.total > 0)

  if (loading) return <SkeletonChart />

  return (
    <div className="card p-5">
      <h3 className="mb-4 font-display text-sm font-semibold text-ink-900 dark:text-white">
        Monthly Spending
      </h3>
      {hasData ? (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-mist-200 dark:stroke-ink-700" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#9BA1B5' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#9BA1B5' }}
              axisLine={false}
              tickLine={false}
              width={50}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(108,99,242,0.08)' }} />
            <Bar dataKey="total" fill="#6C63F2" radius={[6, 6, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <EmptyState
          title="Nothing to chart yet"
          message="Once you log expenses, monthly totals will show up here."
        />
      )}
    </div>
  )
}
