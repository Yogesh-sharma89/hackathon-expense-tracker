// Groups a list of expenses into totals-per-month, ready for the bar chart.
// Returns the last 6 months in chronological order, even months with $0 spent,
// so the chart always shows a consistent, readable timeline.

export function getMonthlyTotals(expenses, monthsBack = 6) {
  const now = new Date()
  const buckets = []

  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    buckets.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleDateString('en-US', { month: 'short' }),
      total: 0,
    })
  }

  const bucketMap = Object.fromEntries(buckets.map((b) => [b.key, b]))

  expenses.forEach((exp) => {
    const d = new Date(exp.date)
    const key = `${d.getFullYear()}-${d.getMonth()}`
    if (bucketMap[key]) {
      bucketMap[key].total += Number(exp.amount) || 0
    }
  })

  return buckets
}

// Builds category => total spend map, used by the pie chart.
export function getCategoryTotals(expenses) {
  const totals = {}
  expenses.forEach((exp) => {
    totals[exp.category] = (totals[exp.category] || 0) + (Number(exp.amount) || 0)
  })
  return Object.entries(totals).map(([category, total]) => ({ category, total }))
}

// Is the given ISO date string within the current calendar month?

export function isThisMonth(dateStr) {
  const d = new Date(dateStr)
  const now = new Date()
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
}
