import { Navigate } from 'react-router-dom'
import { LANGS } from './i18n/index.js'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

const pages = [
  { index: true, Component: Home },
  { path: 'services', Component: Services },
  { path: 'projects', Component: Projects },
  { path: 'about', Component: About },
  { path: 'contact', Component: Contact },
]

// One route tree per language: /en/... and /pt/...
export default [
  { path: '/', element: <Navigate to="/en" replace /> },
  ...LANGS.map((lang) => ({ path: lang, element: <Layout lang={lang} />, children: pages })),
]
