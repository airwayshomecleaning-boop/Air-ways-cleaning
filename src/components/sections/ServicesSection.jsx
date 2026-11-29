import { Link } from 'react-router-dom'
import { Award, Leaf, Shield, Star } from 'lucide-react'
import { SERVICES } from '../../data/content'

const ICONS = {
  leaf: Leaf,
  shield: Shield,
  star: Star,
}

export default function ServicesSection({ id = 'services' }) {
  return (
    <section id={id} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand sm:text-sm">
            <Award className="h-4 w-4" />
            Professional Services
          </p>
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">What We Do Best</h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Expert cleaning solutions for your home&apos;s critical air quality systems.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] || Star
            return (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-md shadow-navy/8 ring-1 ring-navy/5 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <article>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white ${service.badgeColor}`}
                    >
                      {service.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <Icon className="mb-3 h-6 w-6 text-brand" strokeWidth={1.75} />
                    <h3 className="text-xl font-bold text-navy group-hover:text-brand">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                    <span className="mt-4 inline-block text-sm font-bold text-brand">
                      Learn more →
                    </span>
                  </div>
                </article>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
