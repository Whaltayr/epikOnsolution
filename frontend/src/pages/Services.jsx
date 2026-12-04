import { useTranslation } from 'react-i18next'
import Seo from '../components/Seo.jsx'
import { Button, Section, SectionHeading, CallToAction } from '../components/ui.jsx'

export default function Services() {
  const { t, i18n } = useTranslation()
  const items = t('services.items', { returnObjects: true })
  return (
    <>
      <Seo page="services" />
      <section className="page-hero dark">
        <div className="wrap"><h1>{t('services.pageTitle')}</h1><p className="lead">{t('services.intro')}</p></div>
      </section>
      {items.map((s, i) => (
        <Section key={s.title} tone={i % 2 ? 'dark' : 'light'}>
          <SectionHeading title={s.title} text={s.text} />
          <ul>{s.list.map((entry) => <li key={entry}>{entry}</li>)}</ul>
          <Button to={`/${i18n.language}/contact`}>{t('services.request')}</Button>
        </Section>
      ))}
      <CallToAction tone="light" />
    </>
  )
}
