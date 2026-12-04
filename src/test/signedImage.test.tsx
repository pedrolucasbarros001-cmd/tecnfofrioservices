import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SignedImage } from '@/components/shared/SignedImage';

const sign = vi.hoisted(() => vi.fn());
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  storage: { from: () => ({ createSignedUrl: sign }) },
  auth: { onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }) },
} }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('Visualização de fotografias do serviço', () => {
  it('mostra uma fotografia guardada como caminho privado, não como URL público', async () => {
    sign.mockResolvedValue({ data: { signedUrl: 'https://example.test/signed-photo' }, error: null });
    render(<SignedImage src="36b5c1ea-9214-46fa-8341-0dcf7cbbae07/aparelho.jpg" alt="Aparelho" />);
    const image = await screen.findByRole('img', { name: 'Aparelho' });
    expect(image).toHaveAttribute('src', 'https://example.test/signed-photo');
    expect(sign).toHaveBeenCalledWith('36b5c1ea-9214-46fa-8341-0dcf7cbbae07/aparelho.jpg', 3600);
  });
  it('permite recuperar uma imagem cuja transferência falhou, sem voltar a anexar', async () => {
    sign.mockResolvedValueOnce({ data: { signedUrl: 'https://example.test/expired' }, error: null });
    render(<SignedImage src="s1/estado.jpg" alt="Estado" />);
    fireEvent.error(await screen.findByRole('img', { name: 'Estado' }));
    sign.mockResolvedValue({ data: { signedUrl: 'https://example.test/renewed' }, error: null });
    fireEvent.click(screen.getByRole('button', { name: 'Voltar a carregar Estado' }));
    await waitFor(() => expect(screen.getByRole('img', { name: 'Estado' })).toHaveAttribute('src', 'https://example.test/renewed'));
  });
  it('termina o carregamento quando não pode obter acesso, sem tornar a foto pública', async () => {
    sign.mockResolvedValue({ data: null, error: { message: 'Access denied' } });
    render(<SignedImage src="s1/etiqueta.jpg" alt="Etiqueta" />);
    expect(await screen.findByRole('button', { name: 'Voltar a carregar Etiqueta' }, { timeout: 5000 })).toBeEnabled();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(sign).toHaveBeenCalledTimes(3);
  });
});