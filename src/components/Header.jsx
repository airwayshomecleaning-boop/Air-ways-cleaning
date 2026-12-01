import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import FacebookIcon from './FacebookIcon'
import { COMPANY, NAV_LINKS, SERVICES } from '../data/content'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const dropdownRef = useRef(null)
  const closeTimer = useRef(null)

  const onServicePage = location.pathname.startsWith('/services')

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  const openServices = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }

  const scheduleCloseServices = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160)
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${
        scrolled ? 'shadow-md shadow-navy/5' : 'shadow-sm shadow-navy/5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <div
                key={link.path}
                className="relative"
                ref={dropdownRef}
                onMouseEnter={openServices}
                onMouseLeave={scheduleCloseServices}
              >
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                    onServicePage || servicesOpen
                      ? 'text-brand'
                      : 'text-navy/80 hover:text-brand'
                  }`}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {servicesOpen && (
                  <div
                    className="absolute left-0 top-full z-50 pt-2"
                    onMouseEnter={openServices}
                    onMouseLeave={scheduleCloseServices}
                  >
                    <div className="min-w-[240px] overflow-hidden rounded-xl bg-white py-2 shadow-xl shadow-navy/15 ring-1 ring-navy/10">
                      <Link
                        to="/services"
                        className="block px-4 py-2.5 text-sm font-semibold text-navy/70 transition hover:bg-surface hover:text-brand"
                      >
                        All Services
                      </Link>
                      <div className="my-1 border-t border-navy/8" />
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className={`block px-4 py-2.5 text-sm font-semibold transition hover:bg-surface hover:text-brand ${
                            location.pathname === `/services/${service.slug}`
                              ? 'bg-brand/10 text-brand'
                              : 'text-navy'
                          }`}
                        >
                          {service.shortTitle || service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'text-brand' : 'text-navy/80 hover:text-brand'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={COMPANY.facebook}
            target="_blank"
            rel="noreferrer"
            className="rounded-full p-2 text-navy transition hover:bg-surface hover:text-brand"
            aria-label="Facebook"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
          <a
            href={COMPANY.smsHref}
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Get Quote
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy/5 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4" aria-label="Mobile">
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <div key={link.path}>
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-semibold ${
                      onServicePage ? 'bg-brand/10 text-brand' : 'text-navy hover:bg-surface'
                    }`}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    aria-expanded={mobileServicesOpen}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-5 w-5 transition ${mobileServicesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="mb-1 ml-3 space-y-1 border-l-2 border-brand/30 pl-3">
                      <Link
                        to="/services"
                        className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-navy/70 hover:bg-surface hover:text-brand"
                      >
                        All Services
                      </Link>
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${
                            location.pathname === `/services/${service.slug}`
                              ? 'bg-brand/10 text-brand'
                              : 'text-navy hover:bg-surface hover:text-brand'
                          }`}
                        >
                          {service.shortTitle || service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-base font-semibold ${
                      isActive ? 'bg-brand/10 text-brand' : 'text-navy hover:bg-surface'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
            <a
              href={COMPANY.facebook}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center gap-2 rounded-lg px-4 py-3 font-semibold text-navy"
            >
              <FacebookIcon className="h-4 w-4" />
              Facebook
            </a>
            <a
              href={COMPANY.smsHref}
              className="mt-2 rounded-lg bg-brand px-4 py-3 text-center text-base font-bold text-white"
            >
              Get Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
