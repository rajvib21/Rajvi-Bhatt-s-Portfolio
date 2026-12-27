import { useState, useEffect } from 'react'

// x and y are the offsets from the main button: top, left, bottom
const SOCIALS = [
  { icon: 'GH', label: 'GitHub',   href: 'https://github.com/rajvib21',           x: -20, y: -68 },
  { icon: 'in', label: 'LinkedIn', href: 'https://linkedin.com/in/rajvibhatt21',  x: -72, y: 0 },
  { icon: '@',  label: 'Email',    href: 'mailto:rajvibhatt21@gmail.com',         x: -20, y: 68 },
]

export default function SocialLinks() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="sf">
      {SOCIALS.map(s => (
        <a
          key={s.label}
          href={s.href}
          target={s.icon !== '@' ? '_blank' : undefined}
          rel="noreferrer"
          aria-label={s.label}
          title={s.label}
          className="sf-btn sf-item"
          onClick={() => setOpen(false)}
          style={{
            transform: open ? `translate(${s.x}px, ${s.y}px)` : 'scale(0.5)',
            opacity: open ? 1 : 0,
            visibility: open ? 'visible' : 'hidden',
          }}
        >
          {s.icon}
        </a>
      ))}
      <button
        type="button"
        className="sf-btn sf-main"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close contact links' : 'Open contact links'}
      >
        {open ? '✕' : '✉'}
      </button>

      <style>{`
        .sf { position: fixed; right: 1rem; bottom: 6rem; width: 48px; height: 48px; z-index: 50; }
        .sf-btn {
          position: absolute; display: flex; align-items: center; justify-content: center;
          border-radius: 50%; border: 1.5px solid var(--accent);
          font: 700 .75rem 'Space Mono', monospace; text-decoration: none; cursor: pointer;
        }
        .sf-main { inset: 0; background: var(--accent); color: var(--bg-primary); font-size: 1.1rem; }
        .sf-item {
          top: 2px; left: 2px; width: 44px; height: 44px;
          background: var(--bg-secondary); color: var(--accent);
          transition: transform .3s ease, opacity .2s ease, visibility .3s;
        }
        .sf-item:hover { background: var(--accent); color: var(--bg-primary); }
      `}</style>
    </div>
  )
}

