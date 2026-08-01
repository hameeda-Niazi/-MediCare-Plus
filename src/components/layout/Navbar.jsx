import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { FiMenu, FiX, FiChevronRight } from 'react-icons/fi'
import ThemeToggle from '../common/ThemeToggle'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/services', label: 'Services' },
  { to: '/departments', label: 'Departments' },
  { to: '/appointment', label: 'Appointment' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-16">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-amber-400 text-lg font-semibold text-white shadow-sm">
            MP
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">MediCare Plus</p>
            <p className="text-xs text-slate-500">Premium clinic experience</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-emerald-700' : 'text-slate-600 hover:text-emerald-700'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
            Menu
          </button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700'}`
                }
              >
                <span>{link.label}</span>
                <FiChevronRight />
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
