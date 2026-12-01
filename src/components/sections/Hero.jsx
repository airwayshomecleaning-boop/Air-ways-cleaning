import { Link } from 'react-router-dom'
import { MapPin, Star } from 'lucide-react'
import { COMPANY } from '../../data/content'

const HERO_IMG =
  'https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1800&q=80'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <img
        src={HERO_IMG}
        alt="Happy family with their dog at home"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/65 to-navy/80" />

      <div
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#f5efe6] opacity-90 sm:h-72 sm:w-72"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white opacity-95 sm:h-80 sm:w-80"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[78vh] max-w-5xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-24 lg:min-h-[84vh]">
        <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full bg-promo px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white sm:text-sm">
          <Star className="h-3.5 w-3.5 fill-white" />
          40% OFF — Offer Valid: Jul 13 – Jul 29
        </div>

        <h1 className="animate-fade-up delay-1 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
          Professional Air Duct Cleaning | #1 Rated | {COMPANY.name}
        </h1>

        <p className="animate-fade-up delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          {COMPANY.name} provides expert air duct cleaning, dryer vent cleaning, and chimney
          sweeping services to families and businesses.
        </p>

        <p className="animate-fade-up delay-3 mt-4 flex items-center gap-1.5 text-sm font-semibold text-amber-300 sm:text-base">
          <MapPin className="h-4 w-4" />
          Your Local Air Quality Experts
        </p>

        <div className="animate-fade-up delay-4 mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href={COMPANY.smsHref}
            className="rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:text-base"
          >
            Get a Free Quote
          </a>
          <Link
            to="/services"
            className="rounded-lg border-2 border-white px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 sm:text-base"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  )
}
