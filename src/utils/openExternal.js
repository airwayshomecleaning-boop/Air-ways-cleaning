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
 */
export function getSmsHref({ plain = false } = {}) {
  const phone = COMPANY.phoneDigits
  if (plain) return `sms:${phone}`

  const body = encodeURIComponent(QUOTE_SMS_BODY)
  if (isIOS()) return `sms:${phone}&body=${body}`
  return `sms:${phone}?body=${body}`
}

/** Best-effort SMS open — Facebook iOS often blocks sms: entirely. */
export function tryOpenSms() {
  const href = getSmsHref()

  try {
    window.top.location.href = href
  } catch {
    window.location.href = href
  }

  // Secondary attempts some WebViews allow when location is ignored
  try {
    const iframe = document.createElement('iframe')
    iframe.style.display = 'none'
    iframe.src = getSmsHref({ plain: true })
    document.body.appendChild(iframe)
    setTimeout(() => iframe.remove(), 1500)
  } catch {
    // ignore
  }

  try {
    const a = document.createElement('a')
    a.href = href
    a.setAttribute('target', '_top')
    a.rel = 'noopener noreferrer'
    a.style.display = 'none'
    document.body.appendChild(a)
    a.click()
    a.remove()
  } catch {
    // ignore
  }
}

export async function copyPhoneNumber() {
  const value = COMPANY.phone
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // fall through
  }

  try {
    const input = document.createElement('input')
    input.value = value
    input.setAttribute('readonly', '')
    input.style.position = 'fixed'
    input.style.top = '-9999px'
    document.body.appendChild(input)
    input.select()
    input.setSelectionRange(0, value.length)
    const ok = document.execCommand('copy')
    input.remove()
    return ok
  } catch {
    return false
  }
}

/**
 * Open the device Messages / SMS app (never WhatsApp).
 * Outside Facebook: navigate to sms:. Inside Facebook: handled by SmsLink UI
 * because Meta often blocks the sms: scheme completely.
 */
export function openSms(event) {
  if (isInAppBrowser()) {
    event?.preventDefault?.()
    tryOpenSms()
    return
  }

  event?.preventDefault?.()
  window.location.href = getSmsHref()
}
