import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Transformation() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const clipRef = useRef<HTMLDivElement>(null)
  const swordContainerRef = useRef<HTMLDivElement>(null)
  const textRefs = useRef<HTMLDivElement[]>([])
  const ukiyoRef = useRef<HTMLDivElement>(null)
  const charRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [textIndex, setTextIndex] = useState(0)

  const texts = ['Concentrate', 'Keep Scrolling', 'The Spirit Awakens!']

  useEffect(() => {
    const section = sectionRef.current
    const visual = visualRef.current
    const clip = clipRef.current
    const swordContainer = swordContainerRef.current
    const ukiyo = ukiyoRef.current
    const charPortrait = charRef.current
    const dialog = dialogRef.current
    const progress = progressRef.current
    if (!section || !visual || !clip || !swordContainer || !ukiyo || !charPortrait || !dialog || !progress) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress
          progress.style.width = `${p * 100}%`
          if (p < 0.25) setTextIndex(0)
          else if (p < 0.55) setTextIndex(1)
          else setTextIndex(2)
        },
      },
    })

    tl.fromTo(
      clip,
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 0.35, ease: 'none' },
      0
    )

    tl.to(
      swordContainer,
      { rotationZ: -8, scale: 1.12, y: -20, duration: 0.5, ease: 'none' },
      0.1
    )

    tl.fromTo(
      ukiyo,
      { opacity: 0, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 0.35, ease: 'none' },
      0.35
    )

    tl.fromTo(
      charPortrait,
      { opacity: 0, y: 60, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: 'none' },
      0.5
    )

    tl.fromTo(
      dialog,
      { opacity: 0, y: 30, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'none' },
      0.65
    )

    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      pin: visual,
    })

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === section) st.kill()
      })
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio, 2)
    const w = canvas.offsetWidth
    const h = canvas.offsetHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      life: number
      maxLife: number
      size: number
      trail: { x: number; y: number }[]
    }

    const particles: Particle[] = []
    const maxParticles = 120

    function spawnParticle() {
      if (particles.length >= maxParticles) return
      const y = h * 0.25 + Math.random() * h * 0.45
      const trail = []
      for (let i = 0; i < 5; i++) {
        trail.push({ x: w * 0.1 + Math.random() * w * 0.8, y })
      }
      particles.push({
        x: w * 0.1 + Math.random() * w * 0.8,
        y,
        vx: (Math.random() - 0.3) * 2.5,
        vy: -Math.random() * 2.5 - 0.5,
        life: 1,
        maxLife: 80 + Math.random() * 80,
        size: 1 + Math.random() * 4,
        trail,
      })
    }

    let frameCount = 0
    let animId: number

    function animate() {
      ctx!.clearRect(0, 0, w, h)
      frameCount++

      if (frameCount % 2 === 0) spawnParticle()

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy -= 0.025
        p.life -= 1 / p.maxLife

        p.trail.push({ x: p.x, y: p.y })
        if (p.trail.length > 5) p.trail.shift()

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        const alpha = p.life * 0.9

        for (let t = 0; t < p.trail.length - 1; t++) {
          const tAlpha = alpha * (t / p.trail.length) * 0.5
          const tSize = p.size * (t / p.trail.length)
          const gradient = ctx!.createRadialGradient(
            p.trail[t].x, p.trail[t].y, 0,
            p.trail[t].x, p.trail[t].y, tSize * 2
          )
          gradient.addColorStop(0, `rgba(224, 49, 29, ${tAlpha})`)
          gradient.addColorStop(1, `rgba(224, 49, 29, 0)`)
          ctx!.beginPath()
          ctx!.arc(p.trail[t].x, p.trail[t].y, tSize * 2, 0, Math.PI * 2)
          ctx!.fillStyle = gradient
          ctx!.fill()
        }

        const gradient = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        gradient.addColorStop(0, `rgba(255, 100, 50, ${alpha})`)
        gradient.addColorStop(0.3, `rgba(224, 49, 29, ${alpha * 0.8})`)
        gradient.addColorStop(0.7, `rgba(139, 26, 26, ${alpha * 0.4})`)
        gradient.addColorStop(1, `rgba(224, 49, 29, 0)`)

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx!.fillStyle = gradient
        ctx!.fill()

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(255, 200, 150, ${alpha * 0.8})`
        ctx!.fill()
      }

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <section ref={sectionRef} id="transformation" className="relative" style={{ height: '300vh' }}>
      <div
        ref={progressRef}
        className="fixed top-0 left-0 h-[2px] bg-crimson z-[200]"
        style={{ width: '0%' }}
      />

      <div ref={visualRef} className="w-full h-screen relative overflow-hidden bg-obsidian">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-[10] pointer-events-none"
        />

        <div
          ref={ukiyoRef}
          className="absolute inset-0 z-[1] opacity-0"
        >
          <img
            src="/images/ukiyo-e-bg.jpg"
            alt="Ukiyo-e background"
            className="w-full h-full object-cover"
            style={{ opacity: 0.7 }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian/80" />
        </div>

        <div
          ref={swordContainerRef}
          className="absolute inset-0 flex items-center justify-center z-[5]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative w-[80vw] max-w-[1200px]">
            <img
              src="/images/sword-steel.png"
              alt="Katana"
              className="w-full h-auto object-contain"
            />
            <div
              ref={clipRef}
              className="absolute inset-0"
              style={{ clipPath: 'inset(0 100% 0 0)' }}
            >
              <img
                src="/images/sword-crimson.png"
                alt="Katana Crimson"
                className="w-full h-auto object-contain"
                style={{
                  transform: 'scaleX(-1)',
                  filter: 'contrast(1.2) brightness(0.9) drop-shadow(0 0 50px rgba(224, 49, 29, 0.9))',
                }}
              />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-[15] pointer-events-none">
          {texts.map((text, i) => (
            <div
              key={text}
              ref={(el) => {
                if (el) textRefs.current[i] = el
              }}
              className={`absolute transition-all duration-700 ${
                textIndex === i
                  ? 'opacity-100 blur-0 scale-100'
                  : 'opacity-0 blur-[8px] scale-95'
              }`}
            >
              <h2
                className={`text-section font-display text-off-white text-center ${
                  i === 2 ? 'glow-text-red' : ''
                }`}
              >
                {text}
              </h2>
            </div>
          ))}
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-[20] flex flex-col items-center gap-4">
          <div
            ref={charRef}
            className="w-20 h-20 rounded-full overflow-hidden border-2 border-crimson/50 opacity-0 shadow-glow"
          >
            <img
              src="/images/character-portrait.png"
              alt="Master"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            ref={dialogRef}
            className="glass-panel rounded-lg px-6 py-4 opacity-0 max-w-xs"
          >
            <p className="text-[14px] text-off-white/90 text-center font-light italic">
              Ah, you've finally awakened...
            </p>
            <p className="text-[11px] text-steel-grey text-center mt-2">
              The journey begins
            </p>
          </div>
        </div>

        <button className="absolute bottom-8 right-8 z-[20] text-[11px] font-mono-data text-steel-grey hover:text-off-white transition-colors uppercase tracking-widest">
          Skip
        </button>
      </div>
    </section>
  )
}
