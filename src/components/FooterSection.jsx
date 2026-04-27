import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

function Candle() {
  return (
    <svg viewBox="0 0 30 70" className="w-6 h-16" fill="none">
      {/* Flame */}
      <ellipse className="candle-flame" cx="15" cy="8" rx="5" ry="8" fill="#f59e0b" opacity="0.9"/>
      <ellipse cx="15" cy="10" rx="3" ry="5" fill="#fde68a" opacity="0.8"/>
      {/* Wick */}
      <line x1="15" y1="14" x2="15" y2="18" stroke="#4b2e00" strokeWidth="1"/>
      {/* Body */}
      <rect x="10" y="18" width="10" height="40" rx="2" fill="#c9a45c" opacity="0.8"/>
      <rect x="10" y="18" width="10" height="10" rx="1" fill="#e8c97e" opacity="0.6"/>
      {/* Base */}
      <rect x="8" y="56" width="14" height="4" rx="1" fill="#a07030"/>
    </svg>
  )
}

export default function FooterSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <footer
      ref={ref}
      className="relative py-24 px-6 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #3d0610 0%, #1a0306 100%)' }}
    >
      {/* Top ornament */}
      <div className="gold-line mb-0" />
      <svg viewBox="0 0 400 30" className="w-full max-w-sm mx-auto h-8" fill="none">
        <path d="M0 15 Q100 5 200 15 Q300 25 400 15" stroke="#c9a45c" strokeWidth="0.8" opacity="0.4"/>
        <circle cx="200" cy="15" r="4" fill="#c9a45c" opacity="0.6"/>
        <circle cx="100" cy="10" r="2" fill="#c9a45c" opacity="0.4"/>
        <circle cx="300" cy="20" r="2" fill="#c9a45c" opacity="0.4"/>
      </svg>

      {/* Candles */}
      <motion.div
        className="flex justify-center items-end gap-16 mt-12"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <Candle />
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 80 80" className="w-16 h-16 mb-2" fill="none">
            <circle cx="40" cy="40" r="36" stroke="#c9a45c" strokeWidth="0.8" strokeDasharray="2 4"/>
            {[0,45,90,135,180,225,270,315].map(a => (
              <ellipse key={a} cx="40" cy="40" rx="4" ry="14"
                fill="none" stroke="#c9a45c" strokeWidth="0.5" opacity="0.4"
                transform={`rotate(${a} 40 40) translate(0 -20)`}/>
            ))}
            <path d="M40 26 C40 26 28 22 28 16 C28 12 31 10 34 10 C36 10 38 11 40 13 C42 11 44 10 46 10 C49 10 52 12 52 16 C52 22 40 26 40 26Z" fill="#c0454e" opacity="0.7"/>
          </svg>
        </div>
        <Candle />
      </motion.div>

      {/* Quote */}
      <motion.div
        className="mt-12 max-w-lg mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="font-script text-4xl md:text-5xl leading-relaxed" style={{ color: '#e8c97e' }}>
          "Your presence will make our day special."
        </p>
      </motion.div>

      {/* Dua */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <p className="font-arabic text-2xl mb-2" style={{ color: 'rgba(201,164,92,0.8)' }}>
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>
        <p className="text-xs italic" style={{ color: 'rgba(245,232,196,0.5)' }}>
          "May Allah bless you both and bring you together in goodness"
        </p>
      </motion.div>

      {/* Names */}
      <motion.div
        className="mt-14 flex items-center justify-center gap-4 flex-wrap"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <p className="font-script text-3xl" style={{ color: '#c9a45c' }}>Shahira Muhammed</p>
        <span className="font-script text-2xl" style={{ color: 'rgba(201,164,92,0.5)' }}>&amp;</span>
        <p className="font-script text-3xl" style={{ color: '#c9a45c' }}>Shafeeq Siddiq</p>
      </motion.div>

      {/* Bottom ornament */}
      <motion.div
        className="mt-16"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <svg viewBox="0 0 300 20" className="w-64 mx-auto h-5" fill="none">
          <line x1="0" y1="10" x2="120" y2="10" stroke="#c9a45c" strokeWidth="0.5" opacity="0.4"/>
          <path d="M135 10 l4-6 4 6 -4 6z" fill="#c9a45c" opacity="0.6"/>
          <path d="M150 10 l4-6 4 6 -4 6z" fill="#c9a45c" opacity="0.4"/>
          <path d="M165 10 l4-6 4 6 -4 6z" fill="#c9a45c" opacity="0.6"/>
          <line x1="180" y1="10" x2="300" y2="10" stroke="#c9a45c" strokeWidth="0.5" opacity="0.4"/>
        </svg>
        <p className="mt-6 text-xs tracking-widest" style={{ color: 'rgba(201,164,92,0.3)', fontFamily: 'Cinzel, serif' }}>
          07 · MAY · 2026 · PUTHIYANGADI JUMA MASJID
        </p>
      </motion.div>
    </footer>
  )
}
