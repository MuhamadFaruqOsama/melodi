import { useEffect, useRef, useState } from 'react'

function useSyncState<T>(propValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [internalValue, setInternalValue] = useState<T>(propValue)
  const prevPropRef = useRef<T>(propValue)

  useEffect(() => {
    if (prevPropRef.current !== propValue) {
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setInternalValue(propValue)
      prevPropRef.current = propValue
    }
  }, [propValue])

  return [internalValue, setInternalValue]
}

export default useSyncState
