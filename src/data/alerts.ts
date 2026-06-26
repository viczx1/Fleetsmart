import type { ComplianceAlert } from '@/types'

export const complianceAlerts: ComplianceAlert[] = [
  { id: 'ca1', vehicleId: 't3', registration: 'KA01EF9012', docType: 'fitness',   expiryDate: '2025-05-22', daysLeft: 1,  severity: 'critical' },
  { id: 'ca2', vehicleId: 't5', registration: 'RJ14IJ7890', docType: 'insurance', expiryDate: '2025-05-25', daysLeft: 4,  severity: 'critical' },
  { id: 'ca3', vehicleId: 't8', registration: 'MH04PQ8888', docType: 'puc',       expiryDate: '2025-05-28', daysLeft: 7,  severity: 'warning' },
  { id: 'ca4', driverId: 'd5',  driverName: 'Imran Khan',   docType: 'medical',   expiryDate: '2025-06-02', daysLeft: 12, severity: 'warning' },
]
