import { portfolio } from '../data/portfolio'
import { BrandMark } from './BrandMark'

export function Footer() {
  return (
    <footer className="site-footer">
      <a href="#home" className="wordmark" aria-label={portfolio.brand.wordmarkLabel}>
        <BrandMark value={portfolio.brand.wordmark} />
      </a>
      <p>{portfolio.brand.title}</p>
      <p>© 2026</p>
    </footer>
  )
}
