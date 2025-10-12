import { Buffer } from 'node:buffer'

export function toBase64(data: string | object | Array<any>): string {
  if (typeof data !== 'string') {
    data = JSON.stringify(data)
  }
  return Buffer.from(data).toString('base64')
}

function fromBase64(base64: string): string
function fromBase64<T = object | Array<any>>(base64: string, parseJson: boolean = false): T {
  const decoded = Buffer.from(base64, 'base64').toString('utf-8')
  return parseJson ? JSON.parse(decoded) as T : (decoded as unknown as T)
}

export { fromBase64 }
