import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

import { errorHandler } from './middleware/error-handler.js'
import projectsRouter from './routes/projects.js'
import onboardingRouter from './routes/onboarding.js'
import webhooksRouter from './routes/webhooks.js'

const app = express()

// ── Global middleware ─────────────────────────────────────────────
app.use(helmet())
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3002',
    credentials: true,
  })
)
app.use(morgan('dev'))

// Parse JSON for all routes except webhooks (which need raw body)
app.use('/api/webhooks', express.raw({ type: 'application/json' }))
app.use(express.json())

// ── Health check ──────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ── Routes ────────────────────────────────────────────────────────
app.use('/api/projects', projectsRouter)
app.use('/api/onboarding', onboardingRouter)
app.use('/api/webhooks', webhooksRouter)

// ── Error handler ─────────────────────────────────────────────────
app.use(errorHandler)

export default app
