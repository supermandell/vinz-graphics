import { portfolio } from '../data/portfolio'
import { BrandMark } from './BrandMark'
import { M8Flame, M8Motif } from './M8Ornaments'
import { MaltinerText } from './MaltinerText'

export function Hero() {
  const { hero } = portfolio

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <span className="hero-motif" aria-hidden="true">
        <M8Motif />
      </span>
      <div className="hero-inner">
        <p className="hero-kicker">
          <span className="hero-rule" aria-hidden="true" />
          Portfolio
        </p>
        <p className="hero-name" aria-label={portfolio.brand.wordmarkLabel}>
          <BrandMark value={hero.name} />
        </p>
        <p className="hero-role">
          {hero.role[0]}
          <span aria-hidden="true"> / </span>
          {hero.role[1]}
        </p>
        <h1 id="hero-heading" className="hero-headline">
          <MaltinerText text={hero.headline} />
        </h1>
        <div className="hero-goldline" aria-hidden="true">
          <M8Flame />
        </div>
        <p className="hero-copy">{hero.supporting}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a className="btn btn-ghost" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#work">
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
