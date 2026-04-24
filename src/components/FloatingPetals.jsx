import { useEffect, useState } from 'react'

const PETAL_CONFIGS = [
  { left: '8%', delay: '0s', duration: '12s', size: 8, color: '#c9a45c', rotate: 0 },
  { left: '18%', delay: '2.5s', duration: '14s', size: 10, color: '#e8c97e', rotate: 45 },
  { left: '32%', delay: '5s', duration: '11s', size: 7, color: '#c9a45c', rotate: 90 },
  { left: '48%', delay: '1s', duration: '15s', size: 9, color: '#a07030', rotate: 30 },
  { left: '62%', delay: '7s', duration: '13s', size: 8, color: '#e8c97e', rotate: 60 },
  { left: '75%', delay: '3s', duration: '10s', size: 11, color: '#c9a45c', rotate: 15 },
  { left: '88%', delay: '6s', duration: '16s', size: 7, color: '#a07030', rotate: 75 },
  { left: '25%', delay: '9s', duration: '12s', size: 9, color: '#e8c97e', rotate: 120 },
  { left: '55%', delay: '4s', duration: '14s', size: 6, color: '#c9a45c', rotate: 45 },
  { left: '82%', delay: '11s', duration: '11s', size: 10, color: '#a07030', rotate: 90 },
]

export default function FloatingPetals() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {PETAL_CONFIGS.map((p, i) => (
        <div
          key={i}
          className="petal absolute"
          style={{
            left: p.left,
            top: '-20px',
            width: p.size,
            height: p.size * 1.4,
            borderRadius: '50% 0 50% 0',
            background: p.color,
            opacity: 0,
            animationName: 'float-petal',
            animationDuration: p.duration,
            animationDelay: p.delay,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}
