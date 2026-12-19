import { openSms } from '../utils/openExternal'
import { COMPANY } from '../data/content'

/** SMS outside FB/Messenger; inside those WebViews opens WhatsApp (sms: is blocked). */
export default function SmsLink({ className = '', children, ...rest }) {
  return (
    <a href={COMPANY.smsHref} className={className} onClick={openSms} {...rest}>
      {children}
    </a>
  )
}
