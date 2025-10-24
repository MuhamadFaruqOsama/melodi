export function hasOverlap<T>(setA: Set<T>, setB: Set<T>): boolean {
  if (setA.size > setB.size) {
    [setA, setB] = [setB, setA]
  }

  for (const item of setA) {
    if (setB.has(item)) {
      return true
    }
  }

  return false
}
