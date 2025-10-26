import { readFileSync, writeFileSync } from 'node:fs'

export const OUTPUT_FILE = './src/types/database.ts'

function clean(string: string) {
  return string
    .replace(/\s+id: number/g, `\n  id: bigint`)
    .replace(/\s+id: Generated<number>/g, `\n  id: Generated<bigint>`)
    .replace(/_id: number/g, `_id: bigint`)
    .replace(/_id\?: number/g, `_id?: bigint`)
    .replace(/(\w+)\[\]/g, (_, $1) => `Array<${$1}>`)
}

const fileContent = readFileSync(OUTPUT_FILE, 'utf-8')
const cleanedContent = clean(fileContent)
writeFileSync(OUTPUT_FILE, cleanedContent)

console.info('Cleanup completed.')
