import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

function CoupleCard({ name, title, relation, side, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center text-center px-8 py-10"
      style={{
        background: 'rgba(90,10,26,0.4)',
        border: '1px solid rgba(201,164,92,0.2)',
        borderRadius: 2,
        flex: 1,
        minWidth: 240,
        maxWidth: 320,
      }}
      initial={{ opacity: 0, x: side === 'left' ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Medallion */}
      <div className="relative mb-6">
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          <defs>
            <radialGradient id={`grad-${side}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7a1528"/>
              <stop offset="100%" stopColor="#3d0610"/>
            </radialGradient>
          </defs>
          {/* Outer ring */}
          <circle cx="50" cy="50" r="46" fill="none" stroke="#c9a45c" strokeWidth="0.8" strokeDasharray="3 4"/>
          {/* Inner ring */}
          <circle cx="50" cy="50" r="38" fill={`url(#grad-${side})`} stroke="#c9a45c" strokeWidth="0.5"/>
          {/* Petal pattern */}
          {[0,60,120,180,240,300].map(angle => (
            <ellipse key={angle} cx="50" cy="50" rx="4" ry="10"
              fill="none" stroke="#c9a45c" strokeWidth="0.5" opacity="0.5"
              transform={`rotate(${angle} 50 50) translate(0 -24)`}/>
          ))}
          {/* Initial letter */}
          <text x="50" y="56" textAnchor="middle"
            fontFamily="Great Vibes, cursive" fontSize="28"
            fill="#e8c97e">
            {name.charAt(0)}
          </text>
        </svg>
      </div>

      <p className="font-script text-4xl mb-1" style={{ color: '#e8c97e' }}>{name.split(' ')[0]}</p>
      <p className="font-script text-2xl mb-3" style={{ color: '#c9a45c' }}>{name.split(' ').slice(1).join(' ')}</p>
      <div className="gold-line w-16 mx-auto mb-3" />
      <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,164,92,0.5)', fontFamily: 'Cinzel, serif' }}>
        {title}
      </p>
      <p className="text-sm" style={{ color: 'rgba(245,232,196,0.7)' }}>{relation}</p>
    </motion.div>
  )
}

export default function CoupleSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #2a0408 0%, #3d0610 100%)' }}>

      <motion.div
        className="text-center mb-16"
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="font-arabic text-xl mb-2" style={{ color: 'rgba(201,164,92,0.7)' }}>وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا</p>
        <p className="text-xs italic tracking-wide mt-1" style={{ color: 'rgba(245,232,196,0.5)' }}>
          "And of His signs is that He created for you from yourselves mates" — Quran 30:21
        </p>
        <div className="gold-line mt-8 max-w-xs mx-auto" />
      </motion.div>

      <div className="flex flex-wrap justify-center gap-8 md:gap-12 max-w-3xl mx-auto items-center">
        <CoupleCard
          name="Fathima Shahira"
          title="Bride"
          relation="D/O Late Muhammed Umer AP"
          side="left"
          delay={0}
        />

        {/* Heart center ornament */}
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
        >
          <svg viewBox="0 0 60 80" className="w-12 h-16" fill="none">
            <path d="M30 26 C30 26 10 18 10 8 C10 2 15 0 20 0 C24 0 28 3 30 6 C32 3 36 0 40 0 C45 0 50 2 50 8 C50 18 30 26 30 26Z"
              fill="#c0454e" opacity="0.7"/>
            <path d="M30 26 C30 26 10 18 10 8 C10 2 15 0 20 0 C24 0 28 3 30 6 C32 3 36 0 40 0 C45 0 50 2 50 8 C50 18 30 26 30 26Z"
              fill="none" stroke="#c9a45c" strokeWidth="1"/>
            <line x1="30" y1="28" x2="30" y2="78" stroke="#c9a45c" strokeWidth="0.5" strokeDasharray="2 3"/>
          </svg>
          <p className="font-script text-5xl" style={{ color: '#c9a45c' }}>&amp;</p>
        </motion.div>

        <CoupleCard
          name="Shafeeq Siddiq"
          title="Groom"
          relation="S/O Siddiq AP"
          side="right"
          delay={0.2}
        />
      </div>
    </section>
  )
}
