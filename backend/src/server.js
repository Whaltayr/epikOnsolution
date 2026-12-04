import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { validateEnquiry } from './validate.js'
import { sendEnquiry } from './mailer.js'

const PORT = Number(process.env.PORT) || 4000
const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX_REQUESTS = 5

const app = express()
app.use(helmet())
app.use(express.json({ limit: '10kb' }))

app.post('/api/contact', rateLimit({ windowMs: RATE_WINDOW_MS, limit: RATE_MAX_REQUESTS }), async (req, res) => {
  const { data, errors } = validateEnquiry(req.body)
  if (data.honeypot) return res.status(204).end() // looks like success, so bots move on
  if (errors) return res.status(400).json({ errors })
  try {
    await sendEnquiry(data)
    res.status(204).end()
  } catch (error) {
    console.error('Enquiry delivery failed:', error.message)
    res.status(502).json({ error: 'delivery_failed' })
  }
})

app.listen(PORT, () => console.log(`API listening on port ${PORT}`))
