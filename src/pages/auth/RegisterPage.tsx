import { Truck } from 'lucide-react'

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md">
      <div className="flex items-center gap-2 mb-8 justify-center">
        <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
          <Truck className="w-5 h-5 text-black" />
        </div>
        <span className="font-heading font-bold text-xl text-text-heading">FleetSmart</span>
      </div>
      <div className="bg-bg-surface border border-border rounded-lg p-8 shadow-card">
        <h1 className="font-heading text-2xl font-bold text-text-heading mb-1">Create account</h1>
        <p className="text-text-muted text-sm mb-6">Start managing your fleet smarter</p>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Full Name</label>
            <input type="text" placeholder="Ravi Sharma" className="w-full px-3 py-2.5 bg-bg-surface3 border border-border rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Company Name</label>
            <input type="text" placeholder="SKT Transports Pvt Ltd" className="w-full px-3 py-2.5 bg-bg-surface3 border border-border rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Email</label>
            <input type="email" placeholder="ravi@fleetsmart.in" className="w-full px-3 py-2.5 bg-bg-surface3 border border-border rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Password</label>
            <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 bg-bg-surface3 border border-border rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand transition-colors" />
          </div>
          <button
            type="submit"
            onClick={(e) => { e.preventDefault(); window.location.href = '/login' }}
            className="w-full py-2.5 bg-white hover:bg-zinc-200 text-black font-semibold rounded-sm transition-colors"
          >
            Create Account
          </button>
        </form>
        <p className="text-center text-text-muted text-sm mt-4">
          Already have an account?{' '}
          <a href="/login" className="text-zinc-300 hover:text-white hover:underline transition-colors">Sign in</a>
        </p>
      </div>
    </div>
  )
}
