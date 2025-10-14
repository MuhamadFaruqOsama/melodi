import type { IAuthContext } from '@/types/auth'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import LoadingScreen from '@wiyora/ui/components/loading-screen'
import React from 'react'
import { routeTree } from '@/routeTree.gen'
import { useAuth } from './auth'
import { queryClient } from './query'

const router = createRouter({
  routeTree,
  context: {
    queryClient,
    auth: ({} as IAuthContext),
  },
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  defaultPendingMinMs: 0,
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPendingComponent: () => <LoadingScreen message="Loading pages..." />,
  defaultNotFoundComponent: () => (
    <div className="flex items-center justify-center h-full w-full min-h-screen">
      <h1 className="text-3xl font-bold">Page Not Found</h1>
    </div>
  ),
  notFoundMode: 'root',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }

  interface HistoryState {
    redirectTo?: string
  }
}

function RouteProvider() {
  const auth = useAuth()

  return (
    <React.Suspense fallback={<LoadingScreen message="Loading the route..." />}>
      <RouterProvider router={router} context={{ auth }} />
    </React.Suspense>
  )
}

export default RouteProvider
