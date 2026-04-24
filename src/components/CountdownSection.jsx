import { motion, useInView } from 'motion/react'
import { useRef, useState, useEffect } from 'react'

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date()
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return timeLeft
}

function CountBox({ value, label, delay }) {
  const [prevVal, setPrevVal] = useState(value)
  const [flip, setFlip] = useState(false)

  useEffect(() => {
    if (value !== prevVal) {
      setFlip(true)
      const t = setTimeout(() => { setPrevVal(value); setFlip(false) }, 300)
      return () => clearTimeout(t)
    }
  }, [value, prevVal])

  return (
    <motion.div
      className="countdown-box flex flex-col items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, type: 'spring' }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          width: 80,
          height: 80,
          background: 'rgba(90,10,26,0.8)',
          border: '1px solid rgba(201,164,92,0.4)',
          borderRadius: 4,
        }}
      >
        {/* Top half shimmer */}
        <div
          className="absolute top-0 left-0 right-0"
          style={{ height: '50%', background: 'rgba(201,164,92,0.05)', borderBottom: '0.5px solid rgba(201,164,92,0.2)' }}
        />
        <motion.p
          key={value}
          className="absolute inset-0 flex items-center justify-center font-display text-3xl md:text-4xl"
          style={{ color: '#e8c97e' }}
          initial={{ y: flip ? -20 : 0, opacity: flip ? 0 : 1 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {String(value).padStart(2, '0')}
        </motion.p>
      </div>
      <p className="mt-2 text-xs tracking-widest uppercase" style={{ color: 'rgba(201,164,92,0.7)', fontFamily: 'Cinzel, serif' }}>
        {label}
      </p>
    </motion.div>
  )
}

export default function CountdownSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const timeLeft = useCountdown('2026-05-07T16:00:00')

  return (
    <section
      ref={ref}
      id="details"
      className="py-24 px-6 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #3d0610 0%, #2a0408 100%)' }}
    >
      {/* Decorative top line */}
      <div className="gold-line mb-16" />

      {/* Arch frame */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 arch-shape pointer-events-none"
        style={{
          width: '60%',
          maxWidth: 400,
          height: 200,
          border: '0.5px solid rgba(201,164,92,0.15)',
          borderBottom: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="font-arabic text-2xl mb-2" style={{ color: '#e8c97e' }}>إن شاء الله</p>
        <p className="text-lg italic" style={{ color: 'rgba(245,232,196,0.7)', fontFamily: 'Cormorant Garamond, serif' }}>
          InshaAllah on
        </p>
      </motion.div>

      <motion.div
        className="mt-8 space-y-2"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="flex items-center justify-center gap-6 flex-wrap">
          <span className="font-display text-xl md:text-2xl" style={{ color: '#c9a45c' }}>Thursday</span>
          <div className="flex items-center gap-3">
            <div style={{ width: 1, height: 40, background: 'rgba(201,164,92,0.5)' }} />
            <span className="font-display text-4xl md:text-5xl" style={{ color: '#e8c97e' }}>07</span>
            <div style={{ width: 1, height: 40, background: 'rgba(201,164,92,0.5)' }} />
          </div>
          <span className="font-display text-xl md:text-2xl" style={{ color: '#c9a45c' }}>May 2026</span>
        </div>
      </motion.div>

      {/* Countdown */}
      <div className="mt-12 flex justify-center gap-4 md:gap-6 flex-wrap">
        <CountBox value={timeLeft.days} label="Days" delay={0.1} />
        <CountBox value={timeLeft.hours} label="Hours" delay={0.2} />
        <CountBox value={timeLeft.minutes} label="Minutes" delay={0.3} />
        <CountBox value={timeLeft.seconds} label="Seconds" delay={0.4} />
      </div>

      {/* Time & Venue */}
      <motion.div
        className="mt-16 space-y-4"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="gold-line mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="text-center">
            <svg viewBox="0 0 40 40" className="w-8 h-8 mx-auto mb-2" fill="none">
              <circle cx="20" cy="20" r="16" stroke="#c9a45c" strokeWidth="1"/>
              <path d="M20 10 v10 l6 6" stroke="#c9a45c" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="20" cy="20" r="2" fill="#c9a45c"/>
            </svg>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,164,92,0.6)', fontFamily: 'Cinzel, serif' }}>Time</p>
            <p className="text-2xl" style={{ color: '#e8c97e', fontFamily: 'Cormorant Garamond, serif' }}>Nikah @ 4:00 PM</p>
          </div>

          <div
            className="hidden md:block"
            style={{ width: 1, height: 60, background: 'linear-gradient(to bottom, transparent, rgba(201,164,92,0.4), transparent)' }}
          />

          <div className="text-center">
            <svg viewBox="0 0 40 40" className="w-8 h-8 mx-auto mb-2" fill="none">
              <path d="M20 6 C12 6 8 12 8 18 C8 28 20 36 20 36 C20 36 32 28 32 18 C32 12 28 6 20 6Z" stroke="#c9a45c" strokeWidth="1"/>
              <circle cx="20" cy="18" r="4" fill="#c9a45c" opacity="0.6"/>
            </svg>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,164,92,0.6)', fontFamily: 'Cinzel, serif' }}>Venue</p>
            <p className="text-2xl" style={{ color: '#e8c97e', fontFamily: 'Cormorant Garamond, serif' }}>Puthiyangadi</p>
            <p className="text-lg" style={{ color: 'rgba(245,232,196,0.7)', fontFamily: 'Cormorant Garamond, serif' }}>Juma Masjid</p>
          </div>
        </div>
        <div className="gold-line mt-8" />
      </motion.div>
    </section>
  )
}
