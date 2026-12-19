import { COMPANY, QUOTE_SMS_BODY } from '../data/content'

/** Facebook / Instagram / Messenger in-app browsers block many deep links + window.open. */
export function isInAppBrowser(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /FBAN|FBAV|FB_IAB|FBIOS|FB4A|FBAV\/|Instagram|Messenger|Line\/|IABMV/i.test(ua)
}

export function isMobileDevice(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
}

function isIOS(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /iPad|iPhone|iPod/i.test(ua)
}

function isAndroid(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /Android/i.test(ua)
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

/**
 * Platform-correct sms: URL.
 * iOS wants sms:number&body=… ; Android wants sms:number?body=…
 * Inside Android FB WebView, an intent:// URL is more likely to hand off to Messages.
 */
export function getSmsHref() {
  const phone = COMPANY.phoneDigits
  const body = encodeURIComponent(QUOTE_SMS_BODY)

  if (isAndroid() && isInAppBrowser()) {
    return `intent://${phone}?body=${body}#Intent;scheme=sms;action=android.intent.action.SENDTO;end`
  }

  if (isIOS()) {
    return `sms:${phone}&body=${body}`
  }

  return `sms:${phone}?body=${body}`
}

/**
 * Open the device Messages / SMS app (never WhatsApp).
 * In FB WebView: do not preventDefault — same native-link pattern as WhatsApp.
 */
export function openSms(event) {
  if (isInAppBrowser()) {
    return
  }

  event?.preventDefault?.()
  window.location.href = getSmsHref()
}
