import { useEffect, useState } from 'react'
import {
  profile,
  about,
  skillGroups,
  projects,
  certifications,
  education,
  learning,
} from './data/portfolio.js'
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon, ArrowIcon, ExternalIcon, PinIcon } from './components/Icons.jsx'
import ContactForm from './components/ContactForm.jsx'

const NAV = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['journey', 'Learning'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

/* Reveal elements with class .reveal as they scroll into view */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const [id] of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return active
}

function Header() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" aria-label="Back to top">
          <span className="nav__logo-mark">VP</span>
          <span className="nav__logo-text">Prasanna<span className="grad">.dev</span></span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a href={profile.resume} download className="btn btn--sm btn--primary nav__cta" onClick={() => setOpen(false)}>
            <DownloadIcon /> Resume
          </a>
        </nav>
        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState(words[0])
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1800)
    else if (deleting && text === '') {
      setDeleting(false)
      setI((n) => n + 1)
    } else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 35 : 70
      )
    return () => clearTimeout(t)
  }, [text, deleting, i, words])
  return (
    <span className="typer" aria-label={words.join(', ')}>
      <span aria-hidden="true">{text}</span>
      <span className="typer__caret" aria-hidden="true" />
    </span>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="blob blob--a" />
        <div className="blob blob--b" />
        <div className="grid-lines" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="dot" /> Open to Java Developer &amp; Software Developer roles
          </p>
          <h1 className="hero__title">
            Hi, I'm <span className="grad">{profile.name}</span>
          </h1>
          <p className="hero__role">
            <Typewriter words={profile.headline} />
          </p>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a href={profile.resume} download className="btn btn--primary">
              <DownloadIcon /> Download Resume
            </a>
            <a href="#projects" className="btn btn--ghost">
              Explore Projects <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact Me
            </a>
          </div>
          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon /> <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon /> <span>LinkedIn</span>
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <MailIcon /> <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait">
            <div className="portrait__ring" aria-hidden="true" />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="720"
              height="720"
              fetchpriority="high"
            />
          </div>
          <div className="code-card" aria-hidden="true">
            <div className="code-card__bar">
              <i /><i /><i /> <span>Developer.java</span>
            </div>
            <pre>
<span className="k">public class</span> <span className="t">Developer</span> {'{'}
{'\n'}  <span className="t">String</span> name = <span className="s">"Prasanna"</span>;
{'\n'}  <span className="t">String</span>[] stack = {'{'}<span className="s">"Java"</span>, <span className="s">"SQL"</span>, <span className="s">"OOP"</span>{'}'};
{'\n'}  <span className="t">boolean</span> learning = <span className="k">true</span>;
{'\n'}{'}'}
            </pre>
          </div>
          <div className="badge-float">
            <strong>7.92</strong>
            <span>CGPA · B.Tech CSE</span>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  )
}

