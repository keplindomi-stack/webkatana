import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MapPin, Send, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const form = formRef.current
    const info = infoRef.current
    if (!section || !form || !info) return

    gsap.fromTo(
      info,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    gsap.fromTo(
      form,
      { opacity: 0, x: 40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.15,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 bg-off-white px-6 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-[11px] font-mono-data text-steel-grey uppercase tracking-[0.2em] mb-4">
            Get In Touch
          </p>
          <h2 className="text-section font-display text-obsidian mb-6">
            Let's Create Together
          </h2>
          <p className="text-[14px] text-steel-grey max-w-lg leading-relaxed">
            Have a project in mind? Let's discuss how we can bring your vision
            to life with precision and mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div ref={infoRef}>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-obsidian flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-crimson" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-obsidian mb-1">Email</h3>
                  <a
                    href="mailto:hello@kelv.dev"
                    className="text-[13px] text-steel-grey hover:text-crimson transition-colors"
                  >
                    hello@kelv.dev
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-obsidian flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-crimson" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-obsidian mb-1">Location</h3>
                  <p className="text-[13px] text-steel-grey">
                    Jakarta, Indonesia
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-obsidian/10">
                <h3 className="text-sm font-medium text-obsidian mb-4">
                  Social Links
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['GitHub', 'LinkedIn', 'Twitter', 'Dribbble'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="group flex items-center gap-1 px-3 py-1.5 rounded-md bg-obsidian/5 text-[12px] text-obsidian hover:bg-obsidian hover:text-off-white transition-all"
                    >
                      {social}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-mono-data text-steel-grey uppercase tracking-wider mb-2">
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-obsidian/5 border border-obsidian/10 text-obsidian text-[13px] placeholder:text-steel-grey/50 focus:outline-none focus:border-crimson/50 transition-colors"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono-data text-steel-grey uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-obsidian/5 border border-obsidian/10 text-obsidian text-[13px] placeholder:text-steel-grey/50 focus:outline-none focus:border-crimson/50 transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono-data text-steel-grey uppercase tracking-wider mb-2">
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-obsidian/5 border border-obsidian/10 text-obsidian text-[13px] placeholder:text-steel-grey/50 focus:outline-none focus:border-crimson/50 transition-colors resize-none"
                placeholder="Tell me about your project..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitted}
              className={`w-full py-3 rounded-lg text-[13px] font-medium transition-all flex items-center justify-center gap-2 ${
                submitted
                  ? 'bg-green-600 text-white'
                  : 'bg-obsidian text-off-white hover:bg-crimson'
              }`}
            >
              {submitted ? (
                <>Message Sent!</>
              ) : (
                <>
                  Send Message
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
