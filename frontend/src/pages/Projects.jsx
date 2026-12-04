import { useTranslation } from 'react-i18next'
import Seo from '../components/Seo.jsx'
import { Section, CallToAction } from '../components/ui.jsx'
import { ProjectCard } from '../components/cards.jsx'

export default function Projects() {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })
  return (
    <>
      <Seo page="projects" />
      <section className="page-hero dark">
        <div className="wrap"><h1>{t('projects.title')}</h1><p className="lead">{t('projects.intro')}</p></div>
      </section>
      <Section tone="dark">
        <div className="grid grid--3">{projects.map((p) => <ProjectCard key={p.title} item={p} />)}</div>
      </Section>
      <CallToAction tone="light" />
    </>
  )
}
