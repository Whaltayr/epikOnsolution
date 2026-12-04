import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export const Button = ({ to, variant = 'primary', children }) => (
  <Link className={`btn btn--${variant}`} to={to}>{children}</Link>
)

export const Section = ({ tone = 'light', id, children }) => (
  <section className={`section ${tone}`} id={id}><div className="wrap">{children}</div></section>
)

export const SectionHeading = ({ title, text }) => (
  <header className="sh"><h2>{title}</h2>{text && <p className="muted">{text}</p>}</header>
)

// Temporary visual slot. Pass `src` (file in /public/images) to show a real image.
export function ImageSlot({ src, alt = '', className = '', priority = false }) {
  if (src) return <img className={`slot ${className}`} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} />
  return <div className={`slot ${className}`} aria-hidden="true" />
}

export function CallToAction({ tone = 'light', title }) {
  const { t, i18n } = useTranslation()
  return (
    <Section tone={tone}>
      <div className="cta">
        <h2>{title ?? t('cta.title')}</h2>
        <p className="muted">{t('cta.text')}</p>
        <Button to={`/${i18n.language}/contact`}>{t('cta.button')}</Button>
      </div>
    </Section>
  )
}
