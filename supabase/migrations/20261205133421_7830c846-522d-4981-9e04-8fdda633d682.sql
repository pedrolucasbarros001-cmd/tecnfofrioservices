ALTER POLICY "Autenticados podem ver fotos de servico" ON storage.objects USING (
  bucket_id = 'service-photos'
  AND public.can_access_service(NULL::uuid, (SELECT auth.uid()))
  AND (
    owner_id = (SELECT auth.uid()::text)
    OR EXISTS (
      SELECT 1 FROM public.service_photos p
      WHERE p.service_id = CASE WHEN split_part(objects.name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN split_part(objects.name, '/', 1)::uuid ELSE NULL::uuid END
        AND (p.file_url = objects.name OR split_part(p.file_url, '/service-photos/', 2) = objects.name)
        AND public.can_access_service(p.service_id, (SELECT auth.uid()))
    )
    OR EXISTS (
      SELECT 1 FROM public.service_signatures s
      WHERE s.service_id = CASE WHEN split_part(objects.name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN split_part(objects.name, '/', 1)::uuid ELSE NULL::uuid END
        AND (s.file_url = objects.name OR split_part(s.file_url, '/service-photos/', 2) = objects.name)
        AND public.can_access_service(s.service_id, (SELECT auth.uid()))
    )
  )
);
CREATE INDEX IF NOT EXISTS idx_service_documents_service_id ON public.service_documents (service_id);
ALTER POLICY "Autenticados podem ver documentos de servico" ON storage.objects USING (
  bucket_id = 'service_documents'
  AND public.can_access_service(NULL::uuid, (SELECT auth.uid()))
  AND (
    owner_id = (SELECT auth.uid()::text)
    OR EXISTS (
      SELECT 1 FROM public.service_documents d
      WHERE d.service_id = CASE WHEN split_part(objects.name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN split_part(objects.name, '/', 1)::uuid ELSE NULL::uuid END
        AND (d.file_url = objects.name OR split_part(d.file_url, '/service_documents/', 2) = objects.name)
        AND public.can_access_service(d.service_id, (SELECT auth.uid()))
    )
  )
);