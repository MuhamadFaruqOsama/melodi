import { customAlphabet } from 'nanoid'

export function getRandomState() {
  return nanoid(12)
}

export function nanoid(size: number = 16) {
  return customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', size)()
}
