export const PERMISSION = {
  SUPER_ADMIN: 'super_admin',
} as const

export type Permission = typeof PERMISSION[keyof typeof PERMISSION]
