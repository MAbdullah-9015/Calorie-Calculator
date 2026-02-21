import Link from 'next/link'
import { Flame } from 'lucide-react'

const footerLinks = {
  calculator: [
    { href: '/', label: 'Calorie Calculator' },
    { href: '/#calculator', label: 'BMR Calculator' },
    { href: '/#calculator', label: 'TDEE Calculator' },
  ],
  resources: [
    { href: '/blog', label: 'Blog' },
    { href: '/blog/bmr-vs-tdee-explained', label: 'BMR vs TDEE' },
    { href: '/blog/nhs-12-week-weight-loss-plan', label: 'NHS Weight Loss' },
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
    <footer className="bg-charcoal-900 text-charcoal-400">
      <div className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-coral-400 rounded-2xl flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-lg leading-tight">CalorieCalculator</span>
                <span className="text-xs text-coral-400 font-semibold">.uk</span>
              </div>
            </Link>
            <p className="text-sm text-charcoal-400">
              Free UK calorie calculator using NHS guidelines.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Calculator</h4>
            <ul className="space-y-3">
              {footerLinks.calculator.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm hover:text-coral-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-coral-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-coral-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-charcoal-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-charcoal-500">© {currentYear} CalorieCalculator.uk</p>
            <p className="text-xs text-center md:text-right max-w-xl text-charcoal-500">
              As an Amazon Associate, we earn from qualifying purchases. 
              This calculator is for educational purposes only. Consult a healthcare professional before making dietary changes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
