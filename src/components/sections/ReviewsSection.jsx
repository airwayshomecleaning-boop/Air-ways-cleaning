import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { REVIEWS } from '../../data/content'

export default function ReviewsSection({ showCta = true, limit }) {
  const items = limit ? REVIEWS.slice(0, limit) : REVIEWS

  return (
    <section id="reviews" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand sm:text-sm">
            <Star className="h-4 w-4 fill-brand" />
            Real Stories
          </p>
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">What Our Customers Say</h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Don&apos;t just take our word for it—hear from real homeowners who&apos;ve experienced
            the AirWays Home Cleaning difference.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((review) => (
            <article
              key={review.name}
              className="flex flex-col rounded-2xl bg-white p-7 shadow-md shadow-navy/5 ring-1 ring-navy/5"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand text-brand" />
                ))}
              </div>
              <p className="flex-1 text-[15px] italic leading-relaxed text-navy/80">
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

        {showCta && (
          <div className="mt-10 text-center">
            <Link
              to="/reviews"
              className="inline-flex rounded-lg bg-brand px-7 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Read More Reviews →
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
