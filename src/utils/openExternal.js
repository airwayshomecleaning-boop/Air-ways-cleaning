import { COMPANY } from '../data/content'

/** Facebook / Instagram / Messenger in-app browsers block many deep links. */
export function isInAppBrowser(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|Line\//i.test(ua)
}

export function isMobileDevice(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
}

/** Most reliable WhatsApp URL across Safari, Chrome, and FB/Messenger WebViews. */
export function getWhatsAppHref() {
  return COMPANY.whatsappUniversalHref
}

/**
 * Open WhatsApp. Uses https://wa.me (not whatsapp://) so Messenger/FB in-app browser can hand off.
 * Navigates in the same window inside in-app browsers (target=_blank is often blocked).
 */
export function openWhatsApp(event) {
  event?.preventDefault?.()
  const href = getWhatsAppHref()
  if (isInAppBrowser()) {
    window.location.href = href
    return
  }
  window.open(href, '_blank', 'noopener,noreferrer')
}

/**
 * Open SMS / Messages. In FB WebView, sms: often fails — copy number + try navigate + prompt.
 */
export function openSms(event) {
  event?.preventDefault?.()
  const href = COMPANY.smsHref

  if (isInAppBrowser()) {
    const number = COMPANY.phone
    try {
      navigator.clipboard?.writeText(COMPANY.phoneDigits.replace(/^\+/, ''))
    } catch {
      // ignore clipboard failures
    }
    window.alert(
      `To text us, open this page in Safari or Chrome, or message ${number} directly.\n\nNumber copied if clipboard is available.`,
    )
    // Still attempt sms: — works on some WebViews after alert
    window.location.href = href
    return
  }

  window.location.href = href
}
