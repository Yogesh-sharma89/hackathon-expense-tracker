import Sidebar from './Sidebar'
import Navbar from './Navbar'
import ExpenseModal from './ExpenseModal'
import ToastContainer from './ToastContainer'

export default function Layout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-mist-50 dark:bg-ink-950">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar title={title} subtitle={subtitle} />
        <main className="flex-1 space-y-6 p-4 sm:p-6">{children}</main>
      </div>
      <ExpenseModal />
      <ToastContainer />
    </div>
  )
}
