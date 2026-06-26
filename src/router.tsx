import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import AuthLayout from '@/layouts/AuthLayout'
import PublicLayout from '@/layouts/PublicLayout'

// Lazy-loaded pages
const DashboardPage          = lazy(() => import('@/pages/dashboard/DashboardPage'))
const LiveTrackingPage       = lazy(() => import('@/pages/live-tracking/LiveTrackingPage'))
const TripsListPage          = lazy(() => import('@/pages/trips/TripsListPage'))
const TripDetailPage         = lazy(() => import('@/pages/trips/TripDetailPage'))
const CreateTripPage         = lazy(() => import('@/pages/trips/CreateTripPage'))
const InvoicesListPage       = lazy(() => import('@/pages/billing/InvoicesListPage'))
const InvoiceDetailPage      = lazy(() => import('@/pages/billing/InvoiceDetailPage'))
const CreateInvoicePage      = lazy(() => import('@/pages/billing/CreateInvoicePage'))
const LorryReceiptsPage      = lazy(() => import('@/pages/billing/LorryReceiptsPage'))
const EwayBillsPage          = lazy(() => import('@/pages/billing/EwayBillsPage'))
const DriversListPage        = lazy(() => import('@/pages/drivers/DriversListPage'))
const DriverDetailPage       = lazy(() => import('@/pages/drivers/DriverDetailPage'))
const DriverLedgerPage       = lazy(() => import('@/pages/drivers/DriverLedgerPage'))
const DriverLeaderboardPage  = lazy(() => import('@/pages/drivers/DriverLeaderboardPage'))
const TrucksListPage         = lazy(() => import('@/pages/fleet/TrucksListPage'))
const TruckDetailPage        = lazy(() => import('@/pages/fleet/TruckDetailPage'))
const TruckPnlPage           = lazy(() => import('@/pages/fleet/TruckPnlPage'))
const FuelDashboardPage      = lazy(() => import('@/pages/fuel/FuelDashboardPage'))
const FuelLogPage            = lazy(() => import('@/pages/fuel/FuelLogPage'))
const PilferageAlertsPage    = lazy(() => import('@/pages/fuel/PilferageAlertsPage'))
const ComplianceCalendarPage = lazy(() => import('@/pages/compliance/ComplianceCalendarPage'))
const DocumentsPage          = lazy(() => import('@/pages/compliance/DocumentsPage'))
const AlertsPage             = lazy(() => import('@/pages/compliance/AlertsPage'))
const PnlDashboardPage       = lazy(() => import('@/pages/finance/PnlDashboardPage'))
const AccountsReceivablePage = lazy(() => import('@/pages/finance/AccountsReceivablePage'))
const PaymentsPage           = lazy(() => import('@/pages/finance/PaymentsPage'))
const ExpensesPage           = lazy(() => import('@/pages/finance/ExpensesPage'))
const CashFlowPage           = lazy(() => import('@/pages/finance/CashFlowPage'))
const MaintenanceListPage    = lazy(() => import('@/pages/maintenance/MaintenanceListPage'))
const ServiceLogPage         = lazy(() => import('@/pages/maintenance/ServiceLogPage'))
const BreakdownsPage         = lazy(() => import('@/pages/maintenance/BreakdownsPage'))
const CustomersListPage      = lazy(() => import('@/pages/customers/CustomersListPage'))
const CustomerDetailPage     = lazy(() => import('@/pages/customers/CustomerDetailPage'))
const AiInsightsPage         = lazy(() => import('@/pages/ai-insights/AiInsightsPage'))
const ReportsPage            = lazy(() => import('@/pages/reports/ReportsPage'))
const SettingsPage           = lazy(() => import('@/pages/settings/SettingsPage'))
const UsersRolesPage         = lazy(() => import('@/pages/settings/UsersRolesPage'))
const BranchesPage           = lazy(() => import('@/pages/settings/BranchesPage'))
const IntegrationsPage       = lazy(() => import('@/pages/settings/IntegrationsPage'))
const AuditLogsPage          = lazy(() => import('@/pages/settings/AuditLogsPage'))
const LoginPage              = lazy(() => import('@/pages/auth/LoginPage'))
const RegisterPage           = lazy(() => import('@/pages/auth/RegisterPage'))
const ShipmentTrackingPage   = lazy(() => import('@/pages/public/ShipmentTrackingPage'))
const LandingPage            = lazy(() => import('@/pages/public/LandingPage'))

