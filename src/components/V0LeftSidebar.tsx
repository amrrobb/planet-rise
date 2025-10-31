"use client"

import { Leaf, Users, Zap, TrendingUp } from "lucide-react"
import Leaderboard from "./leaderboard"

const missions = [
  { id: 1, name: "Forest Forge", icon: Leaf, color: "from-green-500 to-green-600" },
  { id: 2, name: "Guardianship", icon: Users, color: "from-blue-500 to-blue-600" },
  { id: 3, name: "Carbon Quest Tokens", icon: Zap, color: "from-yellow-500 to-yellow-600" },
  { id: 4, name: "Green Market Tokens", icon: TrendingUp, color: "from-emerald-500 to-emerald-600" },
]

const topContributors = [
  { name: "DOCTOR MAGUIRE", amount: "3,500 CCT" },
  { name: "ALEXDOUCHE TOSHIM", amount: "6,200 CCT" },
  { name: "BOBBY SICHNE", amount: "8,600 CCT" },
  { name: "EDOUBIN NIDOU DHULLE", amount: "2,900 CCT" },
  { name: "MACHIDEME", amount: "5,260 CCT" },
  { name: "FAXIM FRISCORE", amount: "8,250 CCT" },
]

export default function LeftSidebar() {
  return (
    <aside className="w-80 flex flex-col gap-6 overflow-y-auto">
      {/* Mission Categories */}
      <div className="card-glow rounded-lg p-4">
        <h2 className="text-sm font-semibold text-accent mb-4">MISSION CATEGORIES</h2>
        <div className="grid grid-cols-2 gap-3">
          {missions.map((mission) => {
            const Icon = mission.icon
            return (
              <button
                key={mission.id}
                className="flex flex-col items-center justify-center p-4 rounded-lg border border-accent/30 hover:border-accent/60 hover:bg-card/50 transition-all group"
              >
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${mission.color} flex items-center justify-center mb-2 group-hover:shadow-lg group-hover:shadow-accent/30 transition-shadow`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs text-center text-muted-foreground group-hover:text-foreground transition-colors">
                  {mission.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <Leaderboard />
    </aside>
  )
}
