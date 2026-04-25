import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    title: 'Clean Code',
    description: 'Readable, maintainable, and well-documented code that stands the test of time.',
    position: 'left',
  },
  {
    title: 'Performance First',
    description: 'Every millisecond matters. Optimized for speed and efficiency from day one.',
    position: 'right',
  },
  {
    title: 'User Centered',
    description: 'Design and build with the end user in mind. Intuitive experiences that delight.',
    position: 'left',
  },
  {
    title: 'Continuous Learning',
    description: 'Always evolving. Staying ahead with the latest technologies and best practices.',
    position: 'right',
  },
  {
    title: 'Attention to Detail',
    description: 'Pixel-perfect implementation. Every animation, every transition, every interaction crafted with care.',
    position: 'center',
  },
]

export default function Principles() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const linesRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const featuresEl = featuresRef.current
    const lines = linesRef.current
    if (!section || !title || !featuresEl || !lines) return

    gsap.fromTo(
      title,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    const featureItems = featuresEl.querySelectorAll('.principle-item')
    gsap.fromTo(
      featureItems,
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    const linePaths = lines.querySelectorAll('line')
    gsap.fromTo(
      linePaths,
      { opacity: 0, strokeDashoffset: 200 },
      {
        opacity: 0.4,
        strokeDashoffset: 0,
        stagger: 0.1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 50%',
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

  return (
    <section
      ref={sectionRef}
      id="principles"
      className="relative py-32 bg-off-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <h2
          ref={titleRef}
          className="text-section font-display text-obsidian text-center mb-24"
        >
          Working Principles
        </h2>

        <div ref={featuresRef} className="relative">
          <svg
            ref={linesRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <line
              x1="20%"
              y1="15%"
              x2="80%"
              y2="35%"
              stroke="#8A8A8E"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="80%"
              y1="35%"
              x2="20%"
              y2="55%"
              stroke="#8A8A8E"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="20%"
              y1="55%"
              x2="80%"
              y2="75%"
              stroke="#8A8A8E"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="80%"
              y1="75%"
              x2="50%"
              y2="90%"
              stroke="#8A8A8E"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16 relative z-10">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`principle-item ${
                  feature.position === 'center'
                    ? 'md:col-span-2 md:max-w-md md:mx-auto text-center'
                    : feature.position === 'right'
                    ? 'md:text-right'
                    : ''
                }`}
              >
                <div className={`flex items-center gap-3 mb-3 ${feature.position === 'right' ? 'md:flex-row-reverse' : ''}`}>
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === 0 ? 'bg-crimson scale-125' : 'bg-obsidian/30'
                    }`}
                  />
                  <h3 className="text-lg font-medium text-obsidian">
                    {feature.title}
                  </h3>
                </div>
                <p className={`text-[13px] text-steel-grey leading-relaxed ${feature.position === 'right' ? 'md:pr-5' : 'pl-5'}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-crimson rounded-full animate-pulse-slow shadow-glow" />
        </div>
      </div>
    </section>
  )
}
