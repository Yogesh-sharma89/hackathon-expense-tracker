// Realistic seed data for the expense tracker.
// This is what the Redux store is hydrated with on first load (see expenseSlice.js).

export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Health',
  'Travel',
  'Education',
  'Groceries',
  'Other',
]

// A color per category, reused by both the pie chart and the category badges
// so the visual language stays consistent across the whole app.
export const CATEGORY_COLORS = {
  'Food & Dining': '#F5A623',
  Transportation: '#6C63F2',
  Shopping: '#F5624A',
  Entertainment: '#8B85F4',
  'Bills & Utilities': '#20C29A',
  Health: '#3ED9B6',
  Travel: '#FFC65C',
  Education: '#9BA1B5',
  Groceries: '#56C2DB',
  Other: '#6E7488',
}

export const dummyExpenses = [
  { id: 'exp-001', title: 'Whole Foods grocery run', category: 'Groceries', amount: 86.42, date: '2026-07-02', notes: 'Weekly shop' },
  { id: 'exp-002', title: 'Netflix subscription', category: 'Entertainment', amount: 15.99, date: '2026-07-03', notes: 'Monthly plan' },
  { id: 'exp-003', title: 'Uber to airport', category: 'Transportation', amount: 42.5, date: '2026-07-04', notes: '' },
  { id: 'exp-004', title: 'Electricity bill', category: 'Bills & Utilities', amount: 120.75, date: '2026-07-05', notes: 'July statement' },
  { id: 'exp-005', title: 'Dinner at Olive Garden', category: 'Food & Dining', amount: 58.2, date: '2026-07-06', notes: 'Team dinner' },
  { id: 'exp-006', title: 'Nike running shoes', category: 'Shopping', amount: 129.99, date: '2026-07-07', notes: '' },
  { id: 'exp-007', title: 'Pharmacy — vitamins', category: 'Health', amount: 24.3, date: '2026-07-08', notes: '' },
  { id: 'exp-008', title: 'Flight to Chicago', category: 'Travel', amount: 312.0, date: '2026-06-10', notes: 'Conference trip' },
  { id: 'exp-009', title: 'Udemy course — React', category: 'Education', amount: 19.99, date: '2026-06-12', notes: '' },
  { id: 'exp-010', title: 'Coffee at Blue Bottle', category: 'Food & Dining', amount: 6.75, date: '2026-06-14', notes: '' },
  { id: 'exp-011', title: 'Gym membership', category: 'Health', amount: 45.0, date: '2026-06-15', notes: 'Monthly' },
  { id: 'exp-012', title: 'Internet bill', category: 'Bills & Utilities', amount: 65.0, date: '2026-06-18', notes: '' },
  { id: 'exp-013', title: 'Amazon — desk lamp', category: 'Shopping', amount: 34.49, date: '2026-06-20', notes: '' },
  { id: 'exp-014', title: 'Movie night', category: 'Entertainment', amount: 28.0, date: '2026-06-22', notes: 'AMC tickets + popcorn' },
  { id: 'exp-015', title: 'Gas station fill-up', category: 'Transportation', amount: 51.3, date: '2026-06-25', notes: '' },
  { id: 'exp-016', title: 'Trader Joe\'s grocery run', category: 'Groceries', amount: 62.18, date: '2026-05-05', notes: '' },
  { id: 'exp-017', title: 'Spotify Premium', category: 'Entertainment', amount: 10.99, date: '2026-05-06', notes: '' },
  { id: 'exp-018', title: 'Dentist appointment', category: 'Health', amount: 180.0, date: '2026-05-09', notes: 'Cleaning + checkup' },
  { id: 'exp-019', title: 'Water bill', category: 'Bills & Utilities', amount: 38.6, date: '2026-05-11', notes: '' },
  { id: 'exp-020', title: 'Bookstore haul', category: 'Education', amount: 47.25, date: '2026-05-15', notes: '' },
]
