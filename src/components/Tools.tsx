import { portfolio } from '../data/portfolio'
import { MaltinerText } from './MaltinerText'

export function Tools() {
  return (
    <section className="section skills" id="tools" aria-labelledby="tools-heading">
      <div className="section-index" data-reveal>
        <span>04</span>
        <span className="section-index-line" aria-hidden="true" />
        <span>Tools</span>
      </div>
      <h2 id="tools-heading" className="section-heading" data-reveal>
        <MaltinerText text={portfolio.tools.heading} />
      </h2>
      <p className="section-intro" data-reveal>
        {portfolio.tools.intro}
      </p>
      <ul className="skills-list">
        {portfolio.tools.items.map((tool, index) => (
          <li key={tool} data-reveal style={{ transitionDelay: `${index * 60}ms` }}>
            <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="skill-name">{tool}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
