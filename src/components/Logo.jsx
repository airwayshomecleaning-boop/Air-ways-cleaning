import { Link } from 'react-router-dom'
import { COMPANY } from '../data/content'

export default function Logo({ variant = 'dark', className = '' }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center transition hover:opacity-90 ${className}`}
      aria-label={COMPANY.name}
    >
      <img
        src="/logo.jpeg"
        alt={COMPANY.name}
        className={`w-auto object-contain ${
          variant === 'light'
            ? 'h-14 rounded-lg bg-white p-1 sm:h-16'
            : 'h-12 sm:h-14'
        }`}
      />
    </Link>
  )
}
