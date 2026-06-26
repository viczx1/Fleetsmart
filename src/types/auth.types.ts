export type UserRole = 'owner' | 'manager' | 'driver' | 'accountant' | 'viewer'

export interface AuthUser {
  id: string
  name: string
  email: string
  role: UserRole
  orgName: string
  avatarInitials: string
}
