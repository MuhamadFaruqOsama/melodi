import { readFileSync } from 'node:fs'
import { join } from 'node:path'

let valVersion: string | undefined

export function initVersion() {
  const packageJsonPath = join(__dirname, '../../package.json')
  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8')) as { version: string }
  valVersion = packageJson.version
}

export function version() {
  if (valVersion === undefined) {
    throw new Error('Version not initialized. Please call initVersion() first.')
  }

  return valVersion
}

export default version
