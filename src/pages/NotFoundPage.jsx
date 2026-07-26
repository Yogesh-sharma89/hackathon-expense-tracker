import { Link } from 'react-router'
import { Home } from 'lucide-react'

/** NotFoundPage — friendly 404 for unknown routes. */
export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-blue-600 dark:text-blue-400">404</p>
      <p className="mt-3 text-lg font-semibold text-gray-900 dark:text-white">
        Page not found
      </p>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="mt-5">
        <button>
          <Home size={16} /> Back to Dashboard
        </button>
      </Link>
    </div>
  )
}
