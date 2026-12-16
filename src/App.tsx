// Page shell: header, the hero and the demo dialog they share
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Hero } from './components/hero/Hero'
import { Header } from './components/layout/Header'
import { DemoDialog } from './components/ui/DemoDialog'

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const openDemo = useCallback(() => setDemoOpen(true), [])
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  return (
    // LazyMotion + m.* load only the DOM animation features (~half the Framer Motion bundle).
    // reducedMotion="user": with prefers-reduced-motion, transforms are dropped and only fades remain.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Header onBookDemo={openDemo} />
        <main id="top">
          <Hero onBookDemo={openDemo} />
        </main>
        <DemoDialog open={demoOpen} onClose={closeDemo} />
      </MotionConfig>
    </LazyMotion>
  )
}
