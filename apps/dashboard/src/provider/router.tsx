import { QueryClient } from '@tanstack/react-query'
import { createRouter, RouterProvider } from '@tanstack/react-router'

import React from 'react'
import { routeTree } from '@/routeTree.gen'
import TanStackQueryProvider from './query'

const queryClient = new QueryClient()
const router = createRouter({
  routeTree,
  context: {
    queryClient,
    auth: {
      isLoggedIn: false,
    },
  },
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  defaultPendingMinMs: 0,
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPendingComponent: () => <div>Loading...</div>,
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
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <TanStackQueryProvider queryClient={queryClient}>
        <RouterProvider router={router} />
      </TanStackQueryProvider>
    </React.Suspense>
  )
}

export default RouteProvider
