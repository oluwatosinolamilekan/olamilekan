import { useEffect } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

const engineer = {
  name: 'Olamilekan Lamidi',
  role: 'Software Engineer',
  location: 'Lagos, Nigeria',
  focus: 'Laravel, React, performance tooling, and developer experience',
  email: 'hello@olamilekan.dev',
}

const routes = {
  '/1': {
    theme: 'atlas',
    title: 'Atlas Console Portfolio',
    description:
      'A cinematic software engineer portfolio with command-center layouts, featured open source contributions, and production case studies.',
  },
  '/2': {
    theme: 'studio',
    title: 'Editorial Studio Portfolio',
    description:
      'An editorial portfolio design for a software engineer building Laravel packages, performance tooling, and polished web applications.',
  },
  '/3': {
    theme: 'terminal',
    title: 'Terminal Grid Portfolio',
    description:
      'A technical terminal-inspired portfolio showcasing engineering systems, open source packages, and measurable product impact.',
  },
  '/4': {
    theme: 'signal',
    title: 'Signal Lab Portfolio',
    description:
      'A kinetic portfolio concept built around signals, metrics, open source contributions, and fast software delivery.',
  },
  '/5': {
    theme: 'gallery',
    title: 'Artifact Gallery Portfolio',
    description:
      'A refined gallery-style software engineer portfolio with case-study artifacts, contribution highlights, and crisp responsive sections.',
  },
}

const stats = [
  ['8+', 'years shipping web products'],
  ['40ms', 'performance budgets defended'],
  ['12', 'production systems improved'],
  ['2', 'open source contributions featured'],
]

const skills = [
  'Laravel',
  'React',
  'TypeScript',
  'Node.js',
  'PHP',
  'MySQL',
  'PostgreSQL',
  'Redis',
  'Vite',
  'API Design',
  'Testing',
  'Performance',
]

const projects = [
  {
    name: 'Laravel Google Sheet Package',
    type: 'Open source contribution',
    summary:
      'Contributed to a Laravel package that turns Google Sheets into a clean application data source with expressive PHP ergonomics.',
    tags: ['Laravel', 'Google APIs', 'Package DX'],
  },
  {
    name: 'Perflens',
    type: 'Performance tooling contribution',
    summary:
      'Contributed to Perflens, helping teams inspect web performance with clearer diagnostics, sharper budgets, and actionable reporting.',
    tags: ['Performance', 'Observability', 'Developer Tools'],
  },
  {
    name: 'Commerce Operations Engine',
    type: 'Product system',
    summary:
      'Designed resilient order, inventory, and payout flows for teams that need boringly reliable software under pressure.',
    tags: ['Laravel', 'Queues', 'Payments'],
  },
  {
    name: 'Realtime Client Portal',
    type: 'Frontend platform',
    summary:
      'Built a responsive React workspace with fast navigation, optimistic states, and dashboards that make complex work feel simple.',
    tags: ['React', 'Vite', 'UX Systems'],
  },
]

const timeline = [
  ['Discover', 'Map the messy parts of the business, logs, users, and edge cases before touching the shape of the code.'],
  ['Design', 'Turn the unknowns into interfaces, APIs, data models, and measurable delivery checkpoints.'],
  ['Ship', 'Release in thin, tested increments with observability and rollback plans already in place.'],
  ['Refine', 'Use real usage and performance data to make the next version quieter, faster, and easier to maintain.'],
]

function App() {
  const pathname = window.location.pathname.replace(/\/$/, '') || '/1'
  const page = routes[pathname] ?? routes['/1']
  const designNumber = Object.keys(routes).findIndex((route) => route === pathname) + 1 || 1

  useEffect(() => {
    document.title = `${page.title} | ${engineer.name}`
    updateMeta('description', page.description)
    updateMeta('og:title', `${page.title} | ${engineer.name}`, 'property')
    updateMeta('og:description', page.description, 'property')
    updateMeta('twitter:title', `${page.title} | ${engineer.name}`)
    updateMeta('twitter:description', page.description)
  }, [page])

  return (
    <main className={`portfolio ${page.theme}`}>
      <MetaSchema />
      <Nav active={designNumber} />
      {page.theme === 'atlas' && <AtlasDesign />}
      {page.theme === 'studio' && <StudioDesign />}
      {page.theme === 'terminal' && <TerminalDesign />}
      {page.theme === 'signal' && <SignalDesign />}
      {page.theme === 'gallery' && <GalleryDesign />}
    </main>
  )
}

