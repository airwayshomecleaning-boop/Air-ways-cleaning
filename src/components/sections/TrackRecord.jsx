const STATS = [
  { value: '10,000+', label: 'Happy Customers' },
  { value: '15+', label: 'Years Experience' },
  { value: '100%', label: 'Satisfaction Rate' },
  { value: '4.9★', label: 'Average Rating' },
]

export default function TrackRecord() {
  return (
    <section className="bg-brand py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Proven Track Record</h2>
        <p className="mt-2 text-base text-white/90 sm:text-lg">Numbers that speak for themselves</p>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white/15 px-4 py-7 backdrop-blur-sm transition hover:bg-white/20"
            >
              <p className="text-3xl font-extrabold text-white sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-sm text-white/90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
