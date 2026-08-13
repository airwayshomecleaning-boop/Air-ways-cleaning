import { Link } from 'react-router-dom'
import { Users } from 'lucide-react'

const TEAM_IMG =
  'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1000&q=80'

export default function AboutTeam({ showCta = true }) {
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand sm:text-sm">
            <Users className="h-4 w-4 text-navy" />
            Meet Experts
          </p>
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            People Who Care About Your Home
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Our NADCA-trained technicians specialize in duct cleaning and air vent cleaning for US
            homeowners. Every visit includes a clear walkthrough, before-and-after photos, and a
            spotless cleanup — so your family can breathe easier the same day.
          </p>

          <div className="mt-8 flex gap-12">
            <div>
              <p className="text-3xl font-extrabold text-brand">15+</p>
              <p className="mt-1 text-sm text-muted">Years Exp.</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-brand">100%</p>
              <p className="mt-1 text-sm text-muted">Background Checked</p>
            </div>
          </div>

          {showCta && (
            <Link
              to="/about"
              className="mt-8 inline-flex items-center rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-mid"
            >
              Meet Our Team →
            </Link>
          )}
        </div>

        <div className="relative">
          <img
            src={TEAM_IMG}
            alt="AirWays Home Cleaning technicians at work"
            className="w-full rounded-2xl object-cover shadow-xl shadow-navy/15"
          />
        </div>
      </div>
    </section>
  )
}
