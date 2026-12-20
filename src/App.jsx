import { useEffect, useMemo, useRef, useState } from 'react'
import {
  person,
  lead,
  facts,
  about,
  classes,
  skillsIntro,
  skillGroups,
  experience,
  projectsIntro,
  projects,
  degree,
  certifications,
  languages,
  contactIntro,
} from './content.js'
import { PALETTES, ACTIVE_PALETTE, SPRITE_W, SPRITE_H, sprites } from './sprites.js'


/* ------------------------------------------------- pixel-map sprite render */

const HEAD_VIEW = '6 0 23 25'

function PixelSprite({ id, crop, className }) {
  const rows = sprites[id]
  const pal = PALETTES[ACTIVE_PALETTE]
  const rects = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      if (ch === '.') {
        x += 1
        continue
      }
      let n = 1
      while (x + n < row.length && row[x + n] === ch) n += 1
      rects.push(<rect key={x + '-' + y} x={x} y={y} width={n} height="1" fill={pal[ch]} />)
      x += n
    }
  })
  return (
    <svg
      className={className}
      viewBox={crop || `0 0 ${SPRITE_W} ${SPRITE_H}`}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {rects}
    </svg>
  )
}

/* ---------------------------------------------------------------- pixel art */

const ICONS = {
  player: [
    '..........',
    '...XXXX...',
    '..XXXXXX..',
    '..X.XX.X..',
    '..XXXXXX..',
    '...XXXX...',
    '..XXXXXX..',
    '.XXXXXXXX.',
    '.XX.XX.XX.',
    '..........',
  ],
  chip: [
    '..........',
    '.X.X.X.X..',
    '.XXXXXXXX.',
    '.X......X.',
    '.X.XXXX.X.',
    '.X.XXXX.X.',
    '.X......X.',
    '.XXXXXXXX.',
    '.X.X.X.X..',
    '..........',
  ],
  server: [
    '..........',
    '.XXXXXXXX.',
    '.X......X.',
    '.X.XXXX.X.',
    '.XXXXXXXX.',
    '.X......X.',
    '.X.XXXX.X.',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  terminal: [
    '..........',
    '.XXXXXXXX.',
    '.X......X.',
    '.X.XX...X.',
    '.X..XX..X.',
    '.X.XX...X.',
    '.X......X.',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  briefcase: [
    '..........',
    '....XX....',
    '..XXXXXX..',
    '.XXXXXXXX.',
    '.XX....XX.',
    '.XX.XX.XX.',
    '.XX....XX.',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  window: [
    '..........',
    '.XXXXXXXX.',
    '.X......X.',
    '.X.XXXX.X.',
    '.X......X.',
    '.X.XXXX.X.',
    '.X......X.',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  book: [
    '..........',
    '.XX....XX.',
    '.XXX..XXX.',
    '.XXXXXXXX.',
    '.XXX..XXX.',
    '.XXX..XXX.',
    '.XXX..XXX.',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  mail: [
    '..........',
    '.XXXXXXXX.',
    '.XX....XX.',
    '.X.XXXX.X.',
    '.X.X..X.X.',
    '.X.XXXX.X.',
    '.X......X.',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  database: [
    '..........',
    '.XXXXXXXX.',
    '.X.X.X.X..',
    '.XXXXXXXX.',
    '.X......X.',
    '.XXXXXXXX.',
    '.X.X.X.X..',
    '.XXXXXXXX.',
    '..........',
    '..........',
  ],
  doc: [
    '..........',
    '.XXXXXX...',
    '.XXXXXXX..',
    '.XX...XX..',
    '.XXXXXXX..',
    '.XX...XX..',
    '.XXXXXXX..',
    '.XX...XX..',
    '.XXXXXXX..',
    '..........',
  ],
}

function PixelIcon({ name, size = 22 }) {
  const rows = ICONS[name] || ICONS.player
  return (
    <svg
      className="pixel"
      width={size}
      height={size}
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rows.map((row, y) =>
        row
          .split('')
          .map((c, x) =>
            c === 'X' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null,
          ),
      )}
    </svg>
  )
}

/* ---------------------------------------------------------------- sections */

const SECTIONS = [
  { id: 'player', label: 'Player', icon: 'player' },
  { id: 'skills', label: 'Skills', icon: 'chip' },
  { id: 'experience', label: 'Work', icon: 'briefcase' },
  { id: 'projects', label: 'Projects', icon: 'window' },
  { id: 'education', label: 'Study', icon: 'book' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]

function Window({ id, title, count, register, children }) {
  return (
    <details className="win reveal" id={id} ref={register(id)}>
      <summary>
        <h2>{title}</h2>
        <span className="count">{count}</span>
      </summary>
      <div className="body">{children}</div>
    </details>
  )
}

export default function App() {
  const [xp, setXp] = useState(0)
  const [active, setActive] = useState('player')
  const [folded, setFolded] = useState(false)
  const [clsId, setClsId] = useState(() => {
    if (typeof window === 'undefined') return classes[0].id
    const q = new URLSearchParams(window.location.search).get('class')
    return classes.some((c) => c.id === q) ? q : classes[0].id
  })
  const wins = useRef({})

  const cls = classes.find((c) => c.id === clsId) || classes[0]
  const clsProjects = projects.filter((p) => cls.projects.includes(p.title))
  const clsExperience = experience.filter((e) => cls.fromExperience.includes(e.org))

  const pickClass = (id) => {
    setClsId(id)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('class', id)
      window.history.replaceState(null, '', url)
    }
  }

  const onCharKeys = (e) => {
    const i = classes.findIndex((c) => c.id === clsId)
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % classes.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + classes.length) % classes.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = classes.length - 1
    if (next === null) return
    e.preventDefault()
    pickClass(classes[next].id)
    const btns = e.currentTarget.querySelectorAll('[role="radio"]')
    if (btns[next]) btns[next].focus()
  }

  const register = (id) => (el) => {
    if (el && !el.dataset.init) {
      el.open = true
      el.dataset.init = '1'
    }
    wins.current[id] = el
  }

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setXp(max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            obs.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const toggleFold = () => {
    const next = !folded
    setFolded(next)
    Object.values(wins.current).forEach((el) => {
      if (el) el.open = !next
    })
  }

  const xpLabel = useMemo(() => `${Math.round(xp * 100)}%`, [xp])

  return (
    <>
      <header className="hud">
        <div className="hud-in">
          <span className="brand">
            MARWAN SHAMEL <span className="slash">/</span> <span className="dim">PORTFOLIO v2</span>
          </span>
          <nav className="nav" aria-label="Sections">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'on' : ''}>
                {s.label.toUpperCase()}
              </a>
            ))}
          </nav>
          <span className="xpwrap" title={`Scrolled ${xpLabel}`}>
            <span className="xplabel">XP</span>
            <span className="xp" aria-hidden="true">
              <i style={{ width: `${Math.round(xp * 100)}%` }} />
            </span>
          </span>
          <button type="button" className="fold" onClick={toggleFold}>
            {folded ? '[ OPEN ALL ]' : '[ FOLD ALL ]'}
          </button>
        </div>
      </header>

      <div className="shell">
        <aside className="rail" aria-label="Jump to section">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={`tab${active === s.id ? ' on' : ''}`}>
              <PixelIcon name={s.icon} size={26} />
              <span>{s.label.toUpperCase()}</span>
            </a>
          ))}
        </aside>

        <main className="wrap">
          <Window id="player" title="PLAYER SELECT" count={`${person.location.toUpperCase()}`} register={register}>
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">
                  {person.location.toUpperCase()} <span className="sep">·</span> {cls.eyebrow.toUpperCase()}
                </p>
                <h1 className="name">{person.name}</h1>
                <p className="role">{cls.role}</p>
                <p className="lead">{cls.lead}</p>
                <p className="console">
                  <span className="prompt">&gt;</span> {cls.console}
                  <span className="cursor" aria-hidden="true" />
                </p>
                <div className="btns">
                  <a className="btn" href="#projects">
                    VIEW PROJECTS
                  </a>
                  <a className="btn alt" href={cls.cv} target="_blank" rel="noopener">
                    DOWNLOAD CV
                  </a>
                </div>

                <dl className="facts">
                  {facts.map((f) => (
                    <div className="fact" key={f.v}>
                      <dt>{f.k.toUpperCase()}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="charpanel">
                <h2 className="choosetitle">CHOOSE A CHARACTER:</h2>
                <p className="player1">PLAYER 1</p>

                <div className="gbcard">
                  <div className="gbcard-inner">
                    <img className="charimg" src={cls.sprite} alt="" width="440" height="470" />
                    <p className="gbrole">{cls.label.toUpperCase()}</p>
                    <p className="gbsub">{cls.specialty.toUpperCase()}</p>
                  </div>
                </div>

                <div
                  className="charpick"
                  role="radiogroup"
                  aria-label="Character class"
                  onKeyDown={onCharKeys}
                >
                  {classes.map((c) => (
                    <button
                      type="button"
                      key={c.id}
                      role="radio"
                      aria-checked={c.id === cls.id}
                      tabIndex={c.id === cls.id ? 0 : -1}
                      className={`pick${c.id === cls.id ? ' on' : ''}`}
                      onClick={() => pickClass(c.id)}
                    >
                      <img className="pickface" src={c.face} alt="" width="92" height="78" />
                      <span>{c.short}</span>
                    </button>
                  ))}
                </div>

                <p className="bio panel-bio">{cls.bio}</p>
                <p className="idfoot panel-foot">
                  LVL 23 <span className="sep">·</span> CAIRO, EG
                </p>
              </div>
            </div>

            <div className="about">
              <h3 className="sub">ABOUT ME</h3>
              {(cls.about || about).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <div className="btns">
                {(cls.cv === person.cvAI
                  ? [
                      { href: person.cvAI, label: 'AI / DATA CV' },
                      { href: person.cvBackend, label: 'BACKEND CV' },
                    ]
                  : [
                      { href: person.cvBackend, label: 'BACKEND CV' },
                      { href: person.cvAI, label: 'AI / DATA CV' },
                    ]
                ).map((b) => (
                  <a className="btn alt sm" key={b.label} href={b.href} target="_blank" rel="noopener">
                    {b.label}
                  </a>
                ))}
              </div>
            </div>
          </Window>

          <Window id="skills" title="SKILLS" count={`${skillGroups.length} GROUPS`} register={register}>
            <p className="intro">{skillsIntro}</p>
            <div className="skillgrid">
              {skillGroups.map((g) => (
                <article className="skillcard" key={g.title}>
                  <header>
                    <PixelIcon name={g.icon} size={26} />
                    <h3>{g.title}</h3>
                  </header>
                  <ul className="chips">
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Window>

          <Window id="experience" title="EXPERIENCE" count={`${experience.length} ENTRIES`} register={register}>
            <ul className="log">
              {experience.map((e) => (
                <li key={e.title + e.when}>
                  <div className="when">
                    {e.when}
                    <br />
                    <span className="where">{e.where}</span>
                  </div>
                  <div className="entry">
                    <h3>{e.title}</h3>
                    <p className="org">{e.org}</p>
                    <ul className="bullets">
                      {e.points.map((p) => (
                        <li key={p.slice(0, 24)}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </Window>

          <Window
            id="projects"
            title={cls.windowTitle || 'PROJECTS'}
            count={
              clsProjects.length
                ? `${clsProjects.length} OF ${projects.length} · ${cls.short}`
                : `${cls.short} · CAPABILITY`
            }
            register={register}
          >
            {clsProjects.length > 0 && <p className="intro">{projectsIntro}</p>}
            {clsProjects.length === 0 && (
              <div className="capability">
                <p className="intro">{cls.intro}</p>
                <div className="skillgrid">
                  {cls.skillGroups.map((g) => (
                    <article className="skillcard" key={g.title}>
                      <header>
                        <PixelIcon name={g.icon} size={26} />
                        <h3>{g.title}</h3>
                      </header>
                      <ul className="chips">
                        {g.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
                <h3 className="sub">{cls.experienceLabel}</h3>
                <ul className="log mini">
                  {clsExperience.map((e) => (
                    <li key={e.title + e.when}>
                      <div className="when">
                        {e.when}
                        <br />
                        <span className="where">{e.where}</span>
                      </div>
                      <div className="entry">
                        <h3>{e.title}</h3>
                        <p className="org">{e.org}</p>
                        <ul className="bullets">
                          {e.points.map((p) => (
                            <li key={p.slice(0, 24)}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="pgrid">
              {clsProjects.map((p, i) => (
                <article className="pcard" key={p.title}>
                  <div className="top">
                    <span className="pidx">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{p.title}</h3>
                    <p className="ptag">{p.tagline}</p>
                  </div>
                  <div className="mid">
                    <ul className="chips core">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <ul className="bullets">
                      {p.points.map((pt) => (
                        <li key={pt.slice(0, 24)}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                  <a className="repo" href={p.url} target="_blank" rel="noopener">
                    <span>CODE ON GITHUB</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>

            {clsProjects.length > 0 && clsExperience.length > 0 && (
              <>
                <h3 className="sub">{cls.experienceLabel || 'WHERE I HAVE USED IT'}</h3>
                <ul className="log mini">
                  {clsExperience.map((e) => (
                    <li key={e.title + e.when}>
                      <div className="when">
                        {e.when}
                        <br />
                        <span className="where">{e.where}</span>
                      </div>
                      <div className="entry">
                        <h3>{e.title}</h3>
                        <p className="org">{e.org}</p>
                        <ul className="bullets">
                          {e.points.map((p) => (
                            <li key={p.slice(0, 24)}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Window>

          <Window id="education" title="EDUCATION" count="3 ENTRIES" register={register}>
            <div className="egrid">
              <article className="ecard">
                <p className="when">
                  {degree.when}
                  <br />
                  <span className="where">{degree.where}</span>
                </p>
                <h3>{degree.school}</h3>
                {degree.lines.map((l) => (
                  <p key={l.slice(0, 20)}>{l}</p>
                ))}
              </article>

              <article className="ecard">
                <h3>CERTIFICATIONS</h3>
                <ul className="rows">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <span>{c.name}</span>
                      <em>{c.when}</em>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="ecard">
                <h3>LANGUAGES</h3>
                <ul className="rows">
                  {languages.map((l) => (
                    <li key={l.name}>
                      <span>{l.name}</span>
                      <em>{l.level}</em>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </Window>

          <Window id="contact" title="CONTACT" count="4 LINKS" register={register}>
            <p className="intro">{contactIntro}</p>
            <ul className="clist">
              <li>
                <a href={`mailto:${person.email}`}>
                  <span className="k">EMAIL</span>
                  <span className="v">{person.email}</span>
                  <span className="sub">{person.emailAlt}</span>
                </a>
              </li>
              <li>
                <a href={person.phoneHref}>
                  <span className="k">PHONE / WA</span>
                  <span className="v">{person.phone}</span>
                  <span className="sub">{person.location}</span>
                </a>
              </li>
              <li>
                <a href={person.githubUrl} target="_blank" rel="noopener">
                  <span className="k">GITHUB</span>
                  <span className="v">{person.github}</span>
                  <span className="sub">Code and projects</span>
                </a>
              </li>
              <li>
                <a href={person.linkedinUrl} target="_blank" rel="noopener">
                  <span className="k">LINKEDIN</span>
                  <span className="v">{person.linkedin}</span>
                  <span className="sub">Professional profile</span>
                </a>
              </li>
            </ul>
            <div className="btns">
              <a className="btn" href={person.cvBackend} target="_blank" rel="noopener">
                BACKEND CV
              </a>
              <a className="btn alt" href={person.cvAI} target="_blank" rel="noopener">
                AI / DATA CV
              </a>
            </div>
          </Window>

          <footer className="foot">
            <span className="mark">
              <img className="foot-avatar" src={cls.face} alt="" />
              MARWAN SHAMEL
            </span>
            <span>
              {cls.role} <span className="sep">·</span> {person.area}
            </span>
            <span className="dim">© 2026 · BUILT WITH REACT + VITE</span>
          </footer>
        </main>
      </div>
    </>
  )
}
