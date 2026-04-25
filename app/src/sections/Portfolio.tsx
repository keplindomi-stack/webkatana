import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, Github } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'Katana Commerce',
    category: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform built with React, Node.js, and PostgreSQL. Features real-time inventory, payment processing, and admin dashboard.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    image: '/images/sword-steel.png',
    link: '#',
    github: '#',
    color: '#E0311D',
  },
  {
    id: 2,
    title: 'Spirit Dashboard',
    category: 'Analytics Dashboard',
    description: 'Real-time analytics dashboard with data visualization, user behavior tracking, and automated reporting system.',
    tech: ['TypeScript', 'D3.js', 'Firebase', 'Tailwind'],
    image: '/images/ukiyo-e-bg.jpg',
    link: '#',
    github: '#',
    color: '#8B1A1A',
  },
  {
    id: 3,
    title: 'Zen Task Manager',
    category: 'Productivity App',
    description: 'Minimalist task management application with drag-and-drop interface, team collaboration, and progress tracking.',
    tech: ['Vue.js', 'Go', 'Redis', 'Docker'],
    image: '/images/bg-watercolor-tree.jpg',
    link: '#',
    github: '#',
    color: '#E0311D',
  },
  {
    id: 4,
    title: 'Akuma AI',
    category: 'AI Integration',
    description: 'AI-powered content generation tool with natural language processing, image generation, and automated workflows.',
    tech: ['Python', 'OpenAI', 'FastAPI', 'React'],
    image: '/images/red-portrait.jpg',
    link: '#',
    github: '#',
    color: '#8B1A1A',
  },
]

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const cards = cardsRef.current
    if (!section || !cards) return

    const cardElements = cards.querySelectorAll('.project-card')

    cardElements.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, rotateX: 10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger && (section as Node).contains(st.vars.trigger as Node)) {
          st.kill()
        }
      })
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative py-32 bg-obsidian px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <p className="text-[11px] font-mono-data text-steel-grey uppercase tracking-[0.2em] mb-4">
            Selected Works
          </p>
          <h2 className="text-section font-display text-off-white mb-6">
            Projects
          </h2>
          <p className="text-[14px] text-steel-grey max-w-lg leading-relaxed">
            A collection of projects that showcase my skills in building
            modern, performant web applications with attention to detail.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group relative rounded-xl overflow-hidden card-border bg-charcoal"
              style={{ perspective: '1000px' }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(to top, ${project.color}40, transparent)`,
                  }}
                />
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <a
                    href={project.github}
                    className="w-9 h-9 rounded-full bg-obsidian/80 backdrop-blur flex items-center justify-center hover:bg-crimson transition-colors"
                  >
                    <Github className="w-4 h-4 text-off-white" />
                  </a>
                  <a
                    href={project.link}
                    className="w-9 h-9 rounded-full bg-obsidian/80 backdrop-blur flex items-center justify-center hover:bg-crimson transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-off-white" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <span className="text-[11px] font-mono-data text-steel-grey uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-off-white mb-2 group-hover:text-crimson transition-colors">
                  {project.title}
                </h3>
                <p className="text-[13px] text-steel-grey leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-obsidian text-[10px] font-mono-data text-steel-grey border border-off-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
