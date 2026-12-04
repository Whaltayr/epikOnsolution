import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ImageSlot } from './ui.jsx'
import { PRICES, formatNad } from '../data/site.js'

export function ServiceCard({ item, to }) {
  const { t } = useTranslation()
  return (
    <article className="card card--link">
      <h3>{item.title}</h3>
      <p className="muted">{item.text}</p>
      <ul>{item.list.map((entry) => <li key={entry}>{entry}</li>)}</ul>
      <Link className="more" to={to}>{t('services.learn')}<span className="sr-only">: {item.title}</span></Link>
    </article>
  )
}

export function ProjectCard({ item }) {
  const { t } = useTranslation()
  return (
    <article className="card card--link">
      <ImageSlot className="slot--wide" />
      <span className="badge">{t('projects.concept')}</span>
      <h3>{item.title}</h3>
      <p className="muted">{item.text}</p>
    </article>
  )
}

export function PricingCard({ id, plan }) {
  const { t, i18n } = useTranslation()
  return (
    <article className="card price">
      <h3>{plan.name}</h3>
      <p className="muted small">{t('pricing.from')}</p>
      <p className="price__amount">{formatNad(PRICES[id])}</p>
      <p className="muted small">{t('pricing.once')}</p>
      <p>{plan.who}</p>
      <ul>{plan.items.map((entry) => <li key={entry}>{entry}</li>)}</ul>
      <Link className="btn btn--primary" to={`/${i18n.language}/contact`}>{t('pricing.cta')}</Link>
    </article>
  )
}
