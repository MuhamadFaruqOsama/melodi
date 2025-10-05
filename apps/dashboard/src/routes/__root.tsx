import { createRootRoute, Outlet } from '@tanstack/react-router'
import React from 'react'

import { IS_PRODUCTION } from '@/constants/app'

const TanStackRouterDevtools = React.memo(() => {
  if (IS_PRODUCTION) {
    return null
  }

  const Devtools = React.lazy(async () =>
    import('@tanstack/react-devtools').then(mod => ({
      default: mod.TanStackDevtools,
    })),
  )

  const RouterDevtools = React.lazy(async () =>
    import('@tanstack/react-router-devtools').then(mod => ({
      default: mod.TanStackRouterDevtools,
    })),
  )

  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Devtools
        plugins={[
          {
            name: 'Tanstack Router',
            render: <RouterDevtools />,
          },
        ]}
      />
    </React.Suspense>
  )
})

export const Route = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})
