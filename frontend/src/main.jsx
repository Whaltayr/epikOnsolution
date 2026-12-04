import { ViteReactSSG } from 'vite-react-ssg'
import routes from './routes.jsx'
import './i18n/index.js'
import './styles/global.css'

export const createRoot = ViteReactSSG({ routes })
