"use client"

import PlanetVisualization from "./planet-visualization"

interface MainDashboardProps {
  selectedMission: string | null
}

export default function MainDashboard({ selectedMission }: MainDashboardProps) {
  return (
    <main className="flex-1 flex items-center justify-center">
      <div className="w-full h-full flex items-center justify-center">
        <PlanetVisualization />
      </div>
    </main>
  )
}
