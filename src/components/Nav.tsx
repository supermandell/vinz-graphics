import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { portfolio } from '../data/portfolio'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { BrandMark } from './BrandMark'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuId = useId()

  useLockBodyScroll(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <div className="nav-inner">
        <a
          className="wordmark"
          href="#home"
          aria-label={portfolio.brand.wordmarkLabel}
          onClick={closeMenu}
        >
          <BrandMark value={portfolio.brand.wordmark} />
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {portfolio.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      {open
        ? createPortal(
            <div className="mobile-menu is-open" id={menuId}>
              <nav aria-label="Mobile">
                {portfolio.nav.map((item) => (
                  <a key={item.href} href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  )
}
