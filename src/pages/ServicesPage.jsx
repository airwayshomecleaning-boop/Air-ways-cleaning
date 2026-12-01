import ServicesSection from '../components/sections/ServicesSection'
import PromiseSection from '../components/sections/PromiseSection'
import { COMPANY } from '../data/content'

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-mid py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
            Our Expertise
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
            Air Quality Services Built for US Homes
          </h1>
          <p className="mt-4 text-base text-white/75 sm:text-lg">
            From duct and air vent cleaning to dryer vents and chimneys — certified technicians,
            hospital-grade equipment, and a 100% satisfaction guarantee.
          </p>
          <a
            href={COMPANY.smsHref}
            className="mt-8 inline-flex rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Get a Free Quote
          </a>
        </div>
      </section>
      <ServicesSection />
      <PromiseSection />
    </>
  )
}
