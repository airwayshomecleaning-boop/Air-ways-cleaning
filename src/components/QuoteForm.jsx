import { useState } from 'react'
import { CheckCircle2, Clock, Mail, Phone, Tag } from 'lucide-react'
import { COMPANY, SERVICE_OPTIONS } from '../data/content'

const initial = {
  service: '',
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  comments: '',
  smsOffers: false,
}

export default function QuoteForm({ compact = false }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (!form.service) next.service = 'Please select a service'
    if (!form.name.trim()) next.name = 'Full name is required'
    if (!form.phone.trim()) next.phone = 'Phone number is required'
    else if (!/^[\d\s()+-]{7,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email'
    if (!form.city.trim()) next.city = 'City is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setForm(initial)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-xl">
        <CheckCircle2 className="mb-4 h-14 w-14 text-chat" />
        <h3 className="text-2xl font-extrabold text-navy">Quote Request Received!</h3>
        <p className="mt-3 max-w-sm text-muted">
          Thanks for contacting AirWays Home Cleaning. We&apos;ll get back to you within 2 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          Submit Another Quote
        </button>
      </div>
    )
  }

  return (
    <div className={`grid gap-10 ${compact ? '' : 'lg:grid-cols-2 lg:gap-12'}`}>
      {!compact && (
        <div className="text-left text-white">
          <h3 className="mb-8 text-2xl font-bold">Contact Information</h3>

          <div className="space-y-7">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand">
                <Phone className="h-5 w-5 text-white" />
              </span>
              <div>
                <p className="font-semibold">Phone</p>
                <a href={COMPANY.phoneHref} className="text-lg font-bold text-brand hover:underline">
                  {COMPANY.phone}
                </a>
                <p className="mt-0.5 text-sm text-white/60">Available 7 days a week, 8AM–8PM</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand">
                <Mail className="h-5 w-5 text-white" />
              </span>
              <div>
                <p className="font-semibold">Email</p>
                <a href={COMPANY.emailHref} className="text-lg font-bold text-brand hover:underline">
                  {COMPANY.email}
                </a>
                <p className="mt-0.5 text-sm text-white/60">We respond within 2 hours</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand">
                <Clock className="h-5 w-5 text-white" />
              </span>
              <div>
                <p className="font-semibold">Hours</p>
                <p className="text-white/85">{COMPANY.hours}</p>
                <p className="mt-0.5 text-sm text-white/60">Same-day emergency service available</p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border-2 border-brand bg-navy-deep/60 p-5">
            <div className="mb-2 flex items-center gap-2 text-brand">
              <Tag className="h-5 w-5" />
              <span className="font-bold">Limited Time Offer</span>
            </div>
            <p className="text-sm leading-relaxed text-white/90">
              Book today and save 40% on all services. Bundle deals available!
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl bg-white p-6 shadow-xl sm:p-8"
      >
        <h3 className="mb-6 text-2xl font-extrabold text-navy">Get Your Free Quote</h3>

        <Field label="Service Needed" error={errors.service} required>
          <select
            value={form.service}
            onChange={(e) => update('service', e.target.value)}
            className={inputClass(errors.service)}
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Full Name" error={errors.name} required>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className={inputClass(errors.name)}
            placeholder="Jane Doe"
            autoComplete="name"
          />
        </Field>

        <Field label="Phone Number" error={errors.phone} required>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className={inputClass(errors.phone)}
            placeholder="(555) 123-4567"
            autoComplete="tel"
          />
        </Field>

        <Field label="Email Address" error={errors.email} required>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={inputClass(errors.email)}
            placeholder="jane@email.com"
            autoComplete="email"
          />
        </Field>

        <Field label="Address" error={errors.address}>
          <input
            type="text"
            value={form.address}
            onChange={(e) => update('address', e.target.value)}
            className={inputClass(errors.address)}
            placeholder="Your Street Address"
            autoComplete="street-address"
          />
        </Field>

        <Field label="City" error={errors.city} required>
          <input
            type="text"
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            className={inputClass(errors.city)}
            placeholder="Your city"
            autoComplete="address-level2"
          />
        </Field>

        <Field label="Additional Comments" error={errors.comments}>
          <textarea
            value={form.comments}
            onChange={(e) => update('comments', e.target.value)}
            className={`${inputClass(errors.comments)} min-h-[110px] resize-y`}
            placeholder="Tell us more about your needs..."
            rows={4}
          />
        </Field>

        <label className="mb-5 flex cursor-pointer items-start gap-3 rounded-lg border border-brand/40 bg-orange-50 px-4 py-3.5">
          <input
            type="checkbox"
            checked={form.smsOffers}
            onChange={(e) => update('smsOffers', e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-brand)]"
          />
          <span className="text-sm leading-relaxed text-navy/80">
            <span className="font-bold text-promo">Get 40% OFF:</span> Receive appointment
            reminders &amp; exclusive offers via SMS
          </span>
        </label>

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-brand py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          Request Free Quote
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          By submitting, you agree to be contacted about your service request.
        </p>
      </form>
    </div>
  )
}

function Field({ label, error, required, children }) {
  return (
    <div className="mb-4">
      <label className="mb-1.5 block text-sm font-semibold text-navy/80">
        {label}
        {required && <span className="text-promo"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-promo">{error}</p>}
    </div>
  )
}

function inputClass(error) {
  return `w-full rounded-lg border bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 ${
    error ? 'border-promo' : 'border-navy/15'
  }`
}
