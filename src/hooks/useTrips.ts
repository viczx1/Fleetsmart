import { trips } from '@/data'
import type { TripStatus } from '@/types'

export function useTrips(statusFilter?: TripStatus) {
  const filtered = statusFilter ? trips.filter((t) => t.status === statusFilter) : trips
  return { trips: filtered, isLoading: false }
}
