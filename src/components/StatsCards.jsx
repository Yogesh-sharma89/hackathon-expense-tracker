import { Wallet, CalendarDays, Receipt, TrendingUp } from 'lucide-react'
import StatCard from './StatCard'
import { useExpenses } from '../hooks/useExpenses'
import { formatCurrency } from '../utils/formatCurrency'
import SkeletonCard from './skeletons/SkeletonCard'

export default function StatsCards() {
  const { expenses, totalSpend, thisMonthTotal, loading } = useExpenses()

  const avgPerExpense = expenses.length ? totalSpend / expenses.length : 0

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        icon={Wallet}
        label="Total Spend"
        value={formatCurrency(totalSpend)}
        accent="#6C63F2"
        delay={0}
      />
      <StatCard
        icon={CalendarDays}
        label="This Month"
        value={formatCurrency(thisMonthTotal)}
        accent="#20C29A"
        delay={0.05}
      />
      <StatCard
        icon={Receipt}
        label="Total Expenses"
        value={expenses.length}
        accent="#F5A623"
        delay={0.1}
      />
      <StatCard
        icon={TrendingUp}
        label="Avg. per Expense"
        value={formatCurrency(avgPerExpense)}
        accent="#F5624A"
        delay={0.15}
      />
    </div>
  )
}
