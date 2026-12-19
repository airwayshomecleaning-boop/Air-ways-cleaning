import { openSms } from '../utils/openExternal'
import { COMPANY } from '../data/content'

/** SMS link that works outside Facebook/Messenger in-app browser, with a clear fallback inside it. */
export default function SmsLink({ className = '', children, ...rest }) {
  return (
    <a href={COMPANY.smsHref} className={className} onClick={openSms} {...rest}>
      {children}
    </a>
  )
}
