import QuoteForm from '../components/QuoteForm'

export default function ContactPage() {
  return (
    <section className="bg-navy-mid py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
            Get Your Free Quote — Save 40% Today!
          </h1>
          <p className="mt-4 text-base text-white/70 sm:text-lg">
            Fill out the form below and we&apos;ll get back to you within 2 hours.
          </p>
        </div>
        <QuoteForm />
      </div>
    </section>
  )
}