const PageFallback = () => (
  <div className="flex items-center justify-center h-full min-h-[60vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
      <p className="text-text-muted text-sm">Loading…</p>
    </div>
  </div>
)

const withSuspense = (element: React.ReactNode) => (
  <Suspense fallback={<PageFallback />}>{element}</Suspense>
)

export const router = createBrowserRouter([
  // Auth routes
  {
    element: <AuthLayout />,
    children: [
      { path: '/login',    element: withSuspense(<LoginPage />) },
      { path: '/register', element: withSuspense(<RegisterPage />) },
    ],
  },

  // Public routes (no sidebar)
  {
    element: <PublicLayout />,
    children: [
      { path: '/',             element: withSuspense(<LandingPage />) },
      { path: '/track/:token', element: withSuspense(<ShipmentTrackingPage />) },
    ],
  },

  // Protected app routes (sidebar + topbar)
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { path: 'dashboard',                         element: withSuspense(<DashboardPage />) },
      { path: 'live-tracking',                     element: withSuspense(<LiveTrackingPage />) },

      { path: 'trips',                             element: withSuspense(<TripsListPage />) },
      { path: 'trips/new',                         element: withSuspense(<CreateTripPage />) },
      { path: 'trips/:tripId',                     element: withSuspense(<TripDetailPage />) },

      { path: 'billing/invoices',                  element: withSuspense(<InvoicesListPage />) },
      { path: 'billing/invoices/new',              element: withSuspense(<CreateInvoicePage />) },
      { path: 'billing/invoices/:invoiceId',       element: withSuspense(<InvoiceDetailPage />) },
      { path: 'billing/lorry-receipts',            element: withSuspense(<LorryReceiptsPage />) },
      { path: 'billing/eway-bills',                element: withSuspense(<EwayBillsPage />) },

      { path: 'drivers',                           element: withSuspense(<DriversListPage />) },
      { path: 'drivers/leaderboard',               element: withSuspense(<DriverLeaderboardPage />) },
      { path: 'drivers/:driverId',                 element: withSuspense(<DriverDetailPage />) },
      { path: 'drivers/:driverId/ledger',          element: withSuspense(<DriverLedgerPage />) },

      { path: 'fleet',                             element: withSuspense(<TrucksListPage />) },
      { path: 'fleet/:truckId',                    element: withSuspense(<TruckDetailPage />) },
      { path: 'fleet/:truckId/pnl',                element: withSuspense(<TruckPnlPage />) },

      { path: 'fuel',                              element: withSuspense(<FuelDashboardPage />) },
      { path: 'fuel/log',                          element: withSuspense(<FuelLogPage />) },
      { path: 'fuel/pilferage-alerts',             element: withSuspense(<PilferageAlertsPage />) },

      { path: 'compliance',                        element: withSuspense(<ComplianceCalendarPage />) },
      { path: 'compliance/documents',              element: withSuspense(<DocumentsPage />) },
      { path: 'compliance/alerts',                 element: withSuspense(<AlertsPage />) },

      { path: 'finance/pnl',                      element: withSuspense(<PnlDashboardPage />) },
      { path: 'finance/receivables',               element: withSuspense(<AccountsReceivablePage />) },
      { path: 'finance/payments',                  element: withSuspense(<PaymentsPage />) },
      { path: 'finance/expenses',                  element: withSuspense(<ExpensesPage />) },
      { path: 'finance/cashflow',                  element: withSuspense(<CashFlowPage />) },

      { path: 'maintenance',                       element: withSuspense(<MaintenanceListPage />) },
      { path: 'maintenance/service-log',           element: withSuspense(<ServiceLogPage />) },
      { path: 'maintenance/breakdowns',            element: withSuspense(<BreakdownsPage />) },

      { path: 'customers',                         element: withSuspense(<CustomersListPage />) },
      { path: 'customers/:customerId',             element: withSuspense(<CustomerDetailPage />) },

      { path: 'ai-insights',                       element: withSuspense(<AiInsightsPage />) },
      { path: 'reports',                           element: withSuspense(<ReportsPage />) },
      { path: 'settings',                          element: withSuspense(<SettingsPage />) },
      { path: 'settings/users',                    element: withSuspense(<UsersRolesPage />) },
      { path: 'settings/branches',                 element: withSuspense(<BranchesPage />) },
      { path: 'settings/integrations',             element: withSuspense(<IntegrationsPage />) },
      { path: 'settings/audit-logs',               element: withSuspense(<AuditLogsPage />) },
    ],
  },
])
