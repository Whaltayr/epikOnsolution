import { Head } from 'vite-react-ssg'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LANGS } from '../i18n/index.js'
import { site } from '../data/site.js'

export default function Seo({ page }) {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()
  const rest = pathname.replace(/^\/(en|pt)/, '')
  return (
    <Head>
      <title>{t(`seo.${page}.title`)}</title>
      <meta name="description" content={t(`seo.${page}.description`)} />
      <link rel="canonical" href={`${site.url}/${i18n.language}${rest}`} />
      {LANGS.map((code) => <link key={code} rel="alternate" hrefLang={code} href={`${site.url}/${code}${rest}`} />)}
    </Head>
  )
}
