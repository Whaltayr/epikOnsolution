import { useMemo } from 'react'
import { Outlet } from 'react-router-dom'
import { I18nextProvider, useTranslation } from 'react-i18next'
import i18n from '../i18n/index.js'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

// A cloned i18n instance per language keeps /en and /pt independent (safe for prerendering).
function Shell() {
  const { t } = useTranslation()
  return (
    <>
      <a className="skip" href="#main">{t('nav.skip')}</a>
      <Navbar />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}

export default function Layout({ lang }) {
  const instance = useMemo(() => i18n.cloneInstance({ lng: lang }), [lang])
  return <I18nextProvider i18n={instance}><Shell /></I18nextProvider>
}
