'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, Calculator } from 'lucide-react'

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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-warm-light shadow-sm">
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 overflow-hidden">
              <Image
                src="/logo.png"
                alt="CalorieCalculator.uk logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="font-bold text-brand-near-black text-base leading-tight">Calorie Calculator</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-brand-warm-dark hover:text-brand-dark-green hover:bg-brand-light-mint rounded-lg transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/#calculator" className="btn-primary text-sm py-2 px-4">
              <Calculator className="w-4 h-4" />
              Calculate Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 -mr-2 text-brand-warm-dark hover:text-brand-near-black hover:bg-brand-light-surface rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-brand-warm-light bg-white shadow-lg">
          <div className="container-custom py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 text-brand-warm-dark font-medium hover:text-brand-dark-green hover:bg-brand-light-mint rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/#calculator"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full justify-center"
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
