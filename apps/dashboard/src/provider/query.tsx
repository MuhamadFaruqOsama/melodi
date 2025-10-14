import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// eslint-disable-next-line react-refresh/only-export-components
export const queryClient = new QueryClient()

function TanStackQueryProvider({
  children,
  queryClient,
}: {
  children: React.ReactNode
  queryClient: QueryClient
}) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

export default TanStackQueryProvider
