import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../data/content'

export default function BlogPage() {
  return (
    <>
      <section className="bg-navy-mid py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
            Resources
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
            Air Quality Tips & Guides
          </h1>
          <p className="mt-4 text-base text-white/75 sm:text-lg">
            Practical advice on duct cleaning, dryer vents, and keeping your home&apos;s air safer.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="flex flex-col rounded-2xl border border-navy/8 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-brand">
                {post.category}
              </span>
              <h2 className="mt-3 text-xl font-bold text-navy">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span className="text-muted">{post.date}</span>
                <Link to="/contact" className="font-semibold text-brand hover:underline">
                  Get a Quote →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
