import { createClient } from '@supabase/supabase-js'

/**
 * Creates a Supabase client for use in Server Components and API routes.
 * Uses the service role key so it can read/write any row.
 * All queries should be manually scoped to the authenticated Clerk user_id.
 */
export function createServerSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}
