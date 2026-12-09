import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">

      <p className="text-sm font-semibold text-brand-600">
        ERROR 404
      </p>

      <h1 className="mt-4 text-5xl font-bold text-slate-950">
        Page Not Found
      </h1>

      <p className="mt-4 max-w-md text-slate-600">
        The page you are looking for does not exist
        or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-lg bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700"
      >
        Return Home
      </Link>

    </section>
  )
}

export default NotFound