import { Link, Navigate, useParams } from 'react-router-dom'
import SmsLink from '../components/SmsLink'
import {
  Award,
  Heart,
  Home,
  Leaf,
  Phone,
  Shield,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react'
import { COMPANY, SERVICE_DETAILS } from '../data/content'

const ICONS = {
  award: Award,
  leaf: Leaf,
  shield: Shield,
  heart: Heart,
  zap: Zap,
  wind: Wind,
  home: Home,
  lungs: Wind,
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = SERVICE_DETAILS[slug]

  if (!service) {
    return <Navigate to="/services" replace />
  }

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={service.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/85 to-navy" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            {service.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">
            {service.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/contact"
              className="rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:text-base"
            >
              Schedule Service
            </Link>
            <SmsLink className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 sm:text-base">
              <Phone className="h-4 w-4" />
              Text {COMPANY.phone}
            </SmsLink>
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            {service.beforeAfterHeading}
          </h2>
          <div
            className={`relative mt-8 rounded-2xl shadow-xl shadow-navy/15 ring-1 ring-navy/5 ${
              service.showBeforeAfterLabels === false
                ? 'overflow-x-auto overscroll-x-contain'
                : 'overflow-hidden'
            }`}
          >
            <img
              src={service.beforeAfterImage}
              alt={`${service.title} before and after results`}
              className={
                service.showBeforeAfterLabels === false
                  ? 'h-auto w-full min-w-[720px] object-contain sm:min-w-0'
                  : 'aspect-[16/9] w-full object-cover sm:aspect-[21/9]'
              }
            />
            {service.showBeforeAfterLabels !== false && (
              <>
                <div className="pointer-events-none absolute inset-0 flex">
                  <div className="flex w-1/2 items-end bg-gradient-to-t from-black/55 to-transparent p-4 sm:p-6">
                    <span className="text-sm font-extrabold uppercase tracking-widest text-white sm:text-base">
                      Before →
                    </span>
                  </div>
                  <div className="flex w-1/2 items-end justify-end bg-gradient-to-t from-black/35 to-transparent p-4 sm:p-6">
                    <span className="text-sm font-extrabold uppercase tracking-widest text-white sm:text-base">
                      ← After
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/80" />
              </>
            )}
          </div>
          {service.showBeforeAfterLabels === false && (
            <p className="mt-2 text-center text-xs text-muted sm:hidden">
              Swipe sideways to see the full graphic
            </p>
          )}
        </div>
      </section>

      {/* What is */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <img
            src={service.aboutImage}
            alt={service.aboutHeading}
            className="w-full rounded-2xl object-cover shadow-xl shadow-navy/10 aspect-[4/5] max-h-[560px]"
          />
          <div>
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
              {service.aboutHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {service.aboutParagraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-navy sm:text-4xl">
            Why Choose {COMPANY.name}?
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.whyChoose.map((item) => {
              const Icon = ICONS[item.icon] || Sparkles
              return (
                <div key={item.title} className="text-center sm:text-left">
                  <Icon className="mx-auto mb-4 h-9 w-9 text-brand sm:mx-0" strokeWidth={1.75} />
                  <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-navy-mid py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-white sm:text-4xl">
            {service.benefitsHeading}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {service.benefits.map((item) => {
              const Icon = ICONS[item.icon] || Sparkles
              return (
                <article
                  key={item.title}
                  className="rounded-2xl bg-[#2a3544] p-6 ring-1 ring-white/5"
                >
                  <Icon className="mb-3 h-8 w-8 text-brand" strokeWidth={1.75} />
                  <h3 className="text-lg font-bold text-brand">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{item.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-navy sm:text-4xl">
            {service.processHeading}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, i) => (
              <article
                key={step.title}
                className="rounded-2xl border-l-4 border-t-4 border-brand bg-white p-6 shadow-sm"
              >
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-8">
            {service.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-lg font-bold text-navy">{faq.q}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-navy px-6 py-8 text-center sm:px-10">
            <p className="text-xl font-bold text-white">Ready to schedule {service.title}?</p>
            <p className="mt-2 text-white/70">Get a free quote — same-day options available.</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white hover:bg-brand-dark"
              >
                Get Free Quote
              </Link>
              <SmsLink className="rounded-lg border border-white/30 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10">
                Text {COMPANY.phone}
              </SmsLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
