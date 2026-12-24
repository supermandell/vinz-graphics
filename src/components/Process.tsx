import { portfolio } from '../data/portfolio'
import { M8Frame } from './M8Ornaments'
import { MaltinerText } from './MaltinerText'

export function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-heading">
      <div className="section-index" data-reveal>
        <span>03</span>
        <span className="section-index-line" aria-hidden="true" />
        <span>Process</span>
      </div>
      <h2 id="process-heading" className="section-heading" data-reveal>
        <MaltinerText text={portfolio.process.heading} />
      </h2>
      <ol className="process-list">
        {portfolio.process.steps.map((step, index) => (
          <li key={step.name} data-reveal>
            <M8Frame className="process-card">
              <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.name}</h3>
                <p>{step.detail}</p>
              </div>
            </M8Frame>
          </li>
        ))}
      </ol>
    </section>
  )
}
