import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLDivElement>(null)
  const diamondRef = useRef<HTMLDivElement>(null)
  const floatingRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const quote = quoteRef.current
    const diamond = diamondRef.current
    const floating = floatingRef.current
    const stats = statsRef.current
    if (!section || !quote || !diamond || !floating || !stats) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        end: 'top 10%',
        scrub: 0.5,
      },
    })

    tl.fromTo(quote, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.3 }, 0)
    tl.fromTo(diamond, { opacity: 0, rotation: 0, scale: 0.8 }, { opacity: 1, rotation: 45, scale: 1, duration: 0.3 }, 0.2)
    tl.fromTo(floating, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.2 }, 0.4)
    tl.fromTo(stats.querySelectorAll('.stat-item'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.2 }, 0.5)

    return () => {
      tl.kill()
    }
  }, [])

  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '30+', label: 'Happy Clients' },
    { value: '100%', label: 'Commitment' },
  ]

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative min-h-screen bg-off-white overflow-hidden"
    >
      <div className="absolute inset-0 z-[1]">
        <img
          src="/images/bg-watercolor-tree.jpg"
          alt="Watercolor tree"
          className="absolute right-0 top-0 w-[60%] h-full object-cover"
          style={{ opacity: 0.7 }}
        />
        <div
          className="absolute left-0 top-0 w-[20%] h-full"
          style={{
            background: 'linear-gradient(to right, rgba(74, 124, 74, 0.3), transparent)',
          }}
        />
      </div>

      <div className="relative z-[10] flex flex-col items-center justify-center min-h-screen px-6 py-32">
        <div ref={quoteRef} className="text-center mb-16">
          <p className="text-[11px] font-mono-data text-steel-grey uppercase tracking-[0.2em] mb-6">
            My Philosophy
          </p>
          <h2 className="text-section font-display text-obsidian max-w-3xl mx-auto leading-tight">
            To master the sword is to master the self...
          </h2>
        </div>

        <div ref={diamondRef} className="relative w-32 h-32 mb-16">
          <div
            className="w-full h-full overflow-hidden shadow-2xl"
            style={{ transform: 'rotate(45deg)' }}
          >
            <img
              src="/images/sword-steel.png"
              alt="Tsuba"
              className="w-[150%] h-[150%] object-cover absolute top-1/2 left-1/2"
              style={{
                transform: 'translate(-50%, -50%) rotate(-45deg)',
              }}
            />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-crimson rotate-45 shadow-lg" />
        </div>

        <div ref={floatingRef} className="text-center mb-20">
          <p className="text-xl md:text-2xl text-obsidian/70 font-light italic max-w-xl mx-auto">
            To master the String is to master the code.
          </p>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl w-full">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item text-center">
              <p className="text-3xl md:text-4xl font-display text-obsidian mb-1">
                {stat.value}
              </p>
              <p className="text-[11px] font-mono-data text-steel-grey uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
