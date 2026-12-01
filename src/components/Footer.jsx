import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import FacebookIcon from './FacebookIcon'
import { COMPANY } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-10 sm:flex-row sm:justify-center sm:gap-5 sm:px-6">
        <a
          href={COMPANY.smsHref}
          className="w-full rounded-lg bg-brand px-8 py-3.5 text-center text-base font-bold text-white transition hover:bg-brand-dark sm:w-auto"
        >
          Get Free Quote
        </a>
        <a
          href={COMPANY.smsHref}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-bold text-brand transition hover:bg-orange-50 sm:w-auto"
        >
          <Phone className="h-5 w-5" />
          Text {COMPANY.phone}
        </a>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo variant="light" className="mb-4" />
          <p className="mb-4 max-w-xs text-sm leading-relaxed text-white/70">{COMPANY.tagline}</p>
          <a
            href={COMPANY.facebook}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand"
            aria-label="Facebook"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Services', '/services'],
              ['Reviews', '/reviews'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="transition hover:text-brand">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold">Services</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>
              <Link to="/services/air-duct-cleaning" className="transition hover:text-brand">
                Air Duct Cleaning
              </Link>
            </li>
            <li>
              <Link to="/services/dryer-vent-cleaning" className="transition hover:text-brand">
                Dryer Vent Cleaning
              </Link>
            </li>
            <li>
              <Link to="/services/chimney-cleaning" className="transition hover:text-brand">
                Chimney Cleaning
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold">Contact</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <a href={COMPANY.smsHref} className="flex items-start gap-2.5 transition hover:text-brand">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                Text {COMPANY.phone}
              </a>
            </li>
            <li>
              <a href={COMPANY.emailHref} className="flex items-start gap-2.5 transition hover:text-brand">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {COMPANY.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              {COMPANY.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50 sm:text-sm">
        © 2026 {COMPANY.name}. All rights reserved.
      </div>
    </footer>
  )
}
