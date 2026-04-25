import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15
        if (next >= 100) {
          clearInterval(interval)
          return 100
        }
        return next
      })
    }, 150)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const tl = gsap.timeline()
      tl.to(progressRef.current, {
        scaleX: 1,
        duration: 0.3,
        ease: 'power2.out',
      })
      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: 'power2.in',
      }, '-=0.1')
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete,
      })
    }
  }, [progress, onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] bg-obsidian flex flex-col items-center justify-center"
    >
      <div ref={textRef} className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-8">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-spin" style={{ animationDuration: '3s' }}>
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#1A1A1A"
              strokeWidth="2"
            />
            <path
              d="M50 5 L60 35 L95 35 L68 55 L78 90 L50 70 L22 90 L32 55 L5 35 L40 35 Z"
              fill="#E0311D"
              opacity="0.9"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-display text-off-white mb-2">
          StringTune
        </h2>
        <p className="text-[11px] font-mono-data text-steel-grey uppercase tracking-[0.2em]">
          Initializing...
        </p>
      </div>

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48">
        <div className="h-[2px] bg-charcoal rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-crimson rounded-full origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <p className="text-center text-[10px] font-mono-data text-steel-grey mt-2">
          {Math.floor(progress)}%
        </p>
      </div>
    </div>
  )
}
