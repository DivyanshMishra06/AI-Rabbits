import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const footerLinks = {
  Services: [
    { label: 'Website Development', href: '/services' },
    { label: 'Web Applications',    href: '/services' },
    { label: 'E-Commerce',          href: '/services' },
    { label: 'SaaS Development',    href: '/services' },
    { label: 'Custom Software',     href: '/services' },
  ],
  Company: [
    { label: 'Who We Are',     href: '/about' },
    { label: 'Contact Us',     href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use',   href: '/terms' },
    { label: 'Cookie Policy',  href: '/cookies' },
  ],
}

const socials = [
  { icon: FiGithub,   href: '#', label: 'GitHub'  },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FiTwitter,  href: '#', label: 'Twitter'  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-[#0A0A0F] border-t border-white/[0.06] overflow-hidden">
      {/* Top red glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link to="/" className="flex items-center mb-5 group w-fit">
              <Logo className="h-20 w-auto group-hover:opacity-90 transition-opacity duration-200" light />
            </Link>

            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-6">
              Transforming ideas into powerful digital products. Custom websites, web apps &amp; enterprise software solutions that help businesses grow.
            </p>

            {/* Contact */}
            <div className="space-y-3 mb-6">
              {[
                { icon: FiMail,   href: 'mailto:Divyansh.mishra@airabbitstech.com',    label: 'Divyansh.mishra@airabbitstech.com' },
                { icon: FiPhone,  href: 'https://wa.me/919236909926', label: '+91 9236909926' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-3 text-sm text-gray-500 hover:text-brand-400 transition-colors group/link"
                >
                  <span className="w-7 h-7 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover/link:bg-brand-500/20 transition-colors">
                    <Icon className="w-3.5 h-3.5 text-brand-400" />
                  </span>
                  {label}
                </a>
              ))}
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="w-7 h-7 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
                  <FiMapPin className="w-3.5 h-3.5 text-brand-400" />
                </span>
                India (Available Worldwide)
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-500 hover:text-brand-400 hover:border-brand-500/40 hover:bg-brand-500/10 transition-all flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-display font-semibold text-white text-xs uppercase tracking-[0.12em] mb-5">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 hover:text-brand-400 transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-sm">
            © {year} AI Rabbits. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link to="/privacy" className="text-gray-600 text-sm hover:text-brand-400 transition-colors">Privacy Policy</Link>
            <span className="text-gray-700">·</span>
            <Link to="/terms" className="text-gray-600 text-sm hover:text-brand-400 transition-colors">Terms of Use</Link>
            <span className="text-gray-700">·</span>
            <Link to="/cookies" className="text-gray-600 text-sm hover:text-brand-400 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
