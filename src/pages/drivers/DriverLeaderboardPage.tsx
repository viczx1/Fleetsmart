import { Trophy, Star, Shield, Fuel, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import { drivers } from '@/data'
import { getInitials } from '@/lib/utils'

export default function DriverLeaderboardPage() {
  // Sort drivers by safetyScore descending
  const sortedDrivers = [...drivers].sort((a, b) => b.safetyScore - a.safetyScore)

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link
            to="/drivers"
            className="w-8 h-8 rounded-sm bg-bg-surface3 border border-border flex items-center justify-center hover:bg-white/5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted hover:text-white" />
          </Link>
          <PageHeader title="Safety Leaderboard" subtitle="Rankings based on safety scores, fuel economy, and operational discipline" />
        </div>
      </div>

      {/* Main Content (Table) */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Top 3 Podium Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
            {/* Rank 2 */}
            {sortedDrivers[1] && (
              <div className="bg-bg-surface border border-border rounded-md p-4 flex flex-col items-center relative md:order-1">
                <span className="absolute top-2 left-2 text-[10px] font-mono text-text-muted font-bold">#2 SILVER</span>
                <div className="w-12 h-12 rounded-full bg-zinc-300/10 border border-zinc-400/30 flex items-center justify-center text-zinc-300 text-base font-bold mb-2">
                  {getInitials(sortedDrivers[1].name)}
                </div>
                <p className="font-semibold text-white text-sm">{sortedDrivers[1].name}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Shield className="w-3.5 h-3.5 text-success" />
                  <span className="text-xs text-text-primary font-medium">{sortedDrivers[1].safetyScore}% Safety</span>
                </div>
              </div>
            )}

            {/* Rank 1 */}
            {sortedDrivers[0] && (
              <div className="bg-bg-surface border border-white/20 rounded-md p-5 flex flex-col items-center relative md:order-2 shadow-glow md:-translate-y-2">
                <span className="absolute top-2 left-2 text-[10px] font-mono text-warning font-bold flex items-center gap-1">
                  <Trophy className="w-3 h-3 fill-warning text-warning" /> #1 GOLD
                </span>
                <div className="w-14 h-14 rounded-full bg-warning/10 border border-warning/30 flex items-center justify-center text-warning text-lg font-bold mb-2">
                  {getInitials(sortedDrivers[0].name)}
                </div>
                <p className="font-bold text-white text-base">{sortedDrivers[0].name}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Shield className="w-4 h-4 text-success" />
                  <span className="text-sm text-text-primary font-semibold">{sortedDrivers[0].safetyScore}% Safety</span>
                </div>
              </div>
            )}

            {/* Rank 3 */}
            {sortedDrivers[2] && (
              <div className="bg-bg-surface border border-border rounded-md p-4 flex flex-col items-center relative md:order-3">
                <span className="absolute top-2 left-2 text-[10px] font-mono text-amber-600 font-bold">#3 BRONZE</span>
                <div className="w-12 h-12 rounded-full bg-amber-700/10 border border-amber-700/30 flex items-center justify-center text-amber-500 text-base font-bold mb-2">
                  {getInitials(sortedDrivers[2].name)}
                </div>
                <p className="font-semibold text-white text-sm">{sortedDrivers[2].name}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Shield className="w-3.5 h-3.5 text-success" />
                  <span className="text-xs text-text-primary font-medium">{sortedDrivers[2].safetyScore}% Safety</span>
                </div>
              </div>
            )}
          </div>

          {/* List Table */}
          <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4 w-16 text-center">Rank</th>
                    <th className="py-3 px-4">Driver</th>
                    <th className="py-3 px-4">Safety Score</th>
                    <th className="py-3 px-4">Fuel Efficiency</th>
                    <th className="py-3 px-4">Rating</th>
                    <th className="py-3 px-4 text-right">Trips</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs text-text-primary">
                  {sortedDrivers.map((driver, index) => {
                    const rank = index + 1
                    return (
                      <tr key={driver.id} className="hover:bg-white/5 transition-colors">
                        {/* Rank */}
                        <td className="py-3.5 px-4 text-center font-mono font-bold">
                          {rank === 1 ? (
                            <span className="text-warning">#1</span>
                          ) : rank === 2 ? (
                            <span className="text-zinc-300">#2</span>
                          ) : rank === 3 ? (
                            <span className="text-amber-500">#3</span>
                          ) : (
                            <span className="text-text-muted">#{rank}</span>
                          )}
                        </td>
                        {/* Driver */}
                        <td className="py-3.5 px-4 font-semibold text-white">
                          <Link to={`/drivers/${driver.id}`} className="hover:underline">
                            {driver.name}
                          </Link>
                        </td>
                        {/* Safety Score */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-1.5 bg-white/5 border border-border rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  driver.safetyScore >= 85 ? 'bg-success' : 'bg-warning'
                                }`}
                                style={{ width: `${driver.safetyScore}%` }}
                              />
                            </div>
                            <span className="font-mono font-medium text-white">{driver.safetyScore}%</span>
                          </div>
                        </td>
                        {/* Fuel Efficiency */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5">
                            <Fuel className="w-3.5 h-3.5 text-text-muted" />
                            <span>{driver.efficiencyKmpl.toFixed(2)} km/l</span>
                          </div>
                        </td>
                        {/* Rating */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                            <span className="font-medium text-white">{driver.rating.toFixed(1)}</span>
                          </div>
                        </td>
                        {/* Trips */}
                        <td className="py-3.5 px-4 text-right font-mono text-white">
                          {driver.trips}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
