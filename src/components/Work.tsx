import { useMemo, useState } from 'react'
import { portfolio, type Project } from '../data/portfolio'
import { ArtworkPreview } from './ArtworkPreview'
import { M8Frame } from './M8Ornaments'
import { MaltinerText } from './MaltinerText'
import { ProjectModal } from './ProjectModal'

const filters = ['All', ...portfolio.work.categories] as const
type Filter = (typeof filters)[number]

export function Work() {
  const [active, setActive] = useState<Project | null>(null)
  const [filter, setFilter] = useState<Filter>('All')

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return portfolio.work.projects
    return portfolio.work.projects.filter((project) => project.category === filter)
  }, [filter])

  return (
    <section className="section work" id="work" aria-labelledby="work-heading">
      <div className="section-index" data-reveal>
        <span>01</span>
        <span className="section-index-line" aria-hidden="true" />
        <span>Designs</span>
      </div>
      <h2 id="work-heading" className="section-heading" data-reveal>
        <MaltinerText text={portfolio.work.heading} />
      </h2>
      <p className="section-intro" data-reveal>
        {portfolio.work.intro}
      </p>

      <div className="filter-bar" role="toolbar" aria-label="Filter designs by category" data-reveal>
        {filters.map((item) => (
          <button
            key={item}
            className={`filter-chip${filter === item ? ' is-active' : ''}`}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <M8Frame as="article" className="project-card is-visible" key={project.id}>
            <ArtworkPreview project={project} />
            <p className="project-category">{project.category}</p>
            <h3>
              <MaltinerText text={project.name} />
            </h3>
            <p className="project-description">{project.description}</p>
            <p className="project-objective">
              <span>Design objective</span>
              {project.objective}
            </p>
            <button
              className="view-project"
              type="button"
              onClick={() => setActive(project)}
            >
              View Project
            </button>
          </M8Frame>
        ))}
      </div>
      {active ? <ProjectModal project={active} onClose={() => setActive(null)} /> : null}
    </section>
  )
}
