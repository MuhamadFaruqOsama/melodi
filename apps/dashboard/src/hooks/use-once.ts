import { useEffect, useRef } from 'react'

function useOnce(effect: () => void): void {
  const hasRun = useRef(false)

  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true
      effect()
    }
  }, [effect])
}

export default useOnce
