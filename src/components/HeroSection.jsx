import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const OrnamentSVG = () => (
  <svg viewBox="0 0 200 40" className="w-48 mx-auto" fill="none">
    <path d="M10 20 Q50 5 100 20 Q150 35 190 20" stroke="#c9a45c" strokeWidth="0.8" strokeLinecap="round"/>
    <path d="M10 20 Q50 35 100 20 Q150 5 190 20" stroke="#c9a45c" strokeWidth="0.8" strokeLinecap="round"/>
    <circle cx="100" cy="20" r="3" fill="#c9a45c"/>
    <circle cx="10" cy="20" r="2" fill="#c9a45c" opacity="0.6"/>
    <circle cx="190" cy="20" r="2" fill="#c9a45c" opacity="0.6"/>
    <circle cx="55" cy="14" r="1.5" fill="#c9a45c" opacity="0.5"/>
    <circle cx="145" cy="26" r="1.5" fill="#c9a45c" opacity="0.5"/>
  </svg>
)

const StarSVG = () => (
  <svg viewBox="0 0 20 20" className="w-5 h-5 inline-block" fill="#c9a45c">
    <path d="M10 2 l1.8 5.5 H18 l-5 3.5 2 5.5 -5-3.5 -5 3.5 2-5.5 -5-3.5 h6.2z"/>
  </svg>
)

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } }
  }
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep crimson background */}
      <motion.div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(160deg, #2a0408 0%, #5a0a1a 45%, #3d0610 100%)', y }}
      />

      {/* Arch shape overlay */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 arch-shape"
        style={{
          width: '80%',
          maxWidth: 600,
          height: '90%',
          background: 'rgba(90,10,26,0.5)',
          border: '1px solid rgba(201,164,92,0.2)',
        }}
      />

      {/* Outer decorative rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="spin-slow rounded-full" style={{ width: 500, height: 500, border: '1px dashed rgba(201,164,92,0.15)' }} />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="spin-slow-reverse rounded-full" style={{ width: 420, height: 420, border: '0.5px dashed rgba(201,164,92,0.1)' }} />
      </div>

      {/* Corner flowers */}
      {['top-4 right-4', 'bottom-4 left-4'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} opacity-20 pointer-events-none`}>
          <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
            {[0,45,90,135,180,225,270,315].map(angle => (
              <ellipse key={angle} cx="40" cy="40" rx="8" ry="18"
                fill="#c9a45c" opacity="0.6"
                transform={`rotate(${angle} 40 40) translate(0 -16)`}/>
            ))}
            <circle cx="40" cy="40" r="6" fill="#e8c97e"/>
          </svg>
        </div>
      ))}

      <motion.div
        className="relative z-10 text-center px-6 max-w-2xl mx-auto"
        style={{ opacity }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Bismillah */}
        <motion.div variants={item} className="my-6">
          <p className="font-arabic text-xl md:text-2xl" style={{ color: '#e8c97e' }}>
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
          <p className="mt-2 text-sm tracking-widest italic" style={{ color: 'rgba(201,164,92,0.7)' }}>
            In the name of Allah, the Most Beneficent and Merciful
          </p>
        </motion.div>

        <motion.div variants={item}>
          <OrnamentSVG />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-8 text-lg md:text-xl tracking-wide"
          style={{ color: 'rgba(245,232,196,0.85)', fontFamily: 'Cormorant Garamond, serif' }}
        >
          You are cordially invited to the
        </motion.p>
        <motion.p
          variants={item}
          className="text-2xl md:text-3xl font-display tracking-widest mt-1"
          style={{ color: '#c9a45c' }}
        >
          NIKAH CEREMONY
        </motion.p>

        <motion.p variants={item} className="mt-4 text-base" style={{ color: 'rgba(245,232,196,0.7)' }}>
          celebrating the union between the
        </motion.p>

        <motion.div variants={item} className="mt-10 space-y-1">
          <p className="font-script text-4xl md:text-5xl  gold-shimmer" style={{ lineHeight: 1.2 }}>
            Shahira Muhammed
          </p>
          <p className="text-sm tracking-widest" style={{ color: 'rgba(201,164,92,0.7)' }}>
            D/O Late Muhammed Umer AP
          </p>
        </motion.div>

        <motion.div variants={item} className="my-6">
          <div className="flex items-center justify-center gap-4">
            <div className="gold-line flex-1" />
            <span className="font-script text-4xl" style={{ color: '#c9a45c' }}>&amp;</span>
            <div className="gold-line flex-1" />
          </div>
        </motion.div>

        <motion.div variants={item} className="space-y-1">
          <p className="font-script text-4xl md:text-5xl  gold-shimmer" style={{ lineHeight: 1.2 }}>
            Shafeeq Siddiq
          </p>
          <p className="text-sm tracking-widest" style={{ color: 'rgba(201,164,92,0.7)' }}>
            S/O Siddiq AP
          </p>
        </motion.div>

        {/* <motion.div variants={item} className="mt-10 flex justify-center gap-2">
          <StarSVG /><StarSVG /><StarSVG />
        </motion.div>

        <motion.a
          variants={item}
          href="#details"
          className="inline-block mt-8 px-10 py-3 text-sm tracking-[0.3em] uppercase"
          style={{
            border: '1px solid rgba(201,164,92,0.6)',
            color: '#c9a45c',
            fontFamily: 'Cinzel, serif',
            transition: 'all 0.3s',
          }}
          whileHover={{ backgroundColor: 'rgba(201,164,92,0.1)', scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Details
        </motion.a> */}

        {/* Scroll indicator */}
        <motion.div
          variants={item}
          className="mt-12 flex flex-col items-center gap-2 opacity-60"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, rgba(201,164,92,0), rgba(201,164,92,0.8))' }} />
          <p className="text-xs tracking-widest" style={{ color: '#c9a45c', fontFamily: 'Cinzel, serif' }}>SCROLL</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
