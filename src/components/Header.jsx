import { useEffect, useState } from 'react'
import { NAV } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [tone, setTone] = useState('on-stage') // the bar wears the colour of the section under it

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => {
      let next = 'on-stage'
      NAV.forEach((n) => {
        if (document.getElementById(n.id)?.getBoundingClientRect().top <= 34) next = n.tone
      })
      setTone(next)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    ;['top', ...NAV.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className={`nav-bar ${tone} ${open ? 'is-open' : ''}`}>
      <div className="nav-inner wrap">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          Vatsal Rathod
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="primary-nav" className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary navigation">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : ''}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
