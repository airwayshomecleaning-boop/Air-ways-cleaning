import ReviewsSection from '../components/sections/ReviewsSection'
import TrackRecord from '../components/sections/TrackRecord'
import { COMPANY } from '../data/content'

const EXTRA = [
  {
    quote:
      'They cleaned every vent in our two-story home and left zero mess. Air feels fresher already.',
    name: 'Michael K.',
    initials: 'MK',
    color: 'bg-sky-600',
    service: 'Air Vent Cleaning',
  },
  {
    quote:
      'Quoted fairly, showed up on time, and the 40% discount made it a no-brainer. Highly recommend AirWays.',
    name: 'Priya S.',
    initials: 'PS',
    color: 'bg-rose-500',
    service: 'Air Duct Cleaning',
  },
  {
    quote:
      'Emergency dryer vent booking same day — technicians were courteous and explained the fire risk clearly.',
    name: 'David H.',
    initials: 'DH',
    color: 'bg-amber-600',
    service: 'Dryer Vent Cleaning',
  },
]

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-surface py-14 text-center sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-3xl font-extrabold text-navy sm:text-5xl">Customer Reviews</h1>
          <p className="mt-4 text-base text-muted sm:text-lg">
            Real feedback from homeowners who chose AirWays Home Cleaning for duct, vent, and
            chimney services.
          </p>
        </div>
      </section>
      <ReviewsSection showCta={false} />

      <section className="bg-white pb-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {EXTRA.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl bg-surface p-7 ring-1 ring-navy/5"
            >
              <p className="text-[15px] italic leading-relaxed text-navy/80">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white ${review.color}`}
                >
                  {review.initials}
                </span>
                <div>
                  <p className="font-bold text-navy">{review.name}</p>
                  <p className="text-sm text-muted">{review.service}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={COMPANY.smsHref}
            className="inline-flex rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Get Your Free Quote
          </a>
        </div>
      </section>
      <TrackRecord />
    </>
  )
}
