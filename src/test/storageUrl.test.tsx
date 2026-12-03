import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { getSignedFileUrl, parseStorageRef, useSignedUrl } from '@/utils/storageUrl';

const sign = vi.hoisted(() => vi.fn());
vi.mock('@/integrations/supabase/client', () => ({ supabase: { storage: { from: () => ({ createSignedUrl: sign }) } } }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });
const photo = 'https://example.supabase.co/storage/v1/object/public/service-photos/36b5c1ea-9214-46fa-8341-0dcf7cbbae07/aparelho.jpg';

describe('Fotografias privadas', () => {
  it('resolve URLs públicas antigas com um link privado, sem alterar o ficheiro', async () => {
    sign.mockResolvedValue({ data: { signedUrl: 'https://example.supabase.co/private-photo' }, error: null });
    expect(parseStorageRef(photo)).toEqual({ bucket: 'service-photos', path: '36b5c1ea-9214-46fa-8341-0dcf7cbbae07/aparelho.jpg' });
    expect(await getSignedFileUrl(photo)).toBe('https://example.supabase.co/private-photo');
    expect(sign).toHaveBeenCalledWith('36b5c1ea-9214-46fa-8341-0dcf7cbbae07/aparelho.jpg', 3600);
  });
  it('não mostra a foto do serviço anterior e renova ao recuperar a ligação', async () => {
    sign.mockResolvedValue({ data: { signedUrl: 'primeira' }, error: null });
    const hook = renderHook(({ url }) => useSignedUrl(url), { initialProps: { url: photo } });
    await waitFor(() => expect(hook.result.current).toBe('primeira'));
    let release: ((value: unknown) => void) | undefined;
    sign.mockImplementationOnce(() => new Promise(resolve => { release = resolve; }));
    hook.rerender({ url: photo.replace('aparelho.jpg', 'etiqueta.jpg') });
    expect(hook.result.current).toBe('');
    release?.({ data: { signedUrl: 'segunda' }, error: null });
    await waitFor(() => expect(hook.result.current).toBe('segunda'));
    sign.mockResolvedValue({ data: { signedUrl: 'renovada' }, error: null });
    window.dispatchEvent(new Event('online'));
    await waitFor(() => expect(hook.result.current).toBe('renovada'));
  });
});