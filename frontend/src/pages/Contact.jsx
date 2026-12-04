import { useTranslation } from 'react-i18next'
import Seo from '../components/Seo.jsx'
import { Section } from '../components/ui.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { site } from '../data/site.js'

const INFO_KEYS = ['email', 'phone', 'address', 'hours']

export default function Contact() {
  const { t } = useTranslation()
  const rows = INFO_KEYS.filter((key) => site[key]).map((key) => [key, site[key]])
  const hasInfo = rows.length > 0 || site.whatsapp
  return (
    <>
      <Seo page="contact" />
      <section className="page-hero dark">
        <div className="wrap"><h1>{t('contact.title')}</h1><p className="lead">{t('contact.text')}</p></div>
      </section>
      <Section tone="light">
        <div className={hasInfo ? 'split' : undefined}>
          <ContactForm />
          {hasInfo && (
            <aside>
              <h2>{t('contact.infoTitle')}</h2>
              <dl>{rows.map(([key, value]) => <div key={key}><dt>{t(`contact.${key}`)}</dt><dd>{value}</dd></div>)}</dl>
              {site.whatsapp && <a className="btn btn--primary" href={`https://wa.me/${site.whatsapp}`}>{t('contact.whatsappCta')}</a>}
            </aside>
          )}
        </div>
      </Section>
    </>
  )
}
