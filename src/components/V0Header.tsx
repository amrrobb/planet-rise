"use client"

import { HelpCircle, Volume2, Menu, ChevronLeft, ChevronRight } from "lucide-react"
import HexagonButton from "./hexagon-button"

interface HeaderProps {
  navExpanded?: boolean
  onNavToggle?: (expanded: boolean) => void
}

export default function Header({ navExpanded = true, onNavToggle }: HeaderProps) {
  return (
    <header className="border-b border-accent/20 bg-card/50 backdrop-blur-sm px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left: Logo and Title with Nav Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavToggle?.(!navExpanded)}
            className="p-1 hover:bg-accent/10 rounded transition-colors"
            title="Toggle sidebar"
          >
            {navExpanded ? (
              <ChevronLeft className="w-5 h-5 text-accent" />
            ) : (
              <ChevronRight className="w-5 h-5 text-accent" />
            )}
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">PR</span>
          </div>
          <h1 className="text-2xl font-bold glow-text">PLANETRISE</h1>
        </div>

        {/* Center: Global Impact Progress */}
        <div className="flex items-center gap-3">
          <div className="w-48 h-2 bg-card rounded-full border border-accent/30 overflow-hidden">
            <div className="w-3/4 h-full bg-gradient-to-r from-accent to-accent/50" />
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">GLOBAL IMPACT: 74% COMPLETE</span>
        </div>

        {/* Right: Hexagonal Icon Buttons */}
        <div className="flex items-center gap-4">
          <HexagonButton icon={<HelpCircle className="w-5 h-5" />} label="Help" />
          <HexagonButton icon={<Volume2 className="w-5 h-5" />} label="Sound" />
          <HexagonButton icon={<Menu className="w-5 h-5" />} label="Menu" />
        </div>
      </div>
    </header>
  )
}
