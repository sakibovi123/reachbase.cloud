import { Router } from 'express'
import { clerkMiddleware } from '../lib/clerk.js'
import { requireUser } from '../middleware/require-user.js'
import { supabaseAdmin } from '../lib/supabase.js'

const router = Router()

// All project routes require authentication
router.use(clerkMiddleware())
router.use(requireUser)

/**
 * POST /api/projects
 * Create a new project (product) in a workspace.
 */
router.post('/', async (req, res, next) => {
  try {
    const userId = (req as any).userId as string
    const {
      workspace_id,
      product_name,
      product_url,
      description,
      category,
      sub_category,
      target_customer,
      stage,
      value_propositions,
    } = req.body

    // Basic validation
    if (!workspace_id || !product_name || !description || !category || !stage) {
      res.status(400).json({ error: 'Missing required fields' })
      return
    }

    // Verify user belongs to this workspace
    const { data: membership } = await supabaseAdmin
      .from('workspace_members')
      .select('id')
      .eq('workspace_id', workspace_id)
      .eq('user_clerk_id', userId)
      .single()

    if (!membership) {
      res.status(403).json({ error: 'Not a member of this workspace' })
      return
    }

    const { data: project, error } = await supabaseAdmin
      .from('products')
      .insert({
        workspace_id,
        product_name,
        product_url: product_url || null,
        description,
        category,
        sub_category: sub_category || null,
        target_customer: target_customer || null,
        stage,
        value_propositions: value_propositions ?? [],
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      res.status(500).json({ error: error.message })
      return
    }

    res.status(201).json({ project })
  } catch (err) {
    next(err)
  }
})

/**
 * GET /api/projects?workspace_id=xxx
 * List all projects for a workspace.
 */
router.get('/', async (req, res, next) => {
  try {
    const userId = (req as any).userId as string
    const workspaceId = req.query.workspace_id as string

    if (!workspaceId) {
      res.status(400).json({ error: 'workspace_id is required' })
      return
    }

    // Verify membership
    const { data: membership } = await supabaseAdmin
      .from('workspace_members')
      .select('id')
      .eq('workspace_id', workspaceId)
      .eq('user_clerk_id', userId)
      .single()

    if (!membership) {
      res.status(403).json({ error: 'Not a member of this workspace' })
      return
    }

    const { data: projects, error } = await supabaseAdmin
      .from('products')
      .select('*')
      .eq('workspace_id', workspaceId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Supabase query error:', error)
      res.status(500).json({ error: error.message })
      return
    }

    res.json({ projects: projects ?? [] })
  } catch (err) {
    next(err)
  }
})

export default router
