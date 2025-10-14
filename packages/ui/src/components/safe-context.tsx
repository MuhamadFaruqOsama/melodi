import { createContext, useContext } from 'react'

function safeContext<ContextValue>(message: string) {
  const Context = createContext<ContextValue | null>(null)

  const useSafeContext = () => {
    const ctx = useContext(Context)
    if (ctx === null) {
      throw new Error(message)
    }

    return ctx
  }

  const Provider = ({ children, value }: { value: ContextValue, children: React.ReactNode }) => (
    <Context.Provider value={value}>{children}</Context.Provider>
  )

  return [Provider, useSafeContext] as const
}

export default safeContext
