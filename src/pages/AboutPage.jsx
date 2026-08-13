import AboutTeam from '../components/sections/AboutTeam'
import TrustIntro from '../components/sections/TrustIntro'
import TrackRecord from '../components/sections/TrackRecord'

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-mid py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
            About Us
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
            Family-Owned. Locally Trusted.
          </h1>
          <p className="mt-4 text-base text-white/75 sm:text-lg">
            AirWays Home Cleaning has helped thousands of US families breathe cleaner air with
            professional duct cleaning, air vent cleaning, and related home safety services.
          </p>
        </div>
      </section>
      <AboutTeam showCta={false} />
      <TrustIntro />
      <TrackRecord />
    </>
  )
}
