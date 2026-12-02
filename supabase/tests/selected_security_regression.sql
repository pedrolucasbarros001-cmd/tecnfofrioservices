-- Read-only live policy tests. Run through the migration tool; no data is changed.
DO $test$
DECLARE
  staff record;
  policy record;
  expected_customers bigint;
  expected_documents bigint;
  actual bigint;
  allowed boolean;
  claims text := current_setting('request.jwt.claims', true);
  subject uuid;
BEGIN
  SELECT count(*) INTO expected_customers FROM public.customers;
  SELECT count(*) INTO expected_documents FROM public.service_documents;
  IF (SELECT count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
      WHERE n.nspname = 'public' AND p.proname IN (
        'get_business_health_metrics', 'get_revenue_trend', 'get_client_recurrence',
        'get_budget_opportunities', 'get_operational_metrics', 'get_team_performance')
      AND p.proconfig @> ARRAY['search_path=pg_catalog, public, pg_temp']) <> 6 THEN
    RAISE EXCEPTION 'All six analytical functions must use trusted resolution';
  END IF;

  FOR staff IN SELECT DISTINCT ON (role) role, user_id FROM public.user_roles
               WHERE role IN ('dono', 'secretaria', 'tecnico') ORDER BY role, user_id LOOP
    subject := staff.user_id;
    PERFORM set_config('request.jwt.claims', json_build_object('sub', subject, 'role', 'authenticated')::text, true);
    EXECUTE 'SET LOCAL ROLE authenticated';
    SELECT count(*) INTO actual FROM public.customers;
    IF actual <> expected_customers THEN RAISE EXCEPTION 'Staff customer access regressed: %', staff.role; END IF;
    SELECT count(*) INTO actual FROM public.service_documents;
    IF actual <> expected_documents THEN RAISE EXCEPTION 'Shared document access regressed: %', staff.role; END IF;
    EXECUTE 'RESET ROLE';

    FOR policy IN SELECT with_check FROM pg_policies WHERE schemaname = 'storage'
      AND tablename = 'objects' AND policyname IN (
        'Autenticados podem inserir documentos de servico',
        'Documentos Autenticados podem Inserir', 'Authenticated users can upload service photos') LOOP
      EXECUTE 'SELECT (' || policy.with_check || ') FROM (SELECT CASE WHEN ' ||
        quote_literal(policy.with_check) || ' LIKE ''%service-photos%'' THEN ''service-photos'' ELSE ''service_documents'' END AS bucket_id, ' ||
        quote_literal(subject::text) || '::text AS owner_id, ''00000000-0000-4000-8000-000000000001/test.jpg''::text AS name) objects' INTO allowed;
      IF allowed IS DISTINCT FROM true THEN RAISE EXCEPTION 'Staff cannot upload their own attachment'; END IF;
      EXECUTE 'SELECT (' || policy.with_check || ') FROM (SELECT CASE WHEN ' ||
        quote_literal(policy.with_check) || ' LIKE ''%service-photos%'' THEN ''service-photos'' ELSE ''service_documents'' END AS bucket_id, ' ||
        '''00000000-0000-4000-8000-000000000002''::text AS owner_id, ''00000000-0000-4000-8000-000000000001/test.jpg''::text AS name) objects' INTO allowed;
      IF allowed IS DISTINCT FROM false THEN RAISE EXCEPTION 'Upload ownership can be forged'; END IF;
    END LOOP;
    SELECT qual INTO policy FROM pg_policies WHERE schemaname = 'public' AND tablename = 'system_settings' AND cmd = 'UPDATE';
    EXECUTE 'SELECT (' || policy.qual || ')' INTO allowed;
    IF allowed IS DISTINCT FROM (staff.role = 'dono') THEN RAISE EXCEPTION 'Only owners may confirm infrastructure payment'; END IF;
    SELECT qual INTO policy FROM pg_policies WHERE schemaname = 'storage' AND policyname = 'Authenticated users can delete service photos';
    EXECUTE 'SELECT (' || policy.qual || ') FROM (SELECT ''service-photos''::text AS bucket_id) objects' INTO allowed;
    IF allowed IS DISTINCT FROM (staff.role = 'dono') THEN RAISE EXCEPTION 'Photo deletion must match owner-only record deletion'; END IF;
  END LOOP;

  PERFORM set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000000003","role":"authenticated"}', true);
  EXECUTE 'SET LOCAL ROLE authenticated';
  SELECT (SELECT count(*) FROM public.customers) + (SELECT count(*) FROM public.profiles)
    + (SELECT count(*) FROM public.technicians) + (SELECT count(*) FROM public.user_roles)
    + (SELECT count(*) FROM public.system_settings) + (SELECT count(*) FROM public.service_documents)
    INTO actual;
  IF actual <> 0 THEN RAISE EXCEPTION 'Unregistered accounts must not read staff data'; END IF;
  SELECT count(*) INTO actual FROM storage.objects WHERE bucket_id IN ('service-photos', 'service_documents');
  IF actual <> 0 THEN RAISE EXCEPTION 'Unregistered accounts must not read attachments'; END IF;
  EXECUTE 'RESET ROLE';
  PERFORM set_config('request.jwt.claims', coalesce(claims, ''), true);
END;
$test$;