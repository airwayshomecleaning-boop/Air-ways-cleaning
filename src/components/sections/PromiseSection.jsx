import { BadgeCheck, Clock, Shield } from 'lucide-react'

const CARDS = [
  {
    icon: Shield,
    title: '100% Satisfaction Guarantee',
    body: "If you're not completely satisfied with our work, we'll make it right—no questions asked.",
    footer: 'Your happiness is our priority',
  },
  {
    icon: Clock,
    title: 'Same-Day Emergency Service',
    body: 'Urgent air quality issue? We offer same-day and next-day appointments for emergencies.',
    footer: 'Available 7 days a week',
  },
  {
    icon: BadgeCheck,
    title: 'Fully Licensed & Certified',
    body: 'NADCA-certified technicians, EPA-approved products, and full insurance coverage.',
    footer: 'Trusted industry experts',
  },
]

export default function PromiseSection() {
  return (
    <section className="bg-navy-mid py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
          Your Satisfaction Is Guaranteed
        </p>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          The AirWays Home Cleaning Promise
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
          Professional service, certified technicians, and unbeatable value—backed by our 100%
          satisfaction guarantee for every customer.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-[#243044] px-6 py-8 text-left transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Icon className="mx-auto mb-4 h-9 w-9 text-brand sm:mx-0" strokeWidth={1.75} />
                <h3 className="text-lg font-bold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{card.body}</p>
                <p className="mt-5 text-sm font-semibold text-brand">{card.footer}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
