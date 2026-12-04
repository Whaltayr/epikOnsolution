import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LANGS } from '../i18n/index.js'
import { NAV_PATHS } from '../data/site.js'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const pathWithoutLang = pathname.replace(/^\/(en|pt)/, '')
  const close = () => setOpen(false)

  return (
    <header className="nav dark">
      <div className="wrap nav__bar">
        {/* Replace this text with the official logo file when supplied */}
        <Link className="logo" to={`/${lang}`} onClick={close}>Epik Solutions</Link>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {t('nav.menu')}
        </button>
        <nav id="menu" className={`nav__menu${open ? ' is-open' : ''}`} aria-label="Main">
          {NAV_PATHS.map((path) => (
            <NavLink key={path} end={path === ''} to={`/${lang}${path && '/' + path}`} onClick={close}>
              {t(`nav.${path || 'home'}`)}
            </NavLink>
          ))}
          <div className="lang">
            {LANGS.map((code) => (
              <Link key={code} to={`/${code}${pathWithoutLang}`} lang={code} hrefLang={code}
                aria-current={code === lang ? 'true' : undefined} onClick={close}>
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link className="btn btn--primary" to={`/${lang}/contact`} onClick={close}>{t('nav.quote')}</Link>
        </nav>
      </div>
    </header>
  )
}
