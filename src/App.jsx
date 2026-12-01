import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Orbit Analytics',
    category: 'Product Design · Development',
    year: '2026',
    description: 'A data workspace that turns complex performance metrics into clear, actionable decisions.',
    accent: 'bg-[#d7e5dc]',
  },
  {
    number: '02',
    title: 'Forma Studio',
    category: 'Branding · Web Experience',
    year: '2025',
    description: 'A tactile digital identity and portfolio for an independent architecture studio.',
    accent: 'bg-[#ead8c5]',
  },
  {
    number: '03',
    title: 'Goodday',
    category: 'Mobile App · UX/UI',
    year: '2025',
    description: 'A thoughtful wellness app focused on building small, sustainable habits.',
    accent: 'bg-[#d9dcef]',
  },
]

const skills = ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Figma', 'Framer', 'Node.js', 'Design Systems']

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#171717]">
      <header className="fixed inset-x-0 top-0 z-50 px-5 sm:px-8 lg:px-12">
        <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between border-b border-black/10">
          <a href="#top" className="text-lg font-bold tracking-tight" onClick={closeMenu}>A/M.</a>
          <div className="hidden items-center gap-8 md:flex">
            <a className="text-sm hover:text-[#ff5c35]" href="#work">Work</a>
            <a className="text-sm hover:text-[#ff5c35]" href="#about">About</a>
            <a className="text-sm hover:text-[#ff5c35]" href="#contact">Contact</a>
          </div>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-black/15 md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center bg-[#f5f3ee] px-8">
          <a className="py-3 text-5xl font-semibold" href="#work" onClick={closeMenu}>Work</a>
          <a className="py-3 text-5xl font-semibold" href="#about" onClick={closeMenu}>About</a>
          <a className="py-3 text-5xl font-semibold" href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      )}

      <main id="top">
        <section className="mx-auto flex min-h-[760px] max-w-[1400px] flex-col justify-end px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <div className="animate-rise">
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
              <span className="h-2 w-2 rounded-full bg-[#ff5c35]" />
              Available for freelance
            </p>
            <h1 className="max-w-[1100px] text-[clamp(4rem,10vw,9rem)] font-semibold leading-[0.82] tracking-[-0.075em]">
              Alex Morgan
            </h1>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-lg leading-relaxed text-black/65 sm:text-xl">
                Product designer and frontend developer crafting memorable digital experiences.
              </p>
              <a href="#work" className="group flex items-center gap-2 border-b border-black pb-1 text-sm font-semibold">
                Explore my work <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={16} />
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="bg-[#171717] py-20 text-[#f5f3ee] sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="mb-12 flex items-end justify-between border-b border-white/15 pb-6">
              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">Selected work</h2>
              <span className="hidden text-sm text-white/50 sm:block">2025 — 2026</span>
            </div>

            <div>
              {projects.map((project) => (
                <article key={project.number} className="group grid gap-5 border-b border-white/15 py-8 md:grid-cols-[80px_1fr_1fr_70px] md:items-center">
                  <span className="text-sm text-white/40">{project.number}</span>
                  <div className={`relative hidden aspect-[4/3] max-w-[180px] overflow-hidden rounded-sm ${project.accent} md:block`}>
                    <div className="absolute left-[18%] top-[16%] h-[68%] w-[64%] rotate-[-5deg] rounded-md bg-black/10 shadow-xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{project.title}</h3>
                    <p className="mt-2 text-sm text-white/50">{project.category}</p>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">{project.description}</p>
                  </div>
                  <div className="flex items-center justify-between md:block">
                    <span className="text-sm text-white/40">{project.year}</span>
                    <ArrowUpRight className="mt-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={20} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">About me</p>
            <div>
              <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
                I combine strategy, design, and code to make digital products feel simple and human.
              </h2>
              <div className="mt-12 grid gap-10 border-t border-black/10 pt-8 sm:grid-cols-2">
                <p className="leading-relaxed text-black/65">
                  Based in Portland, I work with founders and creative teams to turn early ideas into polished, useful products. My approach is collaborative, curious, and grounded in real user needs.
                </p>
                <div>
                  <p className="mb-4 text-sm font-semibold">Core capabilities</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-black/15 px-3 py-2 text-sm">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto px-5 pb-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1400px] rounded-t-[2rem] bg-[#ff5c35] px-6 py-16 text-[#171717] sm:px-10 sm:py-20">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]">Start a conversation</p>
            <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="max-w-4xl text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.85] tracking-[-0.07em]">
                Let’s work together.
              </h2>
              <a
                href="mailto:hello@example.com"
                className="grid h-32 w-32 shrink-0 place-items-center rounded-full bg-[#171717] text-center text-sm font-semibold text-white transition-transform hover:rotate-6 hover:scale-105"
              >
                Say hello <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#171717] px-5 py-8 text-[#f5f3ee] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Alex Morgan</p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="GitHub" className="hover:text-white"><Github size={18} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={18} /></a>
            <a href="mailto:hello@example.com" aria-label="Email" className="hover:text-white"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
