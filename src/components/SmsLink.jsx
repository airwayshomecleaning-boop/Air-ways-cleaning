import { useState } from 'react'
import { COMPANY } from '../data/content'
import {
  copyPhoneNumber,
  getSmsHref,
  isInAppBrowser,
  openSms,
  tryOpenSms,
} from '../utils/openExternal'

/**
 * Opens Messages / SMS. Outside Facebook this is a normal sms: link.
 * Inside Facebook/Messenger WebViews, Meta often blocks sms: — we still try,
 * then show a sheet so the user can copy the number or open Messages manually.
 */
export default function SmsLink({ className = '', children, ...rest }) {
  const [helpOpen, setHelpOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const inApp = typeof navigator !== 'undefined' && isInAppBrowser()
  const href = typeof navigator !== 'undefined' ? getSmsHref() : COMPANY.smsHref

  async function handleClick(event) {
    if (!inApp) {
      openSms(event)
      return
    }

    event.preventDefault()
    tryOpenSms()
    setCopied(false)
    setHelpOpen(true)
  }

  async function handleCopy() {
    const ok = await copyPhoneNumber()
    setCopied(ok)
  }

  return (
    <>
      <a href={href} className={className} onClick={handleClick} {...rest}>
        {children}
      </a>

      {helpOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/50 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sms-help-title"
          onClick={() => setHelpOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl shadow-navy/30 ring-1 ring-navy/10"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="sms-help-title" className="text-lg font-extrabold text-navy">
              Text us
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Facebook&apos;s in-app browser often blocks opening the Messages app.
              Copy our number, then paste it in Messages — or tap{' '}
              <span className="font-semibold text-navy">··· → Open in Safari / Chrome</span>{' '}
              and use Text Us again.
            </p>

            <p className="mt-4 text-center text-2xl font-extrabold tracking-wide text-navy">
              {COMPANY.phone}
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg bg-brand px-4 py-3 text-sm font-bold text-white transition hover:brightness-95"
              >
                {copied ? 'Number copied' : 'Copy number'}
              </button>

              <a
                href={href}
                onClick={() => tryOpenSms()}
                className="rounded-lg border-2 border-navy/15 px-4 py-3 text-center text-sm font-bold text-navy transition hover:bg-surface"
              >
                Try Open Messages
              </a>

              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-muted transition hover:text-navy"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
