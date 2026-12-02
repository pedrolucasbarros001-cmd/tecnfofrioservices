-- Fixed trusted resolution order; public is not writable by client roles.
ALTER FUNCTION public.get_business_health_metrics() SET search_path = pg_catalog, public, pg_temp;
ALTER FUNCTION public.get_revenue_trend() SET search_path = pg_catalog, public, pg_temp;
ALTER FUNCTION public.get_client_recurrence() SET search_path = pg_catalog, public, pg_temp;
ALTER FUNCTION public.get_budget_opportunities() SET search_path = pg_catalog, public, pg_temp;
ALTER FUNCTION public.get_operational_metrics() SET search_path = pg_catalog, public, pg_temp;
ALTER FUNCTION public.get_team_performance() SET search_path = pg_catalog, public, pg_temp;

ALTER POLICY "Customers viewable by authenticated" ON public.customers
USING (public.is_dono((SELECT auth.uid())) OR public.is_secretaria((SELECT auth.uid())) OR public.is_tecnico((SELECT auth.uid())));
ALTER POLICY "Profiles are viewable by authenticated users" ON public.profiles
USING (user_id = (SELECT auth.uid()) OR public.is_dono((SELECT auth.uid())) OR public.is_secretaria((SELECT auth.uid())) OR public.is_tecnico((SELECT auth.uid())));
ALTER POLICY "Technicians viewable by authenticated" ON public.technicians
USING (public.is_dono((SELECT auth.uid())) OR public.is_secretaria((SELECT auth.uid())) OR public.is_tecnico((SELECT auth.uid())));
-- Staff need the shared directory for assignment and notification recipients.
ALTER POLICY "User roles viewable by authenticated" ON public.user_roles
USING (user_id = (SELECT auth.uid()) OR public.is_dono((SELECT auth.uid())) OR public.is_secretaria((SELECT auth.uid())) OR public.is_tecnico((SELECT auth.uid())));
ALTER POLICY "Allow read access for authenticated users" ON public.system_settings
USING (public.is_dono((SELECT auth.uid())) OR public.is_secretaria((SELECT auth.uid())) OR public.is_tecnico((SELECT auth.uid())));
ALTER POLICY "Allow update access for authenticated users" ON public.system_settings
USING (public.is_dono((SELECT auth.uid()))) WITH CHECK (public.is_dono((SELECT auth.uid())));
ALTER POLICY "Documentos visiveis a todos os autenticados" ON public.service_documents
USING (public.can_access_service(service_id, (SELECT auth.uid())));
ALTER POLICY "Todos autenticados podem inserir documentos" ON public.service_documents
WITH CHECK (uploaded_by = (SELECT auth.uid()) AND public.can_access_service(service_id, (SELECT auth.uid())));

-- Owner access during upload, shared staff access only to linked service evidence.
ALTER POLICY "Autenticados podem ver documentos de servico" ON storage.objects
USING (bucket_id = 'service_documents' AND public.can_access_service(NULL::uuid, (SELECT auth.uid())) AND (
 owner_id = (SELECT auth.uid()::text) OR EXISTS (
 SELECT 1 FROM public.service_documents d
 WHERE d.service_id::text = split_part(storage.objects.name, '/', 1)
 AND (d.file_url = storage.objects.name OR split_part(d.file_url, '/service_documents/', 2) = storage.objects.name)
 AND public.can_access_service(d.service_id, (SELECT auth.uid()))
 )));
ALTER POLICY "Autenticados podem ver fotos de servico" ON storage.objects
USING (bucket_id = 'service-photos' AND public.can_access_service(NULL::uuid, (SELECT auth.uid())) AND (
 owner_id = (SELECT auth.uid()::text) OR EXISTS (
 SELECT 1 FROM public.service_photos p
 WHERE p.service_id::text = split_part(storage.objects.name, '/', 1)
 AND (p.file_url = storage.objects.name OR split_part(p.file_url, '/service-photos/', 2) = storage.objects.name)
 AND public.can_access_service(p.service_id, (SELECT auth.uid()))
 ) OR EXISTS (
 SELECT 1 FROM public.service_signatures s
 WHERE s.service_id::text = split_part(storage.objects.name, '/', 1)
 AND (s.file_url = storage.objects.name OR split_part(s.file_url, '/service-photos/', 2) = storage.objects.name)
 AND public.can_access_service(s.service_id, (SELECT auth.uid()))
 )));
ALTER POLICY "Autenticados podem inserir documentos de servico" ON storage.objects
WITH CHECK (bucket_id = 'service_documents' AND owner_id = (SELECT auth.uid()::text) AND public.can_access_service(NULL::uuid, (SELECT auth.uid())) AND split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$');
ALTER POLICY "Documentos Autenticados podem Inserir" ON storage.objects
WITH CHECK (bucket_id = 'service_documents' AND owner_id = (SELECT auth.uid()::text) AND public.can_access_service(NULL::uuid, (SELECT auth.uid())) AND split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$');
ALTER POLICY "Authenticated users can upload service photos" ON storage.objects
WITH CHECK (bucket_id = 'service-photos' AND owner_id = (SELECT auth.uid()::text) AND public.can_access_service(NULL::uuid, (SELECT auth.uid())) AND split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$');
ALTER POLICY "Authenticated users can delete service photos" ON storage.objects
USING (bucket_id = 'service-photos' AND public.is_dono((SELECT auth.uid())));
