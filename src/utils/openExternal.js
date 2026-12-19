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
 * Open SMS / Messages. Facebook/Messenger/Instagram WebViews block sms: links,
 * so hand off to WhatsApp (wa.me) there instead of an alert.
 */
export function openSms(event) {
  event?.preventDefault?.()

  if (isInAppBrowser()) {
    openWhatsApp()
    return
  }

  window.location.href = COMPANY.smsHref
}
