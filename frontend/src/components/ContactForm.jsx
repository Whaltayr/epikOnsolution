import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const API_URL = import.meta.env.VITE_API_URL ?? ''
const REQUIRED = ['name', 'email', 'message']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = 'required'
  if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'email'
  if (!data.message.trim()) errors.message = 'required'
  return errors
}

export default function ContactForm() {
  const { t } = useTranslation()
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errors, setErrors] = useState({})
  const services = t('services.items', { returnObjects: true })

  async function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('loading')
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(response.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') return <p role="status" className="notice">{t('form.success')}</p>

  const attrs = (name, extra) => ({
    id: name, name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...extra,
  })
  const field = (name, control) => (
    <div className="field">
      <label htmlFor={name}>
        {t(`form.${name}`)}
        {!REQUIRED.includes(name) && <span className="muted"> {t('form.optional')}</span>}
      </label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="error">{t(`form.errors.${errors[name]}`)}</p>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} noValidate className="form">
      {field('name', <input {...attrs('name', { type: 'text', autoComplete: 'name' })} />)}
      {field('email', <input {...attrs('email', { type: 'email', autoComplete: 'email' })} />)}
      {field('phone', <input {...attrs('phone', { type: 'tel', autoComplete: 'tel' })} />)}
      {field('business', <input {...attrs('business', { type: 'text', autoComplete: 'organization' })} />)}
      {field('service', (
        <select {...attrs('service')} defaultValue="">
          <option value="">{t('form.choose')}</option>
          {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
          <option value={t('form.other')}>{t('form.other')}</option>
        </select>
      ))}
      {field('budget', <input {...attrs('budget', { type: 'text' })} />)}
      {field('message', <textarea {...attrs('message', { rows: 6 })} />)}
      {/* Honeypot: hidden from people, filled in by bots */}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn--primary" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? t('form.sending') : t('form.send')}
      </button>
      {status === 'error' && <p role="alert" className="error">{t('form.failure')}</p>}
    </form>
  )
}
