import Link from 'next/link'

const footerLinks = {
  calculator: [
    { href: '/', label: 'Calorie Calculator' },
    { href: '/bmr-calculator', label: 'BMR Calculator' },
    { href: '/tdee-calculator', label: 'TDEE Calculator' },
    { href: '/calorie-deficit-calculator', label: 'Calorie Deficit Calculator' },
  ],
  resources: [
    { href: '/blog', label: 'Blog' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/disclaimer', label: 'Disclaimer' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-cursor-canvas border-t border-cursor-hairline">
      <div className="container-custom py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-0.5">
              <span className="font-display text-lg font-bold tracking-tight text-cursor-ink">Calorie</span>
              <span className="font-display text-lg font-bold tracking-tight text-cursor-primary">Calculator</span>
            </Link>
            <p className="text-sm mt-3 text-cursor-body">
              Free UK calorie calculator using NHS guidelines.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-cursor-ink mb-3 text-sm">Calculator</h4>
            <ul className="space-y-2">
              {footerLinks.calculator.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm text-cursor-body hover:text-cursor-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cursor-ink mb-3 text-sm">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cursor-body hover:text-cursor-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cursor-ink mb-3 text-sm">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cursor-body hover:text-cursor-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cursor-hairline">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-cursor-muted">&copy; {currentYear} CalorieCalculator.uk</p>
            <p className="text-xs text-center md:text-right max-w-xl text-cursor-muted">
              This calculator is for educational purposes only. Consult a healthcare professional before making dietary changes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
