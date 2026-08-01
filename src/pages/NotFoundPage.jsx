import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

const NotFoundPage = () => {
  usePageTitle('404')

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-20">
      <div className="max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">404 Error</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for may have moved, been deleted, or never existed.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5">Return home</Link>
      </div>
    </div>
  )
}

export default NotFoundPage
