"use client"

import { X, Zap, Target } from "lucide-react"

interface CarbonMissionCardProps {
  id: number
  title: string
  description: string
  reward: number
  icon: string
  progress: number
  difficulty: "easy" | "medium" | "hard"
  onSelect: (id: number) => void
  onClose: (id: number) => void
}

export default function CarbonMissionCard({
  id,
  title,
  description,
  reward,
  icon,
  progress,
  difficulty,
  onSelect,
  onClose,
}: CarbonMissionCardProps) {
  const difficultyColors = {
    easy: "text-green-400",
    medium: "text-yellow-400",
    hard: "text-red-400",
  }

  const difficultyBg = {
    easy: "bg-green-400/10",
    medium: "bg-yellow-400/10",
    hard: "bg-red-400/10",
  }

  return (
    <div className="card-glow rounded-lg p-4 border border-accent/30 hover:border-accent/60 transition-all cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="text-3xl">{icon}</div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-1">{description}</p>
          </div>
        </div>
        <button onClick={() => onClose(id)} className="text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Difficulty badge */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${difficultyBg[difficulty]} ${difficultyColors[difficulty]}`}
        >
          {difficulty.toUpperCase()}
        </span>
        <span className="text-xs text-accent flex items-center gap-1">
          <Zap className="w-3 h-3" />
          {reward} CCT
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-card rounded-full border border-accent/20 overflow-hidden mb-2">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent/50 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground mb-3">{progress}% Complete</p>

      {/* Action button */}
      <button
        onClick={() => onSelect(id)}
        className="w-full bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50 py-2 px-3 rounded-lg flex items-center justify-center gap-1 transition-all"
      >
        <Target className="w-3 h-3 mr-1" />
        View Mission
      </button>
    </div>
  )
}
