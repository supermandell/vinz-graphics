import { portfolio } from '../data/portfolio'
import { BrandIcon } from './BrandIcon'
import { M8Frame } from './M8Ornaments'
import { MaltinerText } from './MaltinerText'

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="section-index" data-reveal>
        <span>05</span>
        <span className="section-index-line" aria-hidden="true" />
        <span>Contact</span>
      </div>
      <h2 id="contact-heading" className="contact-heading" data-reveal>
        <MaltinerText text={portfolio.contact.headline} />
      </h2>
      <ul className="contact-list">
        {portfolio.contact.links.map((link) => (
          <li key={link.id} data-reveal>
            <M8Frame className="contact-card">
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <BrandIcon brand={link.id} />
                <span className="contact-label">{link.label}</span>
                <span className="contact-value">{link.display}</span>
              </a>
            </M8Frame>
          </li>
        ))}
      </ul>
    </section>
  )
}
