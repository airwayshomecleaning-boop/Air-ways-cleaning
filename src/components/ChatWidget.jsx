import { useMemo } from 'react'
import { COMPANY } from '../data/content'

function isMobileDevice() {
  if (typeof navigator === 'undefined') return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  )
}

export default function ChatWidget() {
  const href = useMemo(
    () => (isMobileDevice() ? COMPANY.whatsappAppHref : COMPANY.whatsappHref),
    [],
  )

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <div className="animate-chat-nudge relative mr-1 max-w-[220px] rounded-2xl bg-white px-4 py-3 text-sm font-medium text-navy shadow-xl shadow-navy/20 ring-1 ring-navy/10">
        How can I help you?
        <span
          className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 bg-white ring-1 ring-navy/10"
          aria-hidden
        />
      </div>

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-chat text-white shadow-lg shadow-chat/40 transition hover:scale-105 hover:brightness-95"
        aria-label={`Chat on WhatsApp ${COMPANY.whatsapp}`}
      >
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden>
          <path d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.1.56 4.14 1.62 5.94L4 29l8.3-2.17a12.1 12.1 0 0 0 3.74.58h.01c6.64 0 12.04-5.36 12.04-11.96C28.09 8.36 22.68 3 16.04 3zm6.98 16.94c-.3.84-1.74 1.55-2.42 1.65-.62.09-1.4.13-2.26-.14-.52-.16-1.18-.38-2.04-.74-3.59-1.55-5.92-5.14-6.1-5.38-.18-.24-1.44-1.91-1.44-3.64s.91-2.58 1.24-2.94c.32-.35.71-.44.95-.44h.68c.22 0 .51-.08.8.61.3.72 1.02 2.49 1.11 2.67.09.18.15.39.03.63-.12.24-.18.39-.36.6-.18.21-.38.47-.54.63-.18.18-.36.37-.15.72.2.35.9 1.48 1.93 2.4 1.33 1.18 2.45 1.55 2.8 1.73.35.18.55.15.75-.09.2-.24.86-1 .91-1.34.06-.35.35-.53.59-.41.24.12 1.53.72 1.79.85.26.13.43.2.5.3.06.12.06.67-.24 1.51z" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-promo text-[11px] font-bold text-white ring-2 ring-white">
          1
        </span>
      </a>
    </div>
  )
}
