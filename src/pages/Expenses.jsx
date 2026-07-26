import Layout from '../components/Layout'
import ExpenseTable from '../components/ExpenseTable'

export default function Expenses() {
  return (
    <Layout title="Expenses" subtitle="Search, filter, and manage every expense">
      <ExpenseTable />
    </Layout>
  )
}
