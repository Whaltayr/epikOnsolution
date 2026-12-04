const LIMITS = { name: 100, email: 150, phone: 40, business: 120, service: 120, budget: 60, message: 3000 }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const HONEYPOT_LIMIT = 50

const clean = (value, max) => String(value ?? '').trim().slice(0, max)

export function validateEnquiry(body = {}) {
  const data = Object.fromEntries(Object.entries(LIMITS).map(([key, max]) => [key, clean(body[key], max)]))
  data.honeypot = clean(body.website, HONEYPOT_LIMIT)

  const errors = {}
  if (!data.name) errors.name = 'required'
  if (!EMAIL_PATTERN.test(data.email)) errors.email = 'email'
  if (!data.message) errors.message = 'required'

  return { data, errors: Object.keys(errors).length ? errors : null }
}
