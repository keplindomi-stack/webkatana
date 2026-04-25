import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, Palette, Zap, Globe, Database, Layers } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const cards = [
  {
    id: 'performance',
    title: 'Performance Supervision',
    description: 'Optimizing applications for maximum speed and efficiency.',
    image: '/images/red-portrait.jpg',
    japanese: 'フィドル',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 'scroll-container',
    title: 'Frontend Architecture',
    description: 'Building scalable component systems with modern frameworks.',
    icon: Code2,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'progress-easing',
    title: 'Animation & Motion',
    description: 'Crafting smooth, meaningful interactions.',
    span: 'col-span-1 row-span-1',
    chart: true,
  },
  {
    id: 'kerning',
    title: 'UI/UX Design',
    description: 'Creating intuitive and beautiful interfaces.',
    icon: Palette,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'control-progress',
    title: 'Full Stack Development',
    description:
      'From database to deployment. End-to-end application development with modern technologies.',
    span: 'col-span-1 row-span-2',
    featured: true,
  },
  {
    id: 'cursor',
    title: 'Real-time Systems',
    description: 'Websockets, live data, and interactive experiences.',
    icon: Zap,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'sticky',
    title: 'Global Deployment',
    description: 'Edge-deployed, worldwide accessible applications.',
    icon: Globe,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'database',
    title: 'Database Design',
    description: 'Efficient data modeling and query optimization.',
    icon: Database,
    span: 'col-span-2 row-span-1',
  },
  {
    id: 'system',
    title: 'System Architecture',
    description: 'Designing robust, scalable infrastructure.',
    icon: Layers,
    span: 'col-span-1 row-span-1',
  },
]

export default function Capabilities() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const grid = gridRef.current
    if (!section || !grid) return

    const cardElements = grid.querySelectorAll('.bento-card')

    gsap.fromTo(
      cardElements,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.06,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 25%',
          scrub: 0.5,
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
      id="capabilities"
      className="relative py-32 bg-obsidian px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[11px] font-mono-data text-steel-grey uppercase tracking-[0.2em] mb-4">
            What I Do
          </p>
          <h2 className="text-section font-display text-off-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-[14px] text-steel-grey max-w-lg leading-relaxed">
            A versatile skill set honed through years of building production-ready
            applications across various domains.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px]"
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className={`bento-card card-border rounded-xl overflow-hidden relative group ${card.span}`}
            >
              {card.image && (
                <div className="absolute inset-0">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent" />
                </div>
              )}

              {card.featured && (
                <div className="absolute inset-0 bg-gradient-to-br from-deep-crimson to-crimson transition-all duration-500 group-hover:from-crimson group-hover:to-deep-crimson" />
              )}

              <div className="relative z-10 p-5 h-full flex flex-col">
                {card.japanese && (
                  <span className="absolute top-4 right-4 text-[11px] font-mono-data text-off-white/50">
                    {card.japanese}
                  </span>
                )}

                <h3
                  className={`text-[14px] font-medium mb-2 ${
                    card.featured
                      ? 'text-off-white text-lg'
                      : 'text-off-white'
                  }`}
                >
                  {card.title}
                </h3>

                {card.description && (
                  <p
                    className={`text-[12px] leading-relaxed ${
                      card.featured
                        ? 'text-off-white/80'
                        : 'text-steel-grey'
                    }`}
                  >
                    {card.description}
                  </p>
                )}

                {card.chart && (
                  <div className="mt-auto">
                    <svg
                      viewBox="0 0 200 60"
                      className="w-full h-12"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,60 Q50,60 80,40 T140,20 T200,5"
                        fill="none"
                        stroke="#E0311D"
                        strokeWidth="2"
                      />
                      <circle cx="200" cy="5" r="3" fill="#E0311D" />
                    </svg>
                  </div>
                )}

                {card.icon && (
                  <div className="mt-auto">
                    <card.icon className="w-5 h-5 text-crimson" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}