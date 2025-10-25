import { Toaster } from '@wiyora/ui/components/base/sonner'
import RouteProvider from '@/provider/router'
import { AuthProvider } from './provider/auth'
import Confirmation from './provider/confirmation'
import TanStackQueryProvider, { queryClient } from './provider/query'

function App() {
  return (
    <>
      <TanStackQueryProvider queryClient={queryClient}>
        <AuthProvider>
          <RouteProvider />
        </AuthProvider>
      </TanStackQueryProvider>
      <Toaster />
      <Confirmation />
    </>
  )
}

export default App
