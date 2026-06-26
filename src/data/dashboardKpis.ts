export const dashboardKpis = {
  revenueToday:     { value: 2845320, change: 12.4, isPositive: true },
  profitToday:      { value: 621430,  change: 8.7,  isPositive: true },
  tripsToday:       { value: 126,     change: 15.2, isPositive: true },
  collectionsToday: { value: 1832100, change: 10.1, isPositive: true },
  fleetUtilization: { value: 72,      change: 6.0,  isPositive: true, unit: '%' },
}

export const kpiSparklines = {
  revenue:     [220, 260, 240, 310, 290, 340, 320, 285],
  profit:      [55,  62,  58,  71,  68,  80,  75,  62],
  trips:       [95, 102, 110, 108, 115, 119, 122, 126],
  collections: [150, 168, 155, 180, 175, 192, 185, 183],
  utilization: [64,  66,  68,  70,  69,  71,  73,  72],
}

export const tripsOverview = {
  inTransit: 68,
  delivered: 32,
  planned:   16,
  delayed:   7,
  cancelled: 3,
}

export const fuelIntel = {
  spendToday:       568240,
  spendChange:      9.2,
  spendIsPositive:  false,
  avgEfficiency:    3.45,
  efficiencyChange: 4.7,
  efficiencyIsPositive: true,
}

export const truckProfitability = [
  { rank: 1, registration: 'TN 09 AB 1234', profitToday: 18450, change: 15.2, isPositive: true },
  { rank: 2, registration: 'MH 12 CD 5678', profitToday: 15230, change: 10.1, isPositive: true },
  { rank: 3, registration: 'KA 01 EF 9012', profitToday: 12890, change: 8.7,  isPositive: true },
  { rank: 4, registration: 'GJ 05 GH 3456', profitToday: 11320, change: 2.1,  isPositive: false },
  { rank: 5, registration: 'RJ 14 IJ 7890', profitToday: 9780,  change: 5.3,  isPositive: true },
]

export const collectionsAging = [
  { label: '0-30 Days',  amount: 712000, color: '#10b981' },
  { label: '30-60 Days', amount: 523000, color: '#f59e0b' },
  { label: '60-90 Days', amount: 312000, color: '#f97316' },
  { label: '90+ Days',   amount: 285100, color: '#ef4444' },
]

export const aiRecommendations = [
  { id: 1, type: 'fuel',    text: 'Truck MH12 CD 5678 fuel efficiency dropped by 12% in last 7 days.', action: 'View', severity: 'warning' as const },
  { id: 2, type: 'finance', text: '5 invoices are overdue beyond 60 days. Potential collection: ₹12,45,000.', action: 'View', severity: 'danger' as const },
  { id: 3, type: 'driver',  text: 'Driver Ramesh Kumar has the highest efficiency with 4.2 km/l.', action: 'View', severity: 'success' as const },
]

export const dashboardAlerts = [
  { id: 1, type: 'compliance', severity: 'danger'  as const, title: '7 Compliance items expiring in 7 days', subtitle: '4 Drivers • 3 Trucks' },
  { id: 2, type: 'finance',    severity: 'warning' as const, title: '5 Invoices overdue > 60 days',          subtitle: 'Total: ₹12,45,000' },
  { id: 3, type: 'fuel',       severity: 'warning' as const, title: '3 Fuel anomalies detected',              subtitle: 'Potential loss: ₹18,650' },
  { id: 4, type: 'trip',       severity: 'info'    as const, title: '2 Trips delayed',                       subtitle: 'Check dispatch board' },
]

export const driverPerformance = [
  { rank: 1, id: 'd1', name: 'Ramesh Kumar', rating: 4.8, trips: 24 },
  { rank: 2, id: 'd2', name: 'Suresh Yadav', rating: 4.6, trips: 22 },
  { rank: 3, id: 'd3', name: 'Arun Singh',   rating: 4.5, trips: 20 },
  { rank: 4, id: 'd4', name: 'Manoj Patel',  rating: 4.4, trips: 18 },
  { rank: 5, id: 'd5', name: 'Imran Khan',   rating: 4.3, trips: 17 },
]
