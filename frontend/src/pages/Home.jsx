import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Seo from '../components/Seo.jsx'
import { Button, ImageSlot, Section, SectionHeading, CallToAction } from '../components/ui.jsx'
import { ServiceCard, ProjectCard, PricingCard } from '../components/cards.jsx'
import { TOOLS } from '../data/site.js'

export default function Home() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const hero = useRef(null)

  // Hero entrance only; skipped when the visitor prefers reduced motion.
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('[data-in]', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
  }, { scope: hero })

  const services = t('services.items', { returnObjects: true })
  const projects = t('projects.items', { returnObjects: true })
  const steps = t('process.steps', { returnObjects: true })
  const plans = Object.entries(t('pricing.plans', { returnObjects: true }))

  return (
    <>
      <Seo page="home" />
      <section className="hero dark" ref={hero}>
        <div className="wrap hero__grid">
          <div>
            <p className="eyebrow" data-in>{t('hero.label')}</p>
            <h1 data-in>{t('hero.title')}</h1>
            <p className="lead" data-in>{t('hero.text')}</p>
            <div className="actions" data-in>
              <Button to={`/${lang}/contact`}>{t('hero.primary')}</Button>
              <Button to={`/${lang}/services`} variant="ghost">{t('hero.secondary')}</Button>
            </div>
          </div>
          <div className="hero__visual" data-in>
            <ImageSlot alt={t('hero.imageAlt')} priority />
            <div className="float float--a">{t('hero.floatA')}</div>
            <div className="float float--b">{t('hero.floatB')}</div>
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap tools">
          <p>{t('tools.title')}</p>
          <ul className="plain">{TOOLS.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </section>

      <Section tone="light" id="services">
        <SectionHeading title={t('services.title')} />
        <div className="bento">
          {services.map((s) => <ServiceCard key={s.title} item={s} to={`/${lang}/services`} />)}
        </div>
      </Section>

      <Section tone="dark" id="projects">
        <SectionHeading title={t('projects.title')} text={t('projects.intro')} />
        <div className="grid grid--3">{projects.map((p) => <ProjectCard key={p.title} item={p} />)}</div>
        <p><Link className="more" to={`/${lang}/projects`}>{t('projects.all')}</Link></p>
      </Section>

      <Section tone="light" id="process">
        <SectionHeading title={t('process.title')} />
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="steps__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark" id="pricing">
        <SectionHeading title={t('pricing.title')} />
        <div className="grid grid--3">{plans.map(([id, plan]) => <PricingCard key={id} id={id} plan={plan} />)}</div>
        <p className="muted">{t('pricing.note')}</p>
      </Section>

      <CallToAction tone="light" />
    </>
  )
}
