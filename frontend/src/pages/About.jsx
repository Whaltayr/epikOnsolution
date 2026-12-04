import { useTranslation } from 'react-i18next'
import Seo from '../components/Seo.jsx'
import { Section, SectionHeading, CallToAction } from '../components/ui.jsx'

export default function About() {
  const { t } = useTranslation()
  const story = t('about.story') // stays empty until the founder supplies real text
  const values = t('about.values', { returnObjects: true })
  return (
    <>
      <Seo page="about" />
      <section className="page-hero dark"><div className="wrap"><h1>{t('about.title')}</h1></div></section>
      {story && <Section tone="light"><SectionHeading title={t('about.storyTitle')} text={story} /></Section>}
      <Section tone="light">
        <div className="grid grid--2">
          <div><h2>{t('about.missionTitle')}</h2><p>{t('about.mission')}</p></div>
          <div><h2>{t('about.visionTitle')}</h2><p>{t('about.vision')}</p></div>
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading title={t('about.valuesTitle')} />
        <ul className="grid grid--3 plain">{values.map((v) => <li key={v} className="card">{v}</li>)}</ul>
      </Section>
      <Section tone="light"><SectionHeading title={t('about.whyTitle')} text={t('about.why')} /></Section>
      <CallToAction tone="dark" title={t('about.cta')} />
    </>
  )
}
