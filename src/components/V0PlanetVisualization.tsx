"use client"

import { useState, useEffect } from "react"

interface PlanetVisualizationProps {
  contributionLevel?: number
}

export default function PlanetVisualization({ contributionLevel = 75 }: PlanetVisualizationProps) {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.3) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const auraIntensity = Math.min(contributionLevel / 100, 1)
  const treeCount = Math.floor((contributionLevel / 100) * 12)

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* SVG-based planet visualization */}
      <svg
        viewBox="0 0 400 400"
        className="w-96 h-96 drop-shadow-2xl"
        style={{
          filter: `drop-shadow(0 0 ${40 * auraIntensity}px rgba(0, 255, 200, ${auraIntensity * 0.6}))`,
        }}
      >
        {/* Outer glow rings */}
        <defs>
          <radialGradient id="planetGradient" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#1e7b7e" stopOpacity="1" />
            <stop offset="50%" stopColor="#0d5a5d" stopOpacity="1" />
            <stop offset="100%" stopColor="#051f22" stopOpacity="1" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation={2 * auraIntensity} result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Spinning outer ring */}
        <g style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "200px 200px" }}>
          <circle cx="200" cy="200" r="195" fill="none" stroke="rgba(0, 255, 200, 0.3)" strokeWidth="2" />
          <circle cx="200" cy="200" r="185" fill="none" stroke="rgba(0, 255, 200, 0.15)" strokeWidth="1" />
        </g>

        {/* Counter-spinning ring */}
        <g style={{ transform: `rotate(${-rotation * 1.5}deg)`, transformOrigin: "200px 200px" }}>
          <circle cx="200" cy="200" r="175" fill="none" stroke="rgba(0, 255, 200, 0.2)" strokeWidth="1" />
        </g>

        {/* Main planet sphere */}
        <g style={{ transform: `rotate(${rotation * 0.5}deg)`, transformOrigin: "200px 200px" }}>
          <circle cx="200" cy="200" r="160" fill="url(#planetGradient)" filter="url(#glow)" />

          {/* Land masses with better shapes */}
          <ellipse cx="160" cy="140" rx="45" ry="50" fill="#2d9d5f" opacity="0.85" />
          <ellipse cx="240" cy="200" rx="55" ry="45" fill="#1f7a3f" opacity="0.8" />
          <ellipse cx="180" cy="260" rx="35" ry="40" fill="#2d9d5f" opacity="0.75" />
          <circle cx="220" cy="150" r="20" fill="#3db870" opacity="0.7" />

          {/* Atmospheric glow */}
          <circle
            cx="200"
            cy="200"
            r="160"
            fill="none"
            stroke="rgba(0, 255, 200, 0.2)"
            strokeWidth="3"
            opacity={auraIntensity}
          />

          {/* Shine effect */}
          <ellipse cx="140" cy="140" rx="50" ry="60" fill="white" opacity={0.15 * auraIntensity} />
        </g>

        {/* Dynamic trees around planet */}
        {Array.from({ length: treeCount }).map((_, i) => {
          const angle = (i / Math.max(treeCount, 1)) * Math.PI * 2
          const distance = 200
          const x = 200 + Math.cos(angle) * distance
          const y = 200 + Math.sin(angle) * distance
          const size = 12 + Math.random() * 8

          return (
            <g key={i} style={{ opacity: 0.7 + Math.random() * 0.3 }}>
              <text
                x={x}
                y={y}
                fontSize={size}
                textAnchor="middle"
                dominantBaseline="middle"
                filter={`drop-shadow(0 0 ${size / 2}px rgba(0, 255, 200, 0.8))`}
              >
                🌲
              </text>
            </g>
          )
        })}

        {/* Floating particles */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const x = 200 + Math.cos(angle) * 180
          const y = 200 + Math.sin(angle) * 180

          return (
            <circle
              key={`particle-${i}`}
              cx={x}
              cy={y}
              r="2"
              fill={`rgba(0, 255, 200, ${auraIntensity})`}
              opacity={auraIntensity}
              style={{
                animation: `pulse ${2 + i * 0.2}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          )
        })}
      </svg>

      {/* Info text */}
      <div className="absolute bottom-8 text-center">
        <p className="text-sm text-muted-foreground">Your Planet is Growing</p>
        <p className="text-lg font-bold glow-text">+2,500 CCT Earned</p>
        <p className="text-xs text-accent mt-2">
          Contribution Level: {contributionLevel}% • Trees: {treeCount}/12
        </p>
      </div>
    </div>
  )
}
