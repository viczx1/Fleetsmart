import {
  IndianRupee, TrendingUp, Truck, CreditCard, Activity,
} from 'lucide-react'
import KpiCard from '@/components/dashboard/KpiCard'
import LiveMapWidget from '@/components/dashboard/LiveMapWidget'
import TripsOverviewWidget from '@/components/dashboard/TripsOverviewWidget'
import AlertsWidget from '@/components/dashboard/AlertsWidget'
import FuelIntelWidget from '@/components/dashboard/FuelIntelWidget'
import TruckProfitabilityWidget from '@/components/dashboard/TruckProfitabilityWidget'
import CollectionsOverviewWidget from '@/components/dashboard/CollectionsOverviewWidget'
import AiRecommendationsWidget from '@/components/dashboard/AiRecommendationsWidget'
import ActiveTripsWidget from '@/components/dashboard/ActiveTripsWidget'
import DriverPerformanceWidget from '@/components/dashboard/DriverPerformanceWidget'
import QuickActionsBar from '@/components/dashboard/QuickActionsBar'
import { dashboardKpis, kpiSparklines } from '@/data'

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {/* ── KPI Strip ─────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <KpiCard
            title="Revenue Today"
            value={dashboardKpis.revenueToday.value}
            change={dashboardKpis.revenueToday.change}
            isPositive={dashboardKpis.revenueToday.isPositive}
            icon={IndianRupee}
            iconBg="bg-brand/10"
            iconColor="text-brand"
            format="currency"
            sparklineData={kpiSparklines.revenue}
            delay={0}
          />
          <KpiCard
            title="Profit Today"
            value={dashboardKpis.profitToday.value}
            change={dashboardKpis.profitToday.change}
            isPositive={dashboardKpis.profitToday.isPositive}
            icon={TrendingUp}
            iconBg="bg-success/10"
            iconColor="text-success"
            format="currency"
            sparklineData={kpiSparklines.profit}
            delay={40}
          />
          <KpiCard
            title="Trips Today"
            value={dashboardKpis.tripsToday.value}
            change={dashboardKpis.tripsToday.change}
            isPositive={dashboardKpis.tripsToday.isPositive}
            icon={Truck}
            iconBg="bg-info/10"
            iconColor="text-info"
            format="number"
            sparklineData={kpiSparklines.trips}
            delay={80}
          />
          <KpiCard
            title="Collections Today"
            value={dashboardKpis.collectionsToday.value}
            change={dashboardKpis.collectionsToday.change}
            isPositive={dashboardKpis.collectionsToday.isPositive}
            icon={CreditCard}
            iconBg="bg-warning/10"
            iconColor="text-warning"
            format="currency"
            sparklineData={kpiSparklines.collections}
            delay={120}
          />
          <KpiCard
            title="Fleet Utilization"
            value={dashboardKpis.fleetUtilization.value}
            change={dashboardKpis.fleetUtilization.change}
            isPositive={dashboardKpis.fleetUtilization.isPositive}
            icon={Activity}
            iconBg="bg-purple-500/10"
            iconColor="text-purple-400"
            format="percent"
            sparklineData={kpiSparklines.utilization}
            delay={160}
          />
        </div>

        {/* ── Map + Trips + Alerts Row ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3" style={{ minHeight: 400 }}>
          {/* Live Map — 7 cols */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto">
            <LiveMapWidget />
          </div>
          {/* Trips + Fuel — 3 cols */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <TripsOverviewWidget />
            <FuelIntelWidget />
          </div>
          {/* Alerts — 2 cols */}
          <div className="lg:col-span-2">
            <AlertsWidget />
          </div>
        </div>

        {/* ── Profitability + Collections + AI Row ─────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <TruckProfitabilityWidget />
          <CollectionsOverviewWidget />
          <AiRecommendationsWidget />
        </div>

        {/* ── Active Trips + Driver Performance Row ────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-7">
            <ActiveTripsWidget />
          </div>
          <div className="lg:col-span-5">
            <DriverPerformanceWidget />
          </div>
        </div>

      </div>

      {/* ── Quick Actions Bar ─────────────────────────── */}
      <div className="flex-shrink-0">
        <QuickActionsBar />
      </div>
    </div>
  )
}
