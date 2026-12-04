import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { NAV_PATHS, site } from '../data/site.js'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const services = t('services.items', { returnObjects: true })
  const details = [site.email, site.phone, site.address].filter(Boolean)

  return (
    <footer className="footer dark">
      <div className="wrap footer__grid">
        <div>
          <p className="logo">Epik Solutions</p>
          <p className="muted">{t('footer.text')}</p>
          {details.map((d) => <p key={d} className="muted">{d}</p>)}
        </div>
        <nav aria-label="Footer">
          {NAV_PATHS.map((path) => (
            <Link key={path} to={`/${lang}${path && '/' + path}`}>{t(`nav.${path || 'home'}`)}</Link>
          ))}
        </nav>
        <div>
          <h2 className="footer__title">{t('footer.services')}</h2>
          <ul className="plain">{services.map((s) => <li key={s.title}>{s.title}</li>)}</ul>
        </div>
      </div>
      <div className="wrap"><p className="muted small">© {new Date().getFullYear()} {site.name}. {t('footer.rights')}</p></div>
    </footer>
  )
}
