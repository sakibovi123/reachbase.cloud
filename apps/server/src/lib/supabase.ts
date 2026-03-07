import { createClient } from '@supabase/supabase-js'

/**
 * Supabase admin client — uses service role key, bypasses RLS.
 * Only use server-side. Manually scope all queries.
 */
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
)
