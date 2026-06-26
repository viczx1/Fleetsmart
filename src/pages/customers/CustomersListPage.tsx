import { useState, useMemo } from 'react'
import { 
  Search, 
  Mail, 
  Phone, 
  MapPin, 
  FileSpreadsheet, 
  Download, 
  UserPlus, 
  Building2, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Briefcase
} from 'lucide-react'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'

interface Customer {
  id: string
  name: string
  contactPerson: string
  email: string
  phone: string
  status: 'active' | 'hold'
  primaryRoute: string
  activeTrips: number
  billedFreight: number
  outstanding: number
  paymentTerms: string
  location: string
}

const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-01',
    name: 'Tata Motors Ltd',
    contactPerson: 'N. Chandran',
    email: 'chandran.n@tatamotors.com',
    phone: '+91 98220 11223',
    status: 'active',
    primaryRoute: 'Pune - Delhi NCR',
    activeTrips: 8,
    billedFreight: 2450000,
    outstanding: 410000,
    paymentTerms: 'Net 30',
    location: 'Pune, Maharashtra'
  },
  {
    id: 'cust-02',
    name: 'JSW Steel Corp',
    contactPerson: 'Amit Shah',
    email: 'ashah@jsw.in',
    phone: '+91 99110 55667',
    status: 'active',
    primaryRoute: 'Bellary - Mumbai Port',
    activeTrips: 5,
    billedFreight: 1820000,
    outstanding: 640000,
    paymentTerms: 'Net 45',
    location: 'Bellary, Karnataka'
  },
  {
    id: 'cust-03',
    name: 'Reliance Retail Ltd',
    contactPerson: 'S. Ambani',
    email: 's.ambani@ril.com',
    phone: '+91 90044 88888',
    status: 'active',
    primaryRoute: 'Ahmedabad - Delhi NCR',
    activeTrips: 12,
    billedFreight: 4200000,
    outstanding: 120000,
    paymentTerms: 'Net 15',
    location: 'Navi Mumbai, MH'
  },
  {
    id: 'cust-04',
    name: 'Hindalco Industries',
    contactPerson: 'Vijay Birla',
    email: 'vijay.b@adityabirla.com',
    phone: '+91 98880 77112',
    status: 'active',
    primaryRoute: 'Nagpur - Chennai Port',
    activeTrips: 3,
    billedFreight: 1280000,
    outstanding: 350000,
    paymentTerms: 'Net 30',
    location: 'Nagpur, Maharashtra'
  },
  {
    id: 'cust-05',
    name: 'ITC Limited (Paperboards)',
    contactPerson: 'Rajesh Puri',
    email: 'rpurispd@itc.in',
    phone: '+91 94330 44556',
    status: 'active',
    primaryRoute: 'Kolkata - Guwahati',
    activeTrips: 6,
    billedFreight: 1910000,
    outstanding: 0,
    paymentTerms: 'Advance 50%',
    location: 'Secunderabad, TS'
  },
  {
    id: 'cust-06',
    name: 'Varun Beverages (PepsiCo)',
    contactPerson: 'Karan Jaipuria',
    email: 'kjaipuria@vbl.co.in',
    phone: '+91 98100 22334',
    status: 'hold',
    primaryRoute: 'Bhopal - Jaipur',
    activeTrips: 0,
    billedFreight: 840000,
    outstanding: 280000,
    paymentTerms: 'Net 30',
    location: 'Bhopal, MP'
  }
]

