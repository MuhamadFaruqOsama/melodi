export function getEmailDomain(email: string): string | null {
  return email.includes('@') ? email.split('@')[1] : null
}
