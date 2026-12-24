import { portfolio } from '../data/portfolio'
import { MaltinerText } from './MaltinerText'

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="section-index" data-reveal>
        <span>02</span>
        <span className="section-index-line" aria-hidden="true" />
        <span>About</span>
      </div>
      <div className="about-grid">
        <h2 id="about-heading" className="section-heading" data-reveal>
          <MaltinerText text={portfolio.about.heading} />
        </h2>
        <div className="about-copy" data-reveal>
          <span className="about-rule" aria-hidden="true" />
          <p>{portfolio.about.description}</p>
        </div>
      </div>
    </section>
  )
}
