'use client'
import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-blur' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-white text-lg leading-tight">
                Manav<span className="text-orange-400">.</span>
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(l => (
                <a key={l.href} href={l.href}
                  className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium">
                  {l.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <a href="#contact"
              className="hidden md:inline-flex btn-primary text-sm py-2.5 px-5">
              Get Leads Now
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white transition-colors">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden nav-blur border-t border-orange-500/10">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map(l => (
                <a key={l.href} href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-lg text-slate-300 hover:text-orange-400 hover:bg-orange-500/5 transition-all text-sm font-medium">
                  {l.label}
                </a>
              ))}
              <div className="pt-2">
                <a href="#contact" onClick={() => setOpen(false)}
                  className="btn-primary w-full justify-center text-sm">
                  Get Leads Now
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
