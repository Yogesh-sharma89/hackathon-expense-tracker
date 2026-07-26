import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { motion } from 'motion/react'
import Layout from '../components/Layout'
import StatsCards from '../components/StatsCards'
import MonthlyChart from '../components/MonthlyChart'
import CategoryPieChart from '../components/CategoryPieChart'
import ExpenseTable from '../components/ExpenseTable'
import { setLoading } from '../redux/slices/expenseSlice'

export default function Dashboard() {
  
  const dispatch = useDispatch()
  const loading = useSelector((state) => state.expenses.loading)

  // Simulate an initial fetch so the loading skeletons have something to
  // demonstrate — in a real app this effect would kick off an API call.
  useEffect(() => {
    dispatch(setLoading(true))
    const timer = setTimeout(() => dispatch(setLoading(false)), 700)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Layout title="Dashboard" subtitle="Your spending at a glance">
      <StatsCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MonthlyChart />
        <CategoryPieChart />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <h2 className="mb-3 font-display text-base font-semibold text-ink-900 dark:text-white">
          Recent Expenses
        </h2>
        <ExpenseTable />
      </motion.div>
    </Layout>
  )
}
