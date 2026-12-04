import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { getSignedFileUrl, parseStorageRef, useSignedUrl } from '@/utils/storageUrl';

const sign = vi.hoisted(() => vi.fn());
const auth = vi.hoisted(() => ({ callback: undefined as ((event: string) => void) | undefined }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  storage: { from: () => ({ createSignedUrl: sign }) },
  auth: { onAuthStateChange: (callback: (event: string) => void) => {
    auth.callback = callback;
    return { data: { subscription: { unsubscribe: vi.fn() } } };
  } },
} }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });
const photo = 'https://example.supabase.co/storage/v1/object/public/service-photos/36b5c1ea-9214-46fa-8341-0dcf7cbbae07/aparelho.jpg';

describe('Fotografias privadas', () => {
  it('recupera a fotografia quando a sessão termina de carregar depois de a ficha abrir', async () => {
    sign.mockResolvedValueOnce({ data: null, error: { message: 'not authenticated' } });
    const hook = renderHook(() => useSignedUrl(photo));
    await waitFor(() => expect(sign).toHaveBeenCalledTimes(1));
    expect(hook.result.current).toBe('');
    sign.mockResolvedValue({ data: { signedUrl: 'fotografia-recuperada' }, error: null });
    act(() => { auth.callback?.('SIGNED_IN'); });
    await waitFor(() => expect(hook.result.current).toBe('fotografia-recuperada'));
    expect(sign).toHaveBeenCalledTimes(2);
  });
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
    act(() => { window.dispatchEvent(new Event('online')); });
    await waitFor(() => expect(hook.result.current).toBe('renovada'));
  });
});