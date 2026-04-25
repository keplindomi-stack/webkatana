import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const emblemRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const emblem = emblemRef.current
    const text = textRef.current
    if (!section || !emblem || !text) return

    gsap.fromTo(
      emblem,
      { opacity: 0, scale: 0.8, rotation: -10 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    gsap.fromTo(
      text,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === section) st.kill()
      })
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-off-white overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div ref={emblemRef} className="flex justify-center mb-12">
          <div className="relative w-28 h-28 group cursor-pointer" onClick={scrollToTop}>
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                d="M50 5 L60 35 L95 35 L68 55 L78 90 L50 70 L22 90 L32 55 L5 35 L40 35 Z"
                fill="#E0311D"
                opacity="0.9"
                className="transition-all duration-500 group-hover:opacity-100"
              />
              <circle cx="50" cy="50" r="15" fill="none" stroke="#E0311D" strokeWidth="2" />
              <circle cx="50" cy="50" r="8" fill="#E0311D" opacity="0.6" />
            </svg>
          </div>
        </div>

        <div ref={textRef}>
          <p className="text-xl md:text-2xl text-obsidian/80 font-light leading-relaxed mb-4 max-w-2xl mx-auto">
            Crafting digital experiences with precision and passion.
          </p>
          <p className="text-lg text-obsidian/60 mb-12">
            Every pixel, every line, every interaction matters.
          </p>

          <p className="text-section font-display text-obsidian mb-4">
            Code With Clarity
          </p>

          <p className="text-[13px] text-steel-grey max-w-md mx-auto mb-10 leading-relaxed">
            Build custom solutions, command advanced flows without losing control.
            Let's create something extraordinary together.
          </p>

          <div className="flex items-center justify-center gap-6 mb-16">
            <a
              href="#portfolio"
              className="px-6 py-3 bg-obsidian text-off-white text-[12px] font-medium rounded-lg hover:bg-crimson transition-all"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-obsidian/20 text-obsidian text-[12px] font-medium rounded-lg hover:border-crimson hover:text-crimson transition-all"
            >
              Get In Touch
            </a>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-obsidian/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-lg font-display text-obsidian">Kelv</p>
              <p className="text-[11px] font-mono-data text-steel-grey">
                Full Stack Developer
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a href="#home" className="text-[11px] text-steel-grey hover:text-obsidian transition-colors">
                Home
              </a>
              <a href="#portfolio" className="text-[11px] text-steel-grey hover:text-obsidian transition-colors">
                Projects
              </a>
              <a href="#capabilities" className="text-[11px] text-steel-grey hover:text-obsidian transition-colors">
                Skills
              </a>
              <a href="#contact" className="text-[11px] text-steel-grey hover:text-obsidian transition-colors">
                Contact
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-obsidian flex items-center justify-center hover:bg-crimson transition-colors group"
            >
              <ArrowUp className="w-4 h-4 text-off-white group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[11px] font-mono-data text-steel-grey">
              Built with React + GSAP + Tailwind
            </p>
            <p className="text-[11px] text-steel-grey">
              © 2025 Kelv. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
