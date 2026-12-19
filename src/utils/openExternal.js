import { COMPANY } from '../data/content'

/** Facebook / Instagram / Messenger in-app browsers block many deep links + window.open. */
export function isInAppBrowser(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /FBAN|FBAV|FB_IAB|FBIOS|FB4A|FBAV\/|Instagram|Messenger|Line\/|IABMV/i.test(ua)
}

export function isMobileDevice(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
}

/** Most reliable WhatsApp URL across Safari, Chrome, and FB/Messenger WebViews. */
export function getWhatsAppHref() {
  return COMPANY.whatsappUniversalHref
}

/**
 * Open WhatsApp.
 * In Facebook/Messenger WebViews: never window.open (blocked) and never preventDefault —
 * let the real <a> navigate (target=_top) so the OS can hand off to the WhatsApp app.
 */
export function openWhatsApp(event) {
  if (isInAppBrowser()) {
    // Allow the anchor's default navigation.
    return
  }

  event?.preventDefault?.()
  window.open(getWhatsAppHref(), '_blank', 'noopener,noreferrer')
}

/** Open the device Messages / SMS app (never WhatsApp). */
export function openSms(event) {
  event?.preventDefault?.()
  window.location.href = COMPANY.smsHref
}
