import React, { useEffect, useRef, useState } from 'react'
import './index.css'
import { TechStack } from './TechStack'
import config from '../portfolio.config.js'
import portfolioLight from './assets/portfolio.svg'
import portfolioDark from './assets/portfolio-dark.svg'

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Renders a stat number with an optional highlighted substring in accent color */
function StatNum({ num, highlight }) {
  if (!highlight || !num.includes(highlight)) return <>{num}</>
  const [before, after] = num.split(highlight)
  return <>{before}<span style={{ color: 'var(--accent)' }}>{highlight}</span>{after}</>
}

/** Renders the bio paragraph that may contain a {gpa} placeholder */
function BioParagraph({ text, gpa }) {
  if (!text.includes('{gpa}')) return <p className="muted mt-4">{text}</p>
  const [before, after] = text.split('{gpa}')
  return (
    <p className="muted mt-4">
      {before}<span style={{ color: 'var(--accent)', fontWeight: 600 }}>{gpa}</span>{after}
    </p>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav({ theme, onToggle }) {
  const { initials, logo } = config.name
  const { resumeUrl } = config.links
  return (
    <nav className="site-nav">
      <div className="portfolio-logo-wrapper">
        <img
          src={theme === 'dark' ? portfolioDark : portfolioLight}
          alt="Portfolio"
          className="portfolio-logo-svg"
        />
      </div>
      <div className="nav-center">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#stack">Stack</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={onToggle} className="theme-toggle" aria-label="Toggle theme">
          {theme === 'dark' ? (
            /* Sun icon */
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"/>
              <line x1="12" y1="2" x2="12" y2="4"/>
              <line x1="12" y1="20" x2="12" y2="22"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="2" y1="12" x2="4" y2="12"/>
              <line x1="20" y1="12" x2="22" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            /* Moon icon */
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>
        {resumeUrl && (
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="nav-resume-btn">
            Resume ↗
          </a>
        )}
      </div>
    </nav>
  )
}

function ScrollBar() { return <div className="scroll-bar" id="scroll-bar" /> }

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ onCTA }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })

  const { first, last } = config.name
  const { tagline, subtitle, availability } = config.hero
  const { github, linkedin, email } = config.links

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let dots = []
    let raf = null

    function build() {
      const dpr = Math.max(1, window.devicePixelRatio || 1)
      const width = Math.max(1, window.innerWidth)
      const height = Math.max(1, canvas.getBoundingClientRect().height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      canvas.style.left = '50%'
      canvas.style.transform = 'translateX(-50%)'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const spacing = 28
      dots = []
      for (let x = spacing / 2; x < width; x += spacing)
        for (let y = spacing / 2; y < height; y += spacing)
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
    }

    function frame() {
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      const mx = mouse.current.x
      const my = mouse.current.y
      const R = 85
      for (const d of dots) {
        const dx = d.x - mx, dy = d.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < R) {
          const force = ((R - dist) / R) * 3.5
          d.vx += (dx / (dist || 1)) * force
          d.vy += (dy / (dist || 1)) * force
        }
        d.vx += (d.ox - d.x) * 0.07; d.vy += (d.oy - d.y) * 0.07
        d.vx *= 0.8; d.vy *= 0.8
        d.x += d.vx; d.y += d.vy
        ctx.beginPath()
        ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'light'
          ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.14)'
        ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouse.current.x = e.clientX - rect.left
      mouse.current.y = e.clientY - rect.top
      document.body.classList.add('hero-cursor')
    }
    function onLeave() {
      mouse.current.x = -9999; mouse.current.y = -9999
      document.body.classList.remove('hero-cursor')
    }

    build(); frame()
    const container = containerRef.current || canvas
    container.addEventListener('mousemove', onMouseMove)
    container.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', build)
    return () => {
      cancelAnimationFrame(raf)
      container.removeEventListener('mousemove', onMouseMove)
      container.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', build)
      document.body.classList.remove('hero-cursor')
    }
  }, [])

  return (
    <section className="hero" id="hero" ref={containerRef}>
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-content flex flex-col items-center text-center">
        <div className="label-small">{tagline}</div>
        <h1 className="hero-title" style={{ fontSize: 'clamp(60px,9vw,96px)' }}>
          <div>{first}</div>
          <div><span className="name-accent">{last}.</span></div>
        </h1>
        <div className="hero-sub">{subtitle}</div>
        <div className="flex mt-8 gap-3">
          <button onClick={onCTA} className="btn btn-border">View work →</button>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
        </div>
        <div className="flex gap-2 mt-8 text-[11px] muted">
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <span className="muted">/</span>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <span className="muted">/</span>
          <a href={`mailto:${email}`}>Email</a>
        </div>
        <div style={{ position: 'absolute', right: 24, bottom: 24 }} className="text-[11px] dim flex items-center gap-2">
          <span style={{ width: 6, height: 6, background: 'var(--accent)', borderRadius: 999, display: 'inline-block', animation: 'pulse 1.6s infinite' }} />
          {availability}
        </div>
      </div>
    </section>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState('light')
  const [openWork, setOpenWork] = useState(null)

  const { about, projects, experience, contact, footer, links } = config

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const bar = document.getElementById('scroll-bar')
    function onScroll() {
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      if (bar) bar.style.width = Math.max(0, Math.min(1, pct)) * 100 + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
      }
    }, { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div>
      <Nav theme={theme} onToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />
      <ScrollBar />

      <main id="main" className="pt-16">
        <Hero onCTA={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })} />

        {/* ── About ── */}
        <section id="about" className="about-section">
          <div className="about-grid">
            <div className="about-left">
              <div className="label-small">— 01</div>
              <h2 style={{ fontFamily: 'Syne', fontSize: 48, fontWeight: 700 }}>About me.</h2>
              <div className="reveal">
                {about.bio.filter(Boolean).map((para, i) => (
                  <BioParagraph key={i} text={para} gpa={about.gpa} />
                ))}
              </div>
              <div className="reveal mt-8 flex gap-3 flex-wrap">
                <a href={links.github} target="_blank" rel="noreferrer" className="about-link">GitHub ↗</a>
                <a href={links.linkedin} target="_blank" rel="noreferrer" className="about-link">LinkedIn ↗</a>
                <a href={`mailto:${links.email}`} className="about-link accent-link">Email me ↗</a>
              </div>
            </div>
            <div className="about-right reveal">
              <div className="about-stat-grid">
                {about.stats.map((s, i) => (
                  <div key={i} className="about-stat">
                    <div className="about-stat-num"><StatNum num={s.num} highlight={s.highlight} /></div>
                    <div className="about-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="about-focus-list mt-6">
                {about.focusAreas.map((area, i) => (
                  <div key={i} className="about-focus-item">
                    <span className="about-focus-dot" />{area}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Stack ── */}
        <section id="stack" className="pt-12">
          <div className="label-small">— 02</div>
          <h2 style={{ fontFamily: 'Syne', fontSize: 48, fontWeight: 700 }}>Technologies.</h2>
          <div className="mt-8">
            <TechStack stack={config.stack} />
          </div>
        </section>

        {/* ── Work ── */}
        <section id="work" className="pt-12">
          <div className="work-header">
            <div>
              <div className="label-small">— 03</div>
              <h2 style={{ fontFamily: 'Syne', fontSize: 48, fontWeight: 700 }}>Selected work.</h2>
            </div>
            <div className="work-count muted">
              <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 32 }}>
                {String(projects.length).padStart(2, '0')}
              </span>
              <br /><span style={{ fontSize: 11 }}>projects</span>
            </div>
          </div>
          <div className="work-list mt-6">
            {projects.map((p, idx) => {
              const isOpen = openWork === idx
              return (
                <article key={idx} className={`work-row${isOpen ? ' work-row-open' : ''}`}>
                  <button
                    className="work-row-trigger"
                    onClick={() => setOpenWork(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="work-row-num">{String(idx + 1).padStart(2, '0')}</div>
                    <div className="work-row-body">
                      <div className="work-row-title" style={{ fontFamily: 'Syne' }}>{p.title}</div>
                      <div className="work-row-desc muted">{p.short}</div>
                    </div>
                    <div className="work-row-tags">
                      {p.tags.slice(0, 3).map((t, i) => <span key={i} className="work-tag">{t}</span>)}
                    </div>
                    <div className="work-row-links" onClick={e => e.stopPropagation()}>
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="work-row-link live">Live ↗</a>
                      )}
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" className="work-row-link">GitHub ↗</a>
                    </div>
                    <div className="work-row-chevron">{isOpen ? '−' : '+'}</div>
                  </button>
                  <div className="work-expand" style={{ maxHeight: isOpen ? '500px' : '0' }}>
                    <div className="work-expand-inner">
                      <div className="work-expand-meta">
                        <span className="work-expand-date">{p.date}</span>
                        <span className="work-expand-frontend">
                          <span style={{ color: 'var(--accent)' }}>⬡</span> Frontend — {p.frontend}
                        </span>
                      </div>
                      <p className="muted" style={{ fontSize: 13, lineHeight: 1.7, marginTop: 12 }}>{p.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.tags.map((t, i) => <span key={i} className="work-tag" style={{ fontSize: 11 }}>{t}</span>)}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ── Experience ── */}
        <section id="experience" className="pt-12">
          <div className="label-small">— 04</div>
          <h2 style={{ fontFamily: 'Syne', fontSize: 48, fontWeight: 700 }}>Experience.</h2>
          <div className="timeline mt-6">
            {experience.map((e, idx) => (
              <div key={idx} className="timeline-entry reveal" style={{ transitionDelay: `${idx * 120}ms` }}>
                <div style={{ display: 'flex', gap: 24 }}>
                  <div style={{ width: '30%' }}>
                    <div style={{ fontFamily: 'Syne', fontSize: 14, fontWeight: 600 }}>{e.company}</div>
                    <div className="muted">{e.role}</div>
                    <div className="dim text-[11px]">{e.date}</div>
                  </div>
                  <div style={{ width: '70%' }}>
                    {e.bullets.map((b, i) => <p key={i} className="muted">— {b}</p>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="pt-12 text-center">
          <div className="contact-hr" />
          <div className="label-small mt-6" style={{ display: 'inline-block' }}>— 05</div>
          <div className="contact-accent-line mt-6" />
          <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(48px,7vw,80px)', fontWeight: 800 }}>
            {contact.heading.split('\n').map((line, i, arr) => (
              <React.Fragment key={i}>{line}{i < arr.length - 1 && <br />}</React.Fragment>
            ))}
          </h2>
          <div className="muted mt-4">{contact.subtext}</div>
          <div className="mt-8">
            <a href={`mailto:${links.email}`} className="text-[18px]" style={{ fontFamily: 'DM Mono', color: 'var(--text)' }}>
              {links.email}
            </a>
          </div>
          <div className="mt-6 muted">
            {about.location} ·{' '}
            <a href={links.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>GitHub</a> ·{' '}
            <a href={links.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>LinkedIn</a> ·{' '}
            {links.phone}
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="pt-8 pb-8">
          <div className="contact-hr mb-4" />
          <div className="flex justify-between text-[11px] muted">
            <div>{footer.copy}</div>
            <div>{footer.note}</div>
          </div>
        </footer>
      </main>
    </div>
  )
}
