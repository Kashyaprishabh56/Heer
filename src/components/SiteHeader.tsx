import { Heart, Menu, X } from 'lucide-react'
import type { SitePage } from '../data'
import { navItems } from '../data'
import { useState } from 'react'

type SiteHeaderProps = {
  page: SitePage
  navigate: (page: SitePage) => void
}

export function SiteHeader({ page, navigate }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const go = (destination: SitePage) => {
    setOpen(false)
    navigate(destination)
  }

  return (
    <header className="site-header">
      <a className="site-brand" href="#/" onClick={() => go('home')} aria-label="Return home">
        <Heart size={16} fill="currentColor" aria-hidden="true" />
        <span>for Heer</span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            className={page === item.id ? 'is-active' : ''}
            href={item.id === 'home' ? '#/' : `#/${item.id}`}
            key={item.id}
            onClick={() => go(item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button
        className="mobile-menu-button"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              className={page === item.id ? 'is-active' : ''}
              href={item.id === 'home' ? '#/' : `#/${item.id}`}
              key={item.id}
              onClick={() => go(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
