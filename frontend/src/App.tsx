import { QueryClientProvider } from '@tanstack/react-query'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { RequireLogin } from '@/features/accounts/components/RequireLogin'
import { VisitorOnly } from '@/features/accounts/components/VisitorOnly'
import { LogInPage } from '@/features/accounts/LogInPage'
import { SignUpPage } from '@/features/accounts/SignUpPage'
import { HomePage } from '@/features/home/HomePage'
import { AppLayout } from './AppLayout'
import { NotFoundPage } from './NotFoundPage'
import { queryClient } from './queryClient'

const router = createBrowserRouter([
  {
    element: <VisitorOnly />,
    children: [
      { path: '/login', element: <LogInPage /> },
      { path: '/signup', element: <SignUpPage /> },
    ],
  },
  {
    element: <RequireLogin />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
