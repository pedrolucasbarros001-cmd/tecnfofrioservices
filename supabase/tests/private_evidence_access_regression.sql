-- Live read-only regression: fixtures explicitly reported by the user.
-- Run the complete file through the migration tool; no records or permissions change.
DO $test$
DECLARE
  staff record;
  policy record;
  paths text[];
  actual bigint;
  allowed boolean;
  started timestamptz;
  original_claims text := current_setting('request.jwt.claims', true);
BEGIN
  IF EXISTS (SELECT 1 FROM storage.buckets WHERE id IN ('service-photos', 'service_documents') AND public) THEN
    RAISE EXCEPTION 'Evidence buckets must remain private';
  END IF;
  SELECT array_agg(o.name) INTO paths
    FROM storage.objects o
    JOIN public.service_photos p ON split_part(p.file_url, '/service-photos/', 2) = o.name
    JOIN public.services s ON s.id = p.service_id
    WHERE o.bucket_id = 'service-photos' AND s.code IN ('TF-01472', 'TF-00606');
  IF coalesce(cardinality(paths), 0) <> 10 THEN
    RAISE EXCEPTION 'Expected five existing photos in each of TF-01472 and TF-00606';
  END IF;

  FOR staff IN SELECT DISTINCT ON (role) role, user_id FROM public.user_roles
    WHERE role IN ('dono', 'secretaria', 'tecnico') ORDER BY role, user_id LOOP
    PERFORM set_config('request.jwt.claims', json_build_object('sub', staff.user_id, 'role', 'authenticated')::text, true);
    started := clock_timestamp();
    EXECUTE 'SET LOCAL ROLE authenticated';
    SELECT count(*) INTO actual FROM storage.objects WHERE bucket_id = 'service-photos' AND name = ANY(paths);
    EXECUTE 'RESET ROLE';
    IF actual <> 10 THEN RAISE EXCEPTION '% cannot read all ten reported photos: %', staff.role, actual; END IF;
    IF clock_timestamp() - started > interval '5 seconds' THEN RAISE EXCEPTION 'Private photo reads too slow for %', staff.role; END IF;
    RAISE NOTICE '%: ten private photos accessible in %', staff.role, clock_timestamp() - started;

    FOR policy IN SELECT qual FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects'
      AND policyname IN ('Autenticados podem ver fotos de servico', 'Autenticados podem ver documentos de servico') LOOP
      EXECUTE 'SET LOCAL ROLE authenticated';
      EXECUTE 'SELECT (' || policy.qual || ') FROM (SELECT CASE WHEN ' || quote_literal(policy.qual) ||
        ' LIKE ''%service-photos%'' THEN ''service-photos'' ELSE ''service_documents'' END AS bucket_id, ' ||
        'NULL::text AS owner_id, ''not-a-uuid/unlinked.jpg''::text AS name) objects' INTO allowed;
      IF coalesce(allowed, false) THEN RAISE EXCEPTION 'Malformed unowned paths must be denied'; END IF;
      EXECUTE 'SELECT (' || policy.qual || ') FROM (SELECT CASE WHEN ' || quote_literal(policy.qual) ||
        ' LIKE ''%service-photos%'' THEN ''service-photos'' ELSE ''service_documents'' END AS bucket_id, ' ||
        'NULL::text AS owner_id, ' || quote_literal(split_part(paths[1], '/', 1) || '/unlinked-regression.jpg') || '::text AS name) objects' INTO allowed;
      EXECUTE 'RESET ROLE';
      IF coalesce(allowed, false) THEN RAISE EXCEPTION 'A valid service folder alone must not grant access'; END IF;
    END LOOP;
  END LOOP;

  FOR staff IN SELECT user_id FROM public.user_roles WHERE role = 'monitor'
    UNION ALL SELECT '00000000-0000-4000-8000-000000000003'::uuid LOOP
    PERFORM set_config('request.jwt.claims', json_build_object('sub', staff.user_id, 'role', 'authenticated')::text, true);
    EXECUTE 'SET LOCAL ROLE authenticated';
    SELECT count(*) INTO actual FROM storage.objects WHERE bucket_id IN ('service-photos', 'service_documents');
    EXECUTE 'RESET ROLE';
    IF actual <> 0 THEN RAISE EXCEPTION 'Non-staff account can read private evidence'; END IF;
  END LOOP;
  PERFORM set_config('request.jwt.claims', '{"role":"anon"}', true);
  EXECUTE 'SET LOCAL ROLE anon';
  SELECT count(*) INTO actual FROM storage.objects WHERE bucket_id IN ('service-photos', 'service_documents');
  EXECUTE 'RESET ROLE';
  IF actual <> 0 THEN RAISE EXCEPTION 'Anonymous evidence access must remain denied'; END IF;
  PERFORM set_config('request.jwt.claims', coalesce(original_claims, ''), true);
END;
$test$;