function updateMeta(name, content, key = 'name') {
  let element = document.querySelector(`meta[${key}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(key, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function MetaSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: engineer.name,
    jobTitle: engineer.role,
    address: engineer.location,
    knowsAbout: skills,
    sameAs: ['https://github.com/', 'https://www.linkedin.com/'],
  }

  return (
    <script type="application/ld+json">
      {JSON.stringify(schema)}
    </script>
  )
}

function Nav({ active }) {
  return (
    <nav className="design-nav" aria-label="Portfolio design routes">
      <a className="brand" href="/1" aria-label="Portfolio home">
        <span>OL</span>
        <strong>{engineer.name}</strong>
      </a>
      <div>
        {[1, 2, 3, 4, 5].map((item) => (
          <a key={item} className={active === item ? 'active' : ''} href={`/${item}`}>
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

function AtlasDesign() {
  return (
    <>
      <section className="hero-section atlas-hero">
        <div className="hero-copy">
          <p className="eyebrow">{engineer.location} / full-stack systems</p>
          <h1>Software engineered like a control room, presented like a launch sequence.</h1>
          <p>
            I build Laravel and React products that stay fast, observable, and human to operate when the real world gets loud.
          </p>
          <div className="hero-actions">
            <a href="#work">View systems</a>
            <a href={`mailto:${engineer.email}`}>Start a build</a>
          </div>
        </div>
        <div className="orbital-stage" aria-hidden="true">
          <img src={heroImg} alt="" />
          <span className="orbit orbit-one"></span>
          <span className="orbit orbit-two"></span>
          <span className="orbit orbit-three"></span>
          <b>API</b>
          <b>DX</b>
          <b>UX</b>
        </div>
      </section>
      <Stats />
      <ProjectGrid />
      <Timeline />
    </>
  )
}

function StudioDesign() {
  return (
    <>
      <section className="hero-section studio-hero">
        <div className="studio-index" aria-label="Portfolio issue number">
          <span>Issue</span>
          <strong>02</strong>
        </div>
        <div>
          <p className="eyebrow">Independent software engineer</p>
          <h1>Interfaces with backbone. Backends with taste.</h1>
        </div>
        <p>
          A portfolio edition about thoughtful systems: packages, performance lenses, commerce flows, and user-facing tools that age well.
        </p>
      </section>
      <section className="split-section">
        <article>
          <h2>Selected Contributions</h2>
          <p>
            The work spans product code and open source, with emphasis on maintainable Laravel APIs, crisp React surfaces, and instrumentation that gives teams confidence.
          </p>
        </article>
        <ProjectList />
      </section>
      <SkillMarquee />
    </>
  )
}

function TerminalDesign() {
  return (
    <>
      <section className="terminal-shell">
        <div className="terminal-top">
          <span></span>
          <span></span>
          <span></span>
          <code>portfolio --design=03 --engineer=olamilekan</code>
        </div>
        <div className="terminal-body">
          <p className="prompt">~/profile $ introduce</p>
          <h1>{engineer.role} for precise web systems.</h1>
          <p>
            I turn ambiguous product ideas into tested Laravel services, responsive React interfaces, and performance-aware delivery pipelines.
          </p>
          <div className="terminal-grid">
            {stats.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProjectGrid />
      <CodePanel />
    </>
  )
}

function SignalDesign() {
  return (
    <>
      <section className="signal-hero">
        <div className="signal-copy">
          <p className="eyebrow">Design 04 / signal lab</p>
          <h1>Readable systems for teams that measure what matters.</h1>
          <p>
            I build the product layer, the service layer, and the feedback loops between them: usage, speed, errors, and developer joy.
          </p>
        </div>
        <div className="signal-board" aria-hidden="true">
          {Array.from({ length: 48 }, (_, index) => (
            <span key={index}></span>
          ))}
        </div>
      </section>
      <section className="metric-lanes">
        {timeline.map(([title, body], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <ProjectList />
    </>
  )
}

function GalleryDesign() {
  return (
    <>
      <section className="gallery-hero">
        <div>
          <p className="eyebrow">Artifact gallery / design 05</p>
          <h1>Every project leaves an artifact: faster flows, cleaner APIs, calmer teams.</h1>
        </div>
        <img src={heroImg} alt="" />
      </section>
      <section id="work" className="artifact-wall">
        {projects.map((project, index) => (
          <article key={project.name} className={`artifact artifact-${index + 1}`}>
            <span>{project.type}</span>
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            <TagList tags={project.tags} />
          </article>
        ))}
      </section>
      <FooterCta />
    </>
  )
}

function Stats() {
  return (
    <section className="stats" aria-label="Engineering highlights">
      {stats.map(([value, label]) => (
        <article key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </article>
      ))}
    </section>
  )
}

function ProjectGrid() {
  return (
    <section id="work" className="project-grid" aria-label="Selected work">
      {projects.map((project) => (
        <article key={project.name}>
          <span>{project.type}</span>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <TagList tags={project.tags} />
        </article>
      ))}
    </section>
  )
}

function ProjectList() {
  return (
    <section id="work" className="project-list" aria-label="Contribution and project list">
      {projects.map((project, index) => (
        <article key={project.name}>
          <strong>{String(index + 1).padStart(2, '0')}</strong>
          <div>
            <span>{project.type}</span>
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
          </div>
          <TagList tags={project.tags} />
        </article>
      ))}
    </section>
  )
}

function Timeline() {
  return (
    <section className="timeline" aria-label="Process">
      {timeline.map(([title, body]) => (
        <article key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </article>
      ))}
    </section>
  )
}

function SkillMarquee() {
  return (
    <section className="skill-marquee" aria-label="Technical skills">
      {[...skills, ...skills].map((skill, index) => (
        <span key={`${skill}-${index}`}>{skill}</span>
      ))}
    </section>
  )
}

function CodePanel() {
  return (
    <section className="code-panel" aria-label="Engineering values">
      <pre>{`const portfolio = {
  engineer: '${engineer.name}',
  contributesTo: ['Laravel Google Sheet Package', 'Perflens'],
  shipsWith: ['tests', 'observability', 'responsive UI'],
  promise: 'make complex systems feel composed'
}`}</pre>
    </section>
  )
}

function FooterCta() {
  return (
    <section className="footer-cta">
      <p>Available for senior engineering work, product builds, package design, and performance audits.</p>
      <a href={`mailto:${engineer.email}`}>Email {engineer.name}</a>
    </section>
  )
}

function TagList({ tags }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

export default App
