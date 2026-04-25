import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { useLenis } from './hooks/useLenis'
import LoadingScreen from './sections/LoadingScreen'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Transformation from './sections/Transformation'
import Philosophy from './sections/Philosophy'
import Capabilities from './sections/Capabilities'
import Principles from './sections/Principles'
import Footer from './sections/Footer'

const Portfolio = lazy(() => import('./sections/Portfolio'))
const Contact = lazy(() => import('./sections/Contact'))

export default function App() {
  useLenis()
  const [loaded, setLoaded] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!loaded) return
    const cursor = cursorRef.current
    if (!cursor) return

    const isTouchDevice = 'ontouchstart' in window
    if (isTouchDevice) {
      cursor.style.display = 'none'
      return
    }

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.bento-card') ||
        target.closest('.project-card') ||
        target.closest('.sword-container')
      ) {
        cursor.classList.add('expanded')
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.bento-card') ||
        target.closest('.project-card') ||
        target.closest('.sword-container')
      ) {
        cursor.classList.remove('expanded')
      }
    }

    let rafId: number

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.12
      cursorY += (mouseY - cursorY) * 0.12
      cursor.style.left = `${cursorX}px`
      cursor.style.top = `${cursorY}px`
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      cancelAnimationFrame(rafId)
    }
  }, [loaded])

  return (
    <div className="relative bg-obsidian min-h-screen">
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <div ref={cursorRef} className="custom-cursor" />
      <Navigation />
      <main>
        <Hero />
        <Transformation />
        <Philosophy />
        <Suspense fallback={<div className="h-96 bg-obsidian" />}>
          <Portfolio />
        </Suspense>
        <Capabilities />
        <Principles />
        <Suspense fallback={<div className="h-96 bg-off-white" />}>
          <Contact />
        </Suspense>
        <Footer />
      </main>
    </div>
  )
}
