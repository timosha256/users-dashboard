import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/app/layouts/RootLayout'
import { PageFallback } from '@/app/router/PageFallback'

const UsersPage = lazy(() =>
  import('@/pages/users').then((m) => ({ default: m.UsersPage })),
)
const UserDetailsPage = lazy(() =>
  import('@/pages/user-details').then((m) => ({ default: m.UserDetailsPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/not-found').then((m) => ({ default: m.NotFoundPage })),
)

const wrap = (node: React.ReactNode) => <Suspense fallback={<PageFallback />}>{node}</Suspense>

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: wrap(<NotFoundPage />),
    children: [
      { index: true, element: wrap(<UsersPage />) },
      { path: 'users/:id', element: wrap(<UserDetailsPage />) },
      { path: '*', element: wrap(<NotFoundPage />) },
    ],
  },
])
