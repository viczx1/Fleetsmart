export type ComplianceSeverity = 'critical' | 'warning' | 'info'
export type ComplianceDocType =
  | 'fitness'
  | 'insurance'
  | 'puc'
  | 'permit'
  | 'medical'
  | 'dl'
  | 'rc'

export interface ComplianceAlert {
  id: string
  vehicleId?: string
  registration?: string
  driverId?: string
  driverName?: string
  docType: ComplianceDocType
  expiryDate: string
  daysLeft: number
  severity: ComplianceSeverity
}
