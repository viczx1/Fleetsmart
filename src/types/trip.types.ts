export type TripStatus = 'planned' | 'assigned' | 'dispatched' | 'in_transit' | 'delivered' | 'delayed' | 'cancelled' | 'closed'
export type PodStatus = 'pending' | 'uploaded' | 'verified'

export interface Trip {
  id: string
  truckId: string
  driverId: string
  lrNumber: string
  origin: string
  originState: string
  destination: string
  destinationState: string
  status: TripStatus
  clientName: string
  freightAmount: number
  distanceKm: number
  scheduledAt: string
  startedAt?: string
  completedAt?: string
  eta: string
  podStatus: PodStatus
}
