import { Toaster } from '@wiyora/ui/components/base/sonner'
import RouteProvider from '@/provider/router'

function App() {
  return (
    <>
      <RouteProvider />
      <Toaster />
    </>
  )
}

export default App
