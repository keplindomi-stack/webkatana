import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const swordRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const sword = swordRef.current
    const title = titleRef.current
    const card = cardRef.current
    if (!section || !sword || !title || !card) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        scrub: 0.8,
        pin: true,
      },
    })

    tl.to(sword, {
      rotationZ: -8,
      scale: 1.15,
      y: -30,
      duration: 1,
      ease: 'none',
    }, 0)

    tl.to(title.querySelectorAll('.hero-word'), {
      y: -120,
      opacity: 0,
      stagger: 0.08,
      duration: 0.4,
      ease: 'none',
    }, 0)

    tl.to(card, {
      y: 60,
      opacity: 0,
      duration: 0.3,
      ease: 'none',
    }, 0)

    tl.to(sword.querySelector('.sword-glow'), {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'none',
    }, 0.2)

    tl.to(sword.querySelector('.sword-glow img'), {
      filter: 'brightness(1.2) drop-shadow(0 0 60px rgba(224, 49, 29, 0.8))',
      duration: 0.4,
      ease: 'none',
    }, 0.4)

    return () => {
      tl.kill()
    }
  }, [])

  useEffect(() => {
    const tilt = tiltRef.current
    if (!tilt) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = tilt.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      gsap.to(tilt, {
        rotationY: x * 15,
        rotationX: -y * 15,
        duration: 0.5,
        ease: 'power2.out',
      })
    }

    const handleMouseLeave = () => {
      gsap.to(tilt, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
    }

    tilt.addEventListener('mousemove', handleMouseMove)
    tilt.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      tilt.removeEventListener('mousemove', handleMouseMove)
      tilt.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    const title = titleRef.current
    if (!title) return

    gsap.fromTo(
      title.querySelectorAll('.hero-word'),
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5,
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full h-screen bg-obsidian overflow-hidden"
    >
      <div className="absolute inset-0 z-[1] opacity-30">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(224, 49, 29, 0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      <div
        ref={swordRef}
        className="absolute inset-0 flex items-center justify-center z-[5]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          ref={tiltRef}
          className="relative w-[90vw] max-w-[1400px] cursor-pointer"
          style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
        >
          <img
            src="/images/sword-steel.png"
            alt="Katana"
            className="w-full h-auto object-contain relative z-[2]"
          />
          <div className="sword-glow absolute inset-0 z-[3] opacity-0 pointer-events-none scale-95">
            <img
              src="/images/sword-crimson.png"
              alt="Katana Crimson"
              className="w-full h-auto object-contain"
              style={{
                transform: 'scaleX(-1)',
                filter: 'contrast(1.2) brightness(0.8) drop-shadow(0 0 30px rgba(224, 49, 29, 0.6))',
              }}
            />
          </div>
        </div>
      </div>

      <div
        ref={titleRef}
        className="absolute inset-0 z-[5] pointer-events-none px-6 lg:px-16"
      >
        <div className="relative h-full">
          <h1 className="absolute top-[15%] left-0 text-hero font-display text-off-white leading-none">
            <span className="hero-word block" style={{ textShadow: '0 0 40px rgba(224, 49, 29, 0.3)' }}>
              Master
            </span>
          </h1>
          <h1 className="absolute top-[30%] left-[12%] text-hero font-display text-off-white leading-none">
            <span className="hero-word block">Your</span>
          </h1>
          <h1 className="absolute bottom-[18%] left-0 text-hero font-display leading-none">
            <span className="hero-word block text-gradient-red">Skills</span>
          </h1>
          <div className="absolute bottom-[10%] left-0">
            <p className="text-[11px] font-mono-data text-steel-grey tracking-widest uppercase">
              By Kelv
            </p>
            <p className="text-[10px] font-mono-data text-steel-grey/60 mt-1">
              Full Stack Developer
            </p>
          </div>
        </div>
      </div>

      <div
        ref={cardRef}
        className="absolute bottom-[12%] right-6 lg:right-16 z-[10] max-w-[340px]"
      >
        <div className="glass-panel rounded-lg p-5">
          <p className="text-[13px] text-off-white/80 leading-relaxed mb-4">
            Welcome to my realm. I craft digital experiences with precision and
            mastery. Every line of code is a strike, every animation a stance.
          </p>
          <button className="w-full py-2.5 bg-crimson text-off-white text-[12px] font-medium rounded-md hover:bg-deep-crimson transition-all hover:shadow-glow">
            Explore My Work
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[10] flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] font-mono-data text-steel-grey uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-steel-grey to-transparent" />
      </div>
    </section>
  )
}
