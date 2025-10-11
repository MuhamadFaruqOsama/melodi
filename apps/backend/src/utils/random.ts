export function rand(length: number = 8) {
  return Math.random().toString(36).slice(2, 2 + length)
}

export function getRandomState() {
  return `${rand(6)}-${rand(6)}`
}
