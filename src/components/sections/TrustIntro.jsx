import { Award, Leaf, ShieldCheck, Star } from 'lucide-react'

const BADGES = [
  { icon: Award, label: 'NADCA Certified' },
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: Star, label: '5-Star Rated' },
  { icon: Leaf, label: 'EPA-Safe Products' },
]

const STATS = [
  { value: '100%', label: 'Satisfaction Rate' },
  { value: '15+', label: 'Years Experience' },
  { value: 'Local', label: 'Family Owned' },
]

export default function TrustIntro() {
  return (
    <section className="bg-white">
      <div className="bg-surface py-8 sm:py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:gap-8 md:grid-cols-4 sm:px-6">
          {BADGES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <Icon className="h-8 w-8 text-brand sm:h-9 sm:w-9" strokeWidth={1.75} />
              <span className="text-xs font-bold uppercase tracking-wide text-navy sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
          Trusted In Your Community
        </p>
        <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
          Your Local Partner in Home Health & Safety
        </h2>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          AirWays Home Cleaning specializes in professional air duct cleaning, dryer vent
          clearance, and chimney services. With certified technicians, hospital-grade equipment,
          and a commitment to excellence, we help local homeowners breathe easier and live safer.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-16">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold text-brand sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
