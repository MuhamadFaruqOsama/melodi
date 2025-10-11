export function toQueryParams(params: Record<string, any>): string {
  for (const element in params) {
    if (params[element] === undefined) {
      delete params[element]
    }
  }

  return new URLSearchParams(params).toString()
}
