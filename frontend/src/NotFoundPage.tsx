import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">
        This page doesn't exist.{' '}
        <Link to="/" className="text-foreground underline underline-offset-4">
          Go to the home page
        </Link>
      </p>
    </>
  )
}
