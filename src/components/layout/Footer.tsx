import Link from 'next/link'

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
    <footer className="bg-gray-900 text-gray-400">
      <div className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-white font-semibold text-lg">
              CalorieCalculator<span className="text-gray-500">.uk</span>
            </Link>
            <p className="text-sm mt-3">
              Free UK calorie calculator using NHS guidelines.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-white mb-3 text-sm">Calculator</h4>
            <ul className="space-y-2">
              {footerLinks.calculator.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-3 text-sm">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-3 text-sm">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© {currentYear} CalorieCalculator.uk</p>
            <p className="text-xs text-center md:text-right max-w-xl">
              As an Amazon Associate, we earn from qualifying purchases. 
              This calculator is for educational purposes only. Consult a healthcare professional before making dietary changes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
