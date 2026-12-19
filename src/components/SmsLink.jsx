import { openSms } from '../utils/openExternal'
import { COMPANY } from '../data/content'

/** Opens the device SMS / Messages app. */
export default function SmsLink({ className = '', children, ...rest }) {
  return (
    <a href={COMPANY.smsHref} className={className} onClick={openSms} {...rest}>
      {children}
    </a>
  )
}
