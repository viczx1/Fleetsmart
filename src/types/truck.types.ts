export type TruckStatus = 'moving' | 'stopped' | 'delayed' | 'idle' | 'maintenance' | 'sos'
export type TruckType = 'heavy_truck' | 'light_truck' | 'tanker' | 'trailer'

export interface Truck {
  id: string
  registration: string
  make: string
  model: string
  year: number
  type: TruckType
  status: TruckStatus
  driverId: string
  driverName: string
  lat: number
  lon: number
  speed: number
  lastPing: string
  fuelLevel: number
  odometer: number
  emiMonthly: number
  baselineKmpl: number
  gpsImei: string
  fastagId: string
}