function SectionHead({ kicker, title, sub }) {
  return (
    <div className="section-head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead kicker="01 · About me" title="Building a career in software, one class at a time" />
        <div className="about">
          <div className="about__card reveal">
            <img src={profile.photo} alt="" className="about__photo" width="120" height="120" loading="lazy" />
            <div>
              <h3>{profile.name}</h3>
              <p className="muted">
                <PinIcon /> {profile.location}
              </p>
            </div>
            <dl className="about__facts">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="about__text reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <ul className="focus-list">
              {about.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0)
  const learningCount = skillGroups.reduce((n, g) => n + g.skills.filter((s) => s.learning).length, 0)
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHead
          kicker="02 · Technical skills"
          title="What I work with"
          sub="Skills I already use, kept separate from the technologies I'm currently learning."
        />
        <div className="legend reveal">
          <span className="chip">Known skill</span>
          <span className="chip chip--learning">Currently learning</span>
          <span className="legend__count">
            {total - learningCount} known · {learningCount} in progress
          </span>
        </div>
        <div className="skills-grid">
          {skillGroups.map((g, idx) => {
            const known = g.skills.filter((s) => !s.learning)
            const learn = g.skills.filter((s) => s.learning)
            return (
              <article
                key={g.title}
                className={`skill-card reveal ${g.wide ? 'skill-card--wide' : ''}`}
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
              >
                <header>
                  <span className="skill-card__icon">{g.icon}</span>
                  <h3>{g.title}</h3>
                </header>
                <div
                  className="meter"
                  role="img"
                  aria-label={`${known.length} known, ${learn.length} currently learning`}
                >
                  <span style={{ flex: known.length }} className="meter__known" />
                  {learn.length > 0 && <span style={{ flex: learn.length }} className="meter__learn" />}
                </div>
                <p className="meter__label">
                  {known.length} known{learn.length ? ` · ${learn.length} learning` : ''}
                </p>
                <ul className="chips">
                  {known.map((s) => (
                    <li key={s.name} className="chip">
                      {s.name}
                      {s.level && <em>{s.level}</em>}
                    </li>
                  ))}
                  {learn.map((s) => (
                    <li key={s.name} className="chip chip--learning">
                      {s.name}
                      <em>Learning</em>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ProjectVisual({ p }) {
  if (p.image) return <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
  const [a, b] = p.accent || ['#7c5cff', '#2f80ff']
  return (
    <div className="pv" style={{ '--a': a, '--b': b }} aria-hidden="true">
      <div className="pv__window">
        <div className="pv__bar"><i /><i /><i /></div>
        <div className="pv__body">
          <span className="pv__title">{p.title}</span>
          <span className="pv__line" style={{ width: '78%' }} />
          <span className="pv__line" style={{ width: '54%' }} />
          <span className="pv__line" style={{ width: '66%' }} />
          <div className="pv__tags">
            {p.tech.slice(0, 3).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ p, index }) {
  const done = p.status === 'completed'
  return (
    <article
      className={`project reveal ${p.featured ? 'project--featured' : ''} ${done ? '' : 'project--planned'}`}
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      <div className="project__media">
        <ProjectVisual p={p} />
        <span className={`status ${done ? 'status--done' : 'status--planned'}`}>
          {done ? 'Completed' : 'Planned'}
        </span>
      </div>
      <div className="project__body">
        <h3>
          {p.title}
          {p.subtitle && <small> – {p.subtitle}</small>}
        </h3>
        <p className="project__desc">{p.description}</p>
        <ul className="project__points">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="tags">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project__actions">
          {done && p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--sm btn--primary">
              <GitHubIcon /> View on GitHub
            </a>
          ) : (
            <span className="btn btn--sm btn--disabled" aria-disabled="true">
              <GitHubIcon /> Repository coming soon
            </span>
          )}
          {done && p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn--sm btn--ghost">
              Live demo <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function Projects() {
  const [filter, setFilter] = useState('all')
  const counts = {
    all: projects.length,
    completed: projects.filter((p) => p.status === 'completed').length,
    planned: projects.filter((p) => p.status === 'planned').length,
  }
  const list = projects.filter((p) => filter === 'all' || p.status === filter)
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          kicker="03 · Projects"
          title="Things I've built — and what's next"
          sub="Completed work comes first. Planned projects are on my build list and will link to their code once finished."
        />
        <div className="filters reveal" role="tablist" aria-label="Filter projects">
          {[
            ['all', 'All'],
            ['completed', 'Completed'],
            ['planned', 'Planned'],
          ].map(([k, l]) => (
            <button
              key={k}
              role="tab"
              aria-selected={filter === k}
              className={filter === k ? 'is-active' : ''}
              onClick={() => setFilter(k)}
            >
              {l} <span>{counts[k]}</span>
            </button>
          ))}
        </div>
        <div className="projects-grid" key={filter}>
          {list.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="section section--alt">
      <div className="container">
        <SectionHead
          kicker="04 · Learning journey"
          title="What I'm learning right now"
          sub="My current focus areas on the path to becoming a full-stack Java developer."
        />
        <ol className="journey">
          {learning.map((l, i) => (
            <li key={l.title} className="journey__item reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
              <span className="journey__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{l.title}</h3>
                <p>{l.note}</p>
              </div>
              <span className="journey__state">In progress</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function EducationCerts() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead kicker="05 · Education & certifications" title="Academic background" />
        <div className="edu-wrap">
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.degree} className="timeline__item reveal">
                <span className="timeline__dot" />
                <div className="timeline__card">
                  <div>
                    <h3>{e.degree}</h3>
                    <p className="muted">{e.school}</p>
                  </div>
                  <span className="score">{e.score}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="certs reveal">
            <h3 className="certs__title">Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.title}>
                  <span className="certs__icon" aria-hidden="true">✓</span>
                  <div>
                    <strong>{c.title}</strong>
                    <span className="muted">{c.area}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHead
          kicker="06 · Contact"
          title="Let's work together"
          sub="I'm looking for Java Developer, Software Developer and IT fresher opportunities. Send me a message — I'll reply by email."
        />
        <div className="contact">
          <div className="contact__info reveal">
            <a href={`mailto:${profile.email}`} className="contact__row">
              <span className="contact__icon"><MailIcon /></span>
              <span><small>Email</small>{profile.email}</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact__row">
              <span className="contact__icon"><LinkedInIcon /></span>
              <span><small>LinkedIn</small>prasannalaxmi-vadla</span>
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="contact__row">
              <span className="contact__icon"><GitHubIcon /></span>
              <span><small>GitHub</small>github.com/prasanna909</span>
            </a>
            <div className="contact__row contact__row--static">
              <span className="contact__icon"><PinIcon /></span>
              <span><small>Location</small>{profile.location}</span>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <a href="#top" className="nav__logo">
            <span className="nav__logo-mark">VP</span>
            <span className="nav__logo-text">Prasanna<span className="grad">.dev</span></span>
          </a>
          <p className="muted">Aspiring Java Developer · Hyderabad, India</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React &amp; Vite</span>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <EducationCerts />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
