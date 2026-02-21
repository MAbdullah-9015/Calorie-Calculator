'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Calculator, Flame } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#calculator', label: 'Calculator' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-lime-200/80 shadow-sm">
      <div className="container-custom">
        <nav className="flex items-center justify-between h-18 py-4">
          {/* Logo - Fitcalo inspired */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-coral-400 rounded-2xl flex items-center justify-center shadow-lg shadow-coral-400/25 group-hover:shadow-coral-400/40 transition-shadow">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-charcoal-900 text-lg leading-tight">CalorieCalculator</span>
              <span className="text-xs text-coral-500 font-semibold">.uk</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-charcoal-600 hover:text-coral-500 hover:bg-coral-50 rounded-xl transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/#calculator" className="btn-primary text-sm">
              <Calculator className="w-4 h-4" />
              Calculate Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 -mr-2 text-charcoal-600 hover:text-charcoal-900 hover:bg-lime-100 rounded-xl transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu - Fitcalo inspired */}
      {isOpen && (
        <div className="md:hidden border-t border-lime-200 bg-white shadow-lg">
          <div className="container-custom py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-4 text-charcoal-700 font-medium hover:text-coral-500 hover:bg-coral-50 rounded-2xl transition-colors min-h-[56px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/#calculator"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full justify-center min-h-[56px]"
              >
                <Calculator className="w-4 h-4" />
                Calculate Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
