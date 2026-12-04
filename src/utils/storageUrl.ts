import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

const SIGNED_URL_TTL = 60 * 60; // 1 hora

const KNOWN_BUCKETS = ['service-photos', 'service_documents'];

export interface StorageRef {
  bucket: string;
  path: string;
}

/**
 * Converte um valor guardado em `file_url` numa referência de Storage.
 * Aceita URLs públicas antigas (…/object/public/<bucket>/<path>) e caminhos simples.
 * Devolve null para data URLs (assinaturas base64) ou URLs externas.
 */
export function parseStorageRef(value: string | null | undefined, fallbackBucket?: string): StorageRef | null {
  if (!value) return null;
  if (value.startsWith('data:')) return null;

  const match = value.match(/\/storage\/v1\/object\/(?:public|sign)\/([^/]+)\/(.+?)(?:\?|$)/);
  if (match) {
    return { bucket: match[1], path: decodeURIComponent(match[2]) };
  }

  if (value.startsWith('http')) return null;

  const bucketPrefix = KNOWN_BUCKETS.find((b) => value.startsWith(`${b}/`));
  if (bucketPrefix) {
    return { bucket: bucketPrefix, path: value.slice(bucketPrefix.length + 1) };
  }

  if (fallbackBucket) {
    return { bucket: fallbackBucket, path: value };
  }

  return null;
}

/**
 * Devolve um URL assinado temporário para ficheiros privados.
 * Se o valor não for um ficheiro de Storage (ex.: assinatura em base64), devolve-o inalterado.
 */
export async function getSignedFileUrl(
  value: string | null | undefined,
  fallbackBucket?: string
): Promise<string> {
  if (!value) return '';
  const ref = parseStorageRef(value, fallbackBucket);
  if (!ref) return value;

  const { data, error } = await supabase.storage
    .from(ref.bucket)
    .createSignedUrl(ref.path, SIGNED_URL_TTL);

  if (error || !data?.signedUrl) {
    console.error('Erro ao gerar link seguro do ficheiro:', error);
    return '';
  }

  return data.signedUrl;
}

/**
 * Abre um ficheiro privado do Storage num separador novo, através de um link temporário.
 */
export async function openStorageFile(
  value: string | null | undefined,
  fallbackBucket?: string
): Promise<void> {
  const url = await getSignedFileUrl(value, fallbackBucket);
  if (url) window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Hook para obter o URL assinado de um ficheiro privado.
 */
export function useStorageImage(value: string | null | undefined, fallbackBucket?: string) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ value, url: '', status: 'loading' as 'loading' | 'ready' | 'error' });
  const retry = useCallback(() => setAttempt(previous => previous + 1), []);
  useEffect(() => {
    let active = true;
    let request = 0;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    setResult({ value, url: '', status: 'loading' });
    if (value && !parseStorageRef(value, fallbackBucket)) {
      setResult({ value, url: value, status: 'ready' });
      return;
    }
    const resolve = async (retries = 0) => {
      const current = ++request;
      clearTimeout(retryTimer);
      if (active) setResult({ value, url: '', status: 'loading' });
      let signed = '';
      try { signed = await getSignedFileUrl(value, fallbackBucket); } catch { /* surfaced below */ }
      if (!active || current !== request) return;
      if (signed) {
        setResult({ value, url: signed, status: 'ready' });
      } else if (value && retries < 2) {
        retryTimer = setTimeout(() => { void resolve(retries + 1); }, 1000 * (retries + 1));
      } else {
        setResult({ value, url: '', status: 'error' });
      }
    };
    void resolve();
    // The ficha can mount before auth restoration; resolve again when the session is ready.
    const authListener = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        clearTimeout(retryTimer);
        retryTimer = setTimeout(() => { if (active) void resolve(); }, 0);
      }
      if (event === 'SIGNED_OUT') {
        request++;
        clearTimeout(retryTimer);
        setResult({ value, url: '', status: 'error' });
      }
    });
    const onVisible = () => { if (document.visibilityState === 'visible') void resolve(); };
    const onOnline = () => { void resolve(); };
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisible);
    const renewal = window.setInterval(onOnline, 50 * 60 * 1000);
    return () => {
      active = false;
      clearTimeout(retryTimer);
      authListener.data.subscription.unsubscribe();
      window.removeEventListener('online', onOnline);
      document.removeEventListener('visibilitychange', onVisible);
      window.clearInterval(renewal);
    };
  }, [value, fallbackBucket, attempt]);
  const current = result.value === value ? result : { url: '', status: 'loading' as const };
  return { url: current.url, status: current.status, retry };
}

export function useSignedUrl(value: string | null | undefined, fallbackBucket?: string): string {
  return useStorageImage(value, fallbackBucket).url;
}
