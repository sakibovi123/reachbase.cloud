import type { Request, Response, NextFunction } from 'express'
import { getAuth } from '../lib/clerk.js'

/**
 * Middleware that extracts Clerk userId and attaches it to req.
 * Returns 401 if not authenticated.
 */
export function requireUser(req: Request, res: Response, next: NextFunction) {
  const { userId } = getAuth(req)

  if (!userId) {
    res.status(401).json({ error: 'Unauthorized' })
    return
  }

  // Attach userId to request for downstream use
  ;(req as any).userId = userId
  next()
}
