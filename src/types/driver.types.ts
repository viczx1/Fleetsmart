export interface Driver {
  id: string
  name: string
  phone: string
  truckId: string
  safetyScore: number
  efficiencyKmpl: number
  rating: number
  trips: number
  advanceBalance: number
  dlExpiry: string
  medicalExpiry: string
  language: 'hi' | 'ta' | 'te' | 'mr' | 'en' | 'gu'
}
