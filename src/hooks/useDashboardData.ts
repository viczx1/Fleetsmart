import { dashboardKpis, kpiSparklines, tripsOverview, fuelIntel, truckProfitability, collectionsAging, aiRecommendations, dashboardAlerts, driverPerformance } from '@/data'

export function useDashboardData() {
  return {
    kpis: dashboardKpis,
    sparklines: kpiSparklines,
    tripsOverview,
    fuelIntel,
    truckProfitability,
    collectionsAging,
    aiRecommendations,
    dashboardAlerts,
    driverPerformance,
    isLoading: false,
  }
}
