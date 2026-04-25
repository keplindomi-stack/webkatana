import { useState, useEffect } from 'react'
import { ArrowUpRight, ShoppingBag } from 'lucide-react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Transformation', href: '#transformation' },
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Skills', href: '#capabilities' },
    { label: 'Principles', href: '#principles' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'bg-obsidian/80 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 lg:px-10 py-4">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-3 group"
            >
              <div className="flex flex-col gap-[5px]">
                <span className="block w-5 h-[1.5px] bg-off-white transition-all group-hover:w-4" />
                <span className="block w-5 h-[1.5px] bg-off-white" />
                <span className="block w-5 h-[1.5px] bg-off-white transition-all group-hover:w-3" />
              </div>
              <span className="text-[11px] font-medium tracking-[0.05em] text-off-white/80 uppercase">
                Menu
              </span>
            </button>
            <span className="font-mono-data text-[11px] text-steel-grey hidden sm:block">
              36°C
            </span>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2">
            <div className="w-8 h-8 rounded-full border border-off-white/30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full border border-crimson/60" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-off-white/20 text-[11px] font-medium tracking-[0.05em] uppercase text-off-white/80 hover:border-crimson/50 hover:text-crimson transition-all"
            >
              Hire Me
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <div className="w-6 h-6 rotate-45 border border-off-white/40 hidden sm:block" />
            <button className="relative">
              <ShoppingBag className="w-4 h-4 text-off-white/80" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[99] bg-obsidian/95 backdrop-blur-xl transition-all duration-700 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-6">
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-4xl md:text-6xl font-display text-off-white/60 hover:text-crimson transition-colors"
              style={{
                transitionDelay: menuOpen ? `${i * 50}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s ease',
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
          style={{
            opacity: menuOpen ? 1 : 0,
            transition: 'opacity 0.5s ease 0.4s',
          }}
        >
          <p className="text-[11px] font-mono-data text-steel-grey">
            Kelv — Full Stack Developer
          </p>
        </div>
      </div>
    </>
  )
}
