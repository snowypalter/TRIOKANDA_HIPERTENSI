-- ============================================================================
-- TensiCare Security Hardening Migration (Prepared for DBA/Supabase Review)
-- Date: 2026-11-29
-- Purpose:
--   1. Revoke overly broad GRANT ALL permissions given to anon/authenticated in
--      supabase/full_migration.sql so browser clients cannot read/write tables directly.
--   2. Enable Row Level Security (RLS) on all 9 research/admin tables.
--   3. Restrict direct data access to service_role (used only by authenticated backend).
--   4. Restrict analytics views so participant identifiers & metadata are protected.
--
-- IMPORTANT: Review and test on staging before applying to production Supabase.
-- ============================================================================

BEGIN;

-- 1. Enable RLS across all 9 TensiCare tables
ALTER TABLE IF EXISTS public.informed_consent ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.respondent_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.questionnaire_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.questionnaire_summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.chat_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.document_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.research_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.export_logs ENABLE ROW LEVEL SECURITY;

-- Optional defense-in-depth (enforce RLS even for table owners except superuser/bypassrls)
ALTER TABLE IF EXISTS public.admin_users FORCE ROW LEVEL SECURITY;

-- 2. Revoke direct browser privileges (anon & authenticated) on all tables & sequences
REVOKE ALL PRIVILEGES ON TABLE
  public.informed_consent,
  public.respondent_profiles,
  public.questionnaire_responses,
  public.questionnaire_summaries,
  public.chat_logs,
  public.document_sources,
  public.research_sessions,
  public.admin_users,
  public.export_logs
FROM PUBLIC, anon, authenticated;

REVOKE ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public FROM PUBLIC, anon, authenticated;

-- 3. Protect views (prevent anon/authenticated from enumerating respondent codes)
REVOKE ALL PRIVILEGES ON TABLE
  public.v_complete_research_data,
  public.v_research_statistics
FROM PUBLIC, anon, authenticated;

-- Re-grant full access strictly to backend service_role
GRANT ALL PRIVILEGES ON TABLE
  public.informed_consent,
  public.respondent_profiles,
  public.questionnaire_responses,
  public.questionnaire_summaries,
  public.chat_logs,
  public.document_sources,
  public.research_sessions,
  public.admin_users,
  public.export_logs,
  public.v_complete_research_data,
  public.v_research_statistics
TO service_role;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- 4. Explicit deny-by-default RLS policies (service_role bypasses RLS by default;
--    keeping policies explicit guarantees anon/authenticated receive zero rows).
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'informed_consent',
    'respondent_profiles',
    'questionnaire_responses',
    'questionnaire_summaries',
    'chat_logs',
    'document_sources',
    'research_sessions',
    'admin_users',
    'export_logs'
  ]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "deny_all_anon_%I" ON public.%I;', tbl, tbl);
    EXECUTE format('DROP POLICY IF EXISTS "deny_all_authenticated_%I" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "deny_all_anon_%I" ON public.%I FOR ALL TO anon USING (false) WITH CHECK (false);',
      tbl, tbl
    );
    EXECUTE format(
      'CREATE POLICY "deny_all_authenticated_%I" ON public.%I FOR ALL TO authenticated USING (false) WITH CHECK (false);',
      tbl, tbl
    );
  END LOOP;
END $$;

-- 5. Privacy minimization review note:
--    Columns informed_consent.ip_address and informed_consent.user_agent should not be
--    exposed to frontend queries; consider hashing or omitting IP collection unless
--    explicitly approved by the research ethics committee (KEPK).

COMMIT;
