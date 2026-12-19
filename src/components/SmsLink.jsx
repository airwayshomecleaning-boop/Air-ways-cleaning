import { COMPANY } from '../data/content'
import { getSmsHref, isInAppBrowser, openSms } from '../utils/openExternal'

/** Opens the device SMS / Messages app. */
export default function SmsLink({ className = '', children, ...rest }) {
  const inApp = typeof navigator !== 'undefined' && isInAppBrowser()
  const href = typeof navigator !== 'undefined' ? getSmsHref() : COMPANY.smsHref

  return (
    <a
      href={href}
      target={inApp ? '_top' : undefined}
      rel={inApp ? 'noopener noreferrer' : undefined}
      className={className}
      onClick={openSms}
      {...rest}
    >
      {children}
    </a>
  )
}