export default function CustomersListPage() {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'hold'>('all')
  const navigate = useNavigate()

  // Metrics
  const metrics = useMemo(() => {
    return {
      total: customers.length,
      active: customers.filter(c => c.status === 'active').length,
      billedVolume: customers.reduce((sum, c) => sum + c.billedFreight, 0),
      totalOutstanding: customers.reduce((sum, c) => sum + c.outstanding, 0),
    }
  }, [customers])

  // Filtered List
  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      const matchesSearch = 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.primaryRoute.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [customers, searchQuery, statusFilter])

  const formatRupee = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleEmailLedger = (customerName: string, email: string) => {
    toast.success(`Ledger dispatch completed`, {
      description: `Detailed outstanding account statement emailed to ${customerName} desk (${email}).`
    })
  }

  const handleExportList = () => {
    toast.success('Customer directory export successful', {
      description: 'Downloaded file: fleetsmart_customers_master.csv'
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Customer Directory" 
          subtitle="Manage consignors, billing profiles, outstanding collections, and client contract performance" 
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={handleExportList}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
            title="Export CSV"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => toast.info('Creating customer profile workflow is in development')}
            className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Add Customer
          </button>
        </div>
      </div>

      {/* KPI stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg-surface text-center flex-shrink-0">
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Total Clients</p>
          <p className="text-xl font-semibold mt-1 text-white">{metrics.total}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-white uppercase font-bold tracking-wider">Active Contracting</p>
          <p className="text-xl font-semibold mt-1 text-white">{metrics.active}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Freight Billed (YTD)</p>
          <p className="text-xl font-semibold mt-1 text-white">{formatRupee(metrics.billedVolume)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-danger uppercase font-bold tracking-wider flex items-center justify-center gap-1">
            <AlertCircle className="w-3 h-3" /> Outstanding Balances
          </p>
          <p className="text-xl font-semibold mt-1 text-danger">{formatRupee(metrics.totalOutstanding)}</p>
        </div>
      </div>

      {/* Query Bar */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search by customer name, route, contact person..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
          />
        </div>
        
        {/* Status switcher */}
        <div className="flex bg-black border border-border p-0.5 rounded w-full sm:w-auto">
          {(['all', 'active', 'hold'] as const).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`flex-1 sm:flex-initial px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors ${
                statusFilter === status 
                  ? 'bg-white text-black font-semibold' 
                  : 'text-text-muted hover:text-white'
              }`}
            >
              {status === 'hold' ? 'Credit Hold' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid table */}
      <div className="flex-1 overflow-auto p-4">
        {filteredCustomers.length === 0 ? (
          <div className="bg-bg-surface border border-border rounded-md p-10 text-center flex flex-col items-center justify-center gap-3 max-w-lg mx-auto mt-6">
            <Building2 className="w-10 h-10 text-text-muted" />
            <p className="text-sm font-semibold text-white">No Customer Profiles Found</p>
            <p className="text-xs text-text-muted">No contracts or customer accounts match your search filters.</p>
          </div>
        ) : (
          <div className="border border-border rounded-md overflow-hidden bg-bg-surface shadow-card">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-black text-[10px] uppercase font-bold text-text-muted tracking-wider">
                  <th className="p-3">Customer / Contact</th>
                  <th className="p-3">Location & Route</th>
                  <th className="p-3 text-center">Active Trips</th>
                  <th className="p-3">Billing Terms</th>
                  <th className="p-3 text-right">Freight Volume</th>
                  <th className="p-3 text-right text-danger">Outstanding</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {filteredCustomers.map(customer => (
                  <tr key={customer.id} className="hover:bg-white/[0.01] transition-colors">
                    
                    {/* Customer & contact */}
                    <td className="p-3">
                      <div className="font-semibold text-white text-sm">{customer.name}</div>
                      <div className="flex flex-col gap-0.5 mt-1 text-[10px] text-text-muted">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3" /> {customer.contactPerson}
                        </span>
                        <span className="flex items-center gap-1 font-mono">
                          <Mail className="w-3 h-3" /> {customer.email}
                        </span>
                      </div>
                    </td>

                    {/* Location & route */}
                    <td className="p-3">
                      <div className="flex items-center gap-1 text-white font-medium">
                        <MapPin className="w-3.5 h-3.5 text-text-muted" />
                        {customer.location}
                      </div>
                      <div className="text-[10px] text-text-muted mt-1">
                        Contract Route: <strong className="text-white">{customer.primaryRoute}</strong>
                      </div>
                    </td>

                    {/* Active Trips */}
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 font-bold rounded-full text-[10px] ${
                        customer.activeTrips > 0 
                          ? 'bg-white text-black font-semibold border border-white' 
                          : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                      }`}>
                        {customer.activeTrips}
                      </span>
                    </td>

                    {/* Billing Terms & Status */}
                    <td className="p-3">
                      <div className="font-semibold text-white flex items-center gap-1">
                        <CreditCard className="w-3 h-3 text-text-muted" />
                        {customer.paymentTerms}
                      </div>
                      <div className="mt-1">
                        <span className={`px-1.5 py-0.2 text-[8px] font-bold uppercase rounded-sm border ${
                          customer.status === 'active' 
                            ? 'bg-success/10 text-success border-success/20' 
                            : 'bg-danger/10 text-danger border-danger/20'
                        }`}>
                          {customer.status === 'active' ? 'Active' : 'On Credit Hold'}
                        </span>
                      </div>
                    </td>

                    {/* Freight Volume */}
                    <td className="p-3 text-right font-medium text-white">
                      {formatRupee(customer.billedFreight)}
                    </td>

                    {/* Outstanding Balance */}
                    <td className="p-3 text-right font-bold text-danger">
                      {customer.outstanding > 0 ? formatRupee(customer.outstanding) : '—'}
                    </td>

                    {/* Action buttons */}
                    <td className="p-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEmailLedger(customer.name, customer.email)}
                          className="px-2.5 py-1.5 border border-border text-text-primary hover:bg-bg-surface2 rounded-sm text-[10px] font-medium flex items-center gap-1"
                          title="Send Outstanding Statement"
                        >
                          <Mail className="w-3 h-3" /> Email Ledger
                        </button>
                        <button
                          onClick={() => {
                            toast.info(`Navigating to customer details of ${customer.name}`)
                            navigate(`/customers/${customer.id}`)
                          }}
                          className="p-1.5 bg-zinc-800 text-white hover:bg-zinc-700 rounded-sm"
                          title="View Profile Details"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  )
}
