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
  '/6': {
    theme: 'lumen',
    title: 'Lumen Stack Portfolio',
    description:
      'A beautiful one-page Tailwind portfolio concept for a software engineer, featuring tech stack, services, contributions, and contact details.',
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
  const pathname = window.location.pathname.replace(/\/$/, '') || '/6'
  const page = routes[pathname] ?? routes['/6']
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
      {page.theme === 'lumen' && <LumenDesign />}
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
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <a key={item} className={active === item ? 'active' : ''} href={`/${item}`}>
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

function LumenDesign() {
  const stackGroups = [
    ['Frontend', ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Next.js', 'Accessibility']],
    ['Backend', ['Laravel', 'PHP', 'Node.js', 'REST APIs', 'Queues', 'Package Design']],
    ['Data', ['MySQL', 'PostgreSQL', 'Redis', 'Google Sheets API', 'Search', 'Caching']],
    ['Delivery', ['GitHub Actions', 'Docker', 'Vercel', 'Testing', 'Perf Budgets', 'Observability']],
  ]

  const services = [
    ['Product Engineering', 'I design and ship full-stack product features from schema and API contract to the last responsive detail.'],
    ['Performance Optimization', 'I profile slow paths, tune payloads, protect interaction speed, and make user-facing surfaces feel instant.'],
    ['Developer Experience', 'I build packages, internal tools, docs, tests, and workflows that make teams move with less friction.'],
  ]

  return (
    <div className="min-h-screen bg-[#f8fbff] text-slate-950">
      <section className="relative mx-auto grid min-h-[calc(100svh-76px)] w-[min(1180px,calc(100%-32px))] items-center gap-10 overflow-hidden py-14 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="absolute inset-x-0 top-12 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="relative z-10">
          <p className="mb-5 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black uppercase text-slate-600 shadow-sm">
            Software Engineer / Laravel + React
          </p>
          <h1 className="max-w-4xl text-6xl font-black leading-[0.9] text-slate-950 md:text-8xl">
            I build clean systems with expressive interfaces.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-600">
            I am {engineer.name}, a software engineer focused on Laravel, React, performance tooling, and developer experience. I make products feel fast, understandable, and ready for real users.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-full bg-slate-950 px-6 py-3 font-black text-white shadow-xl shadow-slate-300 transition hover:-translate-y-1" href="#lumen-work">
              View my work
            </a>
            <a className="rounded-full border border-slate-200 bg-white px-6 py-3 font-black text-slate-950 shadow-sm transition hover:-translate-y-1" href={`mailto:${engineer.email}`}>
              Contact me
            </a>
          </div>
        </div>
        <div className="relative min-h-[520px] rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200">
          <div className="grid h-full min-h-[480px] grid-cols-6 grid-rows-6 gap-3">
            <div className="col-span-4 row-span-3 rounded-[1.5rem] bg-slate-950 p-6 text-white">
              <span className="text-sm font-bold text-cyan-300">Current mode</span>
              <h2 className="mt-4 text-4xl font-black leading-none">Shipping reliable web software.</h2>
            </div>
            <div className="col-span-2 row-span-2 rounded-[1.5rem] bg-cyan-200 p-5 text-slate-950">
              <strong className="block text-4xl">8+</strong>
              <span className="text-sm font-bold">Years building</span>
            </div>
            <div className="col-span-2 row-span-2 rounded-[1.5rem] bg-amber-200 p-5 text-slate-950">
              <strong className="block text-4xl">40ms</strong>
              <span className="text-sm font-bold">Budgets defended</span>
            </div>
            <div className="col-span-3 row-span-3 rounded-[1.5rem] bg-[#e9ddff] p-6">
              <img className="mx-auto h-44 object-contain drop-shadow-2xl" src={heroImg} alt="" />
              <p className="mt-5 text-sm font-bold text-slate-600">Layered product thinking: API, interface, metrics, release.</p>
            </div>
            <div className="col-span-3 row-span-3 rounded-[1.5rem] bg-emerald-200 p-6">
              <span className="text-sm font-black uppercase">Open source</span>
              <p className="mt-3 text-2xl font-black leading-tight">Laravel Google Sheet Package + Perflens contributor.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-14" aria-labelledby="stack-title">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase text-cyan-700">Tech Stack</p>
            <h2 id="stack-title" className="mt-2 text-4xl font-black text-slate-950 md:text-6xl">
              Tools I reach for when quality matters.
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            A practical stack for building polished interfaces, stable services, integrations, and performance-aware delivery.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stackGroups.map(([group, items]) => (
            <article key={group} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-xl font-black">{group}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="lumen-work" className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-4 py-14 lg:grid-cols-2">
        {projects.slice(0, 2).map((project, index) => (
          <article key={project.name} className={`rounded-[2rem] p-7 text-slate-950 shadow-xl ${index === 0 ? 'bg-amber-200 shadow-amber-100' : 'bg-cyan-200 shadow-cyan-100'}`}>
            <span className="text-sm font-black uppercase">{project.type}</span>
            <h2 className="mt-5 text-4xl font-black leading-none">{project.name}</h2>
            <p className="mt-5 max-w-xl text-lg text-slate-700">{project.summary}</p>
            <TagList tags={project.tags} />
          </article>
        ))}
      </section>

      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-14">
        <div className="grid gap-4 lg:grid-cols-3">
          {services.map(([title, body]) => (
            <article key={title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-black">{title}</h2>
              <p className="mt-4 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-12 grid w-[min(1180px,calc(100%-32px))] gap-5 rounded-[2rem] bg-slate-950 p-7 text-white md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm font-black uppercase text-cyan-300">Let us build something excellent</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">Need a fast, elegant software product?</h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            I can help with full-stack product builds, Laravel package work, React interfaces, performance audits, and systems that need a steady engineering hand.
          </p>
        </div>
        <a className="rounded-full bg-white px-6 py-3 text-center font-black text-slate-950 transition hover:-translate-y-1" href={`mailto:${engineer.email}`}>
          Email me
        </a>
      </section>
    </div>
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
