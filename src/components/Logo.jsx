import { Link } from 'react-router-dom'
import { COMPANY } from '../data/content'

export default function Logo({ variant = 'dark', className = '' }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy'
  const accent = 'text-brand'

  return (
    <Link to="/" className={`flex items-center gap-2.5 group ${className}`} aria-label={COMPANY.name}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-brand transition group-hover:scale-105">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden>
          <path
            d="M8 22 L20 10 L32 22 V32 H8 V22Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M20 6 V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M16 5 Q20 1 24 5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M13 3.5 Q20 -1.5 27 3.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      </span>
      <span className={`leading-tight ${textColor}`}>
        <span className="block text-[11px] font-bold uppercase tracking-[0.14em]">
          <span className={accent}>Air</span>Ways
        </span>
        <span className="block text-sm font-extrabold tracking-tight sm:text-[15px]">
          Home Cleaning
        </span>
      </span>
    </Link>
  )
}
