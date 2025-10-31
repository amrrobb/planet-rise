"use client"

import { Zap, TrendingUp, Clock } from "lucide-react"

interface CarbonProjectCardProps {
  id: number
  name: string
  icon: string
  level: number
  maxLevel: number
  description: string
  productionRate: number
  upgradeCost: number
  upgradeTime: number
  isUpgrading: boolean
  upgradeProgress: number
  onUpgrade: (id: number) => void
}

export default function CarbonProjectCard({
  id,
  name,
  icon,
  level,
  maxLevel,
  description,
  productionRate,
  upgradeCost,
  upgradeTime,
  isUpgrading,
  upgradeProgress,
  onUpgrade,
}: BuildingCardProps) {
  const isMaxLevel = level >= maxLevel

  return (
    <div className="card-glow rounded-lg p-4 border border-accent/30 hover:border-accent/60 transition-all">
      <div className="flex items-start gap-3 mb-3">
        <div className="text-3xl">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-semibold text-foreground">{name}</h3>
            <span className="text-xs font-bold text-accent">
              Lv. {level}/{maxLevel}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>

      {/* Production Rate */}
      <div className="flex items-center gap-2 mb-3 text-xs">
        <TrendingUp className="w-3 h-3 text-accent" />
        <span className="text-muted-foreground">
          Production: <span className="text-accent font-semibold">{productionRate} CCT/hour</span>
        </span>
      </div>

      {/* Level Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-muted-foreground">Level Progress</span>
          <span className="text-xs text-accent">{Math.round((level / maxLevel) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-card rounded-full border border-accent/20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent to-accent/50 transition-all"
            style={{ width: `${(level / maxLevel) * 100}%` }}
          />
        </div>
      </div>

      {/* Upgrade Status */}
      {isUpgrading ? (
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Upgrading...
            </span>
            <span className="text-xs text-accent">{upgradeProgress}%</span>
          </div>
          <div className="w-full h-2 bg-card rounded-full border border-accent/20 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent/50 transition-all"
              style={{ width: `${upgradeProgress}%` }}
            />
          </div>
        </div>
      ) : null}

      {/* Upgrade Button */}
      <button
        onClick={() => onUpgrade(id)}
        disabled={isMaxLevel || isUpgrading}
        className={`w-full text-xs py-2 px-3 rounded-lg transition-all ${
          isMaxLevel
            ? "bg-muted text-muted-foreground cursor-not-allowed"
            : "bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50"
        }`}
      >
        {isMaxLevel ? (
          "Max Level Reached"
        ) : isUpgrading ? (
          "Upgrading..."
        ) : (
          <>
            <Zap className="w-3 h-3 mr-1" />
            Upgrade - {upgradeCost} CCT
          </>
        )}
      </button>
    </div>
  )
}
