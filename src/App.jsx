import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import LoadingScreen from './components/LoadingScreen'
import FloatingPetals from './components/FloatingPetals'
import HeroSection from './components/HeroSection'
import CoupleSection from './components/CoupleSection'
import CountdownSection from './components/CountdownSection'
import FooterSection from './components/FooterSection'
import './index.css'

export default function App() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="grain min-h-screen">
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>
      {!loading && (
        <>
          <FloatingPetals />
          <main>
            <HeroSection />
            <CoupleSection />
            <CountdownSection />
            <FooterSection />
          </main>
        </>
      )}
    </div>
  )
}
