import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/dashboard', label: 'Dashboard' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-[#2C2E30] bg-[#141517]/95 backdrop-blur-xl">
      <nav className="container-wide flex min-h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#DFB47A] text-lg font-bold text-[#141517]">S</span>
          <span className="text-lg font-bold tracking-tight text-[#EAE4D7]">Study<span className="text-[#DFB47A]">Planner</span><span className="text-[#8C857B]">.</span></span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `text-sm transition ${isActive ? 'text-[#DFB47A]' : 'text-[#8C857B] hover:text-[#EAE4D7]'}`}>
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="hidden md:block"><Link to="/login" className="gold-button !px-5 !py-2.5 text-sm">Get started <span>↗</span></Link></div>
        <button className="rounded-lg border border-[#2C2E30] px-3 py-2 text-[#DFB47A] md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? '✕' : '☰'}</button>
      </nav>
      {open && <div className="border-t border-[#2C2E30] px-6 py-4 md:hidden">{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)} className="block py-3 text-sm text-[#EAE4D7]">{link.label}</NavLink>)}<Link to="/login" onClick={() => setOpen(false)} className="gold-button mt-2 w-full">Get started ↗</Link></div>}
    </header>
  )
}
export default Navbar
