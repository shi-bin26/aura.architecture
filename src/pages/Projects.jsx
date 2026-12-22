
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownRight,
  ArrowUpRight,
  Search,
} from 'lucide-react'

import projects from '../data/projects'

const TYPES = ['All', 'Residential', 'Commercial', 'Landscape', 'Interior Design']
const ongoingProjects = projects.filter((project) => project.status === 'Ongoing')

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [location, setLocation] = useState('All locations')
  const [query, setQuery] = useState('')

  const locations = useMemo(
    () => [
      'All locations',
      ...new Set(projects.map((project) => project.location)),
    ],
    []
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesType =
        filter === 'All' ||
        (filter === 'Interior Design'
          ? Boolean(project.interiorGallery?.length)
          : project.category === filter)

      const matchesLocation =
        location === 'All locations' ||
        project.location === location

      const searchableFields = [
        project.name,
        project.category,
        project.location,
        project.statement,
        project.interiorGallery?.length ? 'Interior Design' : '',
      ]

      const matchesSearch =
        !term ||
        searchableFields.some((value) =>
          String(value ?? '').toLowerCase().includes(term)
        )

      return matchesType && matchesLocation && matchesSearch
    })
  }, [filter, location, query])

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* INTRO SECTION */}
      <section className="pt-12 md:pt-16" data-reveal>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">


          <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-8 lg:gap-16 items-end pb-10 md:pb-12 border-b border-line">

            <div>
              <p className="font-mono text-[11px] md:text-xs tracking-[0.18em] uppercase text-accent mb-5">
                AURA / Selected work
              </p>

              <h1 className="font-sans font-medium text-[clamp(42px,7vw,100px)] leading-[.98] tracking-[-0.045em] max-w-[850px]">
                Spaces shaped
                <br className="hidden sm:block" />
                by life and place.
              </h1>
            </div>

            <div className="lg:pb-2">

              <p className="font-sans text-[clamp(19px,2vw,27px)] leading-[1.35] max-w-[510px]">
                A collection of considered spaces,
                built around people, context and
                the character of each site.
              </p>

              <div className="font-mono flex flex-wrap gap-x-6 gap-y-3 mt-6 text-xs tracking-[0.1em] text-muted">

                <span>
                  <strong className="font-medium text-ink">
                    {String(projects.length).padStart(2, '0')}
                  </strong>
                  {' '}PROJECTS
                </span>

                <span>
                  <strong className="font-medium text-ink">
                    {new Set(projects.map((p) => p.location)).size}
                  </strong>
                  {' '}LOCATIONS
                </span>

                <span>2024 — 2026</span>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="pt-8 md:pt-10" data-reveal="scale">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">

          {projects[0] && (
            <Link
              to={`/projects/${projects[0].slug}`}
              className="group relative block h-[52vh] min-h-[380px] max-h-[680px] overflow-hidden bg-line"
            >

              <img
                src={projects[0].coverImage}
                alt={projects[0].name}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.035]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#111008]/75 via-[#111008]/10 to-transparent" />

              <div className="absolute left-6 right-6 bottom-7 md:left-12 md:right-12 md:bottom-12 flex flex-col md:flex-row md:items-end justify-between gap-6 text-[#F2EFE6]">

                <div>
                  <p className="font-mono text-[10px] md:text-xs tracking-[0.18em] uppercase text-[#F2EFE6]/75 mb-4">
                    Featured project / {projects[0].category}
                  </p>

                  <h2 className="font-sans font-medium text-[clamp(34px,5vw,68px)] leading-[1.02]">
                    {projects[0].name}
                  </h2>

                  <p className="font-mono mt-3 text-xs md:text-sm tracking-[0.08em] text-[#F2EFE6]/75">
                    {projects[0].location} · {projects[0].year}
                  </p>
                </div>

                <span className="w-12 h-12 rounded-full border border-white/60 flex items-center justify-center transition-all group-hover:bg-[#F2EFE6] group-hover:text-ink">
                  <ArrowUpRight size={20} strokeWidth={1.4} />
                </span>

              </div>
            </Link>
          )}

        </div>
      </section>

      {ongoingProjects.length > 0 && (
        <section
          className="border-y border-line py-12 md:py-16"
          aria-labelledby="ongoing-projects-title"
          data-reveal
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-[.8fr_1.2fr] gap-4 md:gap-12 items-end mb-7">
              <div>
                <p className="font-mono text-[10px] md:text-xs tracking-[0.16em] uppercase text-accent mb-3">
                  Current work
                </p>
                <h2
                  id="ongoing-projects-title"
                  className="font-sans text-[clamp(30px,4vw,48px)] font-medium leading-tight"
                >
                  Ongoing projects
                </h2>
              </div>
              <p className="text-sm md:text-base text-muted max-w-[540px]">
                A look at the projects currently taking shape, guided by their
                sites, communities and surroundings.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {ongoingProjects.map((project, index) => (
                <Link
                  to={`/projects/${project.slug}`}
                  key={project.slug}
                  className="group relative block overflow-hidden bg-line"
                  data-reveal
                  style={{ '--reveal-delay': `${Math.min(index * 100, 300)}ms` }}
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={project.coverImage}
                      alt={project.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111008]/75 via-transparent to-transparent" />
                    <span className={`status-badge ${project.status.toLowerCase()} absolute right-4 top-4`}>
                      {project.status}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#F2EFE6] md:p-7">
                      <div>
                        <p className="font-mono mb-2 text-[10px] uppercase tracking-[0.16em] text-[#F2EFE6]/75">
                          {project.category} · {project.year}
                        </p>
                        <h3 className="font-sans font-medium text-2xl leading-tight md:text-3xl">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#F2EFE6]/75">
                          {project.location}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 transition-colors group-hover:bg-[#F2EFE6] group-hover:text-ink">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PORTFOLIO SECTION */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">

          {/* Portfolio heading and filters */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-7 border-b border-line" data-reveal>

            <div>
              <p className="font-mono text-[10px] md:text-xs tracking-[0.16em] uppercase text-accent mb-3">
                The portfolio
              </p>

              <h2 className="font-sans text-[clamp(30px,4vw,48px)] font-medium leading-tight">
                Explore our projects
              </h2>
            </div>

            <div className="font-mono flex flex-wrap gap-x-6 gap-y-3 text-xs md:text-sm tracking-[0.04em]">

              {TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`relative pb-2 transition-colors ${
                    filter === type
                      ? 'text-accent after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-accent'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {type}
                </button>
              ))}

            </div>
          </div>

          {/* Search and location filters */}
          <div className="grid md:grid-cols-[1fr_auto] gap-4 items-center py-6 border-b border-line">

            <label className="flex items-center gap-3 border-b border-line pb-3 max-w-xl">

              <Search size={16} className="text-muted" />

              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, type or location"
                className="w-full bg-transparent outline-none text-sm placeholder:text-muted/80"
              />

            </label>

            <label className="font-mono flex items-center gap-4 text-xs tracking-[0.08em] text-muted">

              LOCATION

              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="bg-transparent text-ink border-b border-line py-2 outline-none min-w-[145px]"
              >
                {locations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

            </label>

          </div>

          {/* Results count */}
          <div className="font-mono flex justify-between items-center py-5 text-[10px] md:text-xs tracking-[0.12em] uppercase text-muted">

            <span>
              Showing {filtered.length} of {projects.length} projects
            </span>

            <span>
              01 — {String(filtered.length).padStart(2, '0')}
            </span>

          </div>

          {/* Project cards */}
          {filtered.length ? (

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-14">

              {filtered.map((project, index) => (

                <Link
                  to={`/projects/${project.slug}`}
                  key={project.slug}
                  className="group block"
                  data-reveal
                  style={{ '--reveal-delay': `${Math.min(index * 90, 360)}ms` }}
                >

                  <div className="relative aspect-[4/3] overflow-hidden bg-line">

                    <img
                      src={project.coverImage}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
                    />

                    <span className="font-mono absolute top-4 left-4 text-[10px] tracking-[0.12em] bg-bg/90 text-ink px-3 py-2">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className={`status-badge ${project.status.toLowerCase()} absolute right-4 top-4`}>
                      {project.status}
                    </span>

                    <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-bg text-ink flex items-center justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      <ArrowUpRight size={17} />
                    </span>

                  </div>

                  <div className="pt-5 flex justify-between gap-4 items-start">

                    <div>

                      <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent mb-2">
                        {filter === 'Interior Design' ? 'Interior Design' : project.category}
                      </p>

                      <h3 className="font-sans font-medium text-[clamp(22px,2.2vw,30px)] leading-tight group-hover:text-accent transition-colors">
                        {project.name}
                      </h3>

                      <p className="font-mono text-xs text-muted mt-2 tracking-[0.05em]">
                        {project.location} · {project.year}
                      </p>

                    </div>

                    <ArrowUpRight
                      size={18}
                      className="mt-1 text-muted group-hover:text-accent transition-colors"
                      strokeWidth={1.3}
                    />

                  </div>

                </Link>

              ))}

            </div>

          ) : (

            <div className="py-24 text-center border-b border-line">

              <p className="font-sans text-2xl">
                No projects match your search.
              </p>

              <button
                onClick={() => {
                  setFilter('All')
                  setLocation('All locations')
                  setQuery('')
                }}
                className="mt-5 text-xs tracking-[0.12em] uppercase text-accent border-b border-accent pb-1"
              >
                Clear filters
              </button>

            </div>

          )}

        </div>
      </section>

      {/* PROJECT REGISTER */}
      <section className="bg-dark text-darktext py-16 md:py-20">

        <div className="max-w-[1440px] mx-auto px-6 md:px-12">

          <div className="grid md:grid-cols-[.7fr_1.3fr] gap-8 md:gap-16 mb-9" data-reveal>

            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-darktext/45 mb-4">
                Project register
              </p>

              <h2 className="font-sans text-[clamp(30px,4vw,48px)] font-medium">
                A closer look.
              </h2>
            </div>

            <p className="text-darktext/60 text-sm leading-relaxed max-w-[520px] md:pt-6">
              A concise index of the work, locations and project status represented in the AURA portfolio.
            </p>

          </div>

          <div className="border-t border-darktext/20">

            {/* Table header */}
            <div className="font-mono hidden md:grid grid-cols-[.35fr_1.3fr_.7fr_.55fr_.65fr] gap-4 py-4 text-[10px] tracking-[0.14em] uppercase text-darktext/45 border-b border-darktext/20">

              <span>No.</span>
              <span>Project</span>
              <span>Type</span>
              <span>Year</span>
              <span>Location</span>

            </div>

            {/* Project rows */}
            {projects.map((project, index) => (

              <Link
                to={`/projects/${project.slug}`}
                key={project.slug}
                className="grid md:grid-cols-[.35fr_1.3fr_.7fr_.55fr_.65fr] gap-2 md:gap-4 py-5 md:py-6 border-b border-darktext/15 items-center group"
                data-reveal="left"
                style={{ '--reveal-delay': `${Math.min(index * 45, 270)}ms` }}
              >

                <span className="text-xs text-darktext/40">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="font-sans font-medium text-xl md:text-2xl group-hover:text-[#C7A77C] transition-colors">
                  {project.name}
                </span>

                <span className="text-xs text-darktext/55">
                  {project.category}
                </span>

                <span className="text-xs text-darktext/55">
                  {project.year}
                </span>

                <span className="flex items-center justify-between text-xs text-darktext/55">

                  {project.location}

                  <ArrowDownRight
                    size={15}
                    className="text-darktext/35 group-hover:text-[#C7A77C]"
                  />

                </span>

              </Link>

            ))}

          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-16 md:py-20" data-reveal>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-accent mb-4">
              Have a project in mind?
            </p>

            <h2 className="font-sans font-medium text-[clamp(36px,5vw,66px)] leading-[1.05] max-w-[700px]">
              Let’s create something meaningful.
            </h2>

          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-5 text-sm tracking-[0.08em] border-b border-accent pb-3 hover:text-accent transition-colors"
          >
            Start a conversation
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </section>
    </div>
  )
}